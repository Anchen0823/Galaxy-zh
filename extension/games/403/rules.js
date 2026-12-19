// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term})=>[
  [/^(HP|D|P|Q|Base Dmg): (.+)$/,(_,k,n)=>term(k)+'：'+n],
  [/^lvl (.+)$/i,'等级 $1'],
  [/^(.+) Pickaxe$/,(s,k)=>term(k)===k?null:term(k)+'矿镐'],
  [/^Hold (SHIFT|CTRL) to buy (\d+)$/,'按住 $1 一次购买 $2 个']
];
galaxyZh.collection('403','https://veprogames.github.io/idle-mine-remix/');
