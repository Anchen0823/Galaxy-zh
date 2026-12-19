// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term})=>[
  [/^(Earth|Metal|Divinity)\/s × completed (Expeditions|Crusades|Heaven Army) (.+)$/,(_,v,t,n)=>term(v)+'/秒 × 已完成的'+term(t)+' '+n],
  [/^(Life|Damage|Power|Will|Insight|Physical Training|Mental Training|Miners|Essence|Heat|Metal|Hunting|Training) ([×+\-].*)$/i,(_,k,v)=>term(k)+' '+v],
  [/^Reach (\S+) (Life|Damage|Power|Will|Insight|Essence)$/i,(_,n,k)=>term(k)+'达到 '+n],
  [/^Unlock [Nn]ew [Tt]raining [Aa]t (.+) Power$/,'战力达到 $1 解锁新的修炼项目'],
  [/^Train (.+)$/,(_,k)=>'修炼'+term(k)],
  [/^(\d[\d.,e+-]*) (Miners|Commanders|Archers|Warriors|Tanks|Golems)$/i,(_,v,k)=>term(k)+' '+v]
];
galaxyZh.edition('634','https://teckentech.github.io/Multiversal-Warrior/');
