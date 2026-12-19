(() => {
  const stats = {
    'Attack':'攻击', 'Defense':'防御', 'Attack Speed':'攻速', 'Move Speed':'移速', 'Health':'生命',
    'Research':'研究点', 'Courage':'勇气', 'Prestige Points':'声望点', 'Courage Loss':'勇气消耗',
    'Courage Loss/s':'每秒勇气消耗', 'Research/kill':'每次击杀的研究点', 'Health/s':'生命/秒', 'Courage/s':'勇气/秒'
  };
  galaxyZh.configure({
    id:'567', base:'https://oreiboon.github.io/cavern_crawler/',
    context(s,el) {
      if (el?.parentElement?.id !== 'title-text' || !/^[A-Z]$/.test(s)) return null;
      const n = Number(el.style.getPropertyValue('--i'));
      return '洞窟探险'[n] || '\u200b';
    },
    strings:{
      'PROTOTYPE (v0.0.8)':'原型版 v0.0.8', 'Main':'探险', 'Upgrades':'升级', 'Prestige':'声望', 'Settings':'设置',
      'Delve into the caverns':'深入洞窟', 'Your Stats:':'你的属性', 'Enemy Stats:':'敌人属性',
      'Basic':'基础', 'Combat':'战斗',
      'Lose everything up to this point, But start with an extra':'重置当前进度。此后开局时，',
      '0.5 Research per Prestige':'每次声望重置额外提供 0.5 研究点',
      'and gain':'，同时获得', 'Prestige Points':'声望点', 'to use on Prestige Upgrades.':'，可用于购买声望升级。',
      'Reach Floor 6 to Prestige':'到达第 6 层后可进行声望重置', 'Reach Floor 6':'到达第 6 层',
      'Last save: 0 seconds ago.':'上次保存于 0 秒前。', 'Font:':'字体', 'Charm (Default)':'Charm（默认）',
      Monospace:'等宽', 'Hide Completed Upgrades:':'隐藏已满级的升级', False:'否', No:'否', Yes:'是',
      'Credits:':'鸣谢', 'developer: oreiboon':'开发者 oreiboon', 'thats it lol':'就我一个，哈哈。',
      Torch:'火把',
      'You should probably bring a light source with you. Slows down courage loss.':'最好带点照明工具。减缓勇气消耗。',
      'Torch Power':'明亮火把',
      'Make your torch shine brighter than before.. Slows down courage loss further.':'让火把更亮一些，进一步减缓勇气消耗。',
      'Torch Power+':'明亮火把＋',
      'Make your torch shine even brighter than before.. Slows down courage loss multiplicatively.':'让火把再亮一些。按比例降低勇气消耗。',
      'Swallow your inhibitions':'硬着头皮上',
      'You might not want to be here, but you have something in mind here. Start with more courage.':'虽然不想来，但总有个念想。提高初始勇气。',
      'Versed Routine':'轻车熟路',
      'Solve your other problems first, then come try again. Start with even more courage.':'先把别的事处理好再来。进一步提高初始勇气。',
      'Careful Looking':'仔细观察',
      'Take note of everything, even if it kind of creeps you out. Gain more Research but lose 10% more courage.':'再吓人的东西也记下来。获得更多研究点，勇气消耗增加 10%。',
      'Panicked Pace':'慌不择路',
      'Never too late to pick up the pace! The less courage you have, the faster you move.':'现在跑还来得及！剩余勇气越少，移动越快。',
      'Auto. Delve':'自动探险',
      'Hire a friend to go into the cavern for you. Beats going in there yourself.':'雇个朋友替你进洞，总好过自己去。',
      'Effect: Automatic Delving':'效果：自动进入洞窟',
      'Compounding Discoveries':'触类旁通',
      'The deeper you go, the more everything before makes sense. Earn 10% more research per floor you\'ve passed this run.':'越深入，越能理解先前的发现。本轮每通过一层，研究点收益增加 10%。',
      'Mental Endurance':'意志力',
      "It's mindnumbing how many times you've gone through the caverns. Lose courage slower.":'下洞次数太多，你都麻木了。勇气消耗减慢。',
      'Endurance Training':'耐力训练', 'Better get it in now. Increases health.':'趁早锻炼，提高生命值。',
      'Agility Training':'敏捷训练', 'Make fights go quicker. Increases attack speed.':'速战速决，提高攻击速度。',
      'Prepare Sword':'佩剑',
      'Best be prepared for the next fight. Slows down courage loss by 10% and increases attack power.':'为下场战斗做好准备。勇气消耗降低 10%，攻击提高。',
      'Enhance Sword':'磨剑', 'Work on making your blade the best it can be. Further increases attack power.':'把剑打磨到极致。进一步提高攻击。',
      'Prepare Armor':'披甲', 'Would be good to be able to take a few hits. Slows down courage loss by 10% and increases defense.':'总得扛住几下。勇气消耗降低 10%，防御提高。',
      'Enhance Armor':'加固护甲', 'Toughen up your armor. Further increases defense.':'让护甲更结实。进一步提高防御。',
      'Prepare Boots':'穿上靴子', 'Would be good to ease the foot pain. Slows down courage loss by 10% and increases move speed.':'脚没那么疼了。勇气消耗降低 10%，移速提高。',
      'Bounty Hunter':'赏金猎人',
      "If you're gonna kill things, you might as well understand them better. Gain research on kill.":'既然要杀怪，不如顺便研究一下。击杀敌人时获得研究点。',
      'Slow Recovery':'缓慢恢复', 'Regenerate health when outside of combat.':'脱离战斗后恢复生命。',
      'Well cheers!':'精神抖擞', "(Locks Feelin' fine)":'（与「身强体健」互斥）',
      "As long as your spirit's up, nothing can stop you. While courage is above 50%, lose 25% less courage and regenerate health.":'有胆气就无所畏惧。勇气高于 50% 时，勇气消耗降低 25%，并恢复生命。',
      "Feelin' fine":'身强体健', '(Locks Well cheers!)':'（与「精神抖擞」互斥）',
      "I'll just walk it off. While health is above 50%, gain 1 defense and regenerate courage.":'走两步就好了。生命高于 50% 时，防御 +1，并恢复勇气。',
      'P-Research':'声望·研究', 'Gain significantly more research.':'大幅提高研究点收益。',
      'P-Courage':'声望·勇气', 'Start with significantly more courage.':'大幅提高初始勇气。',
      'P-Courage Retention':'声望·镇定', 'Lose courage significantly slower.':'大幅减缓勇气消耗。',
      'P-Health':'声望·生命', 'Gain exponentially more health.':'生命值呈指数增长。',
      'P-Defense':'声望·防御', 'Gain more defense.':'提高防御。'
    },
    patterns:[
      [/^Your furthest floor is Floor (\d+)!?$/, '最深纪录：第 $1 层！'],
      [/^Floor (\d+) - (.+)$/, '第 $1 层 · $2'],
      [/^Reset Data \((\d+)\)$/, '清空存档（$1）'],
      [/^Last saved (.+)s ago\.$/, '上次保存于 $1 秒前。'],
      [/^Prestige (\d+)$/, '声望重置 $1 次'],
      [/^([A-Za-z ]+): (.+)$/, (s,k,v)=>Object.hasOwn(stats,k) ? stats[k]+'：'+v.replace('/s','/秒') :
        (k==='Effect' ? effect(v) : s)],
      [/^([+-]?[\d.eE+-]+) (Research|Prestige Points)$/, (_,n,k)=>n+' '+stats[k]]
    ]
  });
  function effect(value) {
    const [,amount,scale,stat] = /^(\S+) (x )?(.+)$/.exec(value) || [];
    if (!Object.hasOwn(stats,stat)) return '效果：'+value;
    return '效果：'+stats[stat]+' '+amount+(scale?' 倍':'');
  }
})();
