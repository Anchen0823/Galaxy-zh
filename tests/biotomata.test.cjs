const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { manifest, read } = require('./harness.cjs');

const entry = manifest.content_scripts.find(group => group.js.includes('games/570/rules.js'));
const scope = vm.createContext({});
for (const file of entry.js) {
  if (file === 'content.js') break;
  vm.runInContext(read(file), scope, { filename: file });
}
const pack = vm.runInContext('galaxyZh', scope);
const { translate } = pack;

test('BIOTOMATA loads in its game frame and keeps the original number notation', () => {
  assert.equal(entry.all_frames, true);
  assert.ok(pack.accepts(new URL('https://talos0248.github.io/Biotomata-Game/?galaxy=1')));
  assert.ok(!pack.accepts(new URL('https://talos0248.github.io/')));
  for (const n of ['7.5B', '7.5e9', '75e+6', '7,500,000,000']) {
    assert.equal(translate('Requires ' + n + ' INT. Must not be corrupted.'), '需要 ' + n + ' 点智力，且未受腐化。');
    assert.equal(translate('Spend ' + n + ' Mutagen in Total'), '累计消耗 ' + n + ' 突变原');
  }
  assert.equal(translate('Requires 1e17 BODY or 10B STR'), '需要 1e17 点躯体或 10B 点力量');
});

test('Combat tooltips keep status spans and handle a split less-than sign', () => {
  const desc = { closest: selector => selector.includes('.current-selected-move-description') };
  const poison = { closest: selector => selector.includes('.status-tooltip-poison') };
  assert.equal(translate('POISON', poison), '毒素');
  assert.equal(translate('POISON', desc), '中毒');
  const prefix = 'Deal a flat 300 PHYS damage. Fails if user has ';
  const suffix = '<100 MND.';
  const expected = '造成固定 300 点物理伤害。心智低于 100 时施放失败。';
  assert.equal(translate(prefix + suffix, desc), expected);
  assert.equal(translate(prefix, desc) + translate(suffix, desc), expected);
  assert.equal(translate('Strength'), '力量');
  assert.equal(translate('POWER'), '威力');
});

test('Archive dates, countdowns and the 12-hour setting use distinct formats', () => {
  assert.equal(translate('Jun 15, Tapati-XXV'), '塔帕蒂-XXV 年 6 月 15 日');
  assert.equal(translate('Monday, 4:53 PM'), '星期一 下午 4:53');
  assert.equal(translate('Thursday, 16:08'), '星期四 16:08');
  assert.equal(translate('2m 3d 1h 18m 1s ago'), '2个月3天1小时18分1秒前');
  assert.equal(translate('12h', { closest: () => null }), '12小时');
  assert.equal(translate('12h', { closest: s => s.includes('.settings-screen') }), '12 小时制');
});

test('Long-form text, uppercased cascade labels and save hints match in isolation', () => {
  assert.equal(translate('A pause. Cold, clinical silence. A scan passes over you.'), '短暂的停顿。冰冷无情的寂静。扫描光掠过你的身体。');
  assert.equal(translate('THE UNFATHOMABLE'), '不可名状者');
  assert.equal(translate('√(ACUITY)%'), '√(敏锐)%');
  assert.equal(pack.attribute('Save goes here...'), '在此粘贴存档……');
  assert.equal(pack.attribute('Agar Culture Image'), '琼脂培养基图像');
});
