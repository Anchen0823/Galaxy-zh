// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term,timing,amount})=>[
  [/^Check back in (.+)$/i,(_,v)=>timing(v)+'后再来'],
  [/^XP to next level: (.+)$/,'升级所需经验：$1'],
  [/^You will unlock something new at level (.+)!$/,'达到 $1 级就能解锁新内容！'],
  [/^New feature unlocks at level (.+)$/,'新功能将在 $1 级解锁'],
  [/^Gain (.+) (XP|XPBoost|frozen tokens|Coins|Shards)( .*)?$/,(_,v,t,p)=>'获得 '+v+' '+term(t)+(p||'')],
  [/^Gain (.+) HP, (.+) DMG and (.+) DEF$/,'获得 $1 生命、$2 伤害和 $3 防御'],
  [/^Unbox a random (.+) crate\. Cost: (.+)$/,(_,t,v)=>'随机开启一个'+term(t)+'宝箱，花费 '+amount(v)],
  [/^Unbox a random (.+) crate$/,(_,t)=>'随机开启一个'+term(t)+'宝箱'],
  [/^Check Back when you reach Tier (.+)$/,'达到第 $1 阶时再来看看'],
  [/^D(\d+) Amount: (.+) Multiplier: (.+)$/,'第 $1 维　数量：$2　倍率：$3'],
  [/^Gain (.+) TimeDim(\d+) (.+)$/,'获得 $1 个第 $2 时间维度 $3'],
  [/^Reach level (\S+) to loop again.*$/,'达到 $1 级后可再次循环（超过 20 次循环后，每轮所需等级变为 10 倍）'],
  [/^Fight an area (\d+) foe$/,'挑战区域 $1 的敌人'],
  [/^Awaken a level (\d+) mighty boss$/,'唤醒 $1 级强力首领']
];
galaxyZh.edition('43','https://marcelacoplao.github.io/CheckBackMod/');
