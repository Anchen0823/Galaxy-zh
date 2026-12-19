// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term})=>[
  [/^New Area Unlocked: (.+)$/,(_,n)=>'解锁新区域：'+term(n)],
  [/^(.+), Defeated$/,(_,n)=>'已击败'+term(n)],
  [/^(\d[\d,.]+|\d) (?:AP|Action Points)$/,'$1 行动点'],
  [/^Lv\.? (\d+)$/,'等级 $1'],
  [/^([A-Za-z -]+) Lv\.? (\d+)$/,(_,n,l)=>term(n)+' 等级 '+l]
];
galaxyZh.edition('570','https://talos0248.github.io/Biotomata-Game/');
