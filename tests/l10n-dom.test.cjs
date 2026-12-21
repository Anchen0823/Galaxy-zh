'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const {auditSnapshot, formulaSignature} = require('../scripts/l10n/dom.cjs');
const collection = require('./collection.json');
const batch = require('./batch.json');

function snapshot(gameId, html, extra = {}) {
  gameId = String(gameId);
  return {schemaVersion: 1, gameId, pageId: 'test-page', stateId: 'synthetic-case',
    url: (collection[gameId] || batch[gameId])['index.html'][0] + '?galaxy=1',
    evidenceKind: 'synthetic', capture: {method: 'unit-test', simulated: true},
    sourceRefs: [], html: '<!doctype html>' + html, ...extra};
}
function bySource(records, source) { return records.filter(r => r.source === source); }

test('DOM audit uses the real game content scripts, retains mixed English and UI attributes', async () => {
  const input = snapshot(7, '<title>Gold</title><body><h1>Gold</h1>' +
    '<button id="buy" title="Gold">Costs 92 Gold</button>' +
    '<div aria-label="Gold">Gold and Unknown Resource</div>' +
    '<input placeholder="Gold" value="PLAYER-SAVE-42"><img alt="Gold"></body>');
  const original = JSON.stringify(input);
  const {records, diagnostics} = await auditSnapshot(input);
  assert.equal(JSON.stringify(input), original, 'the frozen original snapshot is never changed');
  assert.equal(bySource(records, 'Costs 92 Gold')[0].translated, '花费 92 金币');
  assert.equal(bySource(records, 'Costs 92 Gold')[0].type, 'button');
  assert.ok(bySource(records, 'Gold').some(r => r.type === 'title' && r.translated === '金币'));
  assert.ok(records.some(r => r.selector === '#buy@title' && r.translated === '金币'));
  assert.ok(records.some(r => r.attribute === 'aria-label' && r.translated === '金币'));
  assert.ok(records.some(r => r.attribute === 'placeholder' && r.translated === '金币'));
  assert.ok(records.some(r => r.source.includes('Unknown Resource')));
  assert.ok(!records.some(r => r.attribute === 'alt'), '#7 has not opted into alt translation');
  assert.ok(!JSON.stringify(records).includes('PLAYER-SAVE-42'));
  assert.ok(!diagnostics.some(d => d.severity === 'error'));
});

test('hidden regions and editable player content never enter the visible sample denominator', async () => {
  const {records, diagnostics} = await auditSnapshot(snapshot(7,
    '<head><style>.hidden-by-css {display:none}</style></head><body>' +
    '<p>Gold</p><p hidden>SECRET-HIDDEN</p><div style="display:none"><b>SECRET-DISPLAY</b></div>' +
    '<p class="hidden-by-css">SECRET-CSS</p><p style="visibility:hidden">SECRET-VISIBILITY</p>' +
    '<div style="visibility:hidden"><span style="visibility:visible">Costs 3 Gold</span></div>' +
    '<div style="opacity:0"><span>SECRET-TRANSPARENT</span></div>' +
    '<details><summary>Gold</summary><p>SECRET-DETAILS</p></details>' +
    '<details open><summary>Gold</summary><p>Costs 2 Gold</p></details>' +
    '<textarea title="Gold">SECRET-SAVE</textarea><input value="SECRET-INPUT">' +
    '<input type="password" title="SECRET-PASSWORD"><input type="hidden" placeholder="SECRET-HIDDEN-INPUT">' +
    '<div contenteditable title="SECRET-EDITABLE">SECRET-TEXT</div>' +
    '<span class="playerName">SECRET-NAME</span><span class="chat-message">SECRET-CHAT</span>' +
    '<pre>SECRET-CODE</pre><code>SECRET-EXAMPLE</code><script>SECRET-SCRIPT</script>' +
    '<p>{{ SECRET-BINDING }}</p><span translate="no">SECRET-EXCLUDED</span></body>'));
  assert.ok(records.some(r => r.source === 'Costs 2 Gold'));
  assert.ok(records.some(r => r.source === 'Costs 3 Gold'), 'child visibility can override a hidden ancestor');
  assert.ok(records.some(r => r.attribute === 'title' && r.source === 'Gold'), 'a static textarea hint is UI text');
  assert.doesNotMatch(JSON.stringify(records), /SECRET-/);
  const excluded = diagnostics.find(d => d.code === 'excluded-nodes');
  assert.ok(excluded.details.hidden >= 5);
  assert.ok(excluded.details.excluded >= 8);
  assert.ok(!diagnostics.some(d => d.severity === 'error'));
});

test('page and ancestor contexts retain the plague game distinction between UI meanings', async () => {
  const {records} = await auditSnapshot(snapshot(111,
    '<body><div id="buyable-e-31"><h3>UI Gain</h3></div>' +
    '<div id="buyable-ct-181"><h3>UI Gain</h3></div>' +
    '<div class="challenge"><button>Start</button></div><h2>Start</h2></body>'));
  const ui = bySource(records, 'UI Gain');
  assert.equal(ui.length, 2);
  assert.equal(ui[0].translated, '隔离外感染收益');
  assert.equal(ui[1].translated, '未接种感染收益');
  assert.ok(ui[1].contextSelectors.includes('#buyable-ct-181'));
  assert.equal(bySource(records, 'Start')[0].translated, '开始挑战');
  assert.equal(bySource(records, 'Start')[1].translated, '起点');
});

test('chance sibling headings and title context are preserved in actual DOM replay', async () => {
  const {records} = await auditSnapshot(snapshot(893,
    '<body><h2>Longest Streak</h2><div>Longest Streak</div>' +
    '<div><h2>Alternating Pattern</h2><small>The Zig-Zag</small></div>' +
    '<div><h2>Alternating Pattern</h2><small>The Swing</small></div><img alt="Super Fragment"></body>'));
  assert.deepEqual(bySource(records, 'Longest Streak').map(r => r.translated), ['最长连续正面', '最长连击']);
  assert.deepEqual(bySource(records, 'Alternating Pattern').map(r => r.translated), ['最长正反交替', '两数交替']);
  assert.ok(records.some(r => r.attribute === 'alt' && r.translated === '超级碎片'));
});

test('Biotomata status names retain contextual meaning and image label opt-in', async () => {
  const {records} = await auditSnapshot(snapshot(570,
    '<body><div class="status-tooltip-poison">POISON</div><div>POISON</div>' +
    '<section class="settings-screen">12h</section><div>12h</div><img alt="Agar Culture Image"></body>'));
  assert.deepEqual(bySource(records, 'POISON').map(r => r.translated), ['毒素', '中毒']);
  assert.deepEqual(bySource(records, '12h').map(r => r.translated), ['12 小时制', '12小时']);
  assert.ok(records.some(r => r.attribute === 'alt' && r.translated === '琼脂培养基图像'));
});

test('mathematical identifiers are protected while explicit formula labels are audited separately', async () => {
  const tex = 'P(\\text{no red-black alternation reaches }x)';
  const {records} = await auditSnapshot(snapshot(893,
    '<body><div class="katex"><span class="katex-mathml"><math><semantics><mrow>' +
    '<mi>rank</mi><mtext>no red-black alternation reaches </mtext><mi>x</mi><mo>+</mo><mn>2</mn>' +
    '</mrow><annotation encoding="application/x-tex">' + tex + '</annotation></semantics></math></span>' +
    '<span class="katex-html"><span class="mord text">no red-black alternation reaches </span>' +
    '<span class="mord mathnormal">x</span></span></div></body>'));
  const formulas = records.filter(r => r.type === 'formula');
  assert.equal(formulas.length, 1, 'MathML nested inside KaTeX is one protected formula root');
  assert.equal(formulas[0].source, tex);
  assert.equal(formulas[0].formulaBefore, formulas[0].formulaAfter, 'translatable math labels do not corrupt the signature');
  assert.equal(bySource(records, 'no red-black alternation reaches ').length, 2, 'both rendered/accessibility label layers are sampled');
  assert.ok(bySource(records, 'no red-black alternation reaches ').every(r => r.translated === '红黑交替长度均小于 '));
  assert.ok(!records.some(r => r.type !== 'formula' && ['rank', 'x', '2', '+', tex].includes(r.source)));
});

test('formula signatures detect changed operators, operands, exponent order and raw TeX', () => {
  const page = new JSDOM('<body><math><semantics><msup><mi>x</mi><mn>2</mn></msup>' +
    '<mo>+</mo><mn>3</mn><mtext>red</mtext><annotation encoding="application/x-tex">x^2+3</annotation></semantics></math></body>');
  try {
    const math = page.window.document.querySelector('math');
    const original = formulaSignature(math);
    math.querySelector('mtext').textContent = '红';
    assert.equal(formulaSignature(math), original);
    math.querySelector('mo').textContent = '-';
    assert.notEqual(formulaSignature(math), original);
    math.querySelector('mo').textContent = '+';
    math.querySelector('msup mn').textContent = '3';
    assert.notEqual(formulaSignature(math), original);
    math.querySelector('msup mn').textContent = '2';
    math.querySelector('msup').prepend(math.querySelector('msup mn'));
    assert.notEqual(formulaSignature(math), original);
    math.querySelector('msup').append(math.querySelector('msup mn'));
    assert.equal(formulaSignature(math), original);
    math.querySelector('annotation').textContent = 'x^3+2';
    assert.notEqual(formulaSignature(math), original);
  } finally { page.window.close(); }
});

test('repeated captures have stable IDs, updated values translate and evidence kinds are retained', async () => {
  const first = snapshot(7, '<body><p id="amount">Costs 92 Gold</p></body>', {evidenceKind: 'runtime'});
  const a = await auditSnapshot(first), b = await auditSnapshot(first);
  assert.deepEqual(a.records, b.records);
  assert.equal(a.records[0].evidenceKind, 'runtime');
  const next = await auditSnapshot({...first, stateId: 'next-tick', html: '<body><p id="amount">Costs 93 Gold</p></body>'});
  assert.equal(next.records[0].translated, '花费 93 金币');
  assert.notEqual(a.records[0].id, next.records[0].id);
  const simulated = await auditSnapshot({...first, evidenceKind: 'simulated'});
  assert.equal(simulated.records[0].evidenceKind, 'simulated');
});

test('event attributes, implicit option values and saved input survive a real translation pass', async () => {
  const {records, diagnostics} = await auditSnapshot(snapshot(7,
    '<body><a href="#gold" onclick="return false">Gold</a><button onclick="window.alert(1)">Gold</button>' +
    '<input value="PRIVATE-SAVE" type="text"><input type="checkbox" checked>' +
    '<select><option selected>Gold</option></select><textarea>PRIVATE-DATA</textarea></body>'));
  assert.ok(!diagnostics.some(d => d.severity === 'error'));
  assert.ok(records.some(r => r.source === 'Gold' && r.translated === '金币'));
  assert.doesNotMatch(JSON.stringify(records), /PRIVATE-/);
});

test('original and external scripts are inert; empty pages and unsupported surfaces stay explicit', async () => {
  const {records, diagnostics} = await auditSnapshot(snapshot(7,
    '<body><script>document.body.innerHTML = "EXECUTED"; throw new Error("executed")</script>' +
    '<script src="https://invalid.example/never-loaded.js"></script><canvas></canvas><iframe></iframe></body>'));
  assert.equal(records.length, 0);
  assert.ok(diagnostics.some(d => d.code === 'canvas-not-sampled'));
  assert.ok(diagnostics.some(d => d.code === 'iframe-not-sampled'));
  assert.ok(diagnostics.some(d => d.code === 'layout-not-measured'));
  const empty = await auditSnapshot(snapshot(7, '<body></body>'));
  assert.equal(empty.records.length, 0);
});

test('unknown evidence kinds and mismatched game URL fail closed', async () => {
  await assert.rejects(auditSnapshot(snapshot(7, '<body>Gold</body>', {evidenceKind: 'assumed-complete'})), /evidenceKind/);
  await assert.rejects(auditSnapshot(snapshot(7, '<body>Gold</body>', {gameId: '262'})), /expected game pack #262/);
});
