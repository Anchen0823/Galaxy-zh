// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term,timing})=>[
  [/^(.+?) \(([\d,./]+)\):?$/,(s,k,v)=>term(k)===k?null:term(k)+'（'+v+'）'],
  [/^Play Time: (.+)$/,(_,t)=>'游玩时长：'+timing(t)],
  [/^Barrels spawn (\d+) Tier[s]? higher$/,'新桶的初始等级 +$1'],
  [/^Next Beam in: (.+)$/,(_,t)=>'距下一道光束：'+timing(t)]
];
galaxyZh.collection('474','https://schrottii.github.io/sc2fmfr/');
