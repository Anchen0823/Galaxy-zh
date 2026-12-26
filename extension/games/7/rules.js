// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term,amount})=>[
  [/^Costs (\S+) gold and (\S+) holy fire$/,'花费 $1 金币和 $2 圣火'],
  [/^Lv([\d,]+) - (\S+) knowledge$/,'等级 $1 · $2 知识'],
  [/^Knowledge trade (\d+)$/,'知识交易 $1'],
  [/^([\d,.eE+-]+) (\w+ sigils)$/, (s,n,k)=>term(k)===k?null:n+' '+term(k)],
  [/^Increase ([CBIVPROY]SP) gain( again)?$/,(_,k,again)=>(again?'再次':'')+'提高'+term(k)+'收益'],
  [/^(?:Increase|Multiply) ([CBIVPROY]SP) gain by (\^?)(\S+)$/,(_,k,p,n)=>term(k)+'收益 '+(p||'×')+n],
  [/^(Costs?|Requires?) (.+)$/i,(s,k,v)=>amount(v)===v?null:(/^cost/i.test(k)?'花费 ':'需要 ')+amount(v)],
  [/^Multiplies (.+) gain by (.+)$/i,(_,k,v)=>term(k)+'收益乘以 '+v],
  [/^Increase (.+) production$/,(s,n)=>term(n)!==n?'提高'+term(n)+'产量':null],
  [/^Next pet costs (.+)$/,'下次抚摸花费 $1'],
  [/^Auto (buy max|max all): (On|Off)$/,(_,a,b)=>(a==='buy max'?'自动买满':'自动全部买满')+'：'+term(b)]
];
// The original reads and assigns English .value strings on both selects.
// Localize the option label only so dynamically unlocked colours still work.
galaxyZh.optionLabels = '#sigilResetterType > option:not([value]), #sigilResetterMode > option:not([value])';
galaxyZh.collection('7','https://demonin.com/games/dodecaDragons/');
