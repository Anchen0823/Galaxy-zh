// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term})=>[
  [/^Number = (.+)$/,'数值 = $1'],
  [/^(\S+)% Universe Filled$/,'已填满宇宙的 $1%'],
  [/^You are getting (.+) points? per second$/,'每秒获得 $1 点数'],
  [/^(.+) - (\S+) ~ (.+)\/s (.+)$/,(s,n,c,v,r)=>term(n)+' - '+c+' ~ '+v+'/秒 '+r],
  [/^Production Per Building: (.+)\/s$/,'每座建筑的产量：$1/秒'],
  [/^Buy for (.+) points? \((.+)\)$/,'花费 $1 点数购买（$2）'],
  [/^Game Loaded \(Save Slot (\d+)\)$/,'已载入存档 $1'],
  [/^Currently: (.+)x (.+?) effectiveness$/,(s,x,n)=>'当前：'+term(n)+'效率 ×'+x],
  [/^Currently: (.+)x production$/,'当前产量 ×$1']
];
galaxyZh.collection('19','https://randomtuba.github.io/Algebraic-Progression/');
