// SPDX-License-Identifier: AGPL-3.0-only
// Galaxy-zh Chinese localization, modified 2026-12-19. See NOTICES.txt.
galaxyZh.rules=({term,amount})=>[
  [/^(\S+) (seconds?|minutes?|hours?|days?) ago$/,(_,n,t)=>n+({s:'秒',m:'分钟',h:'小时',d:'天'})[t[0]]+'前'],
  [/^Next goal is (.+)$/,(_,v)=>'下一目标为 '+amount(v)],
  [/^(?:Need|Requires):? (.+)$/,(_,v)=>'需要：'+amount(v)],
  [/^(Hover to create|Max create|Auto|All) (ON|OFF)$/,(_,k,v)=>({'Hover to create':'悬停制造','Max create':'尽量制造','Auto':'自动','All':'全部'})[k]+'：'+term(v)],
  [/^([\d.,e+^-]+) (eons?|Warps?)$/,(_,n,k)=>n+(k.startsWith('eon')?' 宙':' 次时间跃迁')],
  [/^([\d.,]+)% done$/,'已完成 $1%'], [/^([\d.,]+) per eon$/,'每宙 $1'],
  [/^Requires (\d+) (Universes?|Big Crunch|Big Rip|Big Freeze):$/,(_,n,k)=>'需要 '+n+' '+term(k)+'：'],
  [/^([^:]+):$/,(_,k)=>term(k)!==k?term(k)+'：':null],
  [/^([^:]+): (.*)$/,(_,k,v)=>term(k)!==k?term(k)+'：'+amount(v):null]
];
galaxyZh.edition('109','https://awwhy.github.io/Fundamental/');
