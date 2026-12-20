const test = require('node:test');
const assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');
const { install, settle } = require('./harness.cjs');
const url = require('./collection.json')['111']['index.html'][0] + '?galaxy=1';

async function frame(t, body = '') {
  const dom = new JSDOM('<!doctype html><body>' + body, { url, runScripts: 'outside-only' });
  t.after(() => dom.window.close());
  await settle();
  const ext = install(dom);
  await settle();
  return { ...ext, w: dom.window, doc: dom.window.document };
}

test('Plague Tree translates compound buyables and restores the latest tick', async (t) => {
  const { doc, toggle } = await frame(
    t,
    '<button class="buyable"><h2>UnPower Gain</h2><span>Multiply severity gain by 20.042. Cost: 9.862e19 severity Effect: 9.811e670x Amount: 7+519</span></button>' +
      '<input value="20.042 cases"><textarea>Virus Points</textarea>'
  );
  const button = doc.querySelector('button');
  const node = button.querySelector('span').firstChild;
  let clicks = 0;
  button.addEventListener('click', () => {
    clicks++;
  });
  assert.equal(button.firstChild.textContent, '脱壳能量收益');
  assert.equal(node.data, '严重度收益 ×20.042\n花费：9.862e19 严重度\n效果：9.811e670x\n数量：7+519');
  const next =
    'Reduce auto-reset cooldown by 10% (MAXED). Cost: 2.573e34 UnBoosted Viruses Cooldown: 0.0100s Amount: 100';
  node.data = next;
  await settle();
  assert.equal(
    node.data,
    '自动重置冷却时间缩短 10%（已满级）\n花费：2.573e34 未加强病毒\n冷却：0.0100 秒\n数量：100'
  );
  button.click();
  assert.equal(clicks, 1);
  assert.equal(doc.querySelector('input').value, '20.042 cases');
  assert.equal(doc.querySelector('textarea').value, 'Virus Points');
  await toggle(false);
  assert.equal(node.data, next);
  await toggle(true);
  assert.match(node.data, /已满级/);
  assert.equal(node, button.querySelector('span').firstChild);
});

test('Plague Tree preserves changing prices, rates and non-scientific number styles', async (t) => {
  const { pack } = await frame(t);
  for (const n of [
    '1.000e47',
    '11.280e45',
    '1.234 Qa',
    'E1,234#67',
    '2.985 ar',
    '5.044 🎂',
    'ee7.3210e56',
    '1.511F274',
  ]) {
    const en = 'Multiply severity gain by ' + n + '. Cost: ' + n + ' severity Effect: 5.27x Amount: 1+2';
    assert.equal(pack.translate(en), '严重度收益 ×' + n + '\n花费：' + n + ' 严重度\n效果：5.27x\n数量：1+2');
  }
  const formula = '10(x)^22.337 QiVg*2,502,050^995.332 No';
  assert.equal(pack.translate(formula), formula);
  assert.equal(pack.translate('Cost: 2.000 unvaxxed severity'), '花费：2.000 未接种严重度');
  assert.equal(pack.translate('Cost: 6.251 gravitons of AnT-Black Hole Mass'), '花费：6.251 个引力子的反 T 黑洞质量');
  assert.equal(
    pack.translate('Get F100.000e18 cases. Reward: 100 AP, replicant interval is 2x faster.'),
    '达到 F100.000e18 病例。奖励 100 成就点，复制间隔减半。'
  );
  assert.equal(pack.translate('Notation: Mixed Engineering'), '记数法：混合工程记数法');
});

test('Plague Tree covers late milestones, challenges, odds, shortcuts and timers', async (t) => {
  const { pack } = await frame(t);
  const pairs = [
    [
      "Reset for 1.000e69 UnBoosted Viruses in 4m 20.696s without 'Deadly Exponent' (28)",
      '不购买「致命指数」，在 4分 20.696秒内重置获得 1.000e69 未加强病毒（里程碑 28）',
    ],
    ['1m 9.333s Best Reset Time (21)', '最快重置用时 1分 9.333秒（里程碑 21）'],
    ['1.000e30 Deadly Crows in 10m 0.000s (41)', '在 10分 0.000秒内获得 1.000e30 致命乌鸦（里程碑 41）'],
    ['Uncoaters are useless. (In Challenge) (Completed)', '脱壳器失效。（挑战中）（已完成）'],
    [
      'Even Lose Streak:8 (Win Multiplier:1.234, Next:1.587), Highest Win Streak:17',
      '押红黑连败 8 次（胜利倍率：1.234，下一级：1.587），最高连胜：17',
    ],
    ['Shift+R:Reset for unvaxxed replicators', 'Shift+R：重置以获得未接种复制器'],
    [
      'Last save was 2m 17.020s ago. Average TPS = 0.052s/tick.',
      '上次保存于 2分 17.020秒前，平均每次更新耗时 0.052 秒。',
    ],
    ['Gain 23.200 LaBas/s per CorVid', '每个鸦病毒每秒产生 23.200 拉巴斯'],
    ['Quarantined Infecter scaling start:28.43', '隔离感染者成本增长起点：28.43'],
  ];
  for (const [en, zh] of pairs) assert.equal(pack.translate(en), zh, en);
});

test('Plague Tree distinguishes layer abbreviations, upgrade titles and challenge actions', async (t) => {
  const { doc, toggle } = await frame(
    t,
    '<div class="treeNode">UI<span class="tooltip">3 unvaxxed infectivity</span></div>' +
      '<div class="challenge"><button>Start</button></div><h3>Start</h3>' +
      '<button class="buyable" id="buyable-e-31">UI Gain</button>' +
      '<button class="buyable" id="buyable-ct-181">UI Gain</button>' +
      '<button class="upg" id="upgrade-ct-461"><h3>An</h3></button><sup>R</sup>'
  );
  const txt = (sel) => doc.querySelector(sel).textContent;
  assert.equal(doc.querySelector('.treeNode').firstChild.data, 'UI');
  assert.equal(txt('.tooltip'), '3 未接种传染力');
  assert.equal(txt('.challenge button'), '开始挑战');
  assert.equal(txt('body > h3'), '起点');
  assert.equal(txt('#buyable-e-31'), '隔离外感染收益');
  assert.equal(txt('#buyable-ct-181'), '未接种感染收益');
  assert.equal(txt('.upg h3'), '反');
  assert.equal(txt('sup'), 'R');
  await toggle(false);
  assert.equal(txt('.upg h3'), 'An');
  assert.equal(txt('.challenge button'), 'Start');
});

test('Plague Tree covers the changing scale comparisons, ticker, and end screen', async (t) => {
  const { pack } = await frame(t);
  const tower = pack.translate(
    'If every 10 in the cases power tower were 1 centimeter tall, the power tower would be 12.000 kilometers tall (1.356 times taller than Mount Everest).'
  );
  assert.match(tower, /幂塔.*12.000 千米.*珠穆朗玛峰.*1.356 倍/);
  const years = pack.translate(
    'If you wanted to finish writing out your cases amount at a rate of 3 digits per second, you would need to start it in 2,500 BCE (200 years before the rise of Maya).'
  );
  assert.match(years, /公元前 2,500 年.*玛雅文明兴起.*200 年/);
  assert.equal(pack.translate('Virus detected!'), '检测到病毒！');
  assert.match(
    pack.translate('Congratulations! You have reached the end and infected this game, but for now...'),
    /恭喜通关/
  );
  assert.match(
    pack.translate(
      "Autobuy 'Unquarantined Enzymes', RNA increases 'Severe Tiredness' exponent and 'Uncoated Cases'."
    ),
    /自动购买.*重度乏力.*脱壳病例/
  );
});

test('Plague Tree translates native dialogs without changing responses or typed confirmation', async (t) => {
  const { w, dialogs, toggle } = await frame(t);
  const reset =
    'Are you sure you want to reset this row? It is highly recommended that you wait until the end of your current run before doing this! Type "I WANT TO RESET THIS" to confirm';
  assert.equal(w.prompt(reset, 'unchanged'), null);
  assert.match(dialogs[0][1], /重置这一行.*I WANT TO RESET THIS/);
  assert.equal(dialogs[0][2], 'unchanged');
  assert.equal(
    w.confirm('Are you sure you want to respec? This will force you to do a "CTNA" reset as well!'),
    false
  );
  assert.match(dialogs[1][1], /重新分配.*CTNA 重置/);
  w.alert(
    "Invalid value found in player, named 'Uu.power'. Please let the creator of this mod know! You can refresh the page, and you will be un-NaNed."
  );
  assert.match(dialogs[2][1], /Uu\.power.*无效数值/);
  await toggle(false);
  w.prompt(reset);
  assert.equal(dialogs[3][1], reset);
});
