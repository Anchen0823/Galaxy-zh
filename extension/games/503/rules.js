(() => {
  const rarity = {common:'普通',uncommon:'优良',rare:'稀有',epic:'史诗',legendary:'传说',mythical:'神话',celestial:'天界',void:'虚空'};
  const shapes = {tiny:'迷你',basic:'基础',round:'圆瓶',triangular:'三角瓶',wide:'宽瓶',rotund:'胖肚瓶',
    large:'大瓶','tall round':'高圆瓶','tall triangular':'高三角瓶','tall wide':'高宽瓶',bulbous:'球腹瓶',massive:'巨瓶'};
  const names = {
    Beginner:'新手', Basic:'入门', Unremarkable:'无名', Mediocre:'平庸', Average:'普通',
    Competent:'称职', Respectable:'不俗', Proficient:'娴熟', Skilled:'精通', Talented:'天才',
    Expert:'专家', Exceptional:'非凡', Brilliant:'卓越', Master:'大师', Extraordinary:'超凡',
    Renowned:'名扬四海', Unmatched:'举世无双', Superior:'超群', Legendary:'传说', Mythical:'神话',
    Extreme:'极限', Insane:'疯狂', Supreme:'至尊', Immortal:'不朽', Celestial:'天界', Galactic:'星河',
    Godly:'神级', Transcendent:'超脱', Cosmic:'寰宇', Demonic:'魔神', Eternal:'永恒', Voidborn:'虚空之子',
    Universal:'宇宙', Multiversal:'多元宇宙', Omniversal:'全宇宙', Omnipotent:'全能', Incomprehensible:'不可名状',
    Omega:'欧米伽', Error:'异常'
  };
  const upper = s => s[0].toUpperCase()+s.slice(1);
  for (const [k,v] of Object.entries(rarity)) {
    names[k]=v;
    names['Open '+k+' chest']='开启'+v+'宝箱';
    names[upper(k)+' potions']=v+'药水';
  }
  for (const [k,v] of Object.entries(shapes)) {
    names['Gained a '+k]='获得一瓶'+v+'装的';
    names[upper(k)]=v+'装';
  }
  const ranks = {Infinite:'无限', Mega:'兆级', Giga:'吉级', Tera:'太级', Peta:'拍级'};
  galaxyZh.configure({
    id:'503', base:'https://demonin.com/games/checkBackInfiniteDescent/',
    context(s,el) {
      if(s==='Infinity' && ['nextButtonLevel','nextChestLevel'].includes(el?.id))return '—（已全部解锁）';
      return el?.id==='rank' && s==='Basic' ? '入门' : null;
    },
    strings:{
      ...names,
      'Check Back: The Infinite Descent':'回来看一眼：无尽下潜',
      'Check Back: The Infinite Descent v0.1.3':'回来看一眼：无尽下潜 v0.1.3',
      'XP to next level:':'升级进度', Level:'等级', clicker:'点击者',
      'Collect all XP':'一键领取经验','Next button unlocks at level':'下个按钮解锁等级',
      'View potions':'药水图鉴', 'Chests have a double chance of':'每种宝箱开出同品质药水的',
      'producing their corresponding rarity':'概率翻倍', 'Next chest unlocks at level':'下个宝箱解锁等级',
      'total XP multiplier from potions':'药水经验总倍率', 'potion!':'药水！', potion:'药水',
      'Hover over a potion to learn about it!':'将鼠标移到药水上查看详情。', Close:'关闭',
      'Background on/off':'切换背景', Export:'导出存档', Import:'导入存档','Hard reset':'清空存档',
      'Time played:':'游戏时长', 'Potions opened:':'开出药水', 'already discovered)':'瓶重复)', Options:'设置'
    },
    patterns:[
      [/^(Infinite|Mega|Giga|Tera|Peta)(\+*)$/,(_,r,s)=>ranks[r]+s],
      [/^Omega-([IVXLCDM]+)$/, '欧米伽-$1'],
      [/^Gain ([\d,]+) XP$/, '领取 $1 经验'],
      [/^You have ([\d,]+)$/, '拥有 $1 瓶'],
      [/^Already discovered - 1 in ([\d,]+)(!*)$/, '重复获得 · 概率约 1/$1$2'],
      [/^1 in ([\d,]+)(!*)$/, '概率约 1/$1$2'],
      [/^(\d+) of 12 discovered - x([\d.]+) XP gain$/, '已发现 $1/12 种 · 经验 ×$2'],
      [/^(\d+) of 12 discovered -$/, '已发现 $1/12 种 ·'],
      [/^x([\d.]+) XP gain$/, '经验 ×$1']
    ]
  });
})();
