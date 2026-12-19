const test = require('node:test');
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const {install, settle} = require('./harness.cjs');
const pins = require('./collection.json');

async function frame(t,id,html,setup) {
  const dom = new JSDOM('<!doctype html><body>'+html,{
    url:pins[id]['index.html'][0]+'?galaxy=1',runScripts:'outside-only'
  });
  t.after(()=>dom.window.close());
  await settle();
  if(setup)setup(dom.window);
  const ext=install(dom);
  await settle();
  return {...ext,w:dom.window,doc:dom.window.document};
}

const samples={
  7:['Gold','金币','Costs 92 Gold','花费 92 金币'],
  262:['Basic Points','基础点','Next at 2.30e10 point fragments','下一级需要 2.30e10 点数碎片'],
  111:['Virus Points','病毒点','Gain 9.3 cases/s.','每秒获得 9.3 个病例。'],
  19:['Textbook','教科书','Buy for 2.5e71 points (2)','花费 2.5e71 点数购买（2）'],
  40:['Anti-Epilepsy Mode','防闪烁模式','12 Jacorb Points','12 Jacorb 点'],
  474:['Barrels','桶','Better Barrels (7/3,000):','提升桶等级（7/3,000）'],
  893:['Flip','抛硬币','Coin Speed (7/20)','抛掷速度（7/20）'],
  415:['Rocket Fuel','火箭燃料','❌ Get 3,412 Rocket Fuel','❌ 获得 3,412 火箭燃料'],
  726:['Collect All','全部领取','Check back in 8m 12s','8分 12秒后再来领取'],
  477:['START GAME','开始游戏','+37 EXP','+37 经验'],
  22:['Start Playing','开始游戏','You beat 19','已通关 19'],
  90:['Jade Plant','玉树','TPS: 17','每秒更新：17'],
  144:['Ballads','叙事诗','Upper Coast (3/5 wins)','北部海岸（胜场 3/5）'],
  540:['Atomize','原子化','11 World Tiers','世界层级 11'],
  505:['Start Journey','踏上旅途','Level: 3 | Exp: 2/7','等级：3 ｜ 经验：2/7'],
  676:['Crafters:','工匠：','T9 Mana Gem','T9 法力宝石'],
  512:['Suck Blood','吸血','Stage-19','阶段 19'],
  403:['Toy Pickaxe','玩具矿镐','P: 350','威力：350'],
  738:['Read Noticeboard','阅读公告栏','🧠Study is now 38 (+9)','🧠学识已提升至 38 (+9)'],
  532:['More Bees','更多蜜蜂','You are 47.58% to taking over the world','占领世界进度：47.58%']
};
for(const [id,[label,zh,next,updated]] of Object.entries(samples)) {
  test('#'+id+' renders changing values, retains handlers and restores the latest source', async t=>{
    const {doc,toggle,status,pack}=await frame(t,id,'<button>'+label+'</button><input value="Save"><textarea>Export</textarea>');
    assert.equal(status().id,id);
    const button=doc.querySelector('button');
    assert.equal(button.textContent,zh);
    let count=0;
    button.addEventListener('click',()=>count++);
    button.firstChild.data=next;
    await settle();
    assert.equal(button.textContent,updated);
    assert.equal(doc.querySelector('input').value,'Save');
    assert.equal(doc.querySelector('textarea').value,'Export');
    assert.equal(pack.translate('1.0e650000'),'1.0e650000');
    await toggle(false);
    assert.equal(button.textContent,next);
    await toggle(true);
    button.click();
    assert.equal(count,1);
    assert.equal(button.textContent,updated);
  });
}
test('dialog cancellation, input defaults, location boundaries and language state are preserved', async t=>{
  const {w,dialogs,toggle}=await frame(t,'7','');
  assert.equal(w.confirm('Are you sure you want to ascend?'),false);
  assert.equal(w.prompt('Input your save here:', 'unchanged'),null);
  assert.equal(w.confirm('Are you sure?'),false);
  await toggle(false);
  w.confirm('Are you sure you want to ascend?');
  assert.deepEqual(dialogs,[
    ['confirm','确定要飞升吗？'],['prompt','请在这里输入存档','unchanged'],
    ['confirm','Are you sure?'],['confirm','Are you sure you want to ascend?']
  ]);
  const backup=await frame(t,'893','');
  const msg='Replace the Galaxy cloud backup with this device’s current save? The old cloud backup will no longer be available.';
  assert.equal(backup.w.confirm(msg),false);
  assert.match(backup.dialogs[0][1],/覆盖 Galaxy 云备份/);
});

test('barrel board measures and draws matching text only on the active game canvas',async t=>{
  class Context {
    constructor(id){this.canvas={id};}
    measureText(label){return label;}
    fillText(...args){return args;}
    strokeText(...args){return args;}
  }
  const {toggle}=await frame(t,'474','',w=>{w.CanvasRenderingContext2D=Context;});
  const board=new Context('gameCanvas'),other=new Context('unrelated');
  const value='Highest Barrel: 432';
  assert.equal(board.measureText(value),'最高桶等级：432');
  assert.deepEqual(board.fillText(value,1,2,90),['最高桶等级：432',1,2,90]);
  assert.deepEqual(board.strokeText(value,11,32),['最高桶等级：432',11,32]);
  assert.equal(other.measureText(value),value);
  assert.equal(board.measureText(123),123);
  await toggle(false);
  assert.equal(board.measureText(value),value);
  await toggle(true);
  assert.equal(board.measureText('Barrels'),'桶');
});

test('resource tooltips switch back to English without changing player input or icon fonts',async t=>{
  const {doc,toggle}=await frame(t,'144','<span class="material-icons">menu</span><div aria-label="Story Style">menu</div><span class="playerName">menu</span>');
  assert.equal(doc.querySelector('div').getAttribute('aria-label'),'剧情风格');
  assert.equal(doc.querySelector('div').textContent,'菜单');
  assert.equal(doc.querySelector('.material-icons').textContent,'menu');
  assert.equal(doc.querySelector('.playerName').textContent,'menu');
  await toggle(false);
  assert.equal(doc.querySelector('div').getAttribute('aria-label'),'Story Style');
});

test('the plague achievement follows a changing duration instead of a fixed snapshot',async t=>{
  const {pack}=await frame(t,'111','');
  assert.equal(pack.translate('Play for 7y 35d 0h 44m 6.391s in this Adverse Vaxxer reset. Reward: 150 AP.'),
    '本次负面接种者重置后游玩 7年 35天 0小时 44分 6.391秒。奖励 150 成就点。');
});
