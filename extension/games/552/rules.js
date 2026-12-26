(() => {
  const pack = galaxyZh;
  pack.id = '552';
  pack.accepts = loc => loc.hostname === 'little-dig-ga.me' && /^\/(?:index\.html)?$/.test(loc.pathname);
  pack.canSuggest = s => /^[a-z][a-z ,.!?'():-]{3,360}$/i.test(s) && !/^Alec Douglas/i.test(s);
  // Only the middle span is blurred by the game. Retain the three original nodes.
  pack.context = (s, el) => {
    if (s === '.' && el?.closest('.upgrade-desc, .dialog-message')) return '。';
    if (s === 'Censor n' && el?.id === 'censor-label') return '遮挡';
    if (s === 'ipp' && el?.id === 'to-be-censored') return '乳';
    if (s === 'les' && el?.id === 'censor-label') return '头';
    return null;
  };
  Object.assign(pack.strings, {
    'Little Dig Game': '小小掘星记', 'New Game': '新游戏', 'Load Game': '读取存档', 'Save Game': '保存游戏',
    SFX: '音效', 'Dialog duration': '对话时长', Short: '短', 'Med.': '中', Long: '长',
    'Next Pixel Body (dbg)': '下一颗星体（调试）', 'Veia mode': 'Veia 模式', 'Debugging Mode': '调试模式',
    'Start bot': '启动机器人', 'Stop bot': '停止机器人',
    'for next': '招募下一名', 'expected per': '预期收益／', 'before': '后', ': Dirt (+': '：泥土 (+',
    ': Tombstone (+': '：墓碑 (+', ': Gold (+': '：黄金 (+', ': Diamond (+': '：钻石 (+',
    Egg: '巨卵', Research: '科研', 'Copyright (©) 2025 Alec Douglas.': '版权所有 © 2025 Alec Douglas。',
    'Source code': '源代码', 'Shep Trente?': '谢普·特伦特？', 'Foreman (mildly bereaved)': '工头（略感丧子之痛）'
  });
  const stats = [
    [/^Clicked or tapped ([\d,]+) times$/, '点击或轻触 $1 次'],
    [/^Oversaw the mining of ([\d,]+) blocks$/, '指挥开采 $1 个方块'],
    [/^Expended the lives of ([\d,]+) loyal workers$/, '消耗了 $1 名忠诚工人的生命'],
    [/^Finished with ([+-]?\d[\d,]*(?:\.\d+)?(?:[eE][+-]?\d+)?) karma$/, '最终业力值为 $1']
  ];
  pack.dynamic = s => {
    const runtime = /^You played for ((?:\d+h )?(?:\d+m )?\d+s)\. In that time, you\.\.\.$/.exec(s);
    if (runtime) return '本次游戏用时 ' + runtime[1].replace('h','小时').replace('m','分').replace('s','秒') + '。在这段时间里，你……';
    for (const [re, zh] of stats) if (re.test(s)) return s.replace(re, zh);
    return null;
  };
})();
