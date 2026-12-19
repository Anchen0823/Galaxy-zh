// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term})=>[
  [/^(Costs?|Requires?) (\S+) (.+?)([,!.)]?)$/i,(s,k,n,t,p)=>term(t)===t?null:(k.toLowerCase().startsWith('cost')?'花费 ':'需要 ')+n+' '+term(t)+p],
  [/^Multiplies (.+) gain by (.+)$/i,(_,k,v)=>term(k)+'收益乘以 '+v],
  [/^Increase (.+) production$/,(s,n)=>term(n)!==n?'提高'+term(n)+'产量':null],
  [/^Next pet costs (.+)$/,'下次抚摸花费 $1'],
  [/^Auto (buy max|max all): (On|Off)$/,(_,a,b)=>(a==='buy max'?'自动买满':'自动全部买满')+'：'+term(b)]
];
galaxyZh.collection('7','https://demonin.com/games/dodecaDragons/');
