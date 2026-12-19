// Optional integration tests. No upstream game code ships with the extension.
// Run with a directory containing the numbered subdirectories from wave.json
// or omit it to download the pinned files. Fail closed if an upstream file changes.
const {JSDOM} = require('jsdom');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const pins = require('./wave.json');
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

async function openGame(id, file='index.html') {
  const files = await sources(id);
  const page = new JSDOM(files[file], {url:pins[id][file][0], runScripts:'outside-only',pretendToBeVisual:true});
  const w=page.window, doc=w.document, errors=[], jobs=[];
  const run=(code,name='state')=>new vm.Script(code,{filename:name}).runInContext(page.getInternalVMContext());
  w.addEventListener('error', e=>errors.push(e.message));
  w.console.log=()=>{};
  w.setInterval=(f,ms,...args)=>jobs.push({f,ms,args});
  w.setTimeout=w.requestAnimationFrame=()=>0;
  Object.defineProperty(w.HTMLElement.prototype,'innerText',{
    configurable:true,get(){return this.textContent;},set(v){
      this.replaceChildren();
      String(v).split(/\r\n?|\n/).forEach((s,i)=>{if(i)this.append(doc.createElement('br'));this.append(s);});
    }
  });
  const ctx=new Proxy({},{get:(t,k)=>t[k]||(()=>{})});
  w.HTMLCanvasElement.prototype.getContext=()=>ctx;
  for(const tag of doc.querySelectorAll('script[src]')){
    const name=tag.src.split('?')[0].split('/').pop();
    if(name==='background.js') continue;
    assert.ok(files[name], name);
    // The upstream theme script tries to paint before the deferred canvas script loads.
    try { run(files[name],name); } catch (e) {
      if (id!=='107' || name!=='options.js' || e.message!=='renderBoard is not defined') throw e;
    }
  }
  await settle();
  return {w,doc,run,errors,jobs,page};
}
module.exports={openGame};
const retained = new Set(['VoidCloud','Dimava','Gazyn','Gapples2','MrRedShark77','AkumaNoTsubasa',
  'Jakub','edbrannin','Ctrl+Z','Ctrl+Y','Discord','GPT-10.0']);
async function scenario(id,exercise,file) {
  const game=await openGame(id,file);
  const {page,doc,w,run,errors}=game;
  try {
    const ext=install(page);
    const leftovers=new Set();
    let count=0;
    async function check(code) {
      if(code)run(code);
      await settle();
      count++;
      const walker=doc.createTreeWalker(doc.body,w.NodeFilter.SHOW_TEXT);
      while(walker.nextNode()){
        const node=walker.currentNode, s=node.data.replace(/\s+/g,' ').trim();
        if(node.parentElement.closest('style,script,textarea,noscript,code,pre'))continue;
        if(/[a-z]{2}/i.test(s) && !/\p{Script=Han}/u.test(s) && !retained.has(s))leftovers.add(s);
      }
    }
    await check();
    assert.equal(ext.status()?.id,id);
    const get=sel=>doc.querySelector(sel)?.textContent;
    await exercise({...game,ext,check,get});
    const data={'37':'data','503':'game','454':'game','567':'sample.persist'}[id];
    const before=data?run('JSON.stringify('+data+')'):null;
    await ext.toggle(false);
    assert.equal(doc.documentElement.dataset.galaxyZh,undefined);
    await ext.toggle(true);
    await check();
    if(data)assert.equal(run('JSON.stringify('+data+')'),before,'language switch changed game state');
    assert.deepEqual(errors,[]);
    assert.deepEqual([...leftovers],[]);
    console.log(id, file||'index.html', count,'DOM checks passed');
  } finally { w.close(); }
}
const games = {
  '37':async ({run,doc,check,get})=>{
    assert.equal(doc.querySelector('#promptInput').placeholder,'请粘贴存档');
    await check('mainLoop(); data.unlockedEgg.fill(true);');
    for(let i=0;i<19;i++){
      await check('data.currentEgg='+i+';updateEggPage()');
      assert.match(get('#currentEggText'),/^当前：.+蛋/);
    }
    for(let i=0;i<8;i++)await check('changeTab('+i+');updateHTML()');
    for(let i=0;i<4;i++)await check('changeTab(3);changeSubTab(0,'+i+');updateHTML()');
    await check('data.settingsToggles.fill(true);changeSubTab(0,0);updateHTML()');
    for(const cmd of ['reset','prestige','ascension'])await check("createConfirmation('"+cmd+"')");
    for(let i=0;i<9;i++)await check('data.contracts[0].id='+i+';updateContractsHTML()');
    for(let i=0;i<6;i++){
      await check('updatePlanetHoverText('+i+');data.discoveries='+i+';updateEggspeditionsUI()');
      assert.doesNotMatch(get('#discoveryText'),/只[A-Za-z]/);
      await check('data.planetsDiscovered[planetHoverIndex]=true;updateEggspeditionsUI()');
    }
    run('data.achievements.fill(true); data.unlockedArtifact.fill(true);data.unlockedGem.fill(true);changeTab(7)');
    for(let i=0;i<53;i++)await check('updateAchText('+i+')');
    await check('changeSubTab(1,0);updateHTML()');
    run('changeSubTab(1,1)');
    for(const level of [1,6,11,16,20]){
      run('data.harvesters.forEach(h=>h.level='+level+')');
      for(let i=0;i<6;i++)await check('updateHarvesterHoverText('+i+');updateHTML()');
    }
    run('changeSubTab(1,2)');
    for(const [type,n] of [['artifact',24],['gem',18]]){
      for(let i=0;i<n;i++)await check("updateAscensionHoverText("+i+",'"+type+"');updateHTML()");
    }
    await check('changeSubTab(1,3);updateHTML()');
    await check('newsArray.forEach(([s])=>{const p=document.createElement("p");p.innerHTML=s;document.body.append(p)})');
  },
  '107':async ({run,doc,check,ext})=>{
    const type=doc.querySelector('#board-type');
    assert.equal(type.options.length,8);
    doc.querySelector('#width').value=6;
    doc.querySelector('#height').value=6;
    for(const o of type.options){
      type.value=o.value;
      assert.match(o.textContent,/\p{Script=Han}/u);
      assert.equal(o.value,o.getAttribute('value'));
      await check('game.makeGameFromUI()');
      assert.ok(run('game.board.size')>0);
      assert.equal(type.value,o.value);
    }
    await check('game.makeWin()');
    doc.querySelector('#width').value=1;
    run('game.makeGameFromUI()');
    assert.match(ext.dialogs.at(-1)[1],/宽度/);
  },
  '567':async ({run,doc,w,jobs,check,get})=>{
    w.sample=jobs.find(j=>j.f.name==='display_tick').args[0];
    doc.querySelector('#start_run_button').click();
    await check('game_tick(sample);display_tick(sample)');
    assert.match(get('#title-text').replace(/[\s\u200b]/g,''),/洞窟探险/);
    assert.equal(doc.querySelectorAll('.upgrade_button').length,26);
    assert.match(get('#courage_bar'),/勇气/);
    await check('Object.keys(sample.persist.unlocks).forEach(k=>sample.persist.unlocks[k]=true);sample.non_persist.run.floor=7;display_tick(sample)');
    await check('end_run(sample);display_tick(sample)');
    assert.match(get('#floor_record_text'),/最深纪录/);
    await check('attempt_prestige(sample);display_tick(sample)');
  },
  '454':async ({run,doc,check})=>{
    // Upstream reserves the final cost entry for an unreleased equipment tier.
    await check('game.ores.concat(game.gems,game.items).forEach(o=>{o.isDiscovered=true;o.amount=1e6});game.unlocks.fill(true);game.drills.slice(0,drillCosts.length-1).concat(game.stoneBreakers.slice(0,stoneBreakerCosts.length-1)).forEach(d=>d.unlocked=true);updateOreList();updateDrillSelection();updateStoneBreakerSelection();updateGemProbabilityList();updateProbabilityList();updateMysticalRocks()');
    for(const [key,fn] of [['drillSelection','selectDrill'],['stoneBreakerSelection','selectStoneBreaker'],['stoneBreakerSizeSelection','selectStoneBreakerSize']]){
      const el=doc.getElementById(key);
      const values=Array.from(el.options,o=>o.getAttribute('value'));
      assert.ok(values.length>1);
      for(const value of values){
        await check(fn+'('+JSON.stringify(value)+');updateVisuals()');
        assert.equal(el.value,value);
        assert.match(el.selectedOptions[0].textContent,/\p{Script=Han}/u);
      }
    }
    await check('Math.random=()=>0.002;mine();finishStoneBreaking()');
    await check('changeTierDisplay();updateOreList();updateProbabilityList()');
    await check('game.smelteryTier=2;updateSmeltingCosts();updateSmelteryUpgrade();updateManaResetButton()');
  },
  '503':async ({run,doc,check,get})=>{
    await check('game.XPButtonsUnlocked=XPButtonGains.length;updateXPButtons();game.chestButtonsUnlocked=rarityNames.length;updateChestButtons();updateVisuals()');
    assert.equal(doc.querySelectorAll('.XPButton').length,15);
    assert.equal(doc.querySelectorAll('.chestButton').length,8);
    run('Math.random=()=>0.25');
    for(let i=0;i<8;i++){
      await check('openChest('+i+');potionListCurrentRarity='+i+';updatePotionListVisuals()');
      for(let j=1;j<=12;j++){
        await check('displayPotionInfo('+j+')');
        assert.match(get('#potionInfoTitle'),/药水/);
      }
    }
    await check('game.potions.forEach(p=>p.fill(1));updatePotionTypesDiscovered();updatePotionListVisuals()');
    for(const level of [...run('ranks.slice(0,-1).map(r=>r[0])'),2050]){
      await check('game.level='+level+';updateRank()');
      assert.match(get('#rank'),/\p{Script=Han}/u);
    }
  }
};
async function main() {
  for(const [id,exercise] of Object.entries(games)){
    try { await scenario(id,exercise); }
    catch(e) { console.error(id,e.stack);process.exitCode=1; }
  }
  await scenario('107',async ({doc})=>assert.match(doc.body.textContent,/\p{Script=Han}/u),'howtoplay.html');
}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1;});
