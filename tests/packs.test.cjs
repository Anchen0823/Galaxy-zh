const test = require('node:test');
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const vm = require('node:vm');
const {install,read,manifest,settle} = require('./harness.cjs');
const pins = {...require('./originals.json'),...require('./wave.json'),...require('./batch.json'),...require('./collection.json')};
const names = {
  '7':'十二面龙',
  '262':'点数之树',
  '111':'瘟疫树',
  '19':'代数进阶',
  '40':'社区共建树',
  '474':'废桶合成',
  '893':'概率游戏',
  '415':'银河之树',
  '726':'时钟再启',
  '477':'经验模拟器',
  '22':'增量诸神树',
  '90':'植物之树',
  '144':'英雄叙事诗',
  '540':'世界生长',
  '505':'攀登试玩版',
  '676':'永恒工坊 2',
  '512':'午夜放置',
  '403':'放置矿工重制版',
  '738':'飞升之旅',
  '532':'蜜蜂之树',
  '109':'基础物质','233':'奇趣矿洞','470':'天穹增量','527':'点数进阶','43':'记得回来','184':'超运算','570':'生命演化','634':'多元宇宙战士','641':'稀有弹珠','883':'咖啡馆',
  '37':'鸡舍公司','107':'接通水管','567':'洞窟探险','454':'沃格利矿场','503':'回来看一眼：无尽下潜',
  '23':'数组游戏','44':'净化','552':'小小掘星记'};
async function fixture(t,id,html='',state={},path='?galaxy=1') {
  const dom = new JSDOM('<!doctype html><body>'+html,{
    runScripts:'outside-only',url:pins[id]['index.html'][0]+path
  });
  t.after(()=>dom.window.close());
  await settle();
  const ext = install(dom,state);
  await settle();
  return {...ext,w:dom.window,doc:dom.window.document};
}
async function panel(t,status) {
  const popup = new JSDOM(read('popup.html'),{runScripts:'outside-only',url:'https://unit.invalid/popup.html'});
  t.after(()=>popup.window.close());
  popup.window.chrome = {
    storage:{local:{get:async()=>({})}},
    runtime:{getManifest:()=>manifest},
    tabs:{query:async()=>[{id:13}],sendMessage:async()=>status}
  };
  for (const s of popup.window.document.querySelectorAll('script[src]'))
    new vm.Script(read(s.getAttribute('src'))).runInContext(popup.getInternalVMContext());
  await settle();
  return popup.window.document;
}
test('the launcher lists all thirty-nine Galaxy entries, with one isolated pack per game',async t=>{
  const doc=await panel(t);
  assert.ok(!doc.querySelector('#launch').hidden);
  assert.deepEqual([...doc.querySelectorAll('#launch a')].map(a=>a.href),
    ['7','262','111','19','40','474','893','415','726','477','22','90','144','540','505','676','512','403','738','532',
     '109','233','470','527','43','184','570','634','641','883','37','107','567','454','503','23','44','552','949'].map(id=>'https://galaxy.click/play/'+id));
  for (const [id,name] of Object.entries(names)) {
    const game=await fixture(t,id,'<p>Future title</p>',{'glossary:949':{'Future title':'不应显示'}});
    assert.equal(game.doc.body.textContent,'Future title');
    assert.equal(game.status().id,id);
    const p=await panel(t,game.status());
    assert.equal(p.querySelector('#name').textContent,name);
    assert.ok(p.querySelector('#launch').hidden);
    assert.match(p.querySelector('#assist').href,new RegExp('tab=13&game='+id+'$'));
    await game.chrome.storage.local.set({['glossary:'+id]:{'Future title':'本游戏专属'}});
    assert.equal(game.doc.body.textContent,'本游戏专属');
    const unrelated=await fixture(t,id,'<p>Save</p>',{},'help.html');
    assert.equal(unrelated.status(),undefined);
    assert.equal(unrelated.doc.body.textContent,'Save');
  }
});
test('Array Game keeps the original number string, notation, and native answers', async t=>{
  const {pack,w,dialogs,toggle,doc} = await fixture(t,'23',
    '<button>Generator C-5: <b>1.00e69000</b></button><p>Costs 5 SP</p>');
  assert.equal(doc.querySelector('button').textContent,'生成器 C-5： 1.00e69000');
  assert.equal(doc.querySelector('p').textContent,'花费 5 SP');
  assert.equal(pack.translate('1 hour 3 minutes 21 seconds'),'1小时 3分钟 21秒');
  assert.equal(pack.translate('1.00e69000 SP spent'),'已投入 1.00e69000 SP');
  assert.equal(pack.translate('Ch-B4'),'挑战 B4');
  assert.equal(pack.translate('A-1'),'A-1');
  assert.equal(w.confirm('Are you sure you want to reset for B?'),false);
  assert.match(dialogs[0][1],/重置以获得 B/);
  assert.equal(w.prompt('Input your save here:', 'untouched'),null);
  assert.deepEqual(dialogs[1],['prompt','请在此粘贴存档。','untouched']);
  await toggle(false);
  w.confirm('Are you sure you want to reset for B?');
  assert.match(dialogs[2][1],/^Are you/);
});
test('CLEANSED translates recreated options safely, without altering editable controls', async t=>{
  const {doc,toggle,pack} = await fixture(t,'44','<input type="text" value="Hard Reset">');
  for (let i=0;i<2;i++) {
    const b = doc.createElement('input');
    b.id='hardreset'; b.type='button'; b.value='Hard Reset';
    doc.body.append(b);
    await settle();
    assert.equal(b.value,'清空存档');
    await toggle(false);
    assert.equal(b.value,'Hard Reset');
    b.remove();
    await toggle(true);
  }
  assert.equal(doc.querySelector('input').value,'Hard Reset');
  assert.equal(pack.translate('Cost: 2,500 glass shards'),'花费 2,500 枚玻璃碎片');
  assert.equal(pack.translate('| Darkness Core'),'| 黑暗核心');
  assert.equal(pack.translate('Your base shard chance is currently 0.25%'),'碎片基础生成概率为 0.25%');
});
test('Little Dig Game preserves split labels and animation letters, handles both signs of karma',async t=>{
  const {pack,doc,toggle} = await fixture(t,'552',
    '<label id="censor-label">Censor n<span id="to-be-censored">ipp</span>les</label>'+
    '<div class="dialog-title"><div><h3>S</h3></div><div><h3>h</h3></div></div>');
  assert.equal(doc.querySelector('label').textContent,'遮挡乳头');
  assert.equal(doc.querySelector('.dialog-title').textContent,'Sh');
  assert.equal(pack.translate('Shep Trente?'),'谢普·特伦特？');
  assert.equal(pack.translate('You played for 1h 8m 3s. In that time, you...'),'本次游戏用时 1小时 8分 3秒。在这段时间里，你……');
  for (const n of ['+25','-20','0'])
    assert.equal(pack.translate('Finished with '+n+' karma'),'最终业力值为 '+n);
  await toggle(false);
  assert.equal(doc.querySelector('label').textContent,'Censor nipples');
});
test('Coop Co preserves large amounts, active save fields, late-game names, notifications and reversibility',async t=>{
  const {pack,doc,toggle}=await fixture(t,'37',
    '<input id="promptInput" placeholder="Enter text" value="Save">'+
    '<p>Next Egg: Dark Matter</p><p>Contract Energy Crisis Completed!\n+5.00 Prophecy Eggs</p>');
  const prompt=doc.querySelector('input');
  assert.equal(prompt.placeholder,'请粘贴存档');
  assert.equal(prompt.value,'Save');
  assert.equal(doc.querySelector('p').textContent,'下一种：暗物质蛋');
  assert.equal(doc.querySelectorAll('p')[1].textContent,'合同「能源危机」已完成！获得 5.00 枚预言蛋');
  assert.equal(pack.translate('Discovery Cost: 10.00 M Dark Matter Chickens'),'探索费用：10.00 M 只暗物质鸡');
  assert.equal(pack.translate('Upgrade to Level 15: 1.51 Qa Dark Energy Chickens'),'升级至 15 级：1.51 Qa 只暗能量鸡');
  assert.equal(pack.translate('x2.345 T Soul Egg Gain Boost'),'灵魂蛋收益加成 ×2.345 T');
  assert.equal(pack.translate('Soul Lantern | Soul Egg Bonus: x1.225'),'灵魂提灯 ｜ 灵魂蛋加成：x1.225');
  assert.equal(pack.translate('Welcome Back!\nYou were gone for 3h, 20m, and 54s'),'欢迎回来！离线时长 3小时 20分 54秒');
  assert.equal(pack.translate('Hey, congrats on $1e245!'),'嗨，恭喜你赚到了 1e245 美元！');
  prompt.value='new-entry';
  await toggle(false);
  assert.equal(prompt.placeholder,'Enter text');
  assert.equal(prompt.value,'new-entry');
  assert.equal(doc.querySelector('p').textContent,'Next Egg: Dark Matter');
});
test('Pipes translates only explicit board labels, including the separate guide and original reset question',async t=>{
  const {doc,toggle,w,dialogs}=await fixture(t,'107','<select id="board-type">'+
    '<option value="hexagon">Hexagons</option><option>Squares</option></select><select><option value="h">Hexagons</option></select>');
  const el=doc.querySelector('select');
  assert.equal(el.value,'hexagon');
  assert.equal(el.options[0].text,'六边形');
  assert.equal(el.options[1].text,'Squares');
  assert.equal(doc.querySelector('select:last-child').options[0].text,'Hexagons');
  const message='Are you sure you want to reset? You can still redo your moves.';
  assert.equal(w.confirm(message),false);
  assert.match(dialogs[0][1],/重开本局/);
  await toggle(false);
  assert.equal(el.options[0].text,'Hexagons');
  assert.equal(el.value,'hexagon');
  w.confirm(message);
  assert.equal(dialogs[1][1],message);
  const guide=await fixture(t,'107','<b>spanning tree</b>',{},'howtoplay.html');
  assert.equal(guide.doc.body.textContent,'生成树');
});
test('Cavern Crawler preserves animated title nodes and updates changing stats',async t=>{
  const title=[...'CAVERNCRAWLER'].map((c,i)=>'<span style="--i:'+i+'">'+c+'</span>').join('');
  const {pack,doc,toggle}=await fixture(t,'567','<div id="title-text">'+title+'</div><button>Floor 2 - 4/10</button>');
  assert.equal(doc.querySelectorAll('#title-text span').length,13);
  assert.equal(doc.querySelector('#title-text').textContent.replace(/\u200b/g,''),'洞窟探险');
  assert.equal(pack.translate('Your furthest floor is Floor 8'),'最深纪录：第 8 层！');
  assert.equal(pack.translate('Effect: -0.10  x Courage Loss/s'),'效果：每秒勇气消耗 -0.10 倍');
  const node=doc.querySelector('button').firstChild;
  node.data='Floor 3 - 0/10';
  await settle();
  assert.equal(node.data,'第 3 层 · 0/10');
  await toggle(false);
  assert.equal(node.data,'Floor 3 - 0/10');
  assert.equal(doc.querySelector('#title-text').textContent,'CAVERNCRAWLER');
});
test('Wogley preserves machine choices, gem quantities, confirmation results and import text',async t=>{
  const {pack,doc,w,dialogs,toggle}=await fixture(t,'454','<select id="drillSelection"><option value="drill4">Heat drill</option></select>');
  const select=doc.querySelector('select');
  assert.equal(select.value,'drill4');
  assert.equal(select.options[0].text,'炽热钻机');
  assert.equal(pack.translate('Found: 25'),'发现 25');
  assert.equal(pack.translate('Ruby, 75'),'红宝石，75');
  assert.equal(w.prompt('Input your save here:', 'input-data'),null);
  assert.equal(dialogs[0][2],'input-data');
  assert.equal(w.confirm('Are you sure you want to reset?'),false);
  assert.match(dialogs[1][1],/法力/);
  await toggle(false);
  assert.equal(select.options[0].text,'Heat drill');
});
test('Infinite Descent distinguishes ranks, bottle shapes, cooldowns and the final locked tier',async t=>{
  const {pack,doc,toggle}=await fixture(t,'503',
    '<p id="rank">Basic</p><p id="potionInfoTitle">Basic <span>void</span> potion</p><b id="nextChestLevel">Infinity</b>');
  assert.equal(doc.querySelector('#rank').textContent,'入门');
  assert.equal(doc.querySelector('#potionInfoTitle').textContent,'基础装 虚空 药水');
  assert.equal(pack.translate('Omega-XIV'),'欧米伽-XIV');
  assert.equal(pack.translate('1h 2m 3s'),'1小时 2分 3秒');
  assert.equal(pack.translate('Already discovered - 1 in 32768!!'),'重复获得 · 概率约 1/32768!!');
  assert.match(doc.querySelector('b').textContent,/已全部解锁/);
  assert.equal(pack.translate('Infinity'),'Infinity');
  await toggle(false);
  assert.equal(doc.querySelector('b').textContent,'Infinity');
});
test('launcher searches all titles, Chinese topics and game numbers', async t=>{
  const doc=await panel(t);
  const filter=doc.querySelector('#filter');
  for(const [q,hits] of [['biotomata',1],['咖啡',1],['#527',1],['#7',1],['宠物',2],['no such title',0],['',39]]){
    filter.value=q;
    filter.dispatchEvent(new doc.defaultView.Event('input'));
    assert.equal(doc.querySelectorAll('#launch a:not([hidden])').length,hits);
    assert.equal(doc.getElementById('no-games').hidden,hits>0);
  }
});
