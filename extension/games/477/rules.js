// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term,amount})=>[
  [/^Achievements earned: (.+) \/ (.+)$/,'获得成就：$1 / $2'],
  [/^Tier (\S+): (.+) max extra EXP\/click$/,'第 $1 阶：每次点击最多额外获得 $2 经验'],
  [/^producing (.+)x AMP gain$/,'增幅点收益为原来的 $1 倍'],
  [/^([+\-\d].*) mg helium\/(?:s|sec)$/,'$1 毫克氦/秒'],
  [/^Growth Factor boost: (.+)x$/,'增长因子加成：$1x'],
  [/^Free Omega Points: (.+) Ω \(next at (.+) photons\)$/,'免费欧米伽点：$1 Ω（下一点需要 $2 光子）'],
  [/^Omega LVL (.+)$/,'欧米伽等级 $1'],
  [/^Average (AMP|watts|photons|EXP|PP) gain: (.+)$/,(_,k,v)=>term(k)+'平均收益：'+(v==='undefined'?'暂无数据':amount(v))],
  [/^\(Next PP at LVL (.+)\)$/,'（达到 $1 级时获得下一转生点）'],
  [/^(.+) challenge completions? & LVL (.+) required$/,'需完成 $1 次挑战并达到 $2 级'],
  [/^PRESET (\d+)$/,'预设 $1'],
  [/^([\d,.eE+\-]+) spare PP$/,'剩余 $1 转生点'],
  [/^([+\-eE\d].* (?:EXP|Total EXP|AMP|PP|watts?|photons|g hydrogen))$/,s=>amount(s)],
  [/^([+\d,.eE/ -]+) (EXP|Total EXP|AMP|PP|watts?|photons|g hydrogen)$/,(s,n,k)=>n+' '+term(k)],
  [/^Tier (\S+): (.+) EXP\/click$/,'第 $1 阶：每次点击 $2 经验'],
  [/^Tier (\S+): (.+) clicks\/s$/,'第 $1 阶：每秒点击 $2 次'],
  [/^Tier (\S+): (.+) flux\/min$/,'第 $1 阶：每分钟 $2 通量'],
  [/^Tier (\S+): (.+) manual EXP production$/,'第 $1 阶：手动经验产量 $2'],
  [/^(.+) \/ (.+) ticks run$/,'已结算 $1 / $2 个时间步'],
  [/^Currently running about (.+) ticks\/sec$/,'当前每秒约结算 $1 个时间步']
];
galaxyZh.collection('477','https://zakuro98.github.io/EXP-Simulator/');
