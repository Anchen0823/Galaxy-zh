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
test('893 distinguishes mirror pairs, rank, suits and the bonus ball in live outcomes', async t => {
  const {pack} = await game(t);
  const rows = [
    ['1 six or any count at least as unusual in 12 dice', /6 点.*1 次.*罕见/],
    ['At least 1 mirrored pair in 8 cards', /1 对镜像位置点数和花色都相同/],
    ['At least 3 mirrored pairs in 8 dice', /3 对镜像位置点数相同/],
    ['At least 1 mirrored pair in 8 spins', /1 对镜像位置号码相同/],
    ['At least 1 critical miss (nat 1) in 1 d20', /1 次大失败（天然 1）/],
    ['At least 1 neighbor of 0 (26, 32) in 7 spins', /零号邻格（26、32）1 次/],
    ['1 Ace or any count at least as unusual in 12 cards', /A 出现了 1 次/],
    ['Most common number (27) appeared 3 times or more in 20 balls', /号码（27）至少出现 3 次/],
    ['At least 1 ball matching the bonus in 8 balls', /除最后一颗外，至少有 1 颗球与特别号相同/],
    ['At least 1 ball ending in 9 in 5 balls', /1 颗球的尾数为 9/],
    ['At least 2 values counted themselves in 5 balls', /2 种号码的出现次数等于号码本身/],
    ['"At least x mirrored pairs in n cards"', /“n 张牌中，至少有 x 对镜像位置点数和花色都相同”/],
    ['"Odd seats total odd, even seats even, gap apart in n balls"', /奇数位之和为 a，偶数位之和为 b，相差 g/]
  ];
  for (const [input, expected] of rows) assert.match(pack.translate(input), expected, input);
});

test('893 translates explicit KaTeX labels in both layers, preserving the source and math identifiers', async t => {
  const tex = 'P(\\text{no red-black alternation reaches }x)';
  const {doc, toggle} = await game(t,
    '<div class="katex"><span class="katex-mathml"><math><semantics><mrow>' +
    '<mi>rank</mi><mtext>no red-black alternation reaches </mtext><mi>x</mi>' +
    '</mrow><annotation encoding="application/x-tex">' + tex + '</annotation></semantics></math></span>' +
    '<span class="katex-html"><span class="mord text"><span class="mord">no&nbsp;red-black&nbsp;alternation&nbsp;reaches </span></span>' +
    '<span class="mord mathnormal">x</span><span class="mord text">suit</span>' +
    '<span class="mord text">unlisted</span></span></div>');
  const text = selector => doc.querySelector(selector).textContent;
  assert.equal(text('mtext'), '红黑交替长度均小于 ');
  assert.equal(text('.katex-html .text'), '红黑交替长度均小于 ');
  assert.equal(text('.mathnormal'), 'x');
  assert.equal(text('mi'), 'rank');
  assert.equal(text('annotation'), tex);
  assert.equal(doc.querySelectorAll('.text')[1].textContent, '花色');
  assert.equal(doc.querySelectorAll('.text')[2].textContent, 'unlisted');
  await toggle(false);
  assert.equal(text('mtext'), 'no red-black alternation reaches ');
  assert.equal(text('.katex-html .text'), 'no\u00a0red-black\u00a0alternation\u00a0reaches ');
  assert.equal(text('annotation'), tex);
  await toggle(true);
  assert.equal(text('mtext'), '红黑交替长度均小于 ');
});

test('893 handles split articles locally and restores labels when a card or image is reused', async t => {
  const {doc, toggle} = await game(t,
    '<kbd>A</kbd><b>In</b><span>A <a href="https://en.wikipedia.org/wiki/Repdigit">Repdigit</a></span>' +
    '<p>The <a href="https://en.wikipedia.org/wiki/Gambler%27s_fallacy">Gambler&#39;s fallacy</a></p>' +
    '<div><h2>Alternating Pattern</h2><small>The Zig-Zag</small></div>' +
    '<div><h2>Alternating Pattern</h2><small>The Swing</small></div>' +
    '<img alt="Super Fragment">');
  assert.equal(doc.querySelector('kbd').textContent, 'A');
  assert.equal(doc.querySelector('span').textContent, '判断总和是否为 重位数');
  assert.equal(doc.querySelector('p').textContent, '这就是所谓的 赌徒谬误');
  assert.deepEqual(Array.from(doc.querySelectorAll('h2'), node => node.textContent), ['最长正反交替','两数交替']);
  const img = doc.querySelector('img');
  assert.equal(img.alt, '超级碎片');
  img.alt = 'Mega Fragment';
  await settle();
  assert.equal(img.alt, '极限碎片');
  await toggle(false);
  assert.equal(img.alt, 'Mega Fragment');
  assert.equal(doc.querySelector('p').textContent, "The Gambler's fallacy");
});

test('893 covers examples, variables and later progression help without changing saved inputs', async t => {
  const {pack, doc} = await game(t, '<textarea>Impossible Room</textarea>');
  const rows = [
    ['The number of natural 20s rolled', /天然 20 的次数/],
    ['The average of all dice values', /所有骰子的平均点数/],
    ['Distinct outcomes per position: 52 (rank and suit must both match)', /52.*点数和花色/],
    ['The number of spins landing in a column', /指定列/],
    ['How many earlier balls carry the same number as the last one', /最后一颗球/],
    ['How it works', /计算原理/],
    ['Most Common Rank', /最常见点数/],
    ['Divisible by 13', /13 的倍数/],
    ['The Impossible Room', /不可能之屋/],
    ['How Field Jackets work', /化石护套/],
    ['Discover all 118 elements to unlock Universe.', /118.*宇宙/],
    ['At least 1 alternating flip in 2 coins', /连续交替/],
    ['With replacement, any adjacent pair has a 1/13 chance of matching ranks.', /放回.*1\/13/]
  ];
  for (const [input, expected] of rows) assert.match(pack.translate(input), expected, input);
  assert.equal(doc.querySelector('textarea').value, 'Impossible Room');
});
