// SPDX-License-Identifier: AGPL-3.0-only
// Galaxy-zh Chinese localization, modified 2026-12-19. See NOTICES.txt.
galaxyZh.rules=({term,amount,timing})=>[
  [/^Next roll in (.+) · every (.+) min$/,'下次刷新倒计时 $1 · 每 $2 分钟一次'],
  [/^Base Spawn Cap: (.+) \(Any Spawner\)$/,'基础弹珠上限：$1（所有发射器）'],
  [/^Super Spawn Cap: (.+) \(Only Spawners 5\+\)$/,'额外弹珠上限：$1（仅限 5 号及以上）'],
  [/^Critical Drop Chance: (.+) · (.+)x reward$/,'暴击掉落率：$1 · $2 倍奖励'],
  [/^Spawner (\d+)$/,'$1 号发射器'],[/^Buy spawner (\d+)$/i,'购买 $1 号发射器'],
  [/^Spawn interval: (.+)s$/,'发射间隔：$1 秒'],
  [/^Spawner Luck: (.+) \| (.+) vs Spawner (\d+)$/,'发射器幸运：$1 ｜ 相当于 $3 号的 $2'],
  [/^\((.+) available\)$/,'（$1 次可用）'],
  [/^You have (.+) Tier Points \(TP\)\.$/,'可用阶位点（TP）：$1。'],
  [/^You have (.+) QoL Points \(QP\)\. Gain 1 QP for every 5 TP and for every Tier\.$/,'可用便利点（QP）：$1。每获得 5 点阶位点或升一阶，都能获得 1 点便利点。'],
  [/^The index uses current luck with Spawner (\d+) luck\.$/,'图鉴按当前幸运和 $1 号发射器的幸运计算。'],
  [/^(.+) \| ID: (\d+)$/,(_,n,i)=>term(n)+' ｜ 编号 '+i],
  [/^(.+) • 1 in (\S+)(?: • Obtained: (.+))?$/,(_,v,p,n)=>v+' • 概率 1/'+p+(n?' • 已获得 '+n:'')],
  [/^You unlocked (.+) Rarities\.$/,'已解锁 $1 种稀有度。'],
  [/^Rarity Obtained Points \(ROP\): (.+) · Money (.+) · (.+) TP$/,'收集点数（ROP）：$1 · 金币 $2 · 阶位点 $3'],
  [/^Your Time Played is (\S+) days?, (.+)$/,'游玩时长：$1 天 $2'],
  [/^Your last Rebirth was (\S+) days?, (.+) ago$/,'距上次转生：$1 天 $2'],
  [/^You are in Tier (\S+) for (\S+) days?, (.+)$/,'处于第 $1 阶已有 $2 天 $3'],
  [/^Your best Luck is (.+)$/,'最高幸运：$1'],
  [/^You have gotten a total of (.+) \(since (.+) update\)$/,(_,a,b)=>'自 '+b+' 版本起累计获得 '+amount(a)],
  [/^Most Valuable Rarity: (.+) \((\S+) (.+) Orb - (.+) Slot Multiplier\)$/,(_,v,t,k,n)=>'最高价值：'+v+'（'+(t==='normal'?'':term(t)+' ')+term(k)+'弹珠 · 槽位倍率 '+n+'）'],
  [/^TUTORIAL \/ (\d+) OF (\d+)$/,'教程 / $1 共 $2 步'],
  [/^GOAL · (.+)$/,(_,g)=>'目标 · '+term(g)],
  [/^(\d[\d.]*s) >> (\d[\d.]*s)$/,(_,a,b)=>timing(a)+' >> '+timing(b)]
];
galaxyZh.edition('641','https://raw.githack.com/p-u/Super-Rarity-Orbs/main/');
