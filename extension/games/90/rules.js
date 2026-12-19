// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=()=>[
  [/^Multiply Point gain by plants\. Currently: (.+)$/,'点数收益乘以植物数量。当前：$1'],
  [/^TPS: (.+)$/,'每秒更新：$1'],
  [/^Buy (?:a|an) (.+)$/,(s,k)=>galaxyZh.strings[k]?'购买一株'+galaxyZh.strings[k]:null]
];
galaxyZh.collection('90','https://thenonymous.github.io/The-Random-Tree/');
