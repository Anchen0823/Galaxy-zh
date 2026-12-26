'use strict';

// Replay a captured, original-language DOM through the *real* content scripts.
// No game scripts, URLs, saves, or external stylesheets are executed or fetched.
const {JSDOM} = require('jsdom');
const {createHash} = require('node:crypto');
const {install, settle} = require('../../tests/harness.cjs');

const TEXT_BLOCKED = 'script,style,noscript,textarea,input,code,pre,[contenteditable],' +
  '[translate="no"],[data-player-name],.playerName,.custom-name,.username,.chat-message';
const PRIVATE_CONTAINER = '[contenteditable],[data-player-name],.playerName,.custom-name,.username,.chat-message';
const FORMULA_ROOTS = '.katex,math,[data-formula]';
const ALLOWED_KINDS = new Set(['runtime', 'pinned-static', 'simulated', 'synthetic']);
const visibilityFallbacks = new WeakSet();

function normalize(text) {
  return String(text ?? '').replace(/\s+/g, ' ').trim();
}

function idSelector(id) {
  return /^[A-Za-z_][\w-]*$/.test(id) ? '#' + id : '[id=' + JSON.stringify(id) + ']';
}

// ::text(n) and @attribute are report locators, not executable CSS selectors.
function elementSelector(element) {
  const parts = [];
  for (let el = element; el && el.nodeType === 1; el = el.parentElement) {
    if (el.id) {
      parts.unshift(idSelector(el.id));
      break;
    }
    const tag = el.localName;
    const siblings = el.parentElement ? Array.from(el.parentElement.children).filter(x => x.localName === tag) : [];
    parts.unshift(tag + (siblings.length > 1 ? ':nth-of-type(' + (siblings.indexOf(el) + 1) + ')' : ''));
  }
  return parts.join(' > ');
}

function contextSelectors(element) {
  const selectors = new Set([elementSelector(element)]);
  for (let el = element; el && el.nodeType === 1; el = el.parentElement) {
    selectors.add(el.localName);
    if (el.id) selectors.add(idSelector(el.id));
    for (const name of el.classList) {
      if (/^[A-Za-z_][\w-]*$/.test(name)) {
        selectors.add('.' + name);
        selectors.add(el.localName + '.' + name);
      }
    }
    if (el.hasAttribute('role')) selectors.add('[role=' + JSON.stringify(el.getAttribute('role')) + ']');
  }
  return [...selectors];
}

function isHidden(element, window, styleCache) {
  // A document title is visible in browser chrome despite head's display:none.
  if (element.localName === 'title' && element.parentElement?.localName === 'head') return false;
  const ancestors = [];
  for (let el = element; el && el.nodeType === 1; el = el.parentElement) {
    ancestors.push(el);
    if (el.hidden || el.hasAttribute('hidden')) return true;
    if (el.localName === 'details' && !el.hasAttribute('open')) {
      const summary = Array.from(el.children).find(child => child.localName === 'summary');
      if (!summary || !summary.contains(element)) return true;
    }
  }
  const styles = [];
  // display:none and opacity:0 on an ancestor hide every descendant. Check
  // those ancestors first so an entire hidden late-game panel does not incur
  // thousands of expensive computed-style calls on its leaves.
  for (const el of ancestors.reverse()) {
    let style = styleCache?.get(el);
    if (!style) try {
      const computed = window.getComputedStyle(el);
      // Cache only the properties used by this read-only collection pass.
      // CSSStyleDeclarations can be live; do not retain one across translation.
      style = {display: computed.display, visibility: computed.visibility, opacity: computed.opacity};
      styleCache?.set(el, style);
    }
    catch {
      // JSDOM 26 cannot compute declarations for some MathML elements.
      // Continue with inline CSS and ancestors, and disclose this limitation.
      visibilityFallbacks.add(window);
      const inline = el.getAttribute('style') || '';
      const property = name => new RegExp('(?:^|;)\\s*' + name + '\\s*:\\s*([^;!]+)', 'i').exec(inline)?.[1].trim();
      style = {display: property('display'), visibility: property('visibility'), opacity: property('opacity')};
      styleCache?.set(el, style);
    }
    if (style.display === 'none' || style.opacity === '0') return true;
    styles.push(style);
  }
  // Unlike display:none, visibility:hidden can be overridden on a child.
  // Resolve it from the actual element outward, including MathML fallbacks.
  const visibility = styles.reverse().find(style => style.visibility)?.visibility;
  if (visibility === 'hidden' || visibility === 'collapse') return true;
  return false;
}

function classify(element, source, attribute) {
  if (attribute === 'title') return 'tooltip';
  if (attribute) return 'attribute';
  if (element.closest('button,[role="button"],input[type="button"],input[type="submit"]')) return 'button';
  if (element.closest('h1,h2,h3,h4,h5,h6,title')) return 'title';
  if (element.closest('[role="tooltip"],.tooltip,[class*="tooltip"]')) return 'tooltip';
  if (element.closest('.archive-content,.event-text,.journal-ending-contents,[data-text-type="story"]')) return 'story';
  if (element.closest('[role="status"],output,.status,[data-text-type="status"]')) return 'status';
  if (/\d/.test(source) && /[A-Za-z\p{Script=Han}]/u.test(source)) return 'dynamic';
  return 'description';
}

function isMathLabel(element) {
  return !!element.closest('mtext,.katex .text');
}

// Preserve the mathematical tree, order, identifiers, operators and original
// TeX. Only explicit natural-language label subtrees may change their text.
function formulaSignature(element) {
  function visit(node) {
    if (node.nodeType === 3) return node.data.trim() ? ['#text', node.data] : null;
    if (node.nodeType !== 1) return null;
    const attributes = Array.from(node.attributes)
      .filter(a => !['title', 'aria-label', 'alt'].includes(a.name))
      .map(a => [a.name, a.value]).sort((a, b) => a[0].localeCompare(b[0]));
    if (node.localName === 'mtext' || (node.closest('.katex') && node.classList.contains('text')))
      return [node.localName, attributes, ['natural-language-label']];
    return [node.localName, attributes, Array.from(node.childNodes, visit).filter(Boolean)];
  }
  return JSON.stringify(visit(element));
}

function formulaText(element) {
  const annotation = element.querySelector('annotation[encoding="application/x-tex"]');
  return annotation ? annotation.textContent : element.textContent;
}

function protectionSnapshot(document) {
  return {
    nodes: Array.from(document.body.querySelectorAll('*'), node => ({node, parent: node.parentNode})),
    controls: Array.from(document.querySelectorAll('input,textarea,select,option'), node => ({
      node, value: node.value, checked: node.checked, selected: node.selected,
      valueAttribute: node.getAttribute('value')
    })),
    editable: Array.from(document.querySelectorAll(PRIVATE_CONTAINER), node => ({node, html: node.innerHTML})),
    links: Array.from(document.querySelectorAll('[href],[onclick],[action]'), node => ({
      node, attrs: Object.fromEntries(['href', 'onclick', 'action'].map(name => [name, node.getAttribute(name)]))
    }))
  };
}

function checkProtection(before, pack) {
  const diagnostics = [];
  const add = (code, message, node) => diagnostics.push({code, severity: 'error', message, selector: elementSelector(node)});
  for (const {node, parent} of before.nodes) {
    if (!node.isConnected || node.parentNode !== parent) add('dom-structure-changed', '扩展替换或移动了原界面节点。', node);
  }
  for (const item of before.controls) {
    const {node} = item;
    // For input[type=button] the displayed caption is reflected in *both*
    // value and its attribute. Require the exact, declared source/target pair.
    const caption = pack.button && node.type === 'button' && node.matches(pack.button.selector) &&
      item.value === item.valueAttribute && Object.hasOwn(pack.button.captions, item.value) &&
      node.value === pack.button.captions[item.value] && node.getAttribute('value') === node.value;
    if ((!caption && (node.value !== item.value || node.getAttribute('value') !== item.valueAttribute)) ||
        node.checked !== item.checked || node.selected !== item.selected)
      add('control-value-changed', '控件的提交值、选中状态或用户输入被改变（内容不写入报告）。', node);
  }
  for (const {node, html} of before.editable) {
    if (node.innerHTML !== html) add('private-content-changed', '玩家可编辑内容被改变（内容不写入报告）。', node);
  }
  for (const {node, attrs} of before.links) {
    if (Object.entries(attrs).some(([name, value]) => node.getAttribute(name) !== value))
      add('link-or-action-changed', '链接或事件属性被改变。', node);
  }
  return diagnostics;
}

function collectOriginal(document, window, preloaded) {
  const entries = [];
  let hidden = 0, excluded = 0;
  // Real pages often have many text nodes sharing deep ancestors and complex
  // stylesheet selectors. Recomputing those styles for every node is quadratic
  // in practice. These caches live only until this original-DOM pass finishes;
  // no visibility result is reused after extension mutations or across ticks.
  const styleCache = new WeakMap(), visibilityCache = new WeakMap();
  const hiddenElement = element => {
    if (!visibilityCache.has(element)) visibilityCache.set(element, isHidden(element, window, styleCache));
    return visibilityCache.get(element);
  };
  const roots = [document.body, document.head?.querySelector('title')].filter(Boolean);
  for (const root of roots) {
    const walker = document.createTreeWalker(root, window.NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const element = node.parentElement;
      if (!element || !normalize(node.data)) continue;
      if (element.closest(TEXT_BLOCKED)) { excluded++; continue; }
      const concealed = hiddenElement(element);
      if (concealed) { hidden++; if (!preloaded) continue; }
      if (element.closest(FORMULA_ROOTS) && !isMathLabel(element)) continue;
      // Uncompiled framework bindings are source code, not rendered UI text.
      if (/\{\{[\s\S]*\}\}/.test(node.data)) { excluded++; continue; }
      const index = Array.from(element.childNodes).filter(n => n.nodeType === 3).indexOf(node);
      entries.push({concealed, node, element, source: node.data, type: classify(element, node.data),
        selector: elementSelector(element) + '::text(' + index + ')'});
    }
  }
  for (const element of document.body.querySelectorAll('[title],[aria-label],[placeholder],[alt]')) {
    if (element.closest(PRIVATE_CONTAINER + ',[translate="no"],script,style,noscript')) { excluded++; continue; }
    if (element.matches('input[type="password"],input[type="hidden"]')) { excluded++; continue; }
    const concealed = hiddenElement(element);
    if (concealed) { hidden++; if (!preloaded) continue; }
    for (const attribute of ['title', 'aria-label', 'placeholder', 'alt']) {
      const source = element.getAttribute(attribute);
      if (normalize(source)) entries.push({concealed, node: element, element, attribute, source,
        type: classify(element, source, attribute), selector: elementSelector(element) + '@' + attribute});
    }
  }
  for (const element of document.body.querySelectorAll(FORMULA_ROOTS)) {
    if (element.parentElement?.closest(FORMULA_ROOTS) || element.closest(PRIVATE_CONTAINER + ',[translate="no"]')) continue;
    const concealed = hiddenElement(element);
    if (concealed) { hidden++; if (!preloaded) continue; }
    entries.push({concealed, node: element, element, formula: true, source: formulaText(element), type: 'formula',
      formulaBefore: formulaSignature(element), selector: elementSelector(element)});
  }
  return {entries, hidden, excluded};
}

function validateSnapshot(snapshot) {
  if (!snapshot || typeof snapshot !== 'object' || snapshot.schemaVersion !== 1)
    throw new TypeError('DOM snapshot schemaVersion must be 1');
  for (const key of ['gameId', 'pageId', 'stateId', 'url']) {
    if (typeof snapshot[key] !== 'string' || !snapshot[key]) throw new TypeError('DOM snapshot requires a nonempty ' + key);
  }
  if (typeof snapshot.html !== 'string') throw new TypeError('DOM snapshot html must be a string');
  if (!ALLOWED_KINDS.has(snapshot.evidenceKind)) throw new TypeError('Unsupported DOM snapshot evidenceKind');
  const url = new URL(snapshot.url);
  if (!['https:', 'http:'].includes(url.protocol)) throw new TypeError('DOM snapshot URL must be HTTP(S)');
}

async function auditSnapshot(snapshot) {
  validateSnapshot(snapshot);
  const page = new JSDOM(snapshot.html, {
    url: snapshot.url, runScripts: 'outside-only', pretendToBeVisual: true
  });
  const {window} = page;
  const {document} = window;
  try {
    // JSDOM completes its own document lifecycle. Original scripts stay inert.
    await settle();
    // Inspect concealed labels only in pinned source files. Never collect hidden
    // text from save-derived runtime snapshots or count it as unlocked progress.
    const preloaded = snapshot.evidenceKind === 'pinned-static';
    const {entries, hidden, excluded} = collectOriginal(document, window, preloaded);
    // No drawing surface in JSDOM. Credits drawn on a canvas stay explicitly unmeasured.
    window.HTMLCanvasElement.prototype.getContext = () => null;
    const protectedBefore = protectionSnapshot(document);
    const ext = install(page, {enabled: true});
    await settle();
    await settle();
    const status = ext.status();
    if (!status?.ready || !status.active || String(status.id) !== snapshot.gameId)
      throw new Error('Snapshot URL did not activate the expected game pack #' + snapshot.gameId);

    const diagnostics = [{code: 'layout-not-measured', severity: 'info',
      message: 'DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。'}];
    if (hidden || excluded) diagnostics.push({code: 'excluded-nodes', severity: 'info',
      message: '隐藏内容、源码、未编译模板及玩家输入不进入可见文本分母。', details: {hidden, excluded}});
    if (document.querySelector('canvas')) diagnostics.push({code: 'canvas-not-sampled', severity: 'info',
      message: '页面包含 canvas；其绘制文本未包含在本次 DOM 样本中。'});
    if (document.querySelector('iframe')) diagnostics.push({code: 'iframe-not-sampled', severity: 'info',
      message: '嵌套 iframe 必须作为单独游戏快照采样。'});
    if (visibilityFallbacks.has(window)) diagnostics.push({code: 'mathml-style-fallback', severity: 'info',
      message: 'JSDOM 不支持部分 MathML 样式计算；这些节点只检查行内样式与祖先隐藏状态。'});
    diagnostics.push(...checkProtection(protectedBefore, ext.pack));

    // Inspect opted-in non-editable buttons once, including unknown new captions.
    for (const {node, value} of protectedBefore.controls) {
      const button = ext.pack.button;
      if (button && node.type === 'button' && node.matches(button.selector) && value &&
          !node.closest(PRIVATE_CONTAINER + ',[translate="no"]')) {
        const concealed = isHidden(node, window, new WeakMap());
        if (concealed && !preloaded) continue;
        entries.push({concealed, node, element:node, attribute:'value', source:value, type:'button', selector:elementSelector(node)+'@value'});
      }
    }
    const records = [];
    for (const entry of entries) {
      if (entry.attribute === 'alt' && !ext.pack.imageLabels) continue;
      const {node, element, source, type, selector} = entry;
      const evidenceKind = entry.concealed ? 'pinned-hidden' : snapshot.evidenceKind;
      const optionLabel = !entry.attribute && ext.pack.optionLabels && element.matches(ext.pack.optionLabels) &&
        element.label === ext.pack.strings[source.trim()] && element.value === source.trim();
      const caption = snapshot.gameId === '233' && !entry.attribute && element.matches('[onclick*="textContent"]') &&
        element.dataset.gzhCaption === ext.pack.strings[source.trim()] ? element.dataset.gzhCaption : null;
      const translated = !node.isConnected ? '' : entry.formula ? formulaText(node) : entry.attribute ?
        node.getAttribute(entry.attribute) ?? '' : optionLabel ? element.label : caption || node.data;
      if (!node.isConnected) diagnostics.push({code: 'text-node-removed', severity: 'error',
        message: '原文节点在翻译后已脱离文档。', selector});
      const record = {
        id: createHash('sha256').update(JSON.stringify([snapshot.gameId, snapshot.pageId, snapshot.stateId,
          evidenceKind, type, selector, source])).digest('hex').slice(0, 24),
        gameId: snapshot.gameId, pageId: snapshot.pageId, stateId: snapshot.stateId,
        type, source, translated, selector, contextSelectors: contextSelectors(element),
        evidenceKind, sourceRefs: snapshot.sourceRefs || []
      };
      if (optionLabel) record.captionMethod = 'option.label';
      if (caption) record.captionMethod = 'data-gzh-caption';
      if (entry.attribute) record.attribute = entry.attribute;
      if (entry.formula) {
        record.formulaBefore = entry.formulaBefore;
        record.formulaAfter = node.isConnected ? formulaSignature(node) : '';
      }
      records.push(record);
    }
    return {records, diagnostics};
  } finally {
    window.close();
  }
}

module.exports = {auditSnapshot, formulaSignature, elementSelector, isHidden};
