// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term})=>[
  [/^Completion Progress: (\S+%) at (\S+) Found$/,'收集进度：$1（已发现 $2）'],
  [/^(\S+) Generations\/Min$/,'每分钟生成 $1 次'],
  [/^(\S+) Base Rarity$/,'基础概率：$1'],
  [/^(\S+) With Luck$/,'计入幸运后的概率：$1'],
  [/^Found On: (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d+)(?:st|nd|rd|th)?, (\d{4})$/,(_,m,d,y)=>'发现日期：'+y+' 年 '+('JanFebMarAprMayJunJulAugSepOctNovDec'.indexOf(m)/3+1)+' 月 '+d+' 日'],
  [/^(\S+) Blocks Mined\.?$/,'已挖掘 $1 块'],
  [/^(\S+) Revealed\.$/,'已揭露 $1 块。'],
  [/^Mine your first (.+) Ore!$/,(_,t)=>'挖到第一块'+term(t)+'级矿物！'],
  [/^Mine (\S+) blocks[.!]?$/i,'挖掘 $1 个方块。'],
  [/^Craft The Tree of Life Upgrade (\d+)!$/,'制作生命之树的第 $1 级升级！'],
  [/^(Fission|Craft) (.+?)[!.]?$/,(_,v,k)=>(v==='Fission'?'分解 ':'制作 ')+term(k)],
  [/^Completed: (True|False)$/,(_,b)=>'已完成：'+(b==='True'?'是':'否')],
  [/^Remaining:(.+)$/,'剩余：$1'],
  [/^Mining In: (.+)$/i,'开采位置：$1'],
  [/^(\S+) (Ability Mined|Ability Revealed|Luck|Cave Luck|Cave Type Luck|Ability Activation Rate|Pickaxe Consistency|Generations\/Minute|Cave Modifier|Powerups Ready|Speed)$/,(_,n,k)=>({'Ability Mined':'技能开采','Ability Revealed':'技能揭露',Luck:'幸运','Cave Luck':'洞穴幸运','Cave Type Luck':'洞穴类型幸运','Ability Activation Rate':'技能触发率','Pickaxe Consistency':'矿镐稳定性','Generations/Minute':'每分钟生成','Cave Modifier':'洞穴修正','Powerups Ready':'可用强化道具',Speed:'速度'})[k]+' '+n],
  [/^Display: Disabled$/,'显示：关闭'],[/^Mining: Single$/,'开采：单次'],
  [/^Items From World: (.+)$/,'当前世界的物品：$1'],
  [/^Current Message: (.+)$/,(_,x)=>'当前消息：'+term(x)],
  [/^Current Event: (.+)$/,(_,x)=>'当前活动：'+term(x)],
  [/^Ore Spawn Count: (.+)$/,'矿物生成数量：$1'],
  [/^(\S+) Boost, (.+?) Time$/,'$1 加成，剩余 $2'],
  [/^Icon made by (.+)$/,'图标作者 $1']
];
galaxyZh.edition('233','https://ambercatgirl.github.io/woah-its-rex/');
