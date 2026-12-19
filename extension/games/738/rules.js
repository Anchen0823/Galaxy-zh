// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term})=>{
  const name=k=>k.replace(/[a-zA-Z]+/g,term);
  return [
    [/^Skills: (.+)$/,(_,v)=>'技能：'+v.split(', ').map(name).join('、')],
    [/^(.+?) is now (.+)$/,(_,k,n)=>name(k)+'已提升至 '+n],
    [/^Zone (\d+) - (.+)$/,(_,n,k)=>'区域 '+n+' · '+term(k)],
    [/^([^\w\s]+)([A-Za-z ]+)$/u,(s,p,k)=>term(k)!==k?p+term(k):null]
  ];
};
galaxyZh.collection('738','https://meneth.github.io/journey-to-ascension/');
