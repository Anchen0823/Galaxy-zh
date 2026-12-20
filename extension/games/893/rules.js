// A Game of Chance — the hit described by a formula, the formula itself,
// and a streak of rare events are three different things.
galaxyZh.rules=({term})=>{
  const stuff={
    coin:['硬币','1 枚硬币'],die:['骰子','1 枚骰子'],dice:['骰子','1 枚骰子'],
    card:['扑克牌','1 张牌'],d20:['二十面骰','1 枚二十面骰'],roulette:['轮盘','1 个轮盘'],
    lottery:['彩票','1 颗彩票球'],ball:['彩票球','1 颗彩票球']
  };
  const product=k=>stuff[k.toLowerCase()]?.[0]||term(k);
  const rank=s=>s
    .replace(/joint rarest of (\S+)/,'共 $1 种，并列最稀有')
    .replace(/(?:joint )?(\d+)(?:st|nd|rd|th) rarest of (\S+)/,'共 $2 种，稀有度第 $1')
    .replace(/Nth rarest of m/,'共 m 种，稀有度第 N')
    .replace(/(?:the )?rarest of (\S+)/,'共 $1 种，最稀有');
  const types={'prime':'质数','Fibonacci number':'斐波那契数','perfect square':'平方数','triangular number':'三角数',
    'power of two':'2 的幂','happy number':'快乐数','cake number':'蛋糕数','Lucas number':'卢卡斯数',
    'palindrome':'回文数','repdigit':'重复数字','semiprime':'半质数','Catalan number':'卡特兰数',
    'abundant number':'盈数','narcissistic number':'自恋数','pandigital number':'全数字数','factorial':'阶乘','Kaprekar number':'卡普雷卡数',
    'automorphic number':'自守数','highly composite number':'高度合成数','practical number':'实用数',
    'multiple of 13':'13 的倍数','multiple of 21':'21 的倍数','multiple of 100':'100 的倍数',
    'Keith number':'基思数','Sophie Germain prime':'索菲·热尔曼质数'};
  const batch=(n,k)=>n+(/coin/.test(k)?' 枚硬币':/d20/.test(k)?' 枚二十面骰':/di[ce]/.test(k)?' 枚骰子':/card/.test(k)?' 张牌':/ball/.test(k)?' 颗球':/spin/.test(k)?' 次旋转':/draw/.test(k)?' 次抽取':' 次投掷');
  const rare=(n,q,k,r)=>'本次'+q+'为 '+n+'，计入同样或更罕见的'+(types[k]||term(k))+(r?'（'+rank(r)+'）':'');
// A result and the quoted template on a formula card use the same grammar.
  // The mode, sample size and optional rarity rank can all change on each roll.
  const atLeast={
    ones:'有 # 枚是 1 点','identical values in a row':'连续 # 枚点数相同',
    'dice alternating between 2 values':'连续 # 枚在两个点数间交替','mirrored pairs':'有 # 对镜像位置点数相同',
    'adjacent pairs never went down':'有 # 对相邻点数不下降','faces never turned up':'有 # 种点数没出现',
    'seat matches':'有 # 项的数值与位置序号相同','same-suited cards':'有 # 张同花色的牌',
    Sevens:'有 # 张 7','face cards':'有 # 张人头牌','number cards':'有 # 张数字牌',
    'prime ranks':'有 # 张点数为质数的牌','Fibonacci ranks':'有 # 张点数为斐波那契数的牌',
    'suit changes':'变换 # 次花色','ranks never turned up':'有 # 种点数没出现',
    'values counted themselves':'有 # 种点数的出现次数恰好等于该点数','critical misses (nat 1)':'有 # 次大失败（天然 1）',
    'prime numbers':'有 # 个质数','Fibonacci numbers':'有 # 个斐波那契数','square numbers':'有 # 个平方数',
    'triangular numbers':'有 # 个三角数','power-of-two numbers':'有 # 个数是 2 的幂',
    'same colors in a row':'连续 # 次同色','red numbers':'有 # 个红号','even numbers':'有 # 个偶数',
    'odd numbers':'有 # 个奇数','type numbers':'有 # 个指定奇偶性的号码',zeros:'命中零号 # 次',
    'alternating colors':'连续 # 次红黑交替','Tiers hits':'命中小区 # 次','Voisins hits':'命中零旁大区 # 次',
    'Orphelins hits':'命中孤儿区 # 次','neighbors of 0 (26, 32)':'命中零号邻格（26、32）# 次',
    'numbers never turned up':'有 # 个号码没出现','spins landed on their own seat number':'有 # 次号码等于旋转序号',
    'high numbers (25-49)':'有 # 个大号（25～49）','pairs (same number back-to-back)':'有 # 对相邻号码相同',
    'lucky numbers':'有 # 个幸运数字','single digit numbers':'有 # 个一位数','balls matching the bonus':'有 # 颗球与特别号相同'
  };
  const unusual={'sixes':'6 点','even die (2,4,6)':'偶数点','even dice (2,4,6)':'偶数点',Aces:'A',
    'natural 20s':'天然 20','draws of 13':'13'};
  const dozen={first:'一',second:'二',third:'三',dozen:'指定'};
  const results=[
    [/^At least (\S+) (.+)$/,(_,x,k)=>atLeast[k]?'至少'+atLeast[k].replace('#',x):null],
    [/^(\S+) (.+) or any count at least as unusual$/,(_,x,k)=>unusual[k]?unusual[k]+'出现 '+x+' 次，计入同样或更反常的次数':null],
    [/^Most common (?:number|rank|roll) \((.+)\) appeared (\S+) times? or more$/,'最常见的点数（$1）至少出现 $2 次'],
    [/^Average within (\S+) of π \(3.142\)$/,'平均点数与 π（约 3.142）的差不超过 $1'],
    [/^(\S+) complete sets? \(1-2-3-4-5-6\)$/,'集齐 $1 套 1～6 点'],
    [/^Adjacent sequence of length (\S+)$/,'连续 $1 枚的相邻点数都相差 1'],
    [/^(?:Longest p|P)alindrome of length (\S+)$/,'最长回文长度为 $1'],
    [/^(Ascending|Descending) run of (at least )?length (\S+)$/,(_,a,b,x)=>'连续'+(a==='Ascending'?'递增':'递减')+'的长度'+(b?'至少':'')+'为 '+x],
    [/^Staircase pattern of at least length (\S+)$/,'交替升降的长度至少为 $1'],
    [/^(?:Total gap|Gap) sum of (?:at least )?(\S+)(?: or more)?$/,'相邻差的绝对值之和至少为 $1'],
    [/^Total (?:D20 |spin |card rank )?sum of (\S+) or more$/,'总和至少为 $1'],
    [/^Running total strayed (\S+) off pace$/,'累计总和最多偏离期望 $1'],
    [/^(\S+) (?:in a row moved by the same step|spins stepping evenly)$/,'连续 $1 项构成等差数列'],
    [/^Odd seats total (\S+), even seats (\S+), (\S+) apart$/,'奇数位之和为 $1，偶数位之和为 $2，相差 $3'],
    [/^(\S+) odd-even runs? each longer than the last$/,'按奇偶分段，连续 $1 段长度递增'],
    [/^(\S+) dice tumbling face to face$/,'连续 $1 枚骰子都翻到相邻的面'],
    [/^Streak of (\S+) same (?:rank|values)$/,'连续 $1 次点数相同'],
    [/^Longest sequence of alternating colors is at least (\S+)$/,'至少连续 $1 张牌颜色交替'],
    [/^Collected (\S+) complete sets? of all 13 ranks$/,'集齐 $1 套 A 到 K 的全部点数'],
    [/^Adjacent straight of length (\S+)$/,'有 $1 张牌的点数连续递增 1'],
    [/^(\S+) cards? in a row climbed a rank in the same suit$/,'有 $1 张牌组成同花顺'],
    [/^(\S+) cards? following on$/,'连续 $1 张牌跟点数或跟花色'],
    [/^(\S+) cards? cycling through the suits$/,'连续 $1 张牌花色按顺序轮换'],
    [/^Alternating sequence of length (\S+)$/,'两个点数连续交替 $1 次'],
    [/^(\S+) complete sets? of 1-20$/,'集齐 $1 套 1～20 点'],
    [/^Chain of (\S+) (?:rolls?|spins?|balls?)$/,'连续 $1 项从第三项起都是前两项之和'],
    [/^At least (\S+) numbers in (\S+) dozen$/,(_,x,k)=>'至少 '+x+' 个号码落在'+(k==='dozen'?'指定':'第'+(dozen[k]||k))+'打'],
    [/^At least (\S+) in column (\S+)$/,'至少 $1 个号码落在第 $2 列'],
    [/^Red Sum beats Black Sum by at least (\S+)$/,'红号总和比黑号总和至少多 $1'],
    [/^Same number repeated (\S+) times consecutively$/,'同一号码连续出现 $1 次'],
    [/^(\S+) spins? in a row landed within two pockets$/,'连续 $1 次落在上一位置两格以内'],
    [/^(\S+) (?:spins?|balls?) with no number repeating$/,'连续 $1 个号码没有重复'],
    [/^At least (\S+) multiples of (\S+)$/,'至少有 $1 个数是 $2 的倍数'],
    [/^At least (\S+) balls ending in (\S+)$/,'至少 $1 颗球的尾数为 $2'],
    [/^Numbers span at most (\S+)$/,'最大号码与最小号码相差不超过 $1'],
    [/^Color streak of (\S+)$/,'连续 $1 颗球同色'],
    [/^Alternating colors length (\S+)$/,'连续 $1 颗球颜色交替'],
    [/^(\S+) consecutive numbers all appeared$/,'有 $1 个连续的号码全部出现']
  ];
  function result(s,stem,n,mode,extra) {
    const sum=/^(?:Sum of|Rank total) (\S+) or any (.+?) at least as rare(?: \(base (\S+)\))?$/.exec(stem);
    const prefix=batch(n,mode.toLowerCase())+'中，';
    if(sum){
      const meta=[sum[3]&&sum[3]+' 进制',extra].filter(Boolean).join('，');
      return prefix+rare(sum[1],'总和',sum[2],meta);
    }
    for(const [pattern,render] of results){
      const groups=pattern.exec(stem);
      if(!groups)continue;
      const phrase=typeof render==='function'?render(...groups):stem.replace(pattern,render);
      if(phrase)return prefix+phrase;
    }
    return null;
  }
  // Limit the matcher to known mode suffixes to leave prose and mathematical text alone.
  const sample=/^(.+) in (\S+) (die|dice|draws?|cards?|d20s?|D20 rolls?|rolls?|spins?|balls?)(?: \((.+)\))?$/;
  return [
    [sample,result],
    [/^Total sum of (\S+) balls? is (\S+) or more$/,'$1 颗球的号码总和至少为 $2'],
    [/^"(.+)"$/,(_,s)=>{
      const m=sample.exec(s.replace(/\b(length|odd|even|gap|col|spread)\b(?= in n |, | apart)/g,(_,k)=>({length:'x',odd:'a',even:'b',gap:'g',col:'c',spread:'d'})[k]));
      const zh=m?result(...m):s==='Total sum of n balls is x or more'?'n 颗球的号码总和至少为 x':null;
      return zh?'“'+zh+'”':null;
    }],
    [/^At least 1 head in a row in ([\d,]+) coins?$/i,'$1 枚硬币中，至少出现 1 枚正面'],
    [/^At least ([\d,x]+) heads? in a row in ([\d,n]+) coins?$/i,'$2 枚硬币中，至少连续出现 $1 枚正面'],
    [/^At least ([\d,x]+) heads? in ([\d,n]+) coins?$/i,'$2 枚硬币中，至少 $1 枚是正面'],
    [/^At least (\S+) alternating flips? in (\S+) coins?$/,'$2 枚硬币中，至少 $1 枚连续交替'],
    [/^(\S+) heads? or any (.+?) at least as rare in (\S+) coins?(?: \((.+)\))?$/,(_,v,k,n,r)=>n+' 枚中，'+rare(v,'正面数',k,r)],
    [/^Heads ratio is (\S+) off the Golden Ratio in (\S+) coins?$/,'$2 枚中，正面占比偏离黄金比例 $1'],
    [/^Longest (anti-)?palindrome of length (\S+) found in (\S+) coins?$/,(_,a,v,n)=>n+' 枚中，最长'+(a?'反':'')+'回文片段有 '+v+' 枚'],
    [/^At least (\S+) matching pairs? \(HH or TT\) in (\S+) coins?$/,'$2 枚中，至少 $1 对相邻硬币同面（正正或反反）'],
    [/^At least (\S+) separate runs? in (\S+) coins?$/,'$2 枚硬币至少分成 $1 个同面段'],
    [/^Balanced prefix of (\S+) or more from the first coin in (\S+) coins?$/,'从 $2 枚的开头取至少 $1 枚，其中正反各半'],
    [/^(\S+) of (\S+) groups? matched the digits of pi in (\S+) coins?$/,'$3 枚分成 $2 组，其中 $1 组与 π 的对应位相符'],
    [/^Matches Thue-Morse for (\S+) flips? in (\S+) coins?$/,'$2 枚中有连续 $1 枚与图厄–莫尔斯序列吻合'],
    [/^At least (\S+) mirrored pairs? in (\S+) coins?$/,'$2 枚中，至少有 $1 对镜像位置同面'],
    [/^Running total strayed (\S+) off pace in (\S+) coins?$/,'抛 $2 枚时，正反数最多相差 $1 枚'],
    [/^(\S+) of (\S+) seats? echoed the first half in (\S+) coins?$/,'$3 枚中，后半排 $2 个位置有 $1 个与前半排相同'],
    [/^Run of (\S+) matching flips? in (\S+) coins?$/,'$2 枚中，连续 $1 枚同面'],
    [/^(\S+) cells? matched the automaton across (\S+) coins?$/,'$2 枚中，自动机预测对了 $1 个位置'],
    [/^(\S+) of (\S+) heads? landed on marked seats? in (\S+) coins?$/,'$3 枚中有 $2 枚正面，其中 $1 枚落在标记位置'],
    [/^At least (\S+) returns? to level in (\S+) coins?$/,'抛 $2 枚时，至少有 $1 次正反数打平'],
    [/^Odd seats hold (\S+), even seats (\S+), (\S+) apart in (\S+) coins?$/,'$4 枚中，奇数位有 $1 枚正面，偶数位有 $2 枚，相差 $3 枚'],
    [/^Fell (\S+) below its own peak in (\S+) coins?$/,'抛 $2 枚时，分差最多从高点回落 $1 分'],
    [/^(\S+) streaks? each longer than the last in (\S+) coins?$/,'$2 枚中，连续 $1 段的长度依次递增'],
    [/^(\S+) flips? without a tie in (\S+) coins?$/,'抛 $2 枚时，最长有 $1 枚一直没有打平'],
    [/^(Coins|Dice|Cards|D20s|Roulettes|Lottery): Missing ([\d,]+) (blue|purple|gold|diamond|legendary|impossible)$/,(_,k,n,t)=>term(k)+'还差 '+n+' 种'+term(t)+'事件'],
    [/^View (.+?), needed for (.+)$/,(_,k,m)=>'查看'+term(m)+'所需的'+term(k)],
    [/^Unlocked in (.+)$/,(_,m)=>'在'+product(m)+'模式解锁'],
    [/^Discover (all )?([\d,]+) (areas|oceans|celestial bodies|planets|plants|species|fossils|elements)$/,(_,a,n,k)=>'发现'+(a?'全部 ':' ')+n+({areas:' 个地区',oceans:' 大洋',planets:' 颗行星','celestial bodies':' 个天体',plants:' 种植物',species:' 种生物',fossils:' 种化石',elements:' 种元素'})[k]],
    [/^Launch ([\d,]+) rockets?$/,'发射 $1 枚火箭'],
    [/^Unlock your first formula \((.+)\)$/,'解锁第一条公式（$1）'],
    [/^Unlock (\S+) formula \((.+)\)$/i,(_,k,v)=>'解锁'+product(k)+'公式（'+v+'）'],
    [/^Unlock powerful (.+?) formulas to earn more money\.$/,(_,k)=>'解锁新的'+product(k)+'计奖公式，提高每轮收益。'],
    [/^Buy (?:new|first) (\w+)$/i,(s,k)=>stuff[k.toLowerCase()]?'购买'+product(k):null],
    [/^Add (?:another|first) ([a-z0-9]+) and \+1% to Count Multiplier$/i,(s,k)=>stuff[k.toLowerCase()]?'增加 '+stuff[k.toLowerCase()][1]+'，数量倍率 +1%':null],
    [/^(.+) Value Boost Lv\. (\S+)$/,(_,k,v)=>product(k)+'价值加成 · '+v+' 级'],
    [/^Increases value by x(\S+) \(stacks with previous boosts\)$/,'收益 ×$1（与已有加成相乘）'],
    [/^(.+?) \(([\d,./]+)\)$/,(s,k,v)=>term(k)===k?null:term(k)+'（'+v+'）'],
    [/^Reduces cooldown \((.+)\)$/,(s,t)=>'缩短冷却时间（'+t.replace(/([\d.]+)s/g,'$1 秒')+'）'],
    [/^Flip (\S+) Coins?$/i,'抛掷 $1 枚硬币'],
    [/^(.+?) (?:Auto-play|Auto-Play)$/,(_,v)=>term(v)+'自动运行'],
    [/^(Auto-[A-Za-z]+) \((.+)\)$/,(_,k,v)=>term(k)+'（'+term(v)+'）'],
    [/^(\S+) hits? left$/i,'还差 $1 次命中'],
    [/^(\S+) completions?$/,'已完成 $1 轮'],
    [/^(\S+) rewards?$/,'$1 项奖励'],
    [/^~(\S+) actions?$/,'约 $1 次操作'],
    [/^([\d,.]+[kKMBT]?) (Super|Mega) (.+)$/,(_,n,k,v)=>n+' '+term(k)+term(v)],
    [/^([A-Z][a-z]+) Events \((.+)\)$/,(_,k,v)=>term(k)+'事件（'+v+'）'],
    [/^View the (.+?) event furthest from (.+) (Super|Mega) Currency$/,(_,k,n,r)=>'查看距离获得 '+n+' '+term(r)+'货币还差最多的'+term(k)],
    [/^View closest rewards in (.+), (\S+) hits? left, (.+)$/,(_,k,n)=>'查看'+term(k)+'中最接近的奖励，还差 '+n+' 次命中'],
    [/^Open (.+?) mode$/,(_,k)=>'打开'+term(k)+'模式'],
    [/^Show (\d+) Older Versions$/,'查看之前的 $1 个版本'],
    [/^(\d+) (second|minute|hour|day|week|month|year)s?$/,(_,n,k)=>n+' '+({second:'秒',minute:'分钟',hour:'小时',day:'天',week:'周',month:'个月',year:'年'})[k]],
    [/^(Super|Mega) (.+)$/,(s,k,v)=>term(v)===v?null:term(k)+term(v)]
  ];
};
galaxyZh.collection('893','https://gameofchance.pages.dev/');
(()=>{
  const pack=galaxyZh, before=pack.context;
  const main={Flip:'全部抛掷',Roll:'全部掷出',Draw:'全部抽取',Spin:'全部旋转',Throw:'全部投出',Launch:'全部发射',Dig:'全部挖掘',Isolate:'全部分离',Explore:'全部探索',Forage:'全部采集'};
  pack.context=(s,el)=>{
    if((s==='Game of Chance'||s==='GAME OF CHANCE')&&el?.closest('svg text'))return '概率游戏';
    if(el?.closest('.katex,math,svg text,code,pre,[contenteditable],.leaflet-control-attribution'))return s;
    if(el?.closest('.goc-primary-action-button')){
      // The UI renders the verb and All separately. Keep both nodes for React and restoration.
      if(s==='All')return '\u200b';
      if(Object.hasOwn(main,s))return main[s];
    }
    if(s==='Longest Streak'&&el&&!el.matches('h1,h2,h3,h4')&&!el.closest('[class*="cursor-pointer"]')&&!el.closest('[role=dialog]'))return '最长连击';
    if(s==='The'&&el?.querySelector('a[href*="Wald"]'))return '统计学中的';
    if(s==='The ancient'&&el?.querySelector('a'))return '古老的';
    if(s==='.'&&el?.querySelector('a[href*="olygonal"]'))return '在三角数上的特例。';
    return before(s,el);
  };
})();
