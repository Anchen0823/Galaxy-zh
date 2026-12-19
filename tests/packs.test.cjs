const test = require('node:test');
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const vm = require('node:vm');
const {install,read,manifest,settle} = require('./harness.cjs');
const pins = require('./originals.json');
const names = {'23':'数组游戏','44':'净化','552':'小小掘星记'};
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
test('the launcher lists the four Galaxy entries, with one isolated pack per game',async t=>{
  const doc=await panel(t);
  assert.ok(!doc.querySelector('#launch').hidden);
  assert.deepEqual([...doc.querySelectorAll('#launch a')].map(a=>a.href),
    ['23','44','552','949'].map(id=>'https://galaxy.click/play/'+id));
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
