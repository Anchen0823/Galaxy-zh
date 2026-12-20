const test = require('node:test');
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const {install, settle} = require('./harness.cjs');
const pins = require('./collection.json');
async function game(t, html = '') {
  const dom = new JSDOM('<!doctype html><body>' + html, {
    url: pins[893]['index.html'][0] + '?galaxy=1', runScripts: 'outside-only'
  });
  t.after(() => dom.window.close());
  await settle();
  const ext = install(dom);
  await settle();
  return {...ext, doc: dom.window.document};
}

test('893 distinguishes head count, a run of heads and consecutive event hits', async t => {
  const {doc, pack} = await game(t,
    '<h3>At Least X</h3><h2>Longest Streak</h2><div>Longest Streak</div>' +
    '<div>The Hot Streak</div><label>Message Template</label><p>"At least x heads in a row in n coins"</p>');
  assert.deepEqual(Array.from(doc.body.children, el => el.textContent), [
    '正面总数', '最长连续正面', '最长连击', '手气正旺', '结果示例', '“n 枚硬币中，至少连续出现 x 枚正面”'
  ]);
  assert.equal(pack.translate('At least 2 heads in 5 coins'), '5 枚硬币中，至少 2 枚是正面');
  assert.equal(pack.translate('At least 1 head in a row in 5 coins'), '5 枚硬币中，至少出现 1 枚正面');
  assert.equal(pack.translate('At least 4 heads in a row in 12 coins'), '12 枚硬币中，至少连续出现 4 枚正面');
  assert.equal(pack.translate('At least 1 head in 1 coin'), '1 枚硬币中，至少 1 枚是正面');
  assert.match(pack.translate('The n-th x-step Fibonacci number'), /未连出 x 枚正面的排列数/);
  assert.match(pack.translate('The length of the longest run of heads in n flips'), /最长一段连续正面的长度/);
});

test('893 translates both sides of a link without modifying math, input, or listener nodes', async t => {
  const {doc, toggle} = await game(t,
    '<p>Counts sequences with a heads streak of length x or more using an exact generalized ' +
    '<a href="#Fibonacci">Fibonacci</a> recurrence.</p>' +
    '<span class="katex">Fibonacci</span><textarea>Flip Results</textarea>' +
    '<input type="checkbox" checked><label>Show this popup after future formula purchases.</label>');
  const source = doc.querySelector('p');
  const link = source.querySelector('a');
  assert.match(source.textContent, /先用广义\s*斐波那契\s*递推/);
  assert.match(source.textContent, /2ⁿ/);
  assert.equal(link.getAttribute('href'), '#Fibonacci');
  assert.equal(doc.querySelector('.katex').textContent, 'Fibonacci');
  assert.equal(doc.querySelector('textarea').value, 'Flip Results');
  assert.equal(doc.querySelector('label').textContent, '以后解锁公式时也显示此说明');
  const checkbox = doc.querySelector('input');
  checkbox.click();
  await toggle(false);
  assert.match(source.textContent, /generalized Fibonacci recurrence\.$/);
  await toggle(true);
  assert.equal(source.querySelector('a'), link);
  assert.equal(checkbox.checked, false);
  assert.equal(link.textContent, '斐波那契');
});

test('893 updates a live result and restores the latest English and split action caption', async t => {
  const {doc, toggle} = await game(t,
    '<button class="goc-primary-action-button"><span>Flip</span> <span>All</span></button>' +
    '<b>Flip Results</b><p>At least 1 head in a row in 5 coins</p><em>97%</em><em>1.03</em>');
  const button = doc.querySelector('button');
  const result = doc.querySelector('p').firstChild;
  assert.equal(button.textContent.replace(/[\s\u200b]/g, ''), '全部抛掷');
  assert.equal(doc.querySelector('b').textContent, '抛掷结果');
  assert.equal(result.data, '5 枚硬币中，至少出现 1 枚正面');
  assert.deepEqual(Array.from(doc.querySelectorAll('em'), el => el.textContent), ['97%', '1.03']);
  result.data = 'At least 3 heads in a row in 8 coins';
  await settle();
  assert.equal(result.data, '8 枚硬币中，至少连续出现 3 枚正面');
  await toggle(false);
  assert.equal(button.textContent, 'Flip All');
  assert.equal(result.data, 'At least 3 heads in a row in 8 coins');
  await toggle(true);
  assert.equal(button.children.length, 2);
  assert.equal(result.data, '8 枚硬币中，至少连续出现 3 枚正面');
});

test('893 keeps ordinal rarity, tied rarity, event descriptions and action counts distinct', async t => {
  const {pack} = await game(t);
  const translate = text => pack.translate(text);
  assert.match(translate('2 heads or any prime at least as rare in 5 coins (3rd rarest of 3)'), /共 3 种，稀有度第 3/);
  assert.match(translate('Sum of 7 or any prime at least as rare in 1 d20 (joint rarest of 8)'), /共 8 种，并列最稀有/);
  assert.match(translate('Sum of 123 or any pandigital number at least as rare (base 4) in 8 dice (2nd rarest of 3)'), /4 进制，共 3 种，稀有度第 2/);
  assert.equal(translate('... being born a twin.'), translate('being born a twin.'));
  assert.match(translate('being born a twin.'), /双胞胎/);
  assert.equal(translate('Coins: Missing 18 blue'), '硬币还差 18 种蓝色事件');
  assert.equal(translate('Unlock coin formula (2/30)'), '解锁硬币公式（2/30）');
  for (const input of [
    '"At least x ones in n dice"', 'At least 4 identical values in a row in 8 dice',
    'At least 2 face cards in 9 draws', 'At least 3 critical misses (nat 1) in 4 d20s',
    'At least 2 numbers in first dozen in 7 spins', 'Numbers span at most 16 in 4 balls'
  ]) {
    assert.match(translate(input), /[\u4e00-\u9fff]/, input);
    assert.doesNotMatch(translate(input), /[A-Za-z]{2,}/, input);
  }
});
