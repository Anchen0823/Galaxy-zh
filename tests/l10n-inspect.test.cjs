'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {inspectPair, englishResidue, numericTokens, templateKey, analyzeTemplates} = require('../scripts/l10n/inspect.cjs');

const row = (source, translated, extra = {}) => ({gameId:'7', pageId:'main', stateId:'initial', type:'body', source, translated, evidenceKind:'runtime', ...extra});
const codes = (source, translated, extra, policy) => inspectPair(row(source, translated, extra), policy).map(f => f.code);

test('language coverage detects mixed English instead of accepting any Chinese character', () => {
  assert.ok(codes('Costs 92 Gold', '花费 92 Gold').includes('residual-english'));
  assert.ok(codes('Gold', 'Gold').includes('untranslated'));
  assert.ok(codes('Gold', '').includes('untranslated'));
  assert.deepEqual(codes('Costs 92 Gold', '花费 92 金币'), []);
  assert.deepEqual(englishResidue('花费 92 Unknown Resource'), ['Unknown','Resource']);
  assert.deepEqual(englishResidue('Gold'), ['Gold']);
  assert.deepEqual(englishResidue('ON'), ['ON']);
  assert.deepEqual(englishResidue('Max'), ['Max']);
});

test('retained names require a reason and match the correct scope and word boundaries', () => {
  const policy = {allowlist:[{text:'Discord', reason:'Community platform brand', gameId:'7'}]};
  assert.deepEqual(englishResidue('Discord', row('', ''), policy), []);
  assert.deepEqual(englishResidue('Discord server', row('', ''), policy), ['server']);
  assert.deepEqual(englishResidue('Discordant', row('', ''), policy), ['Discordant']);
  assert.deepEqual(englishResidue('Discord', row('', '', {gameId:'19'}), policy), ['Discord']);
  assert.deepEqual(englishResidue('Discord', row('', ''), {allowlist:[{text:'Discord'}]}), ['Discord']);
  assert.deepEqual(englishResidue('Discord', row('', ''), {allowlist:[{pattern:'[',reason:'Invalid regex is not trusted'}]}), ['Discord']);
  assert.deepEqual(codes('Discord', 'Discord', {}, policy), []);
  assert.deepEqual(englishResidue('Vue.js', row('', ''), {allowlist:[
    {text:'Vue',reason:'Framework brand'}, {text:'Vue.js',reason:'Full library name'}
  ]}), []);
});

test('numeric notation, URLs, variables, and pure formulas are retained rather than untranslated', () => {
  for (const value of ['1.00e650000','ee7.3210e56','E1,234#67','1.511F274','F100.000e18','1.234 Qa','5.044 🎂','x + y','x²','x₂+y','pi*x^2','x','Infinity','https://example.com/game?v=19']) {
    assert.deepEqual(englishResidue(value), [], value);
    assert.deepEqual(codes(value, value), [], value);
  }
  assert.deepEqual(englishResidue('Gain x^2 + y points'), ['Gain','points']);
  assert.deepEqual(englishResidue('You have {{ format(player.points) }} Gold'), ['You','have','Gold']);
  assert.deepEqual(englishResidue('3ms 20s'), []);
});

test('number comparison preserves complete notation and duplicate counts, while allowing reordering', () => {
  assert.deepEqual(numericTokens('1.00e650000 7.5B 75e+6 7,500,000,000 ee7.3210e56 E1,234#67 1.511F274 F100.000e18 1.234 Qa'),
    ['1.00e650000','7.5B','75e+6','7,500,000,000','ee7.3210e56','E1,234#67','1.511F274','F100.000e18','1.234Qa']);
  assert.ok(!codes('At least 2 heads in 5 coins', '5 枚硬币中至少 2 枚正面').includes('number-damaged'));
  assert.ok(codes('Costs 2 Gold and 2 Magic', '花费 2 金币和魔法').includes('number-damaged'));
  assert.ok(codes('Costs 1e650000 Gold', '花费 1 金币').includes('number-damaged'));
  assert.ok(codes('Chance: 10%', '概率：10').includes('number-damaged'));
  assert.ok(!codes('Cost: −3 Gold', '花费：-3 金币').includes('number-damaged'));
  assert.ok(!codes('Power: x²', '威力：x^2').includes('number-damaged'));
  assert.deepEqual(codes('Stage-19', '阶段 19'), []);
  assert.ok(codes('Balance: -19 Gold', '余额：19 金币').includes('number-damaged'));
});

test('numeric semantic rewrites require exact source, translation, scope, and justification', () => {
  const source = 'Cooldown is 2x faster';
  const translated = '冷却时间减半';
  const exemption = {source,translated,gameId:'7',reason:'Reviewed reciprocal duration rewrite'};
  assert.ok(codes(source,translated).includes('number-damaged'));
  assert.ok(!codes(source,translated,{}, {numericExemptions:[exemption]}).includes('number-damaged'));
  assert.ok(codes(source,translated,{gameId:'19'}, {numericExemptions:[exemption]}).includes('number-damaged'));
  assert.ok(codes(source,'冷却时间减至四分之一',{}, {numericExemptions:[exemption]}).includes('number-damaged'));
});

test('term rules are scoped, enforce accepted variants, and do not match longer unrelated words', () => {
  const policy = {terms:[
    {gameId:'570',selector:'.base-stat',source:'Strength',targets:['力量']},
    {gameId:'570',selector:'.combat-stat',source:'Power',targets:['威力']},
    {gameId:'7',source:'Gold',targets:['金币']}
  ]};
  assert.ok(codes('Strength','威力',{gameId:'570',selector:'.base-stat'},policy).includes('term-inconsistent'));
  assert.ok(!codes('Strength','力量',{gameId:'570',selector:'.base-stat'},policy).includes('term-inconsistent'));
  assert.ok(!codes('Strength','威力',{gameId:'570',selector:'.base-statue'},policy).includes('term-inconsistent'));
  assert.ok(codes('Power','力量',{gameId:'570',selector:'body > p',contextSelectors:['.combat-stat']},policy).includes('term-inconsistent'));
  assert.ok(!codes('Goldsmith','金匠',{},policy).includes('term-inconsistent'));
  assert.ok(!codes('Gold','Gold',{},policy).includes('term-inconsistent'));
  assert.ok(codes('Gold','黄金',{},policy).includes('term-inconsistent'));
  assert.ok(codes('Costs 92 Gold','花费 92 Gold',{},policy).includes('term-inconsistent'));
  const points={terms:[{source:'Point',targets:['点数'],caseSensitive:true}]};
  assert.ok(!codes('at a certain point','在某个时刻',{},points).includes('term-inconsistent'));
  assert.ok(codes('Point generation','分数生产',{},points).includes('term-inconsistent'));
});

test('protected formula signatures detect variables, source TeX, and structural changes exactly', () => {
  const signature = 'math(mi:x,mo:^,mn:2);annotation:x^2';
  const good = inspectPair(row('Formula','公式',{type:'formula',formulaBefore:signature,formulaAfter:signature}));
  assert.deepEqual(good, []);
  for (const changed of ['math(mi:y,mo:^,mn:2);annotation:x^2','math(mi:x,mo:+,mn:2);annotation:x^2','math(mi:x,mo:^,mn:2);annotation:x^3']) {
    const issue = inspectPair(row('Formula','公式',{formulaBefore:signature,formulaAfter:changed})).find(f=>f.code==='formula-damaged');
    assert.equal(issue.severity,'error');
    assert.equal(issue.details.needsReview,false);
  }
  assert.ok(codes('Formula','公式',{formulaBefore:signature}).includes('formula-damaged'));
});

test('inline formulas detect operator and variable corruption but accept typography and reordered prose quantities', () => {
  assert.ok(codes('Effect: x + y','效果：x - y').includes('formula-damaged'));
  assert.ok(codes('Effect: x^2','效果：z^2').includes('formula-damaged'));
  assert.ok(codes('Effect: x^2','效果：x^3').includes('formula-damaged'));
  assert.ok(codes('Effect: x₂+y','效果：x₃+y').includes('formula-damaged'));
  assert.ok(codes('Effect: x₂+y','效果：z₂+y').includes('formula-damaged'));
  assert.ok(!codes('Effect: x × 2','效果：x * 2').includes('formula-damaged'));
  assert.ok(!codes('Effect: x²','效果：x^2').includes('formula-damaged'));
  assert.ok(!codes('At least 2 heads in 5 coins','5 枚硬币中至少 2 枚正面').includes('formula-damaged'));
  const formula = '10(x)^22.337 QiVg*2,502,050^995.332 No';
  assert.deepEqual(codes(formula,formula),[]);
});

test('explicit mathematical text labels remain eligible natural language', () => {
  assert.deepEqual(englishResidue('$P(\\text{no heads})=x$'), ['no','heads']);
  assert.ok(codes('$P(\\text{no heads})=x$','$P(\\text{no heads})=x$').includes('untranslated'));
  assert.deepEqual(englishResidue('$P(\\text{无正面})=x$'), []);
  assert.deepEqual(englishResidue('P(\\text{no heads})=x', {type:'formula'}), []);
});

test('rate-unit localization and signed display amounts do not masquerade as corrupted formulas', () => {
  assert.deepEqual(codes('Gain 10/s', '获得 10/秒'), []);
  assert.deepEqual(codes('Gold/s', '金币/秒'), []);
  assert.deepEqual(codes('Gain +2 Gold', '获得 +2 金币'), []);
  assert.ok(codes('Effect: sqrt(x)', '效果：sqrt(y)').includes('formula-damaged'));
  assert.ok(!codes('Effect: sqrt(x)', '效果：sqrt(x)').includes('formula-damaged'));
  assert.deepEqual(codes('Better Barrels (7/3,000):', '提升桶等级（7/3,000）'), []);
  assert.deepEqual(codes('Upper Coast (3/5 wins)', '北部海岸（胜场 3/5）'), []);
  assert.ok(codes('Effect: (x+y)/z', '效果：x+y/z').includes('formula-damaged'));
  assert.deepEqual(codes('Autoclickers - 0 ~ 0.00/s [33.33%]', '自动点击器 - 0 ~ 0.00/秒 [33.33%]'), []);
  assert.deepEqual(codes('Autoclickers - 0 ~ 0.00/sec [33.33%]', '自动点击器 - 0 ~ 0.00/秒 [33.33%]'), []);
  assert.ok(codes('Autoclickers - 0 ~ 0.00/s [33.33%]', '自动点击器 - 0 ~ 0.00/秒 [33.34%]').includes('number-damaged'));
  assert.deepEqual(codes('P: 1.234E+57', '威力：1.234E+57'), []);
  assert.ok(codes('P: 1.234E+57', '威力：1.234E+56').includes('number-damaged'));
});

test('dynamic gaps require distinct sampled values and keep synthetic evidence out of actual coverage', () => {
  const records = [
    row('Costs 92 Gold','花费 92 金币',{id:'observed',evidenceKind:'runtime'}),
    row('Costs 1e650000 Gold','Costs 1e650000 Gold',{id:'generated',evidenceKind:'synthetic'})
  ];
  assert.equal(templateKey(records[0].source),templateKey(records[1].source));
  const findings = analyzeTemplates(records);
  assert.equal(findings.length,1);
  assert.equal(findings[0].recordId,'generated');
  assert.equal(findings[0].details.includeInActualCoverage,false);
  assert.deepEqual(findings[0].details.byEvidenceKind,{runtime:{samples:1,misses:0},synthetic:{samples:1,misses:1}});
  assert.deepEqual(analyzeTemplates([records[0],records[0]]),[]);
  assert.deepEqual(analyzeTemplates([records[0],{...records[1],pageId:'different-page'}]),[]);
  const actualMiss = {...records[1],evidenceKind:'runtime'};
  assert.equal(analyzeTemplates([records[0],actualMiss])[0].details.includeInActualCoverage,true);
});

test('invalid input is reported without throwing, and findings do not mutate input', () => {
  assert.equal(inspectPair({source:'Gold',translated:null})[0].code,'invalid-record');
  assert.equal(inspectPair(null)[0].code,'invalid-record');
  const input = Object.freeze(row('Costs 92 Gold','花费 9 金币'));
  assert.ok(inspectPair(input).some(f=>f.code==='number-damaged'));
  assert.equal(input.translated,'花费 9 金币');
});
