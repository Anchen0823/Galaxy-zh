// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term})=>[
  [/^Stage-(\d+)$/,'阶段 $1'],
  [/^(.+) is gaining automatically\.$/,(s,k)=>term(k)===k?null:'正在自动获取'+term(k)+'。'],
  [/^Gain (blood|sanity|spirit) \(\+(.+)\)\.?$/i,(_,k,v)=>'获得'+term(k)+'（+'+v+'）']
];
galaxyZh.collection('512','https://yatseng.com/midnight-idle/v3/');
