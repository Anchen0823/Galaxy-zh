'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const {install, settle} = require('./harness.cjs');
const {openGame} = require('../scripts/l10n/pilots.cjs');
const {auditSnapshot} = require('../scripts/l10n/dom.cjs');
const {inspectPair} = require('../scripts/l10n/inspect.cjs');
const pins = {...require('./collection.json'), ...require('./batch.json'), ...require('./originals.json')};

async function game(t, id, html='') {
  const dom = new JSDOM('<!doctype html><body>'+html, {url:pins[id]['index.html'][0], runScripts:'outside-only'});
  t.after(()=>dom.window.close());
  await settle();
  const installed = install(dom);
  await settle();
  return {...installed, document:dom.window.document};
}

test('large and changing amounts retain the displayed digits, suffix and sign', async t => {
  for (const [id, source, target] of [
    [7, 'Costs 1.234 Qa Gold', '花费 1.234 Qa 金币'],
    [262, 'Next at ee7.3210e56 point fragments', '下一级需要 ee7.3210e56 点数碎片'],
    [477, 'Tier 17: +3.45 max extra EXP/click', '第 17 阶：每次点击最多额外获得 +3.45 经验'],
    [641, 'Requires 17 Weather Rolls + 23 WP', '需要刷新天气 17 次 + 23 天气点'],
    [552, 'Finished with -2.34e52 karma', '最终业力值为 -2.34e52'],
    [19, 'You have played this game for 2 days, 3 hours, 4 minutes, and 5.20 seconds.', '累计游玩时长：2天3小时4分5.20秒。']
  ]) {
    const {pack} = await game(t,id);
    assert.equal(pack.translate(source),target,source);
    assert.equal(pack.translate(target),target);
  }
});

test('Midnight notice buttons track changing captions, keep their handlers and ignore form data', async t => {
  const {document,toggle} = await game(t,512,
    '<input class="gbtn" type="button" value="Close"><input class="gbtn" type="text" value="Close">'+
    '<input type="button" value="Close"><input class="gbtn" type="submit" value="Continue">'+
    '<div translate="no"><input class="gbtn" type="button" value="Close"></div>');
  const [notice, ...others] = document.querySelectorAll('input');
  let clicks=0;
  notice.addEventListener('click',()=>clicks++);
  assert.equal(notice.value,'关闭');
  notice.value='Continue';
  await settle();
  assert.equal(notice.value,'继续');
  await toggle(false);
  assert.equal(notice.value,'Continue');
  await toggle(true);
  assert.equal(notice.value,'继续');
  notice.click();
  assert.equal(clicks,1);
  notice.value='Unknown caption';
  await settle();
  await toggle(false);
  assert.equal(notice.value,'Unknown caption');
  assert.deepEqual(others.map(n=>n.value),['Close','Close','Continue','Close']);
});

test('caption reflection is sampled once and kept separate from user input', async () => {
  for (const [id, selector, raw, zh] of [['44','id="hardreset"','Hard Reset','清空存档'],['512','class="gbtn"','Reset Cycle','重置本轮']]) {
    const {records, diagnostics} = await auditSnapshot({
      gameId:id, pageId:'options',stateId:'reset',evidenceKind:'synthetic',url:pins[id]['index.html'][0],
      capture:{method:'test',simulated:true},sourceRefs:[],schemaVersion:1,
      html:'<!doctype html><body><input type="button" '+selector+' value="'+raw+'">'+
        '<input type="text" class="gbtn" value="PLAYER-SAVE-42"><textarea>PLAYER-SAVE-42</textarea>'
    });
    assert.deepEqual(records.filter(r=>r.attribute==='value').map(r=>[r.source,r.translated]),[[raw,zh]]);
    assert.ok(!diagnostics.some(d=>d.severity==='error'));
    assert.doesNotMatch(JSON.stringify({records,diagnostics}),/PLAYER-SAVE-42/);
  }
});

test('progress separators and prose fractions still detect damaged numbers and ratios', () => {
  const issues=(source,translated)=>inspectPair({source,translated,gameId:'567',type:'body',pageId:'game',stateId:'test',evidenceKind:'synthetic'});
  for (const [source,target] of [['Floor 2 - 4/10','第 2 层 · 4/10'],['a 1/250 chance','概率为 1/250']]) {
    assert.deepEqual(issues(source,target),[]);
    assert.ok(issues(source,target.replace('/','+')).some(f=>f.code==='formula-damaged'));
    assert.ok(issues(source,target+'0').some(f=>f.code==='number-damaged'));
  }
});

const cache = process.env.GALAXY_L10N_SOURCE_CACHE;
test('Point Tree renders every changelog line in all seven original display modes', {skip:!cache}, async t=>{
  const {pack} = await game(t,262);
  const {doc,dom,run} = await openGame('262',cache);
  t.after(()=>dom.window.close());
  for (const notation of ['mixed scientific','scientific','scientific2','standard','infinity','birds array','blind']) {
    const article=doc.createElement('article');
    article.innerHTML=run('options.notation='+JSON.stringify(notation)+'; notationChooserText(changelog)');
    const walker=doc.createTreeWalker(article,4);
    const missing=[];
    let lines=0;
    while (walker.nextNode()) {
      const raw=walker.currentNode.data.trim();
      if (!raw) continue;
      lines++;
      const zh=pack.translate(raw);
      if (/[A-Za-z]/.test(raw) && !/^v[\d.X]+[A-Za-z]*(?:, v[\d.X]+[A-Za-z]*)*:?$/i.test(raw) && !/\p{Script=Han}/u.test(zh)) missing.push(raw);
    }
    assert.equal(lines,640,notation);
    assert.deepEqual(missing,[],notation+': '+missing.slice(0,5).join(' | '));
  }
});

test('preloaded upgrade labels are separate from visible static text and never appear in runtime samples while hidden', async () => {
  const input = {
    gameId:'7',pageId:'static/index.html',stateId:'initial',schemaVersion:1,url:pins['7']['index.html'][0],
    html:'<!doctype html><body><p>Gold</p><div hidden><p>Increase OSP gain</p><button>Costs 10,000,000 OSP</button>'+
      '<input value="PLAYER-SECRET"><textarea>PLAYER-SECRET</textarea><span contenteditable>PLAYER-SECRET</span></div>'
  };
  const {records} = await auditSnapshot({...input,evidenceKind:'pinned-static'});
  assert.deepEqual(records.filter(r=>r.evidenceKind==='pinned-hidden').map(r=>r.translated),
    ['提高橙色符印之力收益','花费 10,000,000 橙色符印之力']);
  assert.deepEqual(records.filter(r=>r.evidenceKind==='pinned-static').map(r=>r.source),['Gold']);
  assert.doesNotMatch(JSON.stringify(records),/PLAYER-SECRET/);
  const live = await auditSnapshot({...input,evidenceKind:'runtime'});
  assert.deepEqual(live.records.map(r=>r.source),['Gold']);
});

test('preloaded mining controls use the displayed caption without changing the internal tier name', async()=>{
  const input = {
    gameId:'233',pageId:'static/index.html',stateId:'initial',schemaVersion:1,url:pins['233']['index.html'][0],evidenceKind:'pinned-static',
    html:'<!doctype html><body><div hidden><span class="stopOnRareTier" onclick="allowList(this.textContent)">Antique</span>'+
      '<button>Convert All Radioactive But 1</button><span>Completion Progress: 92% at 23/25 Found</span></div>'
  };
  const {records} = await auditSnapshot(input);
  assert.equal(records[0].source,'Antique');
  assert.equal(records[0].captionMethod,'data-gzh-caption');
  assert.deepEqual(records.map(r=>r.translated),['古物','放射性矿物各留 1 个，其余全部转换','收集进度：92%（已发现 23/25）']);
});

test('late-game effects preserve the specific resource, reset conditions and formula', async t=>{
  for(const [id,source,zh] of [
    [7,'Magic effect is squared','将魔法效果提升至原来的平方'],
    [7,'Increase CSP gain by ^2.00','青色符印之力收益 ^2.00'],
    [7,'Costs 25,000 octas','花费 25,000 八面体'],
    [7,'Costs e2.00e220 gold and 7.70e20 holy fire','花费 e2.00e220 金币和 7.70e20 圣火'],
    [184,'Time this cascade: 3m 9s, 65 cascades to get (1.20/s)','本次级联用时：3分 9秒，可获得 65 级联（1.20/秒）'],
    [726,'Gain 0.25XPBoost','获得 0.25 经验加成'],
    [726,'Gain 14 RP','获得 14 研究力'],
    [641,'Tier Luck Multiplier x3 >> x9','阶位幸运倍率 x3 >> x9'],
    [641,'Spawner Luck: x2.50 • x2.50 vs Spawner 1','发射器幸运：x2.50 ｜ 相当于 1 号的 x2.50']
  ]) {
    const {pack}=await game(t,id);
    assert.equal(pack.translate(source),zh,source);
  }
});

test('sigil resetters localize the option label only and retain implicit English form values', async t=>{
  const {document,toggle}=await game(t,7,
    '<select id="sigilResetterType"><option>Cyan</option><option>Blue</option></select>'+
    '<select id="sigilResetterMode"><option>Gold Amount</option><option>Seconds Since Reset</option></select>'+
    '<select><option>Blue</option></select><select id="hellLayer"><option value="gluttony">Gluttony (III)</option></select>');
  const [colour, mode, other, hell]=document.querySelectorAll('select');
  assert.deepEqual([...colour.options].map(o=>o.label),['青色','蓝色']);
  assert.equal(mode.options[1].label,'距上次重置的秒数');
  assert.equal(other.options[0].label,'Blue');
  assert.equal(hell.value,'gluttony');
  assert.equal(hell.options[0].label,'暴食（Ⅲ）');
  const added=document.createElement('option');
  added.text='Orange';
  colour.add(added);
  colour.value='Orange';
  mode.value='Seconds Since Reset';
  await settle();
  assert.equal(added.label,'橙色');
  for (const enabled of [false,true,false,true]) {
    await toggle(enabled);
    assert.equal(colour.value,'Orange');
    assert.equal(added.text,'Orange');
    assert.equal(added.hasAttribute('value'),false);
    assert.equal(added.label,enabled?'橙色':'Orange');
    assert.equal(mode.value,'Seconds Since Reset');
    assert.equal(mode.selectedIndex,1);
  }
});

test('the original DodecaDragons resetter reads the same colour and mode with Chinese labels', {skip:!cache},async t=>{
  const {doc,dom,run}=await openGame('7',cache);
  t.after(()=>dom.window.close());
  const colour=doc.querySelector('#sigilResetterType');
  const mode=doc.querySelector('#sigilResetterMode');
  const select=(type,which)=>{
    colour.value=type;
    mode.value=which;
    run('updateSigilResetter(true)');
    return [run('game.sigilResetterType'),run('game.sigilResetterMode')];
  };
  const cases=[['Cyan','Potential Sigil Amount'],['Blue','Gold Amount'],['Pink','Seconds Since Reset']];
  const expected=cases.map(pair=>select(...pair));
  assert.ok(expected.every(pair=>pair.every(index=>index>=0)));
  const {toggle}=install(dom);
  await settle();
  for (const enabled of [true,false,true]) {
    await toggle(enabled);
    assert.deepEqual(cases.map(pair=>select(...pair)),expected);
    assert.equal(mode.selectedOptions[0].label,enabled?'距上次重置的秒数':'Seconds Since Reset');
    assert.equal(colour.selectedOptions[0].label,enabled?'粉色':'Pink');
  }
});

test('the embedded digit in the SC2FMFR title is exempt only for the exact catalog label and element', ()=>{
  const policy=require('./audit/policy.json');
  const title={gameId:'474',pageId:'static/index.html',stateId:'pinned-unexecuted-html',type:'title',
    selector:'html > body > title::text(0)',source:'SC2FMFR',translated:'废桶合成',evidenceKind:'pinned-hidden'};
  assert.deepEqual(inspectPair(title,policy),[]);
  for(const change of [{type:'button'},{selector:'#price'},{gameId:'7'},{source:'SC3FMFR'},{translated:'废桶合成 3'}])
    assert.ok(inspectPair({...title,...change},policy).some(f=>f.code==='number-damaged'));
});
