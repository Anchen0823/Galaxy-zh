#!/usr/bin/env node
'use strict';

// Offline, deterministic execution of reviewed upstream game sources. This is
// a test DOM, not a Chrome extension installation or an end-to-end playthrough.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const {JSDOM, VirtualConsole} = require('jsdom');

const root = path.resolve(__dirname, '../..');
const manifestPath = path.join(root, 'tests/audit/pilot-sources.json');
const readManifest = () => JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const sha256 = data => crypto.createHash('sha256').update(data).digest('hex');
const settle = async w => {
  if (w.Vue) await w.Vue.nextTick();
  await new Promise(resolve => setImmediate(resolve));
};

function readSources(gameId, cacheRoot, manifest = readManifest()) {
  const game = manifest.games[gameId];
  assert.ok(game, `Unknown pilot game: ${gameId}`);
  assert.equal(game.status, 'verified', `Pilot #${gameId} blocked: ${game.reason || 'source set not verified'}`);
  const collection = require('../../tests/collection.json');
  assert.equal(game.entrySha256, collection[gameId][game.entryPoint][1], 'Existing collection pin must not drift');
  const files = new Map(), sourceRefs = [];
  for (const entry of [...game.files, ...game.vendors]) {
    assert.ok(!path.isAbsolute(entry.path) && !entry.path.split('/').includes('..'), 'Unsafe source path');
    const local = entry.path.startsWith('vendor/') ? path.join(cacheRoot, entry.path) : path.join(cacheRoot, gameId, entry.path);
    const data = fs.readFileSync(local);
    assert.equal(sha256(data), entry.sha256, `Source hash mismatch: #${gameId}/${entry.path}`);
    files.set(entry.path, data.toString('utf8'));
    sourceRefs.push({path:entry.path, url:entry.url, sha256:entry.sha256});
  }
  assert.equal(sha256(Buffer.from(files.get(game.entryPoint))), game.entrySha256, `Collection entry hash mismatch: #${gameId}`);
  return {game, files, sourceRefs};
}

async function fetchSources(cacheRoot, ids, manifest = readManifest()) {
  const queued = new Map();
  for (const id of ids) {
    const game = manifest.games[id];
    if (!game || game.status !== 'verified') continue;
    for (const entry of [...game.files, ...game.vendors]) {
      const relative = entry.path.startsWith('vendor/') ? entry.path : `${id}/${entry.path}`;
      queued.set(relative, entry);
    }
  }
  // Fetch only reviewed resources (including byte-pinned hosted files), verify
  // before writing, and never update the expected hashes automatically.
  for (const [relative, entry] of queued) {
    const target = path.join(cacheRoot, relative);
    if (fs.existsSync(target) && sha256(fs.readFileSync(target)) === entry.sha256) continue;
    const response = await fetch(entry.url, {signal:AbortSignal.timeout(30000)});
    assert.ok(response.ok, `${entry.url}: HTTP ${response.status}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    assert.equal(sha256(bytes), entry.sha256, `Downloaded source hash mismatch: ${entry.url}`);
    fs.mkdirSync(path.dirname(target), {recursive:true});
    fs.writeFileSync(target, bytes);
  }
}

function serializeSnapshot(document) {
  const copy = document.documentElement.cloneNode(true);
  for (const el of copy.querySelectorAll('script,iframe,object,embed,noscript,link')) el.remove();
  for (const el of copy.querySelectorAll('*')) {
    for (const attribute of [...el.attributes]) if (/^on/i.test(attribute.name)) el.removeAttribute(attribute.name);
    if (el.matches('textarea,[contenteditable]')) el.textContent = '';
    if (el.matches('input:not([type=button]):not([type=submit]):not([type=checkbox]):not([type=radio]):not([type=range])')) el.removeAttribute('value');
  }
  return '<!doctype html>\n' + copy.outerHTML;
}

async function openGame(gameId, cacheRoot, manifest = readManifest()) {
  const sources = readSources(gameId, cacheRoot, manifest);
  const {game, files} = sources;
  const errors = [], diagnostics = [], intervals = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', error => errors.push(error.message));
  for (const level of ['warn', 'error']) virtualConsole.on(level, (...args) => diagnostics.push(args.map(String).join(' ')));
  const dom = new JSDOM(files.get(game.entryPoint), {
    url:game.url, runScripts:'outside-only', pretendToBeVisual:true, virtualConsole
  });
  const w = dom.window, doc = w.document;
  const run = (code, filename = 'pilot-actions') => new vm.Script(code, {filename}).runInContext(dom.getInternalVMContext(), {timeout:15000});
  // Drive the original game clocks explicitly; no user save is imported.
  let now = Date.UTC(2026, 11, 21), seed = 20261221;
  const NativeDate = w.Date;
  w.Date = class extends NativeDate { constructor(...args) {super(...(args.length ? args : [now]));} static now() {return now;} };
  w.Math.random = () => {seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296;};
  w.setInterval = (callback, delay, ...args) => {intervals.push({callback, delay, args}); return intervals.length;};
  w.clearInterval = () => {};
  w.setTimeout = w.requestAnimationFrame = () => 0;
  w.clearTimeout = w.cancelAnimationFrame = () => {};
  w.scrollTo = () => {};
  w.fetch = () => {throw new Error('Network disabled inside pilot DOM');};
  w.alert = message => diagnostics.push(`alert: ${message}`);
  w.confirm = () => false;
  w.prompt = () => null;
  w.Audio = class {play() {return Promise.resolve();} pause() {}};
  const context = new Proxy({measureText:text => ({width:String(text).length * 8})}, {get:(target,key) => key in target ? target[key] : () => {}});
  w.HTMLCanvasElement.prototype.getContext = () => context;
  Object.defineProperty(w.HTMLElement.prototype, 'innerText', {
    configurable:true, get(){return this.textContent;}, set(value){this.textContent = value;}
  });
  // Keep the upstream CSS so that hidden text can be excluded during replay.
  for (const link of [...doc.querySelectorAll('link[rel=stylesheet]')]) {
    const relative = link.getAttribute('href');
    if (files.has(relative)) {
      const style = doc.createElement('style'); style.dataset.sourcePath = relative; style.textContent = files.get(relative); link.after(style);
    } else link.remove();
  }
  const execute = src => {
    const excluded = (game.excludedScripts || []).find(item => item.url === src);
    if (excluded) {diagnostics.push(`Excluded: ${src} (${excluded.reason})`);return;}
    const vendor = game.vendors.find(item => item.scriptURL === src);
    const relative = vendor ? vendor.path : src;
    assert.ok(files.has(relative), `Unpinned script: #${gameId}/${src}`);
    run(files.get(relative), relative);
    if (relative === 'js/technical/loader.js') {
      // The original loader inserts <script> elements. jsdom outside-only will
      // not fetch them; execute its declared list in original order instead.
      const paths = run('modInfo.modFiles.map(file => "js/" + file)');
      for (const file of paths) {assert.ok(files.has(file), `Missing mod file: ${file}`); run(files.get(file), file);}
    }
  };
  const scripts = [...doc.querySelectorAll('script[src]')];
  for (const deferred of [false, true]) for (const script of scripts) if (script.hasAttribute('defer') === deferred) execute(script.getAttribute('src'));
  // onload attributes are inert in outside-only; invoke the reviewed entry.
  if (gameId === '7') run('load(); if (!isDevVersion) setAutoSave(); updateSmall()');
  else if (gameId === '262') run('load()');
  else if (gameId === '19') {run('window.onload(); window.onload = null; mainLoop()');}
  await settle(w);
  assert.equal(errors.length, 0, `Upstream DOM initialization failed: ${errors.join('; ')}`);
  assert.ok(!doc.body.textContent.includes('{{format('), 'Unrendered Vue template remains');
  return {dom, w, doc, run, game, ...sources, errors, diagnostics,
    advance:async seconds => {
      now += seconds * 1000;
      if (gameId === '7') run('updateLarge(); updateSmall(); timePlayedUp()');
      else if (gameId === '19') run('mainLoop()');
      else for (const timer of intervals.filter(timer => timer.delay === 50)) timer.callback(...timer.args);
      await settle(w);
    }
  };
}

async function captureGame(gameId, cacheRoot, manifest = readManifest()) {
  const context = await openGame(gameId, cacheRoot, manifest);
  const {dom,w,doc,run,game,sourceRefs} = context;
  const snapshots = [];
  const capture = async (pageId, stateId, actions) => {
    await settle(w);
    assert.equal(context.errors.length, 0, context.errors.join('; '));
    snapshots.push({schemaVersion:1, gameId, pageId, stateId, url:game.url, evidenceKind:'runtime',
      capture:{method:gameId === '7' ? 'jsdom upstream runtime with empty localStorage; original click handlers; controlled clock' : 'jsdom upstream runtime with empty localStorage; original Vue; controlled clock',sourceSet:game.sourceSet,simulated:false,
        notes:['原作脚本原样执行；空档及正常页面导航；不是 Chrome 实机通关。','时钟固定起点 2026-12-21T00:00:00Z，随机种子 20261221；timer/音频/画布仅桩化。',...actions],diagnostics:[...new Set(context.diagnostics)]},
      html:serializeSnapshot(doc), sourceRefs, unknownStates:game.unknownStates});
  };
  try {
    if (gameId === '7') {
      await capture('gold','fresh',['原版空档，执行初始化及界面刷新。']);
      run('for (let i = 0; i < 20; i++) produceGold(); buyMiner(); updateSmall()');
      assert.ok(run('game.miners.eq(1)'), 'First miner was not hired');
      await capture('gold','first-miner',['挖矿 20 次，雇用一名矿工。']);
      run('for (let i = 0; i < 200; i++) produceGold(); unlockDragon(); updateSmall()');
      await context.advance(0.5);
      assert.ok(run('game.gold.isFinite() && game.fire.isFinite()'), 'Invalid production tick');
      assert.equal(doc.getElementById('unlockDragonButton').style.display, 'none');
      await capture('dragon','young-dragon',['继续挖矿 200 次，通过原作按钮处理函数解锁幼龙，推进 500 毫秒并刷新产量。']);
      for (const [i,page] of ['resources','settings','achievements','credits'].entries()) {
        run('changeTab(' + (i+1) + ')');
        await capture(page,'young-dragon',['幼龙阶段，调用原作 changeTab(' + (i+1) + ')。']);
      }
    } else if (gameId === '19') {
      await capture('generation','fresh', ['空档首屏，运行一个原作 mainLoop。']);
      run('for (let i=0; i<25; i++) clickButton()'); await context.advance(1);
      await capture('generation','after-25-clicks', ['调用原作点击处理器 25 次；前进 1 秒。']);
      run('tab("options")'); await capture('options','fresh-progress', ['调用原作 tab("options")。']);
      run('tab("stats")'); await capture('statistics','fresh-progress', ['调用原作 tab("stats")，不解锁后期统计分支。']);
      run('tab("tbook")'); await settle(w);
      // Expand only chapters whose ordinary fresh-save condition permits them.
      run('for (let i=1; i<tmp.textbook.names.length; i++) if(tbookConditions(i,1)) Vue.set(tmp.textbook.expands,i,true)');
      await capture('textbook','unlocked-chapters-expanded', ['通过原作 tbookConditions 只展开空档已解锁章节。']);
    } else if (gameId === '262') {
      await capture('tree','fresh', ['空档首屏，运行原作 load()。']);
      run('showTab("basic")'); await capture('basic-points','fresh', ['打开原作初始已解锁 basic 层。']);
      await context.advance(1); await capture('basic-points','after-1-second', ['运行原作 50ms 主计时器一次，以 1 秒作为原作 diff。']);
      run('showTab("options-tab")'); await capture('options','fresh-progress', ['调用原作 showTab("options-tab")。']);
      run('showTab("info-tab")'); await capture('information','fresh-progress', ['调用原作 showTab("info-tab")。']);
      run('showTab("changelog-tab")'); await capture('changelog','fresh-progress', ['原作版本信息入口；包含静态历史内容，不代表解锁后期。']);
    }
    return snapshots;
  } finally {dom.window.close();}
}

function writeLock(directory, lockFile) {
  const files = fs.readdirSync(directory).filter(file => file.endsWith('.json')).sort().map(file => ({path:file,sha256:sha256(fs.readFileSync(path.join(directory,file)))}));
  fs.writeFileSync(lockFile, JSON.stringify({schemaVersion:1,files},null,2)+'\n');
  return files;
}

async function main(argv = process.argv.slice(2)) {
  const args = {cache:path.join(root,'.cache/l10n-upstream'),out:path.join(root,'tests/audit/snapshots'),games:['7','262','19']};
  for (let i=0; i<argv.length; i++) {
    if (argv[i] === '--fetch') args.fetch=true;
    else if (argv[i] === '--lock') args.lock=argv[++i];
    else if (['--cache','--out','--games'].includes(argv[i])) {const key=argv[i].slice(2),value=argv[++i]; assert.ok(value,`Missing ${key}`);args[key]=key==='games'?value.split(','):value;}
    else throw new Error(`Unknown argument: ${argv[i]}`);
  }
  const manifest = readManifest(), statuses=[];
  if (args.fetch) await fetchSources(args.cache,args.games,manifest);
  fs.mkdirSync(args.out,{recursive:true});
  for (const id of args.games) {
    assert.ok(manifest.games[id],`Unknown pilot: ${id}`);
    if (manifest.games[id].status!=='verified') {statuses.push({gameId:id,status:'blocked',reason:manifest.games[id].reason});continue;}
    const snapshots = await captureGame(id,args.cache,manifest);
    for (const snapshot of snapshots) fs.writeFileSync(path.join(args.out,`${id}-${snapshot.pageId}-${snapshot.stateId}.json`),JSON.stringify(snapshot,null,2)+'\n');
    statuses.push({gameId:id,status:'captured',snapshots:snapshots.length});
  }
  if (args.lock) writeLock(args.out,args.lock);
  console.log(JSON.stringify({schemaVersion:1,sourceManifest:'tests/audit/pilot-sources.json',statuses},null,2));
}
module.exports = {readManifest,readSources,fetchSources,serializeSnapshot,openGame,captureGame,writeLock,sha256,main};
if (require.main === module) main().catch(error => {console.error(error.stack);process.exitCode=1;});
