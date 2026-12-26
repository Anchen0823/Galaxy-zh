// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({timing})=>[
  [/^Gain (\S+?)\s*XPBoost$/,'获得 $1 经验加成'],
  [/^Gain (\S+) RP$/,'获得 $1 研究力'],
  [/^Gain (\S+) Tokens?$/,'获得 $1 代币'],
  [/^Gain x(\S+) Replicanti$/,'复制体数量 ×$1'],
  [/^XP to next level: (.+)$/,'升级所需经验：$1'],
  [/^You will unlock something new at level (.+)$/,'达到 $1 级时解锁新内容'],
  [/^Gain (.+) XP$/,'获得 $1 经验'],
  [/^Check back in (.+)$/,(_,v)=>timing(v)+'后再来领取']
];
galaxyZh.collection('726','https://marcelacoplao.github.io/CheckBackReclocked/');
