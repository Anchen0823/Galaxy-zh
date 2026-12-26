// Local text tables are independent for each game. Long phrases in the
// supplementary dictionary are addressed by length and two 32-bit checksums.
galaxyZh.edition = function(id,base) {
  const pack=this;
  pack.id=id;
  pack.accepts=loc=>[base,base+'index.html'].includes(loc.origin+loc.pathname);
  const {manual,phrases,templates}=pack.locale;
  Object.assign(pack.strings,manual);
  for(const [k,v] of Object.entries(pack.strings))if(k.length>2&&!Object.hasOwn(pack.strings,k.toLowerCase()))pack.strings[k.toLowerCase()]=v;
  for(const [k,v] of Object.entries(manual))if(k.length>2&&!Object.hasOwn(manual,k.toLowerCase()))pack.strings[k.toLowerCase()]=v;
  const table=pack.strings;
  const term=s=>table[s]??table[s.toLowerCase()]??s;
  const timing=s=>s.replace(/(\d)(ms|[ydhms])\b\.?/g,(_,n,u)=>n+({ms:'毫秒',s:'秒',m:'分',h:'小时',d:'天',y:'年'})[u]);
  function address(s){
    let a=2166136261,b=5381;
    for(let i=0;i<s.length;i++){
      const c=s.charCodeAt(i);
      a=Math.imul(a^c,16777619);
      b=Math.imul(b,33)^c;
    }
    return s.length.toString(36)+'-'+(a>>>0).toString(36)+'-'+(b>>>0).toString(36);
  }
  pack.phraseKey=address;
  const digit=/\d+(?:,\d{3})*(?:\.\d+)?(?:e[+-]?\d+)?/gi;
  function variable(s){
    let numbers=[];
    const key=s.replace(digit,n=>{numbers.push(n);return '¤'});
    if(!numbers.length)return null;
    const zh=templates[address(key)];
    if(!zh||zh.split('¤').length!==numbers.length+1)return null;
    let index=0;
    return zh.replace(/¤/g,()=>numbers[index++]);
  }
  const common=[
    [/^(\d+(?:\.\d+)? (?:day|hour|minute|second|millisecond)s?)$/i,s=>s.replace(/ (day|hour|minute|second|millisecond)s?$/i,(_,x)=>({day:'天',hour:'小时',minute:'分钟',second:'秒',millisecond:'毫秒'})[x.toLowerCase()])],
    [/^(?:\d+(?:\.\d+)?(?:ms|[dhms])\.? *)+$/,timing],
    [/^([(+x×/ $÷+-]*[\d.,eE+^×\-/]+[A-Za-z]*)(?:\/s|\/sec| per second)([).]*)$/,'$1/秒$2'],
    [/^([+-]?\d[\d.,eE+-]*) (?:achievement|achievements)$/i,'$1 项成就'],
    [/^(Level|Tier|Stage|Rank|World|Area|Wave|Floor|Chapter|Challenge|Day|Page) (\d[\d.,]*)$/i,(_,k,n)=>term(k)+' '+n],
    [/^(?:Remaining|Time left): (.+)$/,(_,v)=>'剩余时间：'+timing(v)],
    [/^Time played: (.+)$/i,(_,v)=>'游戏时长：'+timing(v)],
    [/^(?:Cost|Costs|Price):? ([$+\d].*)$/i,(_,v)=>'花费：'+amount(v)],
    [/^(?:Requires?|Requirement|Need|Req):? ([$+\d].*)$/i,(_,v)=>'需要：'+amount(v)],
    [/^(?:Get|Gain|Gives?) ([$+\d].*)$/i,(_,v)=>'获得 '+amount(v)],
    [/^Reach ([$+\d].*?) to unlock \(You have (.*)\)$/,(_,v,n)=>'达到 '+amount(v)+' 解锁（已有 '+amount(n)+'）'],
    [/^Reach ([$+\d].+)$/,(_,v)=>'达到 '+amount(v)],
    [/^You (?:have|own) ([$+\d].+)$/,(_,v)=>'你有 '+amount(v)],
    [/^You are gaining (.+) per second$/,(_,v)=>'每秒获得 '+amount(v)],
    [/^(?:Buy|Purchase) (.+)$/, (s,k)=>term(k)!==k?'购买'+term(k):null],
    [/^Unlock (.+)$/, (s,k)=>term(k)!==k?'解锁'+term(k):null],
    [/^(.+) (Upgrades|Milestones|Challenges|Boosts|Requirements|Settings|Upgrade|Rewards|Upgrades:|Multiplier)$/, (s,k,t)=>term(k)!==k?term(k)+term(t):null],
    [/^(?:Toggle |Auto: )(.+)$/, (s,k)=>term(k)!==k?'切换'+term(k):null],
    [/^(.+?): (ON|OFF|On|Off|Enabled|Disabled|true|false)$/, (s,k,b)=>term(k)!==k?term(k)+'：'+term(b):null],
    [/^(.+?)[:：] (.+)$/, (s,k,v)=>{const h=table[k+':']??table[k];return h?h.replace(/：$/,'')+'：'+amount(v):null}],
    [/^([+x×/-]*[$\d][\d.eE,×^+%-]*[a-zA-Z]*) (.+)$/, (s)=>amount(s)]
  ];
  // Keep the whole display token (including layered exponents and spaced
  // suffixes) verbatim. Only localize a resource recognized by this game.
  const quantity = /^([($+\-x×÷]*[eE]{0,6}\d[\d,eE+\-./×^%]*[a-zA-Z]*(?: (?:[KkMBT]|(?:Qa|Qi|Qd|Qn|Sx|Sp|Oc|No|U|D|T)?(?:Dc|Vg|Tg)|Qa|Qi|Qn|Qd|Sx|Sp|Oc|No|Ud|Dd|Td))?)(?: |\/)(.+?)((?:\/s|\/sec| per second)?[)!.,]?)$/;
  function amount(v){
    if(term(v)!==v)return term(v);
    const m=quantity.exec(v);
    if(m&&term(m[2])!==m[2])return m[1]+' '+term(m[2])+m[3].replace(/\/sec|\/s| per second/,'/秒');
    return v;
  }
  const custom=(pack.rules||(()=>[]))({term,amount,timing,table});
  function match(rules,s) {
    for(const [re,replace] of rules){
      const m=re.exec(s);
      if(!m)continue;
      const result=typeof replace==='function'?replace(...m):s.replace(re,replace);
      if(result&&result!==s)return result;
    }
    return null;
  }
  const skip=id==='233'?'#playerName, #dataText, #nameInput, .createdWebhook, #webhookList':null;
  if(['109','233','527','641'].includes(id)){
    pack.attribute = raw => table[raw] ?? (id==='527' && /^(Buy|Toggle|Open|Auto) /.test(raw) ? pack.translate(raw) : raw);
  }
  // The original games reveal dialogue one character at a time. Resolve only
  // unambiguous prefixes inside the dialogue node, keeping their pacing.
  const dialogue=id==='641'?'#tutorialContent':id==='470'?'#cutscene-overlay':null;
  const lines=dialogue?Object.entries(manual).filter(([s])=>s.length>=13):[];
  pack.context=(s,el)=>{
    if(dialogue && el?.closest(dialogue) && !manual[s] && s.length>=2){
      const matches=lines.filter(([en])=>en.startsWith(s));
      if(matches.length===1){
        const [en,zh]=matches[0];
        return zh.slice(0,Math.max(1,Math.floor(s.length*zh.length/en.length)));
      }
    }
    if(skip && el?.closest(skip))return s;
    if(id==='233' && el?.closest('[onclick*="textContent"]'))return s;
    return null;
  };
  pack.options='select > option[value]';
  pack.canSuggest=s=>/^[A-Za-z][a-zA-Z .,!?():’'-]{4,225}$/.test(s)&&!/^(\S{32,}|undefined|null|Infinity|NaN)$/.test(s);
  pack.dynamic=s=>{
    if(s.length>750||!/[a-zA-Z]{2}/.test(s)&&!/(?:\d[smhd]\b|\/s\b)/.test(s))return null;
    const fixed=match(custom,s);
    if(fixed)return fixed;
    const folded=table[s.toLowerCase()];
    if(folded)return folded;
    const standard=match(common,s);
    if(standard&& !/[A-Za-z]{3,}/.test(standard))return standard;
    const exact=phrases[address(s)];
    if(exact)return exact;
    const numeric=variable(s);
    if(numeric)return numeric;
    if(standard)return standard;
    if(s.includes(': ')){
      const i=s.indexOf(': '),label=s.slice(0,i),v=s.slice(i+2);
      const name=phrases[address(label)];
      if(name && /^[\d$+x%/×(.-]/.test(v))return name+'：'+amount(v);
    }
    if(/[.!?:]$/.test(s) && table[s.slice(0,-1)])return table[s.slice(0,-1)]+({'!':'！','.':'。',':':'：','?':'？'})[s.at(-1)];
    return null;
  };
};
// Shared vocabulary below.
Object.assign(galaxyZh.strings, {
  "Settings": "设置",
  "Options": "选项",
  "Statistics": "统计",
  "Stats": "统计",
  "Stats:": "属性：",
  "Game Settings": "游戏设置",
  "Save": "保存",
  "SAVE": "保存",
  "Save game": "保存游戏",
  "Save Game": "保存游戏",
  "Manual save": "手动保存",
  "Save file": "存档文件",
  "Save File": "存档文件",
  "Export": "导出存档",
  "Import": "导入存档",
  "Export Save": "导出存档",
  "Import Save": "导入存档",
  "Export File": "导出文件",
  "Export to File": "导出到文件",
  "Export To File": "导出到文件",
  "Import File": "导入文件",
  "Import from File": "从文件导入",
  "Import From File": "从文件导入",
  "Copy to clipboard": "复制到剪贴板",
  "Hard reset": "清空存档",
  "Hard Reset": "清空存档",
  "RESET SAVE": "清空存档",
  "Delete Save": "删除存档",
  "Reset game": "重置游戏",
  "Autosave": "自动保存",
  "Auto Save": "自动保存",
  "Load": "载入",
  "LOAD": "载入",
  "Reset": "重置",
  "Reset!": "重置！",
  "Respec": "重新分配",
  "RESPEC": "重新分配",
  "Restart": "重新开始",
  "Import successful!": "导入成功！",
  "Game saved": "已保存游戏",
  "Saved!": "已保存！",
  "Confirm": "确认",
  "Confirm!": "确认！",
  "Cancel": "取消",
  "CANCEL": "取消",
  "Yes": "是",
  "No": "否",
  "YES": "是",
  "NO": "否",
  "OK": "确定",
  "Ok": "确定",
  "Okay": "好的",
  "Close": "关闭",
  "Close!": "关闭！",
  "Exit": "退出",
  "Return": "返回",
  "Back": "返回",
  "Next": "下一步",
  "Next:": "下一项：",
  "Previous": "上一项",
  "Continue": "继续",
  "Continue!": "继续！",
  "Start": "开始",
  "Begin": "开始",
  "Play": "开始游戏",
  "Play!": "开始游戏！",
  "End": "结束",
  "Pause": "暂停",
  "Paused": "已暂停",
  "Resume": "继续",
  "Skip": "跳过",
  "Skip tutorial": "跳过教程",
  "Tutorial": "教程",
  "Help": "帮助",
  "Info": "信息",
  "Information": "信息",
  "Hotkeys": "快捷键",
  "Controls": "操作",
  "About": "关于",
  "Credits": "制作名单",
  "Changelog": "更新日志",
  "Update Log": "更新日志",
  "Version": "版本",
  "Version:": "版本：",
  "Welcome back": "欢迎回来",
  "Welcome Back!": "欢迎回来！",
  "Loading...": "加载中……",
  "Please Wait": "请稍候",
  "Play Again": "重新开始",
  "Keep Going": "继续游戏",
  "More": "更多",
  "Default": "默认",
  "Normal": "普通",
  "Advanced": "高级",
  "Basic": "基础",
  "Standard": "标准",
  "Scientific": "科学记数法",
  "Engineering": "工程记数法",
  "Notation": "计数法",
  "Notation:": "计数法：",
  "Theme": "主题",
  "Theme:": "主题：",
  "Light": "浅色",
  "Dark": "深色",
  "Music": "音乐",
  "Music Volume": "音乐音量",
  "Sound": "音效",
  "Volume": "音量",
  "Enabled": "已启用",
  "Disabled": "已关闭",
  "Enable": "启用",
  "Disable": "关闭",
  "Enabled:": "已启用：",
  "On": "开",
  "Off": "关",
  "Open": "打开",
  "true": "是",
  "false": "否",
  "None": "无",
  "none": "无",
  "All": "全部",
  "Hide": "隐藏",
  "Show": "显示",
  "Locked": "未解锁",
  "Locked!": "未解锁！",
  "Unlocked": "已解锁",
  "Unlocked!": "已解锁！",
  "Unlock": "解锁",
  "Unlocks": "解锁内容",
  "Not unlocked": "尚未解锁",
  "Unknown": "未知",
  "Max": "最大",
  "MAX": "最大",
  "Maxed": "已满级",
  "Maxed!": "已满级！",
  "MAXED": "已满级",
  "MAXED!": "已满级！",
  "Max Level": "已满级",
  "Buy": "购买",
  "Buy Max": "尽量购买",
  "Buy max": "尽量购买",
  "Buy All": "购买全部",
  "Buy all": "购买全部",
  "Purchase": "购买",
  "Sell": "出售",
  "Sell All": "全部出售",
  "Free": "免费",
  "Free!": "免费！",
  "Cost": "花费",
  "Cost:": "花费：",
  "Costs": "花费",
  "Costs:": "花费：",
  "Price": "价格",
  "Price:": "价格：",
  "Need:": "需要：",
  "Requires": "需要",
  "Required": "需要",
  "Require": "需要",
  "Requirement:": "条件：",
  "Requirement": "条件",
  "Requirements": "条件",
  "Req:": "需要：",
  "Goal": "目标",
  "Goal:": "目标：",
  "Target": "目标",
  "Progress": "进度",
  "Progress:": "进度：",
  "Level": "等级",
  "Level:": "等级：",
  "Tier": "阶级",
  "Tier:": "阶级：",
  "Stage": "阶段",
  "Stage:": "阶段：",
  "Rank": "级别",
  "Rarity": "稀有度",
  "Rarity:": "稀有度：",
  "World": "世界",
  "Area": "区域",
  "Wave": "波次",
  "Floor": "层数",
  "Chapter": "章节",
  "Day": "天",
  "Page": "页",
  "Total": "总计",
  "Total:": "总计：",
  "Current": "当前",
  "Current:": "当前：",
  "Currently": "当前",
  "Currently:": "当前效果：",
  "Effect": "效果",
  "Effect:": "效果：",
  "Effects": "效果",
  "Effects:": "效果：",
  "Boost": "加成",
  "Boosts": "加成",
  "Boost:": "加成：",
  "Multiplier": "倍率",
  "Multipliers": "倍率",
  "Bonus": "加成",
  "Base": "基础",
  "Best": "最高纪录",
  "Best:": "最高：",
  "New": "新",
  "Time": "时间",
  "Time:": "时间：",
  "Time played:": "游戏时长：",
  "Time Played": "游戏时长",
  "Offline Time": "离线时间",
  "Offline Progress": "离线进度",
  "seconds": "秒",
  "minutes": "分钟",
  "hours": "小时",
  "days": "天",
  "per second": "每秒",
  "Reward": "奖励",
  "Rewards": "奖励",
  "Reward:": "奖励：",
  "Rewards:": "奖励：",
  "Claim": "领取",
  "Claim All": "全部领取",
  "Collect": "收取",
  "Collect All": "全部收取",
  "Main": "主页",
  "Home": "主页",
  "Menu": "菜单",
  "Shop": "商店",
  "Upgrades": "升级",
  "Upgrades:": "升级：",
  "Upgrade": "升级",
  "Upgrade:": "升级：",
  "Achievements": "成就",
  "Achievement": "成就",
  "Achievements:": "成就：",
  "Achievement unlocked!": "解锁成就！",
  "Achievement Unlocked!": "解锁成就！",
  "Milestones": "里程碑",
  "Milestone": "里程碑",
  "Challenges": "挑战",
  "Challenge": "挑战",
  "Challenge:": "挑战：",
  "Completed": "已完成",
  "Completions": "完成次数",
  "Enter": "进入",
  "Exit Challenge": "退出挑战",
  "Start Challenge": "开始挑战",
  "Complete": "完成",
  "Not completed": "尚未完成",
  "Active": "生效中",
  "Inactive": "未生效",
  "Auto": "自动",
  "Automation": "自动化",
  "Automations": "自动化",
  "Autobuyers": "自动购买器",
  "Autobuyer": "自动购买器",
  "Auto ON": "自动：开",
  "Auto OFF": "自动：关",
  "Auto:": "自动：",
  "Auto On": "自动：开",
  "Auto Off": "自动：关",
  "Prestige": "转生",
  "Prestige Points": "转生点",
  "Rebirth": "转生",
  "Research": "研究",
  "Researches": "研究",
  "Production": "生产",
  "Resources": "资源",
  "Points": "点数",
  "Point": "点数",
  "Gain": "获得",
  "Gain:": "收益：",
  "You have": "你有",
  "You are gaining": "你正在获得",
  "You will gain": "你将获得",
  "Your": "你的",
  "Reset for": "重置可得",
  "Reset for +": "重置可得 +",
  "Increase": "提高",
  "Decrease": "降低",
  "Speed": "速度",
  "Power": "力量",
  "Energy": "能量",
  "Infinity": "无限",
  "Eternity": "永恒",
  "Universe": "宇宙",
  "Origin": "起源",
  "Dark Matter": "暗物质",
  "Space": "空间",
  "Earth": "地球",
  "Stars": "恒星",
  "Star": "恒星",
  "Galaxy": "星系",
  "Galaxies": "星系",
  "Black Holes": "黑洞",
  "Antimatter": "反物质",
  "Matter": "物质",
  "Mass": "质量",
  "Dimensions": "维度",
  "Dimension": "维度",
  "Generators": "生成器",
  "Layers": "层级",
  "Layer": "层级",
  "Ranks": "品阶",
  "Tiers": "阶级",
  "Ascension": "飞升",
  "Transcend": "超越",
  "Evolution": "进化",
  "Evolve": "进化",
  "Player": "玩家",
  "Player Stats": "玩家属性",
  "Name": "名称",
  "Name:": "名称：",
  "Inventory": "背包",
  "Items": "物品",
  "Item": "物品",
  "Skills": "技能",
  "Skills:": "技能：",
  "Skill Tree": "技能树",
  "Description": "说明",
  "Description:": "说明：",
  "Equipment": "装备",
  "Equip": "装备",
  "Unequip": "卸下",
  "Equipped": "已装备",
  "Unlock All": "全部解锁",
  "Craft": "制作",
  "Craft!": "制作！",
  "Crafting": "制作",
  "Attack": "攻击",
  "Defense": "防御",
  "Defence": "防御",
  "Health": "生命",
  "Life": "生命",
  "Damage": "伤害",
  "Enemies": "敌人",
  "Enemy": "敌人",
  "Boss": "首领",
  "Combat": "战斗",
  "Fight": "战斗",
  "Level Up": "升级",
  "Experience": "经验",
  "Gold": "黄金",
  "Coins": "金币",
  "Coin": "金币",
  "Money": "金币",
  "Diamonds": "钻石",
  "Diamond": "钻石",
  "Luck": "幸运",
  "Common": "普通",
  "Uncommon": "优良",
  "Rare": "稀有",
  "Epic": "史诗",
  "Legendary": "传说",
  "Mythical": "神话",
  "Mythic": "神话",
  "Divine": "神圣",
  "Celestial": "天界",
  "Secret": "隐藏",
  "Special": "特殊",
  "Easy": "简单",
  "Hard": "困难",
  "Extreme": "极限",
  "and": "和",
  "or": "或",
  "with": "使用",
  "from": "来自",
  "by": "由",
  "of": "的",
  "to": "至",
  "per": "每",
  "Set": "设置",
  "Delete": "删除",
  "Reset All": "全部重置",
  "Donate": "赞助",
  "Support": "支持",
  "Join Discord": "加入 Discord",
  "Join the Discord": "加入 Discord",
  "Next unlock:": "下一项解锁：",
  "Loading": "加载中",
  "Enter a name!": "请输入名称！",
  "Buy Amount:": "购买数量：",
  "Default Theme": "默认主题",
  "Discord": "Discord",
  "Patreon": "Patreon",
  "GitHub": "GitHub",
  "Reddit": "Reddit",
  "YouTube": "YouTube",
  "Dev Speed": "调试速度",
  "Time Skip": "跳过时间",
  "Debug": "调试",
  "Infinity Points": "无限点",
  "If possible, would appreciate info in the discord :]": "如方便，请在 Discord 反馈详情。"
});
