// The Christmas Tree 0.18.2. A text node can include multiple lines from v-html.
// Treat formatted numbers as opaque strings, including values beyond JS Number.
(() => {
  const t = galaxyZh.strings;
  galaxyZh.id = '949';
  galaxyZh.accepts = url => /^\/The-Christmas-Tree\/(?:index\.html)?$/.test(url.pathname);
  galaxyZh.canSuggest = s => s.length <= 450 && /[a-z]{3}/i.test(s) &&
    !/\d|[<>{}@]|https?:|^(?:Name:|Age:|Home code:|Infinity|NaN|undefined|null)\b|[\u4e00-\u9fff]/.test(s) &&
    !/[a-zA-Z0-9+/]{35,}/.test(s);
  Object.assign(galaxyZh.choices, {Christmas: '圣诞', XmasPlaid: '圣诞格纹'});
  Object.assign(t, {
    'The Christmas Tree': '圣诞树', 'Main Tab': '主页', Fireplaces: '壁炉', Sparks: '火花',
    'Side Hustles': '兼职', Hometown: '小镇', Quests: '任务', Courses: '雪道',
    Workshop: '工坊', 'Workshop Info': '工坊指南', 'Mode: Normal': '模式：普通',
    'Mode: Endless': '模式：无尽', 'Made by theothertallguy': '作者 theothertallguy',
    'New updates every day until Christmas!': '直到圣诞节，每天都有新内容！',
    'Sold out.': '已售罄。', 'Speed:': '速度：', 'Joy': '欢乐', 'Trees': '圣诞树', 'Trees.': '棵圣诞树。',
    'Christmas Cheer': '圣诞气氛', 'Christmas Magic': '圣诞魔法',
    'Reindeer Food': '驯鹿饲料', Reindeer: '驯鹿', 'Skill points': '技能点',
    'and': '和', ',': '，', 'ON': '开', 'OFF': '关',
    'Disable respec confirmation': '重新分配时不再询问'
  });
  const labels = {
    M:'魔法', T:'圣诞树', S:'雪花', Y:'圣诞柴', C:'现金', L:'传承', O:'挂饰', ST:'圣诞袜',
    LI:'彩灯', W:'花环', CU:'好奇心', J:'欢乐', SL:'雪橇', G:'姜饼', LE:'信件',
    TB:'蓝图', E:'精灵', R:'驯鹿'
  };
  const pieces = {G:'姜', S:'星', T:'树', F:'雪', C:'糖'};
  galaxyZh.context = (s, el) => {
    if (!el) return null;
    if (el.classList.contains('nodeLabel') && Object.hasOwn(labels, s)) return labels[s];
    if (s.length === 1 && Object.hasOwn(pieces,s) && el.closest('button[id^="clickable-g-"]'))
      return pieces[s];
    if (s === 'Hometown' && el.classList.contains('tabButton') &&
        el.closest('.upgRow')?.textContent.match(/Courses|雪道/)) return '滑雪场';
    return null;
  };

  const simple = [
    [/^Day (\d+) Goal: (.+) Christmas cheer\.$/, '第 $1 天目标：$2 圣诞气氛。'],
    [/^The Christmas Tree (v[\d.]+)$/, '圣诞树 $1'],
    [/^Dec (\d+)(?:st|nd|rd|th)$/, '12 月 $1 日'],
    [/^Congratulations! You have reached the goal for Day (\d+)\. Come back tomorrow for Day (\d+)!$/, '恭喜你完成第 $1 天的目标！明天再来挑战第 $2 天吧！'],
    [/^Reach 3\.00e55 Christmas cheer and 25 trees to unlock Yule Logs \(You have (\S+) and (\S+)\)$/, '解锁圣诞柴需要 3.00e55 圣诞气氛和 25 棵圣诞树（已有 $1 圣诞气氛、$2 棵圣诞树）'],
    [/^which are generating (\S+) pinecones per second$/, '每秒产生 $1 个松果'],
    [/^Your best Trees are (\S+)$/, '圣诞树历史最高数量为 $1 棵'],
    [/^Your best cash is (\S+)$/, '现金历史最高值为 $1'],
    [/^which are multiplying Christmas cheer by (\S+)x$/, '使圣诞气氛产量 ×$1'],
    [/^A snowdrift starts forming at (\S+) snowflakes\.$/, '达到 $1 片雪花时开始积雪。'],
    [/^A snowstorm starts forming at (\S+) snowflakes\.$/, '达到 $1 片雪花时引发暴风雪。'],
    [/^Snowflakes above (\S+) have their bonus raised to the power of (\S+)$/, '超过 $1 片的部分，雪花加成变为原来的 $2 次幂。'],
    [/^Snowflakes have their bonus raised to the power of (\S+)$/, '雪花加成变为原来的 $1 次幂。'],
    [/^Each snowflake upgrade bought mu[il]tiplies the cost of all snowflake upgrades by (\S+)x$/, '每购买一项雪花升级，所有雪花升级的价格 ×$1'],
    [/^Each outer snowflake upgrade bought mu[il]tiplies the cost of all snowflake upgrades by (\S+)x$/, '每购买一项外圈升级，所有雪花升级的价格 ×$1'],
    [/^(\S+) less$/, '减少 $1'],
    [/^You have (\S+) Hearth Flames to spend$/, '可分配炉火：$1'],
    [/^You have allocated (\S+) Hearth Flames$/, '已分配炉火：$1'],
    [/^Your yule logs produce (\S+) sparks per second$/, '圣诞柴每秒产生 $1 点火花'],
    [/^Sparks multiply pinecone gain by (\S+)x$/, '火花使松果产量 ×$1'],
    [/^which are providing a Legacy Boost of (\S+)x$/, '提供 $1 倍传承加成'],
    [/^which can store (\S+) ornaments each\.$/, '每盒可装 $1 个挂饰。'],
    [/^Orb ornaments boost pinecone ornaments effect by \+(\S+) each\.$/, '每个彩球挂饰使松果挂饰的效果 +$1。'],
    [/^Pinecone ornaments boost icicle ornaments effect by \+(\S+) each\.$/, '每个松果挂饰使冰柱挂饰的效果 +$1。'],
    [/^Icicle ornaments boost orb ornaments effect \)?by \+(\S+) each\.$/, '每个冰柱挂饰使彩球挂饰的效果 +$1。'],
    [/^Your boxes provide a total of (\S+) ornaments\.$/, '挂饰盒共提供 $1 个挂饰。'],
    [/^You have (\S+) ornaments to spend\.$/, '还可以分配 $1 个挂饰。'],
    [/^which ALWAYS multiply Christmas cheer by (\S+)x$/, '始终使圣诞气氛产量 ×$1'],
    [/^Restores your saved upgrades\. Christmas cheer gain is currently raised to the power of (\S+)$/, '回家将恢复先前的升级。当前圣诞气氛产量变为原来的 $1 次幂。'],
    [/^which are producing (\S+) white light per second$/, '每秒产生 $1 白光'],
    [/^(\S+)x white light gain$/, '白光产量 ×$1'],
    [/^\/(\S+) orb ornament cost$/, '彩球挂饰费用 ÷$1'],
    [/^\+(\S+) snowstorm exponent$/, '暴风雪指数 +$1'],
    [/^x(\S+) red and green light$/, '红光和绿光产量 ×$1'],
    [/^x(\S+) green and blue light$/, '绿光和蓝光产量 ×$1'],
    [/^x(\S+) red and blue light$/, '红光和蓝光产量 ×$1'],
    [/^You have (\S+) door hangers to hang wreaths with\.$/, '还有 $1 个门钩可用来挂花环。'],
    [/^(\S+)x curiosity\/sec$/, '每秒好奇心 ×$1'],
    [/^(\S+) base curiosity\/sec$/, '基础好奇心 $1/秒'],
    [/^Mult Growth: x(\S+) Mult Cost: x(\S+) Speed: (\S+) Speed Growth: x(\S+) Speed Cost: x(\S+)$/, '倍率成长 ×$1\n倍率费用 ×$2\n速度 $3\n速度成长 ×$4\n速度费用 ×$5'],
    [/^Multiplier: x(\S+)$/, '倍率：×$1'],
    [/^Level: (\S+) \(\+(\S+) free\)$/, '等级：$1（赠 $2 级）'],
    [/^Level (\d+): Reach (\S+) joy$/, '$1 级：达到 $2 欢乐'],
    [/^Level (\S+)$/, '等级 $1'],
    [/^Currently: \+(\S+)% to the base chance \(some encounters have negative bases\)$/, '当前：基础成功率 +$1%（部分遭遇的基础值为负）'],
    [/^(\S+) Skill Points, then multiply current score by x(\S+)$/, '$1 技能点，随后当前得分 ×$2'],
    [/^Chance drops after encounter (\d+), and you stay on the Extreme course\.$/, '第 $1 次遭遇后成功率将下降，此后一直停留在极限雪道。'],
    [/^Delicious! You get (\S+) gingerbread per cookie matched\.$/, '真好吃！每消除一块饼干可获得 $1 块姜饼。'],
    [/^Multiplies Christmas magic gain by (\S+)x$/, '圣诞魔法获取量 ×$1'],
    [/^Raise cash gain by \^(\S+)$/, '现金获取量变为原来的 $1 次幂'],
    [/^Get (\S+) extra ornaments\.$/, '额外获得 $1 个挂饰。'],
    [/^Name: (.+) Age: (\d+) Home code: (\S+)$/, '姓名：$1\n年龄：$2\n住址编码：$3'],
    [/^×(\S+) to adjacent toy makers$/, '相邻工匠产量 ×$1'],
    [/^who are using their knowledge to generate (\S+) insight per second$/, '运用知识，每秒产生 $1 点洞察力'],
    [/^and a Reindeer Team bonus of \^(\S+)$/, '驯鹿队的指数加成为 ^$1']
  ];

  const prefixes = {
    'Req: ': '需要：', 'Next: ': '下一级：', 'Next at ': '下一级需要 ',
    'You have made a total of ': '累计获得 ', 'You have ': '你有 ',
    'Cost: ': '花费：', 'Requires ': '需要 ', 'You are gaining ': '每秒获得 '
  };
  const values = /^(?:[-+×^]?[\d.,eEF⁻¹+-]+(?:\s*\/\s*[\d.,eEF⁻¹+-]+)?|[+-]?(?:Infinity|NaN))$/;
  const opts = /^(Currently|Stocking space left|Speed|Level|Current score|Encounters|Skill Points|Chance|Last Run Score|Last Run|Best Score|Furthest Run|Furthest Endless Run|Charging|Owned|Wooden toys|Electronic toys|Stuffed toys|In inventory|Progress):\s*(.*)$/;
  function numberLabel(n) {
    return n.replace(/^(\S+) encounters$/, '$1 次遭遇').replace(/^([\d.,eEF⁻¹+-]+)x$/, '$1 倍');
  }
  function quantity(s) {
    const item = /^([^ ]+(?: \/ [^ ]+)?) (.+)$/.exec(s);
    if (item && values.test(item[1]) && t[item[2]]) return item[1] + ' ' + t[item[2]];
    return null;
  }

  function cards(s) {
    let m = s.match(/^(.+) (\S+) saplings Boosts Christmas cheer gain by (\S+)x Requires (\S+) pinecones$/);
    if (m && t[m[1]]) return t[m[1]] + '\n\n' + m[2] + ' 株树苗\n圣诞气氛产量 ×' + m[3] + '\n需要 ' + m[4] + ' 松果';
    m = s.match(/^(.+?)(?: Boost: \^(\S+))? Requires (\S+) Hearth Flames$/);
    if (m && t[m[1]]) {
      // Keep the story and the effect on separate lines inside the fireplace card.
      const intro = t[m[1]].replace(/^(.+?[。！])/, '$1\n');
      return intro + (m[2] ? '\n加成：^' + m[2] : '') + '\n\n需要 ' + m[3] + ' 炉火';
    }
    m = s.match(/^(.+) (\S+?)((?:x\.| to the base pinecone gain exponent\.)) You have (\S+) (.+ ornaments) Requires (\S+) (.+)$/);
    if (m && t[m[1]] && t[m[5]] && t[m[7]]) {
      return t[m[1]] + m[2] + '。\n\n已有 ' + m[4] + ' ' + t[m[5]] + '\n需要 ' + m[6] + ' ' + t[m[7]];
    }
    m = s.match(/^Costs (\S+) (stocking space\..+) (\S+) stuffed$/);
    if (m) {
      let benefit = t[m[2]];
      const args = m[2].match(/^(.+ by) (\S+?)x\.?\s*\(base (\S+)x\)\.?$/);
      if (args && t[args[1]]) benefit = t[args[1]] + args[2] + '（基础 ' + args[3] + ' 倍）。';
      if (benefit) return '占用 ' + m[1] + ' ' + benefit + '\n\n已装入 ' + m[3] + ' 件';
    }
    m = s.match(/^Costs (\S+) (.+)\. (\S+)\/4 bought$/);
    if (m && t[m[2]]) return '花费 ' + m[1] + ' ' + t[m[2]] + '。\n\n已购 ' + m[3] + '/4';
    return null;
  }

  galaxyZh.dynamic = s => {
    if (!/[a-z]{2}/i.test(s)) return null;
    const q = quantity(s);
    if (q) return q;
    if (s.includes(' Requires ') || s.startsWith('Costs ')) {
      const card = cards(s);
      if (card) return card;
    }
    for (const [pattern, replacement] of simple)
      if (pattern.test(s)) return s.replace(pattern, replacement);

    let m = s.match(/^Reach (.+) to unlock \(You have (.+)\)$/);
    if (m && quantity(m[1]) && quantity(m[2]))
      return '达到 ' + quantity(m[1]) + '后解锁（现有 ' + quantity(m[2]) + '）';
    m = s.match(/^(v[\d.]+): December (\d+)(?:st|nd|rd|th): (.+)$/);
    if (m && t[m[3]]) return m[1] + ' · 12 月 ' + m[2] + ' 日 · ' + t[m[3]];
    m = s.match(/^Producing (\S+) (\w+ light) per second\.$/);
    if (m && t[m[2]]) return '每秒产生 ' + m[1] + ' ' + t[m[2]] + '。';
    m = s.match(/^(.+ Currently:)\s*(.*)$/);
    if (m && m[2].startsWith('+') && t[m[1] + ' +']) return t[m[1] + ' +'] + m[2].slice(1);
    if (m && t[m[1]]) return t[m[1]] + numberLabel(m[2]);
    m = s.match(/^(.+ by) (\S+?)x(\.?)$/);
    if (m && t[m[1]]) return t[m[1]] + m[2] + (m[3] ? '。' : '');
    m = s.match(opts);
    if (m && t[m[1] + ':']) return t[m[1] + ':'] + numberLabel(m[2]);
    m = s.match(/^(.+): (\S+) \/ (\S+)$/);
    if (m && t[m[1]]) return t[m[1]] + '：' + m[2] + ' / ' + m[3];
    m = s.match(/^Your best (.+) is (\S+)$/);
    if (m && t[m[1]]) return t[m[1]] + '历史最高值为 ' + m[2];
    for (const prefix of Object.keys(prefixes)) {
      if (!s.startsWith(prefix)) continue;
      const amount = quantity(s.slice(prefix.length).replace(/ per second$/, ''));
      if (amount) return prefixes[prefix] + amount;
    }
    return null;
  };
})();
