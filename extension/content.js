// One observer per matched game frame. No page variables, save keys or HTML rewrites.
(() => {
  'use strict';
  const pack = galaxyZh;
  if (!pack.accepts(location)) return;
  const key = 'glossary:' + pack.id;
  const pairs = new WeakMap();
  const pending = new Set();
  const blocked = 'script,style,noscript,textarea,input,code,pre,[contenteditable],[translate="no"]';
  const root = document.documentElement;
  let glossary = {}, active = false, ready = false;
  let settingsVersion = 0;
  const observer = new MutationObserver(batch => {
    const changed = new Set();
    for (const change of batch) {
      if (change.type === 'characterData') changed.add(change.target);
      else for (const node of change.addedNodes) collect(node, changed);
    }
    for (const node of changed) {
      if (node.isConnected) apply(node);
    }
  });

  function collect(node, into) {
    if (node.nodeType === Node.TEXT_NODE) into.add(node);
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (pack.button) {
      if (node.matches(pack.button.selector)) into.add(node);
      for (const button of node.querySelectorAll(pack.button.selector)) into.add(button);
    }
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) into.add(walker.currentNode);
  }
  function apply(node) {
    if (node.nodeType === Node.ELEMENT_NODE) {
      // A game may opt in a specific non-editable input button by selector.
      const caption = pack.button;
      if (node.value === caption.raw && !node.closest('[translate="no"],[contenteditable]')) {
        pairs.set(node, caption);
        node.value = caption.zh;
      }
      return;
    }
    const parent = node.parentElement;
    const raw = node.data;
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
    const nodes = new Set();
    collect(document.body, nodes);
    const title = document.querySelector('title');
    if (title) collect(title, nodes);
    for (const node of nodes) {
      const original = pairs.get(node);
      if (!original) continue;
      const field = node.nodeType === Node.TEXT_NODE ? 'data' : 'value';
      if (node[field] === original.zh) node[field] = original.raw;
      pairs.delete(node);
    }
    if (pack.hint) {
      const {selector,raw,zh} = pack.hint;
      const input = document.querySelector(selector);
      if (input?.placeholder === (active ? raw : zh)) input.placeholder = active ? zh : raw;
    }
    if (!active) {
      delete root.dataset.galaxyZh;
      return;
    }
    root.dataset.galaxyZh = pack.id;
    for (const text of pending) if (Object.hasOwn(glossary,text)) pending.delete(text);
    for (const node of nodes) apply(node);
    const options = {childList:true, characterData:true, subtree:true};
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
