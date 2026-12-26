(() => {
  const pack = galaxyZh;
  pack.id = '44';
  pack.accepts = loc => loc.hostname === 'yhvr.me' && /^\/cleansed\/(?:index\.html)?$/.test(loc.pathname);
  pack.context = (s, el) => s === '.' && el?.lastElementChild?.tagName === 'STRONG' ? '。' : null;
  pack.canSuggest = s => /^[a-z][a-z ,.!?'():-]{3,240}$/i.test(s);
  // This is a plain button, not a text input. Vue recreates it when Options opens.
  pack.button = {selector:'input#hardreset[type="button"]', captions:{'Hard Reset':'清空存档'}};
  const names = {
    'Home Crystal': '家园水晶', 'Shop Crystal': '商店水晶',
    'Automation Crystal': '自动化水晶', 'Luck Crystal': '幸运水晶',
    'Very Weak Darkness': '微弱黑暗', 'Weak Darkness': '轻度黑暗',
    'Mild Darkness': '中度黑暗', 'Darkness': '普通黑暗',
    'Somewhat Strong Darkness': '浓重黑暗', 'Strong Darkness': '强烈黑暗',
    'Very Strong Darkness': '深重黑暗', 'Extremely Strong Darkness': '极度黑暗',
    'Insane Darkness': '无边黑暗', 'Darkness Core': '黑暗核心', 'Barrier Block': '屏障'
  };
  Object.assign(pack.strings, names, {
    CLEANSED: '净化', 'glass shards': '枚玻璃碎片',
    'Not sure what to do?': '不知道从哪里开始？',
    'Wait a little bit until you see your first glass shard. Than try moving (using the arrow keys) to a tile that says "1" twice in a row to cleanse it.':
      '等第一枚玻璃碎片出现，移过去捡起它。再对着同一个标有「1」的格子连按两次方向键，就能净化它。',
    'Shining light on everything. Also lets you access the options.': '照亮四周。再次靠近即可打开设置。',
    'Shining light on everything. Also lets you access the shop.': '照亮四周。再次靠近即可打开商店。',
    'Shining light on everything. Also lets you access automation.': '照亮四周。再次靠近即可管理自动化。',
    'Shining light on everything. Also lets you access the luck-increaser-thingy.': '照亮四周。再次靠近即可使用好运加成器。',
    'Not very strong. You could modify your crystal to get rid of it with just': '不怎么强。用碎片改造水晶即可驱散，只需',
    'A little stronger, but still not too much. You could modify your crystal to get rid of it with': '强了一点，仍然很好对付。改造水晶并驱散它需要',
    'A bit strong. You could get rid of it with': '有点厉害。驱散它需要',
    'Regular darkness. You could get rid of it with': '普普通通的黑暗。驱散它需要',
    'You could get rid of it with': '驱散它需要',
    'How is this so strong??? You could get rid of it with': '怎么会这么强？！驱散它需要',
    'This is it. The cause of all this. You could get rid of it with': '就是它，一切的源头。驱散它需要',
    'The edge of the map.': '这里是地图的边界。', "You shouldn't be seeing this.": '你本不该看到这条提示。',
    '# shop': '# 商店', '# options': '# 设置', '# automation': '# 自动化',
    '# luck-increaser-thingy': '# 好运加成器',
    'You can no longer control brightness in the settings; it is now controlled by your current glass shards.':
      '亮度随当前持有的玻璃碎片数量变化，无法再手动调节。',
    'Reflection': '反射', 'Double shard gain from shards on the ground.': '拾取地面碎片时，收益翻倍。',
    'Better Shoes': '好鞋一双', 'Gain the ability to move 2 blocks at a time by holding [Shift].': '按住 [Shift] 每次移动 2 格。',
    'Make it worth it': '物有所值', 'Multiply shard gain by 3 if it came from a [2] or higher.': '[2] 级及以上格子的碎片收益 ×3。',
    "It's just luck, I'm telling you man": '都说了，全凭运气',
    'Double the chance of glass shards appearing on tiles that are [2] or higher.': '[2] 级及以上格子生成碎片的概率翻倍。',
    'A risky move': '险中求富',
    'Divide the chance of glass shards appearing by 10 on [3], but multiply their gain by 100.': '[3] 级格子生成碎片的概率降至 1/10，收益 ×100。',
    'The bigger, the better': '越大越好',
    'Multiply shard gain based on the tile it came from. (n^2)': '碎片收益乘以格子等级的平方（n²）。',
    "[4] still isn't powerful enough": '[4] 级还不够强',
    'Multiply shard gain by 10 if it came from a [4].': '[4] 级格子的碎片收益 ×10。',
    "i'm lazy": '懒人福音', 'Press [E] to move in the direction you last moved 20 times/s.': '按 [E] 沿上一次的方向自动移动，每秒 20 次。',
    'The biggerer, the betterer': '大大大，妙妙妙',
    'Multiply shard gain based on the tile it came from if the tile is [6] or higher. (n^(n/2))': '等级 n ≥ 6 的格子，碎片收益再乘以 n^(n/2)。',
    Automation: '自动拾取', 'Make the "sweep" faster.': '提高扫掠速度。',
    'Automation^2': '自动拾取²',
    'Pick up shards the instant they appear. Cost: 2,500,000,000 glass shards': '碎片一出现就会被拾取。花费 2,500,000,000 枚玻璃碎片。',
    'sold out :(': '已售罄 :('
  });
  pack.dynamic = s => {
    if (s.startsWith('| ') && Object.hasOwn(names, s.slice(2))) return '| ' + names[s.slice(2)];
    const patterns = [
      [/^([0-9,]+) shards?$/, '$1 枚碎片'],
      [/^Cost: (.+) glass shards$/, '花费 $1 枚玻璃碎片'],
      [/^Your base shard chance is currently (.+)$/, '碎片基础生成概率为 $1'],
      [/^Your base shard gain is currently (.+)$/, '碎片基础收益为 $1'],
      [/^You have (.+) luck tokens$/, '你有 $1 枚幸运币'],
      [/^(.+) glass shards -> 1 luck token$/, '$1 枚玻璃碎片 → 1 枚幸运币']
    ];
    for (const [pattern, replacement] of patterns) if (pattern.test(s)) return s.replace(pattern, replacement);
    return null;
  };
})();
