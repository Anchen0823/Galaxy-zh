// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term,amount,timing})=>[
  [/^Real Time Played: (.+)$/,(_,v)=>'实际游玩时长：'+timing(v)],
  [/^Req: (.+) \/ (.+)$/,(_,n,t)=>'需要：'+n+' / '+amount(t)],
  [/^([A-Za-z]): Reset for (.+)$/,(_,k,t)=>k+'：重置以获得'+term(t)],
  [/^Reach (.+) to unlock \(You have (.+)\)$/,(_,p,q)=>'达到 '+amount(p)+' 解锁（已有 '+amount(q)+'）'],
  [/^(\S+) (Coffee Cups|Beans|Customers|Milk|Baristas|VIP Customers|Research Points|Stars|Jelly Beans)(\/s|\/sec)?$/,(_,n,k,t)=>n+' '+term(k)+(t?'/秒':'')],
  [/^Effect: Multiplies (.+) by (.+)$/,(_,k,n)=>'效果：'+term(k)+'乘以 '+n],
  [/^(\w+) Upgrades$/, (s,k)=>term(k)!==k?term(k)+'升级':null]
];
galaxyZh.edition('883','https://moosiqe.github.io/Coffee-Shop/');
