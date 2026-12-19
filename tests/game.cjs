// Exercise the original Vue render functions against synthetic state in an
// in-memory document. Never import a player's browser profile or save.
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const {JSDOM} = require('jsdom');
const {install, settle} = require('./harness.cjs');
const pin = require('./pin.json');
const ids = 'm t s y c l o st li w cu j sled g le toy e r'.split(' ');

async function sources() {
  const result = {};
  const files = Object.entries(pin.sha256);
  async function fetchFile([name, digest]) {
    let data;
    if (process.argv[2]) data = fs.readFileSync(path.join(process.argv[2], name));
    else {
      const base = 'https://raw.githubusercontent.com/theothertallguy/The-Christmas-Tree/';
      const response = await fetch(base + pin.commit + '/' + name, {signal:AbortSignal.timeout(30000)});
      assert.ok(response.ok, name + ' HTTP ' + response.status);
      data = Buffer.from(await response.arrayBuffer());
    }
    assert.equal(crypto.createHash('sha256').update(data).digest('hex'), digest, name);
    result[name] = data.toString();
  }
  while (files.length) await Promise.all(files.splice(0,4).map(fetchFile));
  return result;
}
async function test() {
  const files = await sources();
  const page = new JSDOM(files['index.html'], {
    runScripts:'outside-only', pretendToBeVisual:true,
    url:'https://theothertallguy.github.io/The-Christmas-Tree/'
  });
  const w = page.window, doc = w.document;
  try {
    w.setInterval = () => 0;
    w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => {}});
    const run = (s, filename='scenario') => new vm.Script(s, {filename}).runInContext(page.getInternalVMContext());
    for (const tag of doc.querySelectorAll('script[src]')) {
      const src = tag.getAttribute('src');
      if (src.includes('unpkg.com')) run(fs.readFileSync(require.resolve('vue/dist/vue.min.js'),'utf8'),'vue');
      else if (!src.endsWith('/loader.js')) run(files[src], src);
    }
    // The upstream loader appends these two scripts asynchronously.
    for (const src of ['js/layers.js','js/tree.js']) run(files[src], src);
    // Fix the random stream for reproducible cookie boards and sled events.
    run('let fixtureSeed=42; Math.random=()=>((fixtureSeed=Math.imul(1664525,fixtureSeed)+1013904223>>>0)/4294967296)');
    const errors = [];
    w.Vue.config.errorHandler = e => errors.push(e.message);
    run('load()');
    await w.Vue.nextTick();
    await settle();
    const ext = install(page);
    await settle();
    const english = new Set(), missed = new Set();
    let count = 0, nodes = 0;
    function texts() {
      const walker = doc.createTreeWalker(doc.body, w.NodeFilter.SHOW_TEXT);
      const list = [doc.title];
      while (walker.nextNode()) if (walker.currentNode.data.trim()) list.push(walker.currentNode.data);
      return list;
    }
    async function verify(label) {
      await w.Vue.nextTick();
      await settle();
      const localized = texts();
      const before = run('JSON.stringify(player)');
      await ext.toggle(false);
      const original = texts();
      assert.equal(original.length, localized.length, label + ' changed document structure');
      for (let i = 0; i < original.length; i++) {
        const s = ext.pack.normalize(original[i]);
        if (!/[A-Za-z]{2}/.test(s) && !/^[A-Z]$/.test(s)) continue;
        english.add(s);
        nodes++;
        if (s === ext.pack.normalize(localized[i]) && !/^(?:Infinity|NaN)$/.test(s)) missed.add(label + ' / ' + s);
        const residue = localized[i].replace(/(姓氏|名字) [A-Z]{1,3}–[A-Z]{1,3}/g, '').replace(/名字 ≥ JUA/g, '').replace(/Base64|theothertallguy|Acamaeda|FlamemasterNXF|Jacorb|Aarex|Discord|Shift|LED|Christmas|XX|Arya Conrad|NaN|Infinity/g, '');
        if (/[a-zA-Z]{2,}/.test(residue)) missed.add(label + ' / ' + residue);
      }
      await ext.toggle(true);
      assert.deepEqual(texts(), localized, label + ' failed round trip');
      assert.equal(run('JSON.stringify(player)'), before, label + ' touched the save');
      count++;
    }
    async function show(layer, subtab='') {
      const l = JSON.stringify(layer);
      run('player.tab=' + l);
      if (subtab) run('player.subtabs[player.tab].mainTabs=' + JSON.stringify(subtab));
      run('updateTemp();updateTemp();updateTabFormats()');
      await verify(layer + ' ' + subtab);
    }
    async function survey() {
      for (const layer of [...ids,'options-tab','info-tab','changelog-tab']) {
        const tabs = run('Object.keys(layers[' + JSON.stringify(layer) + '].tabFormat||{}).filter(x => /^[a-z]/i.test(x))');
        for (const tab of tabs.length ? tabs : ['']) await show(layer,tab);
      }
    }

    await show('none');
    assert.equal(doc.querySelector('#m .nodeLabel').textContent, '魔法');
    assert.ok(doc.body.textContent.includes('第 18 天目标'));
    doc.querySelector('#m').click();
    await verify('click node');
    assert.equal(run('player.tab'), 'm');
    doc.querySelector('button.reset').click();
    run('updateTemp();updateTabFormats()');
    await verify('reset');
    assert.equal(run('player.m.points.toString()'), '1');
    doc.querySelector('#upgrade-m-11').click();
    run('updateTemp();updateTabFormats()');
    await verify('buy upgrade');
    assert.ok(run("hasUpgrade('m',11)"));
    assert.equal(run('getModID()'), 'The-Christmas-Tree-theothertallguy');
    await survey();
    run('testLayerIds = ' + JSON.stringify(ids));
    run('(' + unlock.toString() + ')()');
    await survey();
    for (let course=0;course<4;course++) {
      for (let pair=0;pair<5;pair++) {
        run('player.sled.currentEvents=new Decimal(' + [0,5,10,20][course] + ');' +
          'player.sled.safeEvent=EVENT_POOLS['+course+'][0]['+pair+'];'+
          'player.sled.dangerousEvent=EVENT_POOLS['+course+'][1]['+pair+']');
        await show('sled','Hometown');
      }
    }
    // Check every active research title, including one with a repeatable level.
    for (const id of run('Object.keys(elfResearches)')) {
      run('player.e.activeResearch=' + id + ';player.e.research[' + id + '].completed=false');
      await show('e');
      run('player.e.research['+ id +'].completed=true');
    }
    run("player.sled.inRun=false; player.sled.hasRun=true; player.sled.lastResult='Wiped out!'; player.sled.endless=true; player.st.shoppingMode=false; player.j.selection=1; player.j.offers=[21,22,23]; player.c.activeChallenge=12; player.le.wrongSort[31]=Date.now()+1e6");
    for (const l of ['sled','st','j','s','le']) await show(l,l==='sled'?'Hometown':'');
    run('player.c.activeChallenge=11'); await show('s');
    run('player.c.activeChallenge=21'); await show('m');
    run('player.g.compact=true;player.g.blastCharge=40;player.g.sweepCharge=60;player.g.armed="blast"');
    await show('g');
    run("player.g.compact=false;player.g.armed=null;player.g.blastCharge=90;player.g.sweepCharge=90");
    await show('g');
    run("player.j.buyMax=true; player.j.selection=2;player.j.offers=[31,32,33]");
    await show('j');
    run("player.j.buyMax=false;player.j.selection=0;player.sled.lastResult='You made it to the bottom!'");
    await show('sled','Hometown');
    for (const selection of ['woodenToyMaker','stuffedToyMaker','electronicToyMaker','toyChute','hotChocolateStand','conveyorBelt']) {
      run('player.toy.workshop.selectedMachine='+JSON.stringify(selection));
      await show('toy','Workshop');
    }
    run("player.c.activeChallenge=null;player.le.points=new Decimal(0);player.le.upgrades=[31];");
    await show('le');
    run("player.le.points=new Decimal(30);player.le.upgrades=[31,32];");
    await show('le');
    run("player.w.buyables[11]=new Decimal(4);player.li.bulbs=Array(6).fill('white')");
    await show('w'); await show('li');
    for (const i of [1,2,3,4]) {
      run('options.msDisplay=MS_SETTINGS[' + i + '];options.theme=themes[' + (i%4) + '];options.hqTree=true;options.forceOneTab=true;options.hideChallenges=true;options.autosave=false');
      await show('options-tab');
    }
    run("doPopup('milestone','2 Snowflakes','Milestone Gotten!');player.t.unlocked=false;player.y.unlocked=false;player.r.unlocked=false");
    await show('m');
    // Vary the deepest unlocked layer, which changes dates and locked-node tooltips.
    for (const l of ids.slice(1).reverse()) {
      run('player['+JSON.stringify(l)+'].unlocked=false');
      await show('m');
    }
    run('tmp.gameEnded=true;player.keepGoing=false;');
    await verify('endgame');
    console.log({screens:count, checkedTextNodes:nodes, distinctEnglish:english.size, untranslated:missed.size, vueErrors:errors.length});
    assert.deepEqual([...missed], []);
    assert.deepEqual(errors, []);
    assert.deepEqual([...ext.status().pending], []);
    assert.ok(english.size > 1100);
  } finally {
    w.close();
  }
}
function unlock() {
  player.points=new Decimal('1.91e96000');
  for (const l of testLayerIds) {
    const p=player[l];
    p.unlocked=true;
    p.best=p.total=p.points=new Decimal(100);
    for (const name of ['upgrades','milestones']) {
      p[name]=Object.keys(layers[l][name]||{}).filter(x => /^\d+$/.test(x)).map(Number);
    }
    for (const x in p.buyables) p.buyables[x]=new Decimal(1);
    for (const x in p.challenges) p.challenges[x]=1;
  }
  player.li.bulbs=['red','green','blue','cyan','magenta','yellow'];
  player.j.carolers=[20,21,22,23,24,25,26,27,28,29];
  player.j.songs=[30,31,32,33,34,35,36];
  player.le.bins[32]={firstName:'Arya',lastName:'Conrad',age:8,homeCode:'002349'};
  const machines=['woodenToyMaker','stuffedToyMaker','electronicToyMaker','toyChute','hotChocolateStand','conveyorBelt'];
  for (const k of Object.keys(player.toy.workshop.tiles).slice(0,6))
    player.toy.workshop.tiles[k]={unlocked:true,machine:machines.pop()};
  for (const k in player.e.research) player.e.research[k].completed=true;
  player.e.activeResearch=32;
  player.st.shoppingMode=true;
  startSledRun();
}

test().catch(e => {console.error(e);process.exitCode=1;});
