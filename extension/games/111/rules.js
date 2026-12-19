// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term,amount,timing})=>[
  [/^Play for (.+) in this Adverse Vaxxer reset\. Reward: ([\d,]+) AP\.$/,(_,t,n)=>'本次负面接种者重置后游玩 '+timing(t).replace('universe age','个宇宙年龄').replace('millenia','千年')+'。奖励 '+n+' 成就点。'],
  [/^Last save was (.+)s ago\. Average TPS = (.+)s\/tick\.$/,'上次保存于 $1 秒前，平均每次更新耗时 $2 秒。'],
  [/^which boost cases gain by (.+)$/,'使病例增长速度乘以 $1'],
  [/^(Get|Reach|Have) (.+?)\. Reward: ([\d.,]+) AP\.?$/,(_,verb,g,a)=>(verb==='Reach'?'达到 ':'获得 ')+amount(g)+'。奖励 '+a+' 成就点。'],
  [/^Increase the anti-distancing to (.+) ly\. Reward: (.+) AP\.$/,'将反距离提升至 $1 光年。奖励 $2 成就点。'],
  [/^Gain (.+) cases\/s\.$/,'每秒获得 $1 个病例。'],
  [/^Complete (.+) challenge[s]?\. Reward: (.+) AP\.$/,(_,k,v)=>'完成'+term(k)+'挑战。奖励 '+v+' 成就点。']
];
galaxyZh.collection('111','https://c0v1d-9119361.github.io/The-Plague-Tree/');
