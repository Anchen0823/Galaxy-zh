// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term})=>[
  [/^(.+) \((.+) wins?\)$/,(_,n,v)=>term(n)+'（胜场 '+v+'）'],
  [/^XP to Level (\d+)$/,'升至 $1 级所需经验'],
  [/^game speed: (.+)x$/,'游戏速度：$1 倍'],
  [/^([\d,.]+)% of (.+)$/,(_,v,t)=>term(t)+'的 '+v+'%'],
  [/^damage to a single target (.+?) times? every$/,'的伤害。每次攻击 $1 次，间隔']
];
galaxyZh.collection('144','https://talaxi.github.io/balladofheroes/');
