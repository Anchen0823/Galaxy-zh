// Optional integration tests. No upstream game code ships with the extension.
// Run with a directory containing the numbered subdirectories from originals.json
// or omit it to download the pinned files. Fail closed if an upstream file changes.
const {JSDOM} = require('jsdom');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const pins = require('./originals.json');
const {install, settle} = require('./harness.cjs');

async function sources(id) {
  const files = {};
  const queue = Object.entries(pins[id]);
  async function get([name,[url, hash]]) {
    let buf;
    if (process.argv[2]) buf = fs.readFileSync(path.join(process.argv[2], id, name));
    else {
      const res = await fetch(url,{signal:AbortSignal.timeout(30000)});
      assert.ok(res.ok, url + ' HTTP ' + res.status);
      buf = Buffer.from(await res.arrayBuffer());
    }
    assert.equal(crypto.createHash('sha256').update(buf).digest('hex'),hash,url);
    files[name]=buf.toString();
  }
  while (queue.length) await Promise.all(queue.splice(0,4).map(get));
  return files;
}

async function scenario(id, exercise) {
  const files = await sources(id);
  const page = new JSDOM(files['index.html'], {
    url:pins[id]['index.html'][0],runScripts:'outside-only', pretendToBeVisual:true
  });
  const w = page.window, doc = w.document, errors = [], canvasText = [];
  const run = (code,name='state') => new vm.Script(code,{filename:name}).runInContext(page.getInternalVMContext());
  const ctx = {fillText(s,x,y){canvasText.push([s,x,y]);},fillRect(){}};
  w.HTMLCanvasElement.prototype.getContext = () => ctx;
  w.addEventListener('error', e => errors.push(e.message));
  w.setInterval = w.requestAnimationFrame = () => 0;
  try {
    if (id !== '552') for (const tag of doc.querySelectorAll('script[src]')) {
      const src = tag.getAttribute('src');
      const file = src.includes('jquery') ? 'jquery' : src.split('/').pop().split('?')[0];
      if (src.includes('unpkg.com')) {
        run(fs.readFileSync(require.resolve('vue/dist/vue.min.js'),'utf8'),'vue');
        w.Vue.config.errorHandler = e => errors.push(e.message);
      } else run(files[file], file);
    }
    if (id === '23') run('load()');
    await settle();
    const ext = install(page);
    await settle();
    assert.equal(ext.status()?.id,id);
    const unknown = new Set();
    let states = 0, checked = 0;
    async function inspect(root=doc) {
      await settle();
      states++;
      const tree = doc.createTreeWalker(root, w.NodeFilter.SHOW_TEXT);
      const visible = new Map();
      while (tree.nextNode()) visible.set(tree.currentNode,tree.currentNode.data);
      await ext.toggle(false);
      tree.currentNode = root;
      while (tree.nextNode()) {
        const node = tree.currentNode;
        const original = ext.pack.normalize(node.data);
        const text = ext.pack.normalize(visible.get(node));
        if (node.parentElement.closest('style,script,noscript') || !/[a-z]/i.test(original)) continue;
        checked++;
        if (/[\u4e00-\u9fff]/.test(text)) continue;
        // Single resource symbols, movement keys and formatted amounts remain unchanged.
        if (id === '23' && /^(?:[A-H]|SP|[-+.=*,()\d eE]+(?: [A-D])?)$/.test(text)) continue;
        if (id === '44' && /^[wasdex]$/i.test(text)) continue;
        if (id === '552' && node.parentElement.closest('.dialog-title > div > h3')) continue;
        unknown.add(text);
      }
      await ext.toggle(true);
      for (const [node,translation] of visible) assert.equal(node.data,translation);
    }
    const note = await exercise({page,run,w,doc,files,ext,canvasText,inspect});
    assert.deepEqual(errors,[]);
    assert.deepEqual([...unknown],[],id + ' untranslated: ' + JSON.stringify([...unknown]));
    console.log('#'+id,{states,checked,...note});
  } finally {w.close();}
}

async function arrayGame({doc,run,ext,inspect}) {
  await inspect();
  assert.equal(doc.title,'数组游戏');
  run('game.array[0]=new Decimal(100); buyGenerator(1,1); updateVisuals()');
  await inspect();
  assert.equal(doc.querySelector('.AGeneratorBought').textContent,'1');
  run('game.unlocks=3; game.separatorUnlocks=1; game.CMilestonesReached=14; game.DMilestonesReached=16;' +
    'game.BUpgradesBought[2]=new Decimal(1); game.separatorUpgradesBought[4]=new Decimal(1);' +
    'game.challengesBeaten.fill(6); game.separatorBoosts[0]=new Decimal(1234);' +
    'game.array[0]=new Decimal("1e830"); game.timeOfLastUpdate=Date.now()-23582000; updateVariables()');
  for (let i=0;i<7;i++) {
    run('changeTab('+i+'); updateVisuals()');
    await inspect();
  }
  for (const k of ['B','C','D']) assert.match(doc.getElementById(k+'PerSecond').textContent,/每秒获得/);
  assert.match(doc.getElementById('separatorsPerSecond').textContent,/分隔符/);
  assert.match(doc.getElementById('welcomeBackTime').textContent,/6小时/);
  run('changeNotation(); changeFont(); toggleConfirmation(1); changeTitle()');
  await inspect();
  assert.match(doc.title,/游戏/);
  const before = run('JSON.stringify(game)');
  run('hardReset()');
  assert.match(ext.dialogs.at(-1)[1],/失去全部进度/);
  await ext.toggle(false);
  assert.match(doc.querySelector('#BPerSecond').textContent,/B per second/);
  assert.match(doc.title,/ Game$/);
  await ext.toggle(true);
  assert.equal(run('JSON.stringify(game)'),before);
  return {tabs:7};
}

async function cleansed({doc,w,run,ext,canvasText,inspect}) {
  await inspect();
  assert.match(doc.querySelector('#app').textContent,/碎片/);
  // Aim a collision at each type of tile in the live map.
  const tiles = run('Object.keys(allBlockData)');
  for (const tile of tiles) {
    run('(()=>{const c='+JSON.stringify(tile)+'; const y=game.map.findIndex(row=>row.includes(c));' +
      'if(y<0) canMoveTo(-1,-1); else canMoveTo(game.map[y].indexOf(c),y); app.$forceUpdate()})()');
    await inspect();
    assert.match(doc.querySelector('#app p').textContent,/水晶|黑暗|屏障/);
  }
  run('game.shards=1e12; openUI("shop")');
  await inspect();
  doc.querySelector('#shop td button').click();
  assert.ok(run('game.upgs[11]'));
  run('for (const k of [12,13,21,22,23,31,32,33]) buyUpgrade(k); app.$forceUpdate()');
  await inspect();
  assert.equal(doc.querySelectorAll('#shop td button').length,9);
  run('openUI("auto")');
  for (const speed of [0,50,-1]) {
    run('game.autoSpeed='+speed);
    await inspect();
  }
  run('openUI("luck");game.luckTokens=3');
  await inspect();
  run('openUI("options")');
  await inspect();
  assert.equal(doc.querySelector('#hardreset').value,'清空存档');
  const before = run('JSON.stringify(game)');
  await ext.toggle(false);
  assert.equal(doc.querySelector('#hardreset').value,'Hard Reset');
  await ext.toggle(true);
  assert.equal(run('JSON.stringify(game)'),before);
  run('hardReset();buffReset();tryEndgame()');
  assert.deepEqual(ext.dialogs.map(row=>row[0]),['confirm','confirm','alert']);
  assert.ok(ext.dialogs.every(row=>/[\u4e00-\u9fff]/.test(row[1])));
  run('isEnd=true;app.isEnd=true;playerCoord=[10,6];canvasSize=[22,16];nextFrame(1)');
  const cells = canvasText.map(([s])=>s);
  for (const ch of '净化收益翻倍清空存档✔✘@') assert.ok(cells.includes(ch),ch);
  assert.ok(run('endMap[9].join("").includes("Replay")'));
  await ext.toggle(false);
  canvasText.length=0;
  run('nextFrame(2)');
  assert.ok(canvasText.some(([c])=>c==='R'));
  assert.ok(!canvasText.some(([c])=>c==='净'));
  return {tiles:tiles.length,shop:9};
}
// Read only the presentation and research modules from the pinned Webpack
// development build. Stub sound, graphics, panning and clock dependencies.
function digModules(bundle, run) {
  const source = new Map(), loaded = new Map();
  for (const [,encoded] of bundle.matchAll(/^eval\((".+")\);/gm)) {
    const code = JSON.parse(encoded);
    const name = code.match(/sourceURL=webpack:\/\/planeteater\/(\.\/src\/[a-z_/.]+\.js)\?$/)?.[1];
    if (name) source.set(name,code);
  }
  const include = name => {
    if (loaded.has(name)) return loaded.get(name);
    if (name.endsWith('.css') || /\/(?:pan_zoom_wrapper|upgrade_lines|vector)\.js$/.test(name)) return {};
    if (name.endsWith('/audio.js')) return {default:{instance:{play(){}}}};
    assert.ok(source.has(name), name);
    const exported = {};
    loaded.set(name,exported);
    const load = run('(function(__webpack_exports__,__webpack_require__){\n'+source.get(name)+'\n})',name);
    load(exported,include);
    return exported;
  };
  include.r = () => {};
  include.d = (obj,defs) => {
    for (const [name,get] of Object.entries(defs)) Object.defineProperty(obj,name,{get});
  };
  return name => include('./src/'+name+'.js').default;
}

async function dig({run,w,doc,files,ext,inspect}) {
  await inspect();
  const take = digModules(files['bundle.js'],run);
  const Upgrades=take('upgrades'), UpgradesUi=take('upgrades_ui');
  const tree = new Upgrades();
  const before = JSON.stringify(tree);
  const grid = doc.querySelector('#upgrades');
  const ui = Object.assign(Object.create(UpgradesUi.prototype), {
    buttonMap:new Map(), rowTrackMap:new Map(), getGridDiv:()=>grid, upgradeListener:()=>{}
  });
  for (const upgrade of tree.upgradeTree.values()) ui.createUpgradeButton(upgrade,0);
  doc.getElementById('egg-legend-title').textContent='Egg';
  await inspect();
  assert.equal(doc.querySelectorAll('.upgrade').length,53);
  for (const el of doc.querySelectorAll('.upgrade-title strong,.upgrade-desc,.upgrade-details li'))
    assert.match(el.textContent,/[\u4e00-\u9fff]/);
  assert.equal(JSON.stringify(tree),before);
  await ext.toggle(false);
  for (const [id,up] of tree.upgradeTree)
    assert.equal(doc.getElementById(id).querySelector('strong').textContent,up.title);
  await ext.toggle(true);

  w.GAME_SPEED=1; w.SETTINGS={censor:true,dialogDurationModifier:1};
  w.setTimeout=fn=>{fn();return 0;};
  run('Math.random=()=>0.25');
  const story=take('story').instance, dialogs=take('dialogs');
  dialogs.sPaused=true;
  // Trigger nested dialog callbacks independently of the visual timers.
  dialogs.onDialogDismissed=()=>{};
  let lines=0;
  const render = async () => {
    while (dialogs.sDialogQueue.length) {
      const dialog = dialogs.sDialogQueue.shift();
      dialog.container.append(dialog.dialogRoot);
      await inspect(dialog.dialogRoot);
      assert.match(dialog.title.textContent,/[\u4e00-\u9fff]/);
      const translated = dialog.message.textContent;
      assert.match(translated,/[\u4e00-\u9fff]/);
      await ext.toggle(false);
      assert.doesNotMatch(dialog.message.textContent,/[\u4e00-\u9fff]/);
      await ext.toggle(true);
      assert.equal(dialog.message.textContent,translated);
      dialog.shownCallback(dialog);
      dialog.dismissCallback();
      dialog.dialogRoot.remove();
      lines++;
    }
  };
  for (const name of [
    'showIntro',...Array(4).fill('maybeForemansSonDead'),'maybeIntroduceResearch','maybeFirstPlanet1',
    'maybeFirstPlanet2','maybeFirstDiamond','onSwissPlanet','maybeSwissPlanet1','onSpikyPlanet',
    'maybeDeathOfForeman','onMagicRevealed','onMagicDiscovered','onReligionUnlocked','onEggPlanet',
    'maybeEggPlanet1','maybeEggPlanet2','maybeEggPlanet3','maybeEggPlanet4','maybeEggReveal1',
    'maybeEggReveal2','onSerpentUnlocked','maybeEggPlanet5','onSerpent','maybeSerpent1','maybeSerpent2','maybeSerpent3'
  ]) {
    const first = name.includes('EggReveal') ? 1 : name==='onMagicDiscovered' ? ()=>{} : 0;
    story[name](first,()=>{});
    await render();
  }
  for (const won of [true,false]) {
    story.onGameOver(won,()=>{});
    story.thanks({runtimeAsHMS:won?'2h 3m 4s':'5s',clickCount:731,digCount:9817,deathCount:176}, won?85:-15);
    await render();
  }
  assert.ok(lines>=40);
  return {research:tree.upgradeTree.size,dialogs:lines};
}

(async()=>{
  for (const [id,test] of [['23',arrayGame],['44',cleansed],['552',dig]]) {
    try { await scenario(id,test); }
    catch (error) { console.error('#'+id,error); process.exitCode=1; }
  }
})();
