// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term,timing})=>[
  [/^T(\d+) (.+)$/,(s,n,k)=>term(k)!==k?'T'+n+' '+term(k):null],
  [/^to unlock \((.+) more\)$/,'即可解锁（还差 $1）'],
  [/^(\S+) T(\d+) gems × (.+)\/s$/,'$1 颗 T$2 宝石 × $3/秒'],
  [/^Can afford in: (.+)$/,(_,t)=>'还需等待 '+timing(t)],
  [/^Version ([\d.]+)$/,'版本 $1']
];
galaxyZh.collection('676','https://yukitarogames.github.io/evercraft2/');
