const test = require('node:test');
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const {install, settle} = require('./harness.cjs');
const pins = require('./batch.json');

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

const samples=require('./edition-samples.cjs');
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

test('Caverns preserves the English tier key used by onclick, including after a language switch', async t=>{
  const {doc,toggle,pack}=await frame(t,'233',
    '<span class="stopOnRareTier" onclick="allowList(this.textContent)">Antique</span>'+
    '<button id="submitName">Confirm!</button><input placeholder="Enter Name" value="Antique">');
  const el=doc.querySelector('span'),input=doc.querySelector('input');
  assert.equal(el.textContent,'Antique');
  assert.equal(el.dataset.gzhCaption,'古物');
  assert.equal(doc.querySelector('button').textContent,'确认！');
  assert.equal(input.placeholder,'输入名字');
  assert.equal(input.value,'Antique');
  assert.equal(pack.translate('Craft Mud Sickle!'),'制作 淤泥镰刀');
  assert.equal(pack.translate('Mine your first Flawless Ore!'),'挖到第一块无瑕级矿物！');
  await toggle(false);
  assert.equal(el.dataset.gzhCaption,undefined);
  assert.equal(input.placeholder,'Enter Name');
  assert.equal(el.textContent,'Antique');
});

test('Points Progression restores dynamically updated accessibility labels',async t=>{
  const {doc,toggle}=await frame(t,'527','<button aria-label="Open settings"></button>');
  const button=doc.querySelector('button');
  assert.equal(button.getAttribute('aria-label'),'打开设置');
  button.setAttribute('aria-label','Buy Point Upgrade');
  await settle();
  assert.equal(button.getAttribute('aria-label'),'购买点数升级');
  await toggle(false);
  assert.equal(button.getAttribute('aria-label'),'Buy Point Upgrade');
});

test('Celestial dialogue and orb tutorial prefixes translate inside their boxes only',async t=>{
  for (const [id,area,s] of [['470','cutscene-overlay','You wake up and feel'],['641','tutorialContent','Welcome to Super Rarity']]) {
    const {doc,toggle}=await frame(t,id,'<div id="'+area+'">'+s+'</div>');
    assert.match(doc.getElementById(area).textContent,/[\u4e00-\u9fff]/);
    await toggle(false);
    assert.equal(doc.getElementById(area).textContent,s);
  }
});

test('Orb currency overlay drawing and measurement agree, without changing coordinates or native answers',async t=>{
  class Surface {
    fillText(...args){return args;}
    strokeText(...args){return args;}
    measureText(s){return s;}
  }
  const {toggle,w,dialogs}=await frame(t,'641','',w=>{w.CanvasRenderingContext2D=Surface;});
  const ctx=new Surface(),msg='CRITICAL · 5x DIAMONDS';
  assert.deepEqual(ctx.fillText(msg,18,34),['暴击 · 5 倍钻石',18,34]);
  assert.equal(ctx.measureText(msg),ctx.strokeText(msg,1,3)[0]);
  assert.equal(w.confirm('Use one QP respec? This resets every QoL Point upgrade and refunds the spent QP.'),false);
  assert.match(dialogs[0][1],/便利点/);
  await toggle(false);
  assert.equal(ctx.measureText(msg),msg);
});
