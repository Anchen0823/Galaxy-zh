// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term,timing})=>[
  [/^Time this cascade: (.+), (.+) cascades? to get \((.+)\/s\)$/,(_,t,n,r)=>'本次级联用时：'+timing(t)+'，可获得 '+n+' 级联（'+r+'/秒）'],
  [/^Time this deuteric: (.+), (.+) deuteric to get \((.+)\/s\)$/,(_,v,t,n)=>'本次氘化耗时：'+timing(v)+'，可获得 '+t+' 氘化（'+n+'/秒）'],
  [/^(\S+) cr\.$/,'$1 水晶'],
  [/^Gain an autoclicker multiplier (\[.*\])$/,'提升自动点击倍率 $1'],
  [/^(\d+)(?:st|nd|rd|th) (factor|layer|combinator) (\[.*\])$/,(_,n,w,t)=>'第 '+n+' '+term(w)+' '+t],
  [/^Challenge (\d+) \($/,'挑战 $1（'],
  [/^(Power|Deuterium) producer (\[.*\])$/,(_,w,s)=>(w==='Power'?'能量':'氘')+'生产器 '+s],
  [/^Time this cascade: (.+)$/,(_,v)=>'本次级联用时：'+timing(v)],
  [/^Requires (.+) in base (\d+)$/,'需要在基数为 $2 时达到 $1'],
  [/^(Costs|Requires) (.+) (hyper-points|clusters|vectors|crystals|deuteric|cascades|[a-z]+ power)$/,(_,x,v,t)=>(x==='Costs'?'花费 ':'需要 ')+v+' '+term(t)]
];
galaxyZh.edition('184','https://demonin.com/games/hyperGame/');
