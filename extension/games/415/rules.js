// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term,amount})=>[
  [/^([❌✅✔️]+) (Get|Complete|Unlock|Buy) (.+?) (Upgrade|Milestone|Buyable) (\d+)$/,(_,p,a,k,u,n)=>p+' '+term(a)+term(k)+term(u)+' '+n],
  [/^([❌✅✔️]+) (Get|Complete|Unlock|Buy) (.+)$/,(_,p,a,k)=>p+' '+term(a)+' '+k.split(' or ').map(amount).join(' 或 ')]
];
galaxyZh.collection('415','https://raw.githack.com/CoolBoris/The-Galactic-Tree/master/');
