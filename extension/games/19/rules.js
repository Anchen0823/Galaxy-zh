// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term})=>{
  const units={year:'年',day:'天',hour:'小时',minute:'分',second:'秒'};
  const time=value=>value.replace(/ (year|day|hour|minute|second)s?\b(?:,? (?:and )?)?/g,(_,unit)=>units[unit]);
  return [
  [/^Algebraic Progression (v[\d.]+)$/,'代数进阶 $1'],
  [/^Autosave Interval: (.+)s$/,'自动保存间隔：$1 秒'],
  [/^News Speed: (.+)%$/,'新闻滚动速度：$1%'],
  [/^Slot (\d+)$/,'存档位 $1'],
  [/^You have bought a total of (.+?) (Buildings?|Generators?)\.$/,(_,n,k)=>'你累计购买了 '+n+' 座'+(k.startsWith('B')?'建筑':'生成器')+'。'],
  [/^You have played this game for (.+)\.$/,(_,value)=>'累计游玩时长：'+time(value)+'。'],
  [/^You have produced (.+) points? in total\.$/,'你累计生产了 $1 点数。'],
  [/^You (?:have seen|saw) (.+) news ticker messages?\.$/,'你已看过 $1 条新闻。'],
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
};
galaxyZh.collection('19','https://randomtuba.github.io/Algebraic-Progression/');
