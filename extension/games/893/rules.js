// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term,timing})=>[
  [/^(.+?) \(([\d,./]+)\)$/,(s,k,v)=>term(k)===k?null:term(k)+'（'+v+'）'],
  [/^Reduces cooldown \((.+)\)$/,(s,t)=>'缩短冷却时间（'+timing(t)+'）'],
  [/^Flip (\S+) Coins?$/i,'抛掷 $1 枚硬币']
];
galaxyZh.collection('893','https://gameofchance.pages.dev/');
