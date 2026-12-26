// SPDX-License-Identifier: GPL-3.0-only
// Chinese localization of Coop Co v2.0.3 by VoidCloud04. Adapted 2026-12-26.
(() => {
  const term = s => galaxyZh.strings[s] ?? s;
  const duration = s => s.replace(/, (?:and )?/g,' ').replace(/(\d)([ydhms])\b/g,
    (_,n,u)=>n+({y:'年',d:'天',h:'小时',m:'分',s:'秒'})[u]);
  const labels = {
    Reach:'目标','Time in Current Prestige':'本轮转生用时','Time in Current Ascension':'本轮飞升用时',
    Chickens:'鸡的数量', Value:'价值', 'Unlock At':'解锁条件', 'Egg Laying Rate':'产蛋速度',
    'Soul Eggs':'灵魂蛋','Prophecy Eggs':'预言蛋','Earnings Boost':'收入加成','Soul Boost':'灵魂加成',
    'Contract Reward Boost':'合同奖励加成','Prophecy Egg Boost is being divided by':'预言蛋加成除以',
    'Prophecy Egg boost is being decreased by':'预言蛋加成降低倍数','Current Version':'当前版本',
    'Best Money':'最高现金','Best Chickens':'最多鸡数','Contracts Completed':'已完成合同',
    'Time Played (Includes Time Away)':'游玩时间（含离线）','Time In Current Prestige':'本轮转生用时',
    'Best Soul Eggs':'最多灵魂蛋','Best Prophecy Eggs':'最多预言蛋','Average Soul Egg Gain':'平均灵魂蛋收益',
    'Time In Current Ascension':'本轮飞升用时','Best Knowleggs':'最多智慧蛋','Average Knowlegg Egg Gain':'平均智慧蛋收益',
    'Achievements Completed':'已获成就','Buy Amount':'购买数量','You have':'持有','Active Loadout':'生效方案',
    'Selected Loadout':'已选方案','Current Loadout':'当前方案', Level:'等级', Cost:'花费',
    'Research Cost':'研究费用','Egg Value':'鸡蛋价值','Enlightenment Egg Value':'启蒙蛋价值',
    'Soul Egg Boost':'灵魂蛋加成','Prophecy Egg Boost':'预言蛋加成','Chicken Gain':'鸡只增长',
    'Soul Egg Bonus':'灵魂蛋加成','Prophecy Egg Bonus':'预言蛋加成','Host Effect on Enlightenment Egg':'所镶遗物对启蒙蛋的效果',
    'Your "Collected" Artifacts multiply all artifact boosts by':'收藏使全部遗物效果乘以',Knowlegg:'智慧蛋',
    'Newsticker':'滚动新闻','Contract Notifications':'合同通知','Auto Promote Stops at':'自动晋级止于',
    'Prestige Confirmation':'转生确认','Ascension Confirmation':'飞升确认','Harvester Notifications':'采集器通知'
  };
  function value(s) {
    if (/^\d+[ydhms](?:, |$)/.test(s)) return duration(s);
    return term(s).replace(/ Knowleggs$/,' 枚智慧蛋').replace(/ Soul Eggs$/,' 枚灵魂蛋')
      .replace(/ Chickens\/min$/,' 只/分钟');
  }
  galaxyZh.configure({
    id:'37', base:'https://voidcloud04.github.io/Coop-Co/',
    hint:{selector:'#promptInput',raw:'Enter text',zh:'请粘贴存档'},
    strings:{
      '+5 More Levels to Harvester Level Cap':'采集器等级上限 +5',
      'Unlock Tier II Artifacts & Tier I Gems':'解锁 II 阶遗物、I 阶宝石',
      'And Reliquary Loadouts & Statistics':'以及遗物殿配装和统计',
      'Unlock Tier III Artifacts & Tier II Gems':'解锁 III 阶遗物和 II 阶宝石',
      'Unlock Tier IV Artifacts & Tier III Gems':'解锁 IV 阶遗物和 III 阶宝石',
      '.':'。','Game Loaded':'已载入游戏','Game Saved':'游戏已保存','Welcome Back!':'欢迎回来！','!!VICTORY!!':'通关！',
      'Save File Exported to Clip Board':'已将存档复制到剪贴板','No Data Imported':'未导入任何数据',Nice:'不错！',
      'Are you sure you want to prestige?':'确定要转生吗？','This will reset everything for Soul Eggs':'重置进度，换取灵魂蛋。',
      'Are you sure you want to reset your game?':'确定要清空游戏存档吗？',
      'This will export your savefile to the clipboard but delete your save game in local storage.':'会先将存档复制到剪贴板，再删除本地存档。',
      'Are you sure you want to ascend?':'确定要飞升吗？','This will reset everything for Knowleggs':'重置进度，换取智慧蛋。',
      'Reach Rocket Fuel Eggs':'先解锁火箭燃料蛋','Darkmatter':'暗物质','The Final Egg':'已达最后一种蛋',
      'Not Discovered':'尚未发现','No Contract':'暂无合同',"Can't Start":'无法开始','Exit Contract':'退出合同',
      'Start Contract':'开始合同','Notation: Mixed Sci':'计数法：混合科学计数','Notation: Sci':'计数法：科学计数',
      'Already Discovered':'已发现','All Planets Discovered':'已发现所有行星','Planet Not Discovered':'尚未发现这颗行星',
      'No Planet Selected':'尚未选择行星','Return Home':'返回母星','Construct Harvester to Use':'请先建造采集器',
      'Construct Harvester':'建造采集器','Upgrade Harvester':'升级采集器','Run Harvester':'启动采集器',
      'Max Level':'已满级',Locked:'未解锁',"Can't Craft":'无法合成','Not Discovered Yet':'尚未发现',
      'Hover over Harvester to see info':'悬停在采集器上查看详情','Artifact is already active':'已装备此遗物',
      'Click on an Artifact or Gem Slot above to begin Selection':'点击上方遗物槽或宝石槽开始选择',
      'Click on an Artifact to Insert or Click on the slot to Cancel':'点击遗物装入，再点槽位取消',
      'Click on a Gem to Insert or Click on the slot to Cancel':'点击宝石镶嵌，再点槽位取消',
      'Artifact not unlocked :(':'尚未解锁遗物','Gem not unlocked :(':'尚未解锁宝石',
      'Item Not Craftable':'此物品无法合成','No Loadout Selected':'未选择配装方案',
      '-=Harvestable Artifacts=-':'可采集遗物','-=Harvestable Gems=-':'可采集宝石',
      'On':'开','Off':'关',None:'无',Max:'最大',MAX:'最大','[MAXED]':'[已满级]',Trition:'海卫一',
      'Start | Leave Contract':'开始或退出合同','Discover Planet: Cost 50 Million Rocket Fuel Eggs':'发现行星需 5,000 万枚火箭燃料蛋',
      'Your Collected Artifacts Give you: xVal to all artifact boosts':'已收藏的遗物可强化所有遗物效果'
    },
    context(s) {
      const split=s.indexOf(': ');
      if(split>0) {
        const key=s.slice(0,split), tail=s.slice(split+2);
        if(Object.hasOwn(labels,key)) return labels[key]+'：'+value(tail);
        if(key.endsWith(' Auto') || (term(key)!==key && tail.startsWith('x'))) return term(key)+'：'+term(tail);
      }
      return null;
    },
    patterns:[
      [/^Current Egg: (.+)$/,(_,name)=>'当前：'+term(name)+'蛋'],
      [/^Next Egg: (.+)$/,(_,name)=>'下一种：'+term(name)+(name==='Not Discovered'?'':'蛋')],
      [/^Best Egg: (.+)$/,(_,name)=>'最高品种：'+term(name)+'蛋'],
      [/^Discover at (.+)$/,'发现条件：$1'], [/^(.+) Egg$/,(_,name)=>term(name)+'蛋'],
      [/^(\$[\d.,eE+\- A-Za-z]+)\/s$/,'$1/秒'],[/^Tier ([IVX]+)$/,'第 $1 阶'],
      [/^Research-(\d+)$/,'研究 $1'],[/^LegRes(\d+)$/,'传奇研究 $1'],
      [/^Prestige: (.+) Soul Eggs$/,'转生可得 $1 枚灵魂蛋'],[/^Ascend: (.+) Knowleggs$/,'飞升可得 $1 枚智慧蛋'],
      [/^Ascend: (.+)$/,'飞升 $1'],[/^Prestige (\d+): (.+) Soul Eggs$/,'转生 $1：$2 枚灵魂蛋'],
      [/^Ascension (\d+): (.+) Knowleggs$/,'飞升 $1：$2 枚智慧蛋'],
      [/^Prophecy Egg Boost Softcap takes effect at (.+)$/,'预言蛋加成达到 $1 后增幅减缓'],
      [/^Contract (.+?) (Started|Left|Completed)!(?: \+(.+) Prophecy Eggs)?$/,(_,name,action,n)=>
        '合同「'+term(name)+'」'+({Started:'已开始',Left:'已退出',Completed:'已完成'})[action]+(n?'！获得 '+n+' 枚预言蛋':'！')],
      [/^(.+) Prophecy Eggs$/,'$1 枚预言蛋'],[/^(.+) Knowleggs$/,'$1 枚智慧蛋'],
      [/^\[(\d+)\] - (.+)$/,(_,n,name)=>'['+n+'] '+term(name)],
      [/^(.+) Unlocked!$/,(_,name)=>'解锁成就「'+term(name)+'」！'],
      [/^Journey to (.+)$/,(_,n)=>'前往'+term(n)],[/^Planet (.+)$/,(_,n)=>'行星：'+term(n)],
      [/^(.+) \| (.+) Chickens$/,'$1 ｜ $2 只鸡'],
      [/^x(.+) (Planet Egg Value|Lay Rate|Knowlegg Gain|Soul Egg Gain|Chicken Gain|Egg Value) Boost$/,(_,n,k)=>term(k)+'加成 ×'+n],
      [/^(Discovery Cost|Harvester Construction Cost|Upgrade to Level \d+): (.+) (Rocket Fuel|Fusion|Quantum|Dilithium|Antimatter|Dark Matter|Dark Energy|Time|Peace|Abyss|Lava|Light) Chickens$/,(_,k,n,t)=>
        ({'Discovery Cost':'探索费用','Harvester Construction Cost':'建造采集器费用'}[k]||k.replace(/Upgrade to Level (\d+)/,'升级至 $1 级'))+'：'+n+' 只'+term(t)+'鸡'],
      [/^(.+) Harvester - Level:? (.+)$/,(_,p,n)=>term(p)+'采集器 · '+n+' 级'],
      [/^(.+) Harvester \| Level: (.+)$/,(_,p,n)=>term(p)+'采集器 ｜ 等级 '+n],
      [/^(.+) Harvester Finished!$/,(_,p)=>term(p)+'采集器已完成！'],
      [/^(.+) \| Yield: (.+)$/,(_,t,n)=>term(t)+' ｜ 产量 '+n],
      [/^(.+) \| ([A-Za-z ]+): (.+)$/,(_,t,k,n)=>term(t)+' ｜ '+(labels[k]||term(k))+'：'+n],
      [/^Select Loadout (\d+)$/,'选择方案 $1'],
      [/^Welcome Back! You were gone for (.+)$/,(_,s)=>'欢迎回来！离线时长 '+duration(s)],
      [/^The current version is (.+), View the Changelog \(in settings\) for details$/,'当前版本为 $1，详情请查看设置中的更新日志。'],
      [/^Congratulations you beat Coop Co (.+)$/,'恭喜通关《鸡舍公司》$1！'],
      [/^in (\d.+)$/,(_,s)=>'用时 '+duration(s)],
      [/^If I had a nickel for every chicken you had right now, I'd have (.+) nickles\.$/,'你每养一只鸡我就拿一枚五分硬币，那我现在就有 $1 枚了。'],
      [/^Hey, congrats on \$(.+)!$/,'嗨，恭喜你赚到了 $1 美元！']
    ]
  });
})();
