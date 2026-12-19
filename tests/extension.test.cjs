const test = require('node:test');
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const vm = require('node:vm');
const {install, read, manifest, settle, extension} = require('./harness.cjs');
const fs = require('node:fs');
const path = require('node:path');
const url = 'https://theothertallguy.github.io/The-Christmas-Tree/';

async function fixture(t, markup='', location=url, settings={}) {
  const dom = new JSDOM('<!doctype html><title>The Christmas Tree</title><body>' + markup,
    {url:location, runScripts:'outside-only'});
  t.after(() => dom.window.close());
  await settle();
  const ext = install(dom, settings);
  await settle();
  return {...ext,w:dom.window,doc:dom.window.document};
}

test('MV3 targets the game frame only, and all declared files are packaged', () => {
  assert.equal(manifest.manifest_version, 3);
  assert.deepEqual(manifest.permissions, ['storage']);
  assert.equal(manifest.host_permissions, undefined);
  for (const entry of manifest.content_scripts) {
    assert.equal(entry.matches.length,1);
    assert.ok([url+'*','https://demonin.com/games/arrayGame/*','https://yhvr.me/cleansed/*',
      'https://little-dig-ga.me/*', ...Object.values({...require('./batch.json'), ...require('./collection.json')}).map(files=>files['index.html'][0].replace(/index\.html$/,'')+'*'),
      ...Object.values(require('./wave.json')).map(files=>files['index.html'][0]+'*')].includes(entry.matches[0]));
    assert.ok(entry.all_frames);
    for (const file of entry.js) {
      new vm.Script(read(file));
      assert.doesNotMatch(read(file), /\b(?:localStorage|sessionStorage|fetch|eval|innerHTML|XMLHttpRequest)\b/);
    }
    for (const file of entry.css||[]) assert.ok(read(file).length);
  }
  for (const [size,file] of Object.entries(manifest.icons)) {
    const data=fs.readFileSync(path.join(extension,file));
    assert.equal(data.readUInt32BE(16),+size);
    assert.equal(data.readUInt32BE(20),+size);
  }
  assert.ok(read(manifest.action.default_popup).includes('popup.js'));
});
test('known and dynamic game labels, safety of unrecognized names and large numbers', async t => {
  const {pack} = await fixture(t);
  const samples = [
    ['The Christmas Season Begins','圣诞季开始了'],
    ['Day 18 Goal: 1.9e96000 Christmas cheer.','第 18 天目标：1.9e96000 圣诞气氛。'],
    ['Reach 1.00e9 Christmas cheer to unlock (You have 10 Christmas cheer)','达到 1.00e9 圣诞气氛后解锁（现有 10 圣诞气氛）'],
    ['Req: 10 / 1.00e9 Christmas cheer','需要：10 / 1.00e9 圣诞气氛'],
    ['Next: 50 / 12,345 trees','下一级：50 / 12,345 圣诞树'],
    ['Cost: 1e-1000 Christmas magic','花费：1e-1000 圣诞魔法'],
    ['2e96,000 / e1.901e31 Christmas cheer','2e96,000 / e1.901e31 圣诞气氛'],
    ['Currently: ^1.001','当前效果：^1.001'],
    ['(1.23e400/sec)','(1.23e400/秒)'],
    ['(9.41 OOM^2s/sec)','(9.41 数量级^2/秒)'],
    ['(0.01 OOM^OOMs/sec)','(0.01 数量级^OOM/秒)'],
    ['Time Played: 2d 10h 3m 0.40s','游戏时长：2天 10小时 3分 0.40秒'],
    ['Speed: 10.00','速度：10.00'],
    ['  Dec 2nd\n','  12 月 2 日\n'],
    ['Level: 12 (+3 free)','等级：12（赠 3 级）'],
    ['Level 10: Reach 1.00e18 joy','10 级：达到 1.00e18 欢乐'],
    ['Mult Growth: x2.02 Mult Cost: x5.00 Speed: 3.00 Speed Growth: x3.00 Speed Cost: x1.50',
      '倍率成长 ×2.02\n倍率费用 ×5.00\n速度 3.00\n速度成长 ×3.00\n速度费用 ×1.50'],
    ['Name: Arya Conrad\nAge: 8\nHome code: 002349','姓名：Arya Conrad\n年龄：8\n住址编码：002349'],
    ['First Name DAV-JOY','名字 DAV–JOZ'],
    ['+6 Skill Points, then multiply current score by x1.05','+6 技能点，随后当前得分 ×1.05'],
    ['You have 4 door hangers to hang wreaths with.','还有 4 个门钩可用来挂花环。'],
    ['You have 11.00 pinecones','你有 11.00 松果'],
    ['Costs 25 stocking space. Multiplies snowflake gain by 1,000x.(base 1000x)\n\n1 stuffed',
      '占用 25 格容量。雪花获取量 ×1,000（基础 1000 倍）。\n\n已装入 1 件'],
    ['A true Christmas classic. Boosts Christmas cheer and Christmas magic gain by 6x. You have 1 orb ornaments Requires 1.00e20 Christmas magic',
      '永不过时的圣诞经典。圣诞气氛与圣诞魔法获取量 ×6。\n\n已有 1 个彩球挂饰\n需要 1.00e20 圣诞魔法'],
    ['不变','不变'],['1.2e88','1.2e88'],['__proto__','__proto__']
  ];
  for (const [input,output] of samples) {
    assert.equal(pack.translate(input),output,input);
    assert.equal(pack.translate(output),output);
  }
  for (const [key,zh] of Object.entries(pack.strings)) {
    assert.ok(zh && !zh.includes('§') && !zh.includes('undefined'),key);
    assert.equal(pack.translate(key),zh);
  }
});
test('live updates, latest original on disable, safe form controls and event listeners', async t => {
  const {doc,w,status,toggle} = await fixture(t,
    '<button>Save</button><textarea>Save</textarea><input value="Save"><div contenteditable>Save</div><div id="readout">Cost: 1 cash</div>');
  const btn=doc.querySelector('button'), text=doc.getElementById('readout').firstChild;
  let calls=0;
  btn.addEventListener('click',()=>calls++);
  assert.equal(doc.title,'圣诞树');
  assert.equal(btn.textContent,'保存');
  assert.equal(doc.querySelector('textarea').value,'Save');
  assert.equal(doc.querySelector('input').value,'Save');
  assert.equal(doc.querySelector('[contenteditable]').textContent,'Save');
  text.data = 'Cost: 3 cash';
  text.data = 'Cost: 4.00e111 cash';
  await settle();
  assert.equal(text.data,'花费：4.00e111 现金');
  const tip=doc.createElement('div');
  tip.textContent='You have 10 Christmas cheer';
  doc.body.append(tip);
  await settle();
  assert.equal(tip.textContent,'你有 10 圣诞气氛');
  await toggle(false);
  assert.equal(text.data,'Cost: 4.00e111 cash');
  assert.equal(doc.title,'The Christmas Tree');
  assert.equal(doc.documentElement.dataset.galaxyZh,undefined);
  assert.equal(status().active,false);
  text.data='You have 123 Christmas magic';
  await toggle(true);
  assert.equal(text.data,'你有 123 圣诞魔法');
  btn.click();
  assert.equal(calls,1);
  assert.equal(w.localStorage.length,0);
});
test('no changes outside the actual game entry point', async t => {
  const {doc,status} = await fixture(t,'Save',url+'demo.html');
  assert.equal(doc.body.textContent,'Save');
  assert.equal(status(),undefined);
});
test('native dialogs preserve the actual answer and required confirmation phrase', async t => {
  const {w,toggle,dialogs} = await fixture(t);
  assert.equal(w.confirm('Are you sure you want to do this? You will lose all your progress!'),false);
  assert.match(dialogs[0][1],/失去全部进度/);
  assert.equal(w.prompt('Paste your save here','backup'),null);
  assert.deepEqual(dialogs[1],['prompt','请在此粘贴存档','backup']);
  w.prompt('Are you sure you want to reset this row? It is highly recommended that you wait until the end of your current run before doing this! Type "I WANT TO RESET THIS" to confirm');
  assert.match(dialogs[2][1],/请输入 I WANT TO RESET THIS/);
  w.confirm('Some unrelated message');
  assert.equal(dialogs[3][1],'Some unrelated message');
  await toggle(false);
  w.prompt('Paste your save here');
  assert.equal(dialogs[4][1],'Paste your save here');
});
test('the compact puzzle, tree abbreviations and original keys remain distinct',async t => {
  const {doc,toggle}=await fixture(t,'<div class="nodeLabel">S</div><button id="clickable-g-17"><span>S</span></button><span id="raw">S</span>');
  assert.equal(doc.querySelector('div').textContent,'雪花');
  assert.equal(doc.querySelector('button').textContent,'星');
  assert.equal(doc.querySelector('#raw').textContent,'S');
  await toggle(false);
  assert.equal(doc.body.textContent,'SSS');
});
test('local fallback skips numbers and inputs, and never displaces the built-in dictionary',async t => {
  const {doc,chrome,status}=await fixture(t,'<a>Save</a><p>Future title</p><p>Current points 1234</p><textarea>secret</textarea>');
  assert.deepEqual([...status().pending],['Future title']);
  await chrome.storage.local.set({'glossary:949':{Save:'错误','Future title':'新标题'}});
  assert.equal(doc.querySelector('a').textContent,'保存');
  assert.equal(doc.querySelector('p').textContent,'新标题');
  assert.equal(status().pending.length,0);
  await chrome.storage.local.set({'glossary:949':{}});
  assert.equal(doc.querySelector('p').textContent,'Future title');
});
test('popup controls the game without the tabs permission', async t => {
  const game = await fixture(t,'<button>Save</button>');
  const popup = new JSDOM(read('popup.html'),{runScripts:'outside-only',url:'https://test.invalid/popup.html'});
  t.after(()=>popup.window.close());
  const {document:doc}=popup.window;
  popup.window.chrome={...game.chrome,runtime:{getManifest:()=>manifest},tabs:{
    query:async()=>[{id:12}],sendMessage:async()=>game.status()
  }};
  new vm.Script(read('catalog.js')).runInContext(popup.getInternalVMContext());
  new vm.Script(read('popup.js')).runInContext(popup.getInternalVMContext());
  await settle();
  assert.equal(doc.querySelector('#zh').getAttribute('aria-pressed'),'true');
  assert.ok(doc.querySelector('#launch').hidden);
  assert.match(doc.querySelector('#assist').href,/assist.html\?tab=12/);
  await doc.querySelector('#en').onclick();
  assert.equal(game.doc.body.textContent,'Save');
  assert.equal(doc.querySelector('#en').getAttribute('aria-pressed'),'true');
  await doc.querySelector('#zh').onclick();
  assert.equal(game.doc.body.textContent,'保存');
});
test('local helper responds to a simulated Translator, stores only the translation and can stop',async t=>{
  const game=await fixture(t,'<p>Fresh text</p>');
  const helper=new JSDOM(read('assist.html'),{runScripts:'outside-only',url:'https://test.invalid/assist.html?tab=11&game=949'});
  t.after(()=>helper.window.close());
  const {document:doc}=helper.window;
  helper.window.chrome={...game.chrome,tabs:{sendMessage:async()=>game.status()}};
  helper.window.Translator={availability:async()=>'available',create:async()=>({translate:async()=>'新内容',destroy(){}})};
  new vm.Script(read('catalog.js')).runInContext(helper.getInternalVMContext());
  new vm.Script(read('assist.js')).runInContext(helper.getInternalVMContext());
  await settle();
  const button=doc.querySelector('#start');
  assert.equal(button.disabled,false);
  await button.onclick();
  assert.equal(game.doc.body.textContent,'新内容');
  assert.equal(game.state['glossary:949']['Fresh text'],'新内容');
  await button.onclick();
  assert.equal(button.textContent,'开始补译');
});
