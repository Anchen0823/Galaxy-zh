// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term,amount})=>[
  [/^(celestial points|points|prestige points|grass|trees|crystals|infinity points) \((.+)\/s\)\.?$/i,(_,t,n)=>term(t)+'（'+n+'/秒）'],
  [/^Universe (\d+)$/,'宇宙 $1'],[/^Feature ([IVX]+)$/,'功能 $1'],
  [/^(Rank|Tier|Tetr|Pent|Factor) (\d+)$/i,(_,t,n)=>term(t)+' '+n],
  [/^Unlocks (.+)\.$/,(s,t)=>term(t)!==t?'解锁'+term(t)+'。':null],
  [/^Next at (.+)$/,(_,v)=>'下一个需要 '+amount(v)],
  [/^Reset for (.+)$/,(_,v)=>'重置可得 '+amount(v)]
];
galaxyZh.edition('470','https://icecreamdudes.github.io/celestial_incremental/');
