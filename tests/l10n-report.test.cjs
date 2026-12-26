'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {inventory, loadPins, selectGames, readSnapshots, verifyCache, sha256, BASE_COMMIT} = require('../scripts/l10n/registry.cjs');
const {buildReport, markdown, csv} = require('../scripts/l10n/report.cjs');
const {regressionSnapshots} = require('../scripts/l10n/probes.cjs');
const {auditSnapshot} = require('../scripts/l10n/dom.cjs');

let cachedGames;
const allGames = () => cachedGames ||= inventory();
const game7 = () => allGames().find(g => g.id === '7');
const sourceRef = {path: 'index.html', url: 'https://example.test/index.html', sha256: 'a'.repeat(64)};

function record(extra = {}) {
  return {id: 'observation-a', gameId: '7', pageId: 'main', stateId: 'start', type: 'button',
    selector: '#buy::text(0)', source: 'Costs 2 Gold', translated: '花费 2 金币',
    evidenceKind: 'runtime', sourceRefs: [sourceRef], ...extra};
}
function capture(extra = {}) {
  return {schemaVersion: 1, gameId: '7', pageId: 'main', stateId: 'start',
    evidenceKind: 'runtime', capture: {method: 'unit-test-only'}, sourceRefs: [sourceRef],
    url: 'https://example.test/', html: '<body>Costs 2 Gold</body>', ...extra};
}
function build(records, extra = {}) {
  return buildReport({games: [game7()], records, snapshots: [capture()], ...extra});
}
function temporary(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'galaxy-l10n-test-'));
  t.after(() => fs.rmSync(directory, {recursive: true, force: true}));
  return directory;
}

test('inventory covers all 39 packs and reuses all five existing pin manifests', () => {
  const games = allGames(), pins = loadPins();
  assert.equal(games.length, 39);
  assert.equal(new Set(games.map(g => g.id)).size, 39);
  assert.equal(Object.keys(pins).length, 39);
  const sources = new Set(Object.values(pins).flatMap(files => Object.values(files).map(pin => pin.pinFile)));
  assert.deepEqual([...sources].sort(), ['tests/batch.json', 'tests/collection.json', 'tests/originals.json', 'tests/pin.json', 'tests/wave.json']);
  assert.equal(pins['7']['index.html'].sha256, require('./collection.json')['7']['index.html'][1]);
  assert.equal(pins['949']['index.html'].sha256, require('./pin.json').sha256['index.html']);
  assert.ok(pins['949']['index.html'].url.includes(require('./pin.json').commit));
  assert.equal(game7().pinScope, 'entry-only');
  assert.ok(games.find(g => g.id === '949').originalPins['js/layers.js']);
  assert.ok(games.every(g => g.extensionFiles.length && g.extensionFiles.every(f => /^[a-f0-9]{64}$/.test(f.sha256))));
});

test('pilots follow the dated historical playtime ranking and omit specialist-reviewed games', () => {
  const pilots = selectGames(allGames(), 'pilots');
  assert.deepEqual(pilots.map(g => g.id), ['7', '262', '19']);
  assert.deepEqual(pilots.map(g => g.playtime.hours), [513848, 219820, 176877]);
  assert.ok(pilots.every(g => !g.specialistReviewed && g.playtime.date === '2026-12-20'));
  assert.ok(pilots.every(g => g.playtime.source === 'README.md' && g.playtime.sourceCommit === BASE_COMMIT));
  assert.deepEqual(selectGames(allGames(), '7,19').map(g => g.id), ['7', '19']);
  assert.throws(() => selectGames(allGames(), '999999'), /Unknown game/);
});

test('an empty run reports unknown coverage instead of zero or one hundred percent', () => {
  const report = buildReport({games: allGames(), records: [], snapshots: []});
  assert.equal(report.byEvidence.runtime.localizationCoveragePercent, null);
  assert.equal(report.byEvidence.runtime.qualityPassPercent, null);
  for (const game of report.games) {
    assert.equal(game.totalGameCoveragePercent, null);
    assert.equal(game.byEvidence.runtime.localizationCoveragePercent, null);
    assert.equal(game.stateStatus, 'unknown');
    assert.ok(game.unknownStates.some(s => s.stateId === 'runtime-not-sampled'));
  }
  assert.match(markdown(report), /未知/);
});

test('static, simulated and synthetic successes cannot inflate actual runtime coverage', () => {
  const rows = [record({source: 'Open upgrades', translated: 'Open upgrades'}),
    ...['synthetic', 'simulated', 'pinned-static'].map((kind, index) => record({
      id: 'non-runtime-' + index, evidenceKind: kind, source: 'Open upgrades', translated: '打开升级'})),
    record({id: 'number', selector: '#amount', source: '1.23e400', translated: '1.23e400'})];
  const report = build(rows);
  assert.equal(report.byEvidence.runtime.eligible, 1);
  assert.equal(report.byEvidence.runtime.retained, 1);
  assert.equal(report.byEvidence.runtime.localizationCoveragePercent, 0);
  for (const kind of ['synthetic', 'simulated', 'pinned-static']) {
    assert.equal(report.byEvidence[kind].eligible, 1);
    assert.equal(report.byEvidence[kind].localizationCoveragePercent, 100);
  }
  assert.equal(report.games[0].totalGameCoveragePercent, null);
});

test('repeated ticks are observations, while changed source values remain distinct samples', () => {
  const report = build([record(), record({id: 'observation-b', stateId: 'second-tick'}),
    record({id: 'observation-c', stateId: 'third-tick', source: 'Costs 3 Gold', translated: '花费 3 金币'})]);
  assert.equal(report.byEvidence.runtime.observations, 3);
  assert.equal(report.byEvidence.runtime.uniqueSamples, 2);
  assert.equal(report.byEvidence.runtime.eligible, 2);
  const same = report.records.find(r => r.source === 'Costs 2 Gold');
  assert.equal(same.observations, 2);
  assert.deepEqual(same.stateIds, ['start', 'second-tick']);
  assert.equal(same.observedTranslations.length, 1);
});

test('a later failed translation is reported with its own observed text rather than an earlier success', () => {
  const report = build([record(), record({id: 'failed-tick', stateId: 'later', translated: 'Costs 2 Gold'})]);
  assert.equal(report.byEvidence.runtime.uniqueSamples, 1);
  assert.equal(report.byEvidence.runtime.localizationCoveragePercent, 0);
  assert.ok(report.records[0].observedTranslations.includes('Costs 2 Gold'));
  const issue = report.findings.find(f => f.code === 'untranslated');
  assert.ok(issue);
  assert.equal(issue.translated, 'Costs 2 Gold', 'the finding must show the observation that actually failed');
});

test('page and text-type summaries preserve separate populations', () => {
  const report = build([record(), record({id: 'tooltip', type: 'tooltip', selector: '#buy@title', source: 'Click to buy', translated: '点击购买'}),
    record({id: 'description', type: 'description', selector: '#help', source: 'Unknown description', translated: 'Unknown description'}),
    record({id: 'settings', pageId: 'settings', source: 'Save', translated: '保存', selector: '#save'})]);
  const game = report.games[0];
  assert.equal(game.pages.find(p => p.pageId === 'main').byEvidence.runtime.eligible, 3);
  assert.equal(game.pages.find(p => p.pageId === 'settings').byEvidence.runtime.eligible, 1);
  assert.equal(game.textTypes.find(t => t.type === 'button').byEvidence.runtime.eligible, 2);
  assert.equal(game.textTypes.find(t => t.type === 'tooltip').byEvidence.runtime.eligible, 1);
  assert.equal(game.textTypes.find(t => t.type === 'description').byEvidence.runtime.localizationCoveragePercent, 0);
});

test('unknown late states remain explicit even when all opening samples translate', () => {
  const report = build([record()], {
    policy: {unknownStates: {default: [{stateId: 'late', label: '后期未知', reason: 'Not sampled'}]}},
    snapshots: [capture({unknownStates: ['rare-event']})]
  });
  const game = report.games[0];
  assert.equal(game.byEvidence.runtime.localizationCoveragePercent, 100);
  assert.equal(game.totalGameCoveragePercent, null);
  assert.ok(game.unknownStates.some(s => s.stateId === 'late'));
  assert.ok(game.unknownStates.some(s => s.stateId === 'rare-event'));
  assert.equal(game.stateStatus, 'partially-sampled');
  assert.match(markdown(report), /后期未知/);
});

test('source and snapshot byte mismatches fail closed before yielding audit samples', t => {
  const directory = temporary(t);
  fs.mkdirSync(path.join(directory, '7'));
  fs.writeFileSync(path.join(directory, '7/index.html'), 'original bytes');
  const game = {id: '7', originalPins: {'index.html': {url: 'https://example.test/', sha256: sha256('original bytes')}}};
  assert.equal(verifyCache(game, directory)[0].bytes.toString(), 'original bytes');
  fs.writeFileSync(path.join(directory, '7/index.html'), 'drifted bytes');
  assert.throws(() => verifyCache(game, directory), /SHA-256 mismatch/);

  const snapshotPath = path.join(directory, 'sample.json'), lockPath = path.join(directory, 'lock.json');
  fs.writeFileSync(snapshotPath, JSON.stringify(capture()));
  fs.writeFileSync(lockPath, JSON.stringify({schemaVersion: 1, files: [{path: 'sample.json', sha256: sha256(fs.readFileSync(snapshotPath))}]}));
  assert.equal(readSnapshots(directory, lockPath).snapshots.length, 1);
  fs.appendFileSync(snapshotPath, ' ');
  assert.throws(() => readSnapshots(directory, lockPath), /SHA-256 mismatch/);
});

test('a correctly locked runtime snapshot still needs hashed source references', t => {
  const directory = temporary(t), file = path.join(directory, 'sample.json'), lock = path.join(directory, 'lock.json');
  fs.writeFileSync(file, JSON.stringify(capture({sourceRefs: []})));
  fs.writeFileSync(lock, JSON.stringify({schemaVersion: 1, files: [{path: 'sample.json', sha256: sha256(fs.readFileSync(file))}]}));
  assert.throws(() => readSnapshots(directory, lock), /hashed source references/);
});

test('generated regression probes stay synthetic and reuse collection examples', async () => {
  const games = allGames();
  const all = regressionSnapshots(games);
  assert.deepEqual(all.map(s => s.gameId), games.map(g => g.id));
  assert.ok(all.every(s => s.evidenceKind === 'synthetic' && s.html.includes('probe-1')));
  const snapshots = regressionSnapshots(selectGames(games, 'pilots'));
  assert.deepEqual(snapshots.map(s => s.gameId), ['7', '262', '19']);
  assert.ok(snapshots.every(s => s.evidenceKind === 'synthetic' && s.capture.simulated === true));
  assert.match(snapshots[0].html, /Costs 92 Gold/);
  assert.match(snapshots[0].html, /1\.234e57/);
  const sampled = await auditSnapshot(snapshots[0]);
  const report = build(sampled.records, {snapshots});
  assert.equal(report.byEvidence.runtime.eligible, 0);
  assert.equal(report.byEvidence.runtime.localizationCoveragePercent, null);
  assert.ok(report.byEvidence.synthetic.eligible > 2);
});

test('JSON and Markdown reports retain actionable original/translation/location evidence', () => {
  const report = build([record({source: 'Open upgrades', translated: '打开 upgrades', selector: '#open::text(0)'})]);
  const serialized = JSON.parse(JSON.stringify(report));
  const issue = serialized.findings.find(f => f.code === 'residual-english');
  assert.ok(issue);
  assert.equal(issue.gameId, '7');
  assert.equal(issue.pageId, 'main');
  assert.equal(issue.type, 'button');
  assert.equal(issue.source, 'Open upgrades');
  assert.equal(issue.translated, '打开 upgrades');
  assert.equal(issue.sourceRefs[0].sha256, sourceRef.sha256);
  assert.equal(issue.selector, '#open::text(0)');
  const text = markdown(report);
  assert.match(text, /residual-english/);
  assert.match(text, /Open upgrades/);
  assert.match(text, /打开 upgrades/);
  assert.match(text, /#open::text\(0\)/);
});

test('CSV quotes embedded commas and newlines and neutralizes formula injection after whitespace', () => {
  const dangerous = ['=1+1', '+SUM(1,2)', '-1+2', '@SUM(1,2)', '\t=1+1', '\r=1+1', '\n=1+1', '  =1+1'];
  const report = {findings: dangerous.map((source, index) => ({id: 'f' + index, source,
    translated: 'quote "中文",\nsecond line', code: 'untranslated'}))};
  const output = csv(report);
  assert.ok(output.startsWith('\uFEFF"id",'));
  assert.match(output, /"quote ""中文"",\nsecond line"/);
  for (const value of dangerous) assert.ok(output.includes('"\'' + value.replaceAll('"', '""') + '"'), 'unsafe spreadsheet cell: ' + JSON.stringify(value));
});

test('static cache reuses verified pins and rejects changed bytes without overwriting evidence', async t=>{
  const {populate} = require('../scripts/l10n/fetch-static.cjs');
  const root = fs.mkdtempSync(path.join(os.tmpdir(),'galaxy-static-'));
  t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  const pins={'527':{'index.html':{url:'https://example.com/index.html',sha256:sha256('original')}}};
  let calls=0;
  const fetchPin=async url=>{
    calls++;
    assert.match(url,/raw\.githubusercontent\.com\/Troxi54\/Points-Progression\/[a-f0-9]{40}\/index\.html$/);
    return new Response('original');
  };
  assert.equal((await populate(root,pins,fetchPin)).fetched,1);
  assert.equal((await populate(root,pins,fetchPin)).fetched,0);
  assert.equal(calls,1);
  const file=path.join(root,'527/index.html');
  fs.writeFileSync(file,'old cache');
  await assert.rejects(populate(root,pins,async()=>new Response('drift')),/SHA-256 mismatch/);
  assert.equal(fs.readFileSync(file,'utf8'),'old cache');
});
