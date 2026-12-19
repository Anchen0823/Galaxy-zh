// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term})=>[
  [/^(.+?) (Upgrade )?(gain|cost|effect|requirement)$/i,(s,n,u,t)=>term(n)===n?null:term(n)+(u?'升级':'')+({gain:'获取量',effect:'效果',cost:'费用',requirement:'要求'})[t.toLowerCase()]],
  [/^Buy (.+) Upgrade$/,(_,n)=>'购买'+term(n)+'升级'],
  [/^(Auto|Automates) (.+?)( Upgrade)?$/,(_,a,k,u)=>'自动'+term(k)+(u?'升级':'')],
  [/^For next (.+):$/,(_,v)=>'下一个'+term(v)+'需要：']
];
galaxyZh.edition('527','https://troxi54.github.io/Points-Progression/');
