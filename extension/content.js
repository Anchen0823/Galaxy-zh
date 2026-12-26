// One observer per matched game frame. No page variables, save keys or HTML rewrites.
(() => {
  'use strict';
  const pack = galaxyZh;
  if (!pack.accepts(location)) return;
  const key = 'glossary:' + pack.id;
  const pairs = new WeakMap();
  const optionLabels = new WeakMap();
  const labels = new WeakMap();
  const attributes = ['aria-label','title','placeholder'];
  if (pack.imageLabels) attributes.push('alt');
  const withLabel = attributes.map(name=>'['+name+']').join(',');
  const pending = new Set();
  const blocked = 'script,style,noscript,textarea,input,code,pre,[contenteditable],[translate="no"]';
  const root = document.documentElement;
  let glossary = {}, active = false, ready = false;
  let settingsVersion = 0;
  const observer = new MutationObserver(batch => {
    const changed = new Set();
    for (const change of batch) {
      if (change.type === 'attributes' || change.type === 'characterData') changed.add(change.target);
      else for (const node of change.addedNodes) collect(node, changed);
    }
    for (const node of changed) {
      if (node.isConnected) apply(node);
    }
  });

  function collect(node, into) {
    if (node.nodeType === Node.TEXT_NODE) into.add(node);
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (pack.attribute) {
      if (node.matches(withLabel)) into.add(node);
      for (const el of node.querySelectorAll(withLabel)) into.add(el);
    }
    if (pack.button) {
      if (node.matches(pack.button.selector)) into.add(node);
      for (const button of node.querySelectorAll(pack.button.selector)) into.add(button);
    }
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) into.add(walker.currentNode);
  }
  // Only explicitly supported interface labels. Never read user input values.
  function labelElement(node, restore = false) {
    const state = labels.get(node) || {};
    for (const name of attributes) {
      const raw = node.getAttribute(name);
      if (state[name]?.zh === raw) {
        if (restore) node.setAttribute(name, state[name].raw);
        continue;
      }
      delete state[name];
      if (restore || !raw || node.closest('[translate="no"],[contenteditable]')) continue;
      const zh = pack.attribute(raw);
      if (zh && zh !== raw) {
        state[name] = {raw,zh};
        node.setAttribute(name,zh);
      }
    }
    if (restore) labels.delete(node);
    else labels.set(node,state);
  }
  function apply(node) {
    if (node.nodeType === Node.ELEMENT_NODE) {
      if (pack.attribute) labelElement(node);
      // A game may opt in a specific non-editable input button by selector.
      const caption = pack.button;
      if (caption && node.matches(caption.selector) && node.type === 'button' &&
          !node.closest('[translate="no"],[contenteditable]')) {
        const raw = node.value;
        if (pairs.get(node)?.zh === raw) return;
        pairs.delete(node);
        if (!Object.hasOwn(caption.captions, raw)) return;
        const zh = caption.captions[raw];
        pairs.set(node, {raw, zh});
        node.value = zh;
      }
      return;
    }
    const parent = node.parentElement;
    const raw = node.data;
    if (pack.optionLabels && parent?.matches(pack.optionLabels) && !parent.closest(blocked)) {
      const previous = optionLabels.get(parent);
      // Never replace a separate label supplied by the game.
      if (parent.hasAttribute('label') && previous !== parent.label) return;
      const zh = pack.strings[raw.trim()];
      if (zh && zh !== raw.trim()) {
        parent.label = zh;
        optionLabels.set(parent, zh);
      } else if (previous) {
        parent.removeAttribute('label');
        optionLabels.delete(parent);
      }
      return;
    }
    // These controls pass their literal English text to the game on click.
    if (pack.id==='233' && parent?.matches('[onclick*="textContent"]')) {
      const caption=pack.strings[raw.trim()];
      if (caption && caption!==raw.trim()) parent.dataset.gzhCaption=caption;
      else delete parent.dataset.gzhCaption;
      return;
    }
    if (!parent || pairs.get(node)?.zh === raw) return;
    // Vue can reuse a text node for a different value. Forget its previous source first.
    pairs.delete(node);
    if ((!/[a-zA-Z,]/.test(raw) && raw.trim() !== '.') || parent.closest(blocked) || /\{\{/.test(raw)) return;
    // A translated option label must never become its submitted value.
    if (parent.closest('select') && !(pack.options && parent.matches(pack.options))) return;
    const text = pack.normalize(raw);
    let zh = pack.translate(raw, parent);
    if (zh === raw && pack.canSuggest(text)) {
      if (Object.hasOwn(glossary, text) && typeof glossary[text] === 'string' && glossary[text])
        zh = raw.replace(raw.trim(), () => glossary[text]);
      else if (pending.size < 150) pending.add(text);
    }
    if (zh === raw) return;
    pairs.set(node, {raw, zh});
    node.data = zh;
  }

  function refresh() {
    if (!ready) return;
    observer.disconnect();
    if (pack.optionLabels) for (const option of document.querySelectorAll(pack.optionLabels)) {
      if (optionLabels.get(option) === option.label) option.removeAttribute('label');
      optionLabels.delete(option);
    }
    const nodes = new Set();
    collect(document.body, nodes);
    const title = document.querySelector('title');
    if (title) collect(title, nodes);
    for (const node of nodes) {
      if (pack.attribute && node.nodeType === Node.ELEMENT_NODE) labelElement(node,true);
      const original = pairs.get(node);
      if (!original) continue;
      const field = node.nodeType === Node.TEXT_NODE ? 'data' : 'value';
      if (field === 'value' && node.type !== 'button') { pairs.delete(node); continue; }
      if (node[field] === original.zh) node[field] = original.raw;
      pairs.delete(node);
    }
    if (pack.hint) {
      const {selector,raw,zh} = pack.hint;
      const input = document.querySelector(selector);
      if (input?.placeholder === (active ? raw : zh)) input.placeholder = active ? zh : raw;
    }
    if (!active) {
      if (pack.id==='233') for (const el of document.querySelectorAll('[data-gzh-caption]')) delete el.dataset.gzhCaption;
      delete root.dataset.galaxyZh;
      return;
    }
    root.dataset.galaxyZh = pack.id;
    for (const text of pending) if (Object.hasOwn(glossary,text)) pending.delete(text);
    for (const node of nodes) apply(node);
    const options = {childList:true, characterData:true, subtree:true};
    if (pack.attribute || pack.button) {
      options.attributeFilter = [...(pack.attribute ? attributes : []), ...(pack.button ? ['value'] : [])];
    }
    observer.observe(document.body, options);
    if (title) observer.observe(title, options);
  }

  async function readSettings() {
    const revision = ++settingsVersion;
    const settings = await chrome.storage.local.get(['enabled',key]);
    if (revision !== settingsVersion) return;
    active = settings.enabled !== false;
    glossary = settings[key] || {};
    refresh();
  }
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && (changes.enabled || changes[key])) readSettings();
  });
  chrome.runtime.onMessage.addListener((message, sender, reply) => {
    if (sender.id !== chrome.runtime.id || message?.type !== 'galaxy-zh/status') return;
    reply({id:pack.id, ready, active, pending:[...pending]});
  });

  function mount() {
    // The original in-DOM Vue template must be compiled before translating its text.
    ready = true;
    readSettings();
  }
  if (document.readyState === 'complete') mount();
  else window.addEventListener('load', () => setTimeout(mount, 0), {once:true});
})();
