// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term})=>[
  [/^([+\d,.eE/ -]+) (EXP|Total EXP|AMP|PP|watts?|photons|g hydrogen)$/,(s,n,k)=>n+' '+term(k)],
  [/^Tier (\S+): (.+) EXP\/click$/,'第 $1 阶：每次点击 $2 经验'],
  [/^Tier (\S+): (.+) clicks\/s$/,'第 $1 阶：每秒点击 $2 次'],
  [/^Tier (\S+): (.+) max extra EXP\/click$/,'第 $1 阶：每次点击最多额外获得 $2 经验'],
  [/^Tier (\S+): (.+) flux\/min$/,'第 $1 阶：每分钟 $2 通量'],
  [/^Tier (\S+): (.+) manual EXP production$/,'第 $1 阶：手动经验产量 $2'],
  [/^(.+) \/ (.+) ticks run$/,'已结算 $1 / $2 个时间步'],
  [/^Currently running about (.+) ticks\/sec$/,'当前每秒约结算 $1 个时间步']
];
galaxyZh.collection('477','https://zakuro98.github.io/EXP-Simulator/');
