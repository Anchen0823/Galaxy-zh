// BIOTOMATA · keep formatted numbers, resource suffixes and save values intact.
(() => {
  const pack = galaxyZh;
  const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  const weekdays = 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ');
  const durationUnits = {y:'年',d:'天',h:'小时',m:'分',s:'秒',ms:'毫秒'};
  function duration(s) {
    // Tu() uses "m" for both months and minutes. The earlier m precedes days/hours.
    let rest = s;
    return s.replace(/(\d+)(ms|[ymdhs])\b/g,(raw,n,u) => {
      rest = rest.slice(rest.indexOf(raw) + raw.length);
      return n + (u==='m' && /\d+[dhm]\b/.test(rest) ? '个月' : durationUnits[u]);
    }).replace(/ +/g,'');
  }
  const count = '([+-]?[\\d,]+(?:\\.\\d+)?(?:[eE][+-]?\\d+|[A-Za-z]+)?)';
  const num = pattern => new RegExp('^' + pattern.replaceAll('#',count) + '$');
  pack.rules = ({term}) => [
    [num('Requires # (BODY|CON|INT|STR|AGI|PER|Perception)(\\. Unlocks shortcut\\.|\\. Must not be corrupted\\.)?'),
      (_,n,s,tip)=>'需要 '+n+' 点'+term(s)+(tip ? tip.includes('shortcut') ? '。解锁捷径。' : '，且未受腐化。' : '')],
    [num('Requires # BODY or # STR'),'需要 $1 点躯体或 $2 点力量'],
    [num('Requires "Cognitive Bio-Interlink" Cascade Perk and # INT'),'需要级联天赋「认知生物互联」和 $1 点智力'],
    [num('Requires # INT and "Cognitive Bio-Interlink" Cascade Perk'),'需要 $1 点智力和级联天赋「认知生物互联」'],
    [num("Lose 'Researcher Friend'\\. Gain 'Bloodstained ID Card' and # biomatter\\."),'失去「研究员朋友」，获得「染血的身份卡」和 $1 生物质。'],
    [num("Gain # Biomatter\\. Gain 'Bloodstained ID Card'\\."),'获得 $1 生物质和「染血的身份卡」。'],
    [num('Spend # (Biomatter|Mutagen|Aberrant Mass) in Total'),(_,n,r)=>'累计消耗 '+n+' '+term(r)],
    [num('# (?:AP|Action Points)'),'$1 行动点'],
    [num('# (?:XP|Experience)'),'$1 经验'],
    [num('# (?:Astral )?Embers?'),'$1 星烬'],
    [/^New Area Unlocked: (.+)$/,(_,n)=>'解锁新区域：'+term(n)],
    [/^(.+), Defeated$/,(_,n)=>'已击败'+term(n)],
    [/^Lv\.? (\d+)$/,'等级 $1'],
    [/^([A-Za-z -]+) Lv\.? (\d+)$/,(_,n,l)=>term(n)+' 等级 '+l],
    [/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), ([A-Za-z]+)-([IVXLCDM]+)$/,
      (_,m,d,cycle,r)=>term(cycle)+'-'+r+' 年 '+(months.indexOf(m)+1)+' 月 '+d+' 日'],
    [/^(?:(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday), )?(\d{1,2}:\d\d)(?: (AM|PM))?$/,
      (_,day,time,period)=>(day ? '星期'+'日一二三四五六'[weekdays.indexOf(day)]+' ' : '')+
        (period ? period==='PM' ? '下午 ' : '上午 ' : '')+time],
    [/^(-?\d+(?:ms|[ymdhs])(?: \d+(?:ms|[ymdhs]))*)( ago)?$/,(_,t,ago)=>duration(t)+(ago?'前':'')],
    [/^([+-]?\d[\d.,]*)(ms|[ydhms])$/,s=>duration(s)],
    [/^([+-]?\d[\d.,]*)(?:\s+)(year|month|day|hour|minute|second|millisecond)s?( ago)?$/,
      (_,n,u,ago)=>n+term(u)+(ago?'前':'')],
    [/^(.+) Image$/,(_,s)=>term(s)!==s ? term(s)+'图像' : null]
  ];
  pack.edition('570','https://talos0248.github.io/Biotomata-Game/');
  // Use the author's HTML segments as lookup units. Keep <em>, <br> and
  // the live status spans in place, including during a language change.
  const {strings,locale,phraseKey} = pack;
  pack.context = (s,el) => {
    if (s==='start' && el && !el.closest('.archive-content')) return '开始';
    if (s==='None' && el && !el.closest('.settings-screen-select')) return '无';
    if (s==='POISON') return el?.closest('.status-tooltip-poison') ? '毒素' : '中毒';
    if (s==='.' && el?.closest('.event-text,.archive-content,.journal-ending-contents')) return '。';
    if (s==='12h'||s==='24h') {
      if (el && !el.closest('.settings-screen-radio-toggle,.settings-screen')) return duration(s);
    }
    if (strings[s] !== undefined) return strings[s];
    if (s.length>42) return locale.phrases[phraseKey(s)] ?? null;
    return null;
  };
  const translate = pack.translate;
  const prose = '.archive-content,.event-text,.event-option-description,.news-ending-header-title,.news-ending-panel-content,.journal-ending-contents,.current-selected-move-description,.combat-enemy-next-attack-bar-text-description-tooltip,.combat-player-move-description-content';
  pack.translate = (raw,el) => {
    const result=translate(raw,el);
    // Inter-word spaces outside emphasis tags would leave gaps before punctuation.
    if (result!==raw && el && /^\s|\s$/.test(raw) && el.closest(prose)) return result.trim();
    return result;
  };
  pack.imageLabels = true;
  pack.attribute = raw => {
    if (raw.endsWith(' Image')) {
      const name=raw.slice(0,-6);
      if (/^(?:data:|blob:|https?:|\.?\/)/.test(name)) return '探索区域图像';
      const zh=pack.translate(name);
      return zh===name ? '区域图像' : zh+'图像';
    }
    return pack.translate(raw);
  };
})();
