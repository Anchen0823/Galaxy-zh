const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const extension = path.resolve(__dirname, '../extension');
const manifest = require('../extension/manifest.json');
const read = file => fs.readFileSync(path.join(extension, file), 'utf8');
const settle = () => new Promise(resolve => setImmediate(resolve));

function install(page, initial = {}) {
  const w = page.window;
  const dialogs = [];
  const state = {...initial};
  let change, message;
  const chrome = {
    storage: {
      local: {
        async get(keys) { return Object.fromEntries(keys.map(k => [k, state[k]])); },
        async set(patch) {
          Object.assign(state, patch);
          change(Object.fromEntries(Object.entries(patch).map(([k,v]) => [k,{newValue:v}])), 'local');
          await settle();
        }
      },
      onChanged: { addListener(fn) { change = fn; } }
    },
    runtime: { id:'test', onMessage: {addListener(fn) { message = fn; } } }
  };
  const isolated = vm.createContext({
    document:w.document, window:w, Node:w.Node, location:w.location, NodeFilter:w.NodeFilter,
    MutationObserver:w.MutationObserver, chrome, setTimeout, console
  });
  for (const method of ['alert','prompt','confirm']) {
    w[method] = (...args) => { dialogs.push([method, ...args]); return method === 'prompt' ? null : false; };
  }
  for (const group of manifest.content_scripts) {
    if (!group.matches.some(glob => glob.endsWith('*') && w.location.href.startsWith(glob.slice(0,-1)))) continue;
    const world = group.world === 'MAIN' ? page.getInternalVMContext() : isolated;
    for (const file of group.js) new vm.Script(read(file), {filename:file}).runInContext(world);
  }
  return {
    dialogs, chrome, state,
    pack:vm.runInContext('galaxyZh', isolated),
    status() {
      let reply;
      message?.({type:'galaxy-zh/status'}, {id:'test'}, v => { reply=v; });
      return reply;
    },
    toggle: enabled => chrome.storage.local.set({enabled})
  };
}
module.exports = {install, read, manifest, settle, extension};
