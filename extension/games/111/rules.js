// The Plague Tree v0.6.25. The Vue UI renders whole paragraphs, inline
// fragments and compound buyable buttons. Leave the game state and math alone.
galaxyZh.collection('111', 'https://c0v1d-9119361.github.io/The-Plague-Tree/');
((pack) => {
  const { phrases, templates } = pack.locale;
  const { strings, phraseKey, context, dynamic } = pack;
  const number = /(?<![A-Za-z0-9])(?:[eEF]+-?)?\d+(?:,\d{3})*(?:\.\d+)?(?:[eEF][+\-]?\d+(?:,\d{3})*(?:\.\d+)?)*/g;
  // Numeric values include towers, version-specific currencies, alphabetic
  // suffixes and emoji. Try plain scientific notation before the other styles.
  function variable(s) {
    const values = [];
    const key = s.replace(number, (n) => {
      values.push(n);
      return '¤';
    });
    if (!values.length) return;
    const text = templates[phraseKey(key)];
    if (!text || text.split('¤').length !== values.length + 1) return;
    let i = 0;
    return text.replace(/¤/g, () => values[i++]);
  }
  // Some formatted numbers contain spaces, or no digits at all. Use the
  // unchanged surrounding text to delimit each value. A four-character
  // prefix/suffix only shortlists candidates. Verify the whole sentence
  // before inserting slots in Chinese word order.
  const printed =
    /^(?:1\/)?(?:[\d#EeF.+,\-]+ )?[\dA-Za-z#.,+\-'\x60{}\[\]\p{Extended_Pictographic}\ufe0f]+(?: [A-Za-z\p{Extended_Pictographic}\ufe0f]+[\]}]+)?$/u;
  function formatted(s) {
    if (s.length < 5) return;
    for (const side of ['L', 'R']) {
      const candidates = pack.locale.formats[side + phraseKey(side === 'L' ? s.slice(0, 4) : s.slice(-4))];
      if (!candidates) continue;
      for (const [lead, tail, separators, hash, text] of candidates) {
        if (lead + tail >= s.length) continue;
        const end = s.length - tail;
        const key = s.slice(0, lead) + '¤' + separators.map((x) => x + '¤').join('') + s.slice(end);
        if (phraseKey(key) !== hash) continue;
        let pos = lead;
        const values = [];
        for (const mark of separators) {
          const i = s.indexOf(mark, pos + (mark === '/' && s.startsWith('1/', pos) ? 2 : 0));
          if (i <= pos || i >= end) break;
          values.push(s.slice(pos, i));
          pos = i + mark.length;
        }
        if (values.length !== separators.length) continue;
        values.push(s.slice(pos, end));
        if (
          values.every(
            (n) =>
              printed.test(n) &&
              !/(?:^| )(?:unvaxxed|unquarantined|infected|uncoated|infectious|casual|unboosted|unvaccinated|unfolded|misfolded|deadly|deadlier|anti|adverse|total)$/i.test(
                n
              )
          )
        )
          return text.replace(/¤(\d+)¤/g, (_, i) => values[i]);
      }
    }
  }
  const exact = (s) => strings[s] ?? phrases[phraseKey(s)];
  const lookup = (s) => exact(s) ?? strings[s.toLowerCase()] ?? variable(s);
  const suffixes = { y: '年', d: '天', h: '小时', m: '分', s: '秒', ms: '毫秒', min: '分钟', hr: '小时', sec: '秒' };
  const notation = {
    Scientific: '科学记数法',
    Engineering: '工程记数法',
    Standard: '标准记数法',
    'Mixed Scientific': '混合科学记数法',
    'Mixed Engineering': '混合工程记数法',
    'Hyper-E': '超 E 记数法',
    Letters: '字母记数法',
    Cancer: '表情记数法',
  };
  function time(s) {
    return s
      .replace(/(\d)(ms|[ydhms])\b/g, (_, n, u) => n + suffixes[u])
      .replace(/\/(ms|min|hr|sec|[ydhms])\b/g, (_, u) => '/' + suffixes[u])
      .replace(/ per second\b/gi, '/秒');
  }
  const distance = {
    PL: '普朗克长度',
    qm: '亏米',
    rm: '柔米',
    ym: '幺米',
    zm: '仄米',
    am: '阿米',
    fm: '飞米',
    pm: '皮米',
    nm: '纳米',
    µm: '微米',
    mm: '毫米',
    cm: '厘米',
    m: '米',
    km: '千米',
    Mm: '兆米',
    Gm: '吉米',
    AU: '天文单位',
    ly: '光年',
    uni: '个可观测宇宙',
    met: '个元宇宙',
    mlt: '个多元宇宙',
    xen: '个异宇宙',
    hyp: '个超宇宙',
    omni: '个全宇宙',
  };
  function term(s) {
    const known = lookup(s);
    if (known) return known;
    let m;
    if ((m = /^'(.+)'s?$/.exec(s))) return '「' + (lookup(m[1]) || m[1]) + '」';
    if ((m = /^(.+?) (?:of )?AnT-Black Hole mass$/i.exec(s))) return term(m[1]) + '的反 T 黑洞质量';
    if ((m = /^(.+?) Adverse Vaxxer reset time$/.exec(s))) return term(m[1]) + '的负面接种者重置用时';
    if (
      (m =
        /^(?:(mega|giga|tera|peta|exa|zetta|yotta|ronna|quetta)-?)?(multi|meta|xeno|hyper|omni)?verses?( ages?)?$/.exec(
          s
        ))
    ) {
      const scale = {
        mega: '兆',
        giga: '吉',
        tera: '太',
        peta: '拍',
        exa: '艾',
        zetta: '泽',
        yotta: '尧',
        ronna: '容',
        quetta: '昆',
      };
      const type = { multi: '多元', meta: '元', xeno: '异', hyper: '超', omni: '全' };
      return '个' + (scale[m[1]] || '') + (type[m[2]] || '') + '宇宙' + (m[3] ? '年龄' : '');
    }
    return time(s).replace(/\((?:softcapped|hardcapped)\)/g, (x) => strings[x]);
  }
  function amount(s) {
    s = s.trim();
    // In Standard notation No is a numerical suffix (nonillion).
    if (/(?:^|[^A-Za-z])\d[\d,.]* No(?:x)?$/.test(s)) return s;
    let m;
    if (/^\S+\b(?: [\d.,]+[dhms])+$/i.test(s)) return time(s);
    if ((m = /^(.+) (daltons? \(atomic mass\) (?:of )?AnT-Black Hole Mass)$/i.exec(s)))
      return m[1] + ' 道尔顿（原子质量）的反 T 黑洞质量';
    if ((m = /^(\S+) (\S+)( Anti-Distance)?$/.exec(s))) {
      if (Object.hasOwn(distance, m[2])) return m[1] + ' ' + distance[m[2]] + (m[3] ? '反距离' : '');
    }
    if ((m = /^(\S+) (.+) (\(.*)$/.exec(s)) && lookup(m[2])) return m[1] + ' ' + term(m[2]) + ' ' + m[3];
    if ((m = /^(.+) \((softcapped|hardcapped|Completed)\)$/.exec(s))) return amount(m[1]) + term('(' + m[2] + ')');
    if ((m = /^(.+?) (?:in |within )((?:[\deEF.,+-]+[ydhms] ?)+)(?: without (.+))?$/.exec(s)))
      return (m[3] ? '不购买' + term(m[3]) + '，' : '') + '在 ' + time(m[2]) + '内获得 ' + amount(m[1]);
    if ((m = /^(.+) Best Reset Time$/.exec(s))) return '最快重置用时 ' + time(m[1]);
    if ((m = /^(.+?) total (.+)$/i.exec(s))) return '累计获得 ' + m[1] + ' ' + term(m[2]);
    if ((m = /^(.+?) \/ (.+)$/.exec(s))) return m[1] + ' / ' + amount(m[2]);
    if ((m = /^(.+?) (?:per second|per sec)\.?$/.exec(s))) return amount(m[1]) + '/秒';
    if ((m = /^(\S+) (.+)$/.exec(s))) {
      const u = lookup(m[2]);
      if (u && /^(?:[\[{]|[a-zA-Z]+['\x60]?-|[a-z]{4,}\[|\p{Extended_Pictographic})/u.test(m[1]))
        return m[1] + ' ' + u;
    }
    if ((m = /^(\S+ \S+) (.+)$/.exec(s))) {
      const u = lookup(m[2]);
      if (
        u &&
        /^(?:1?\/)?(?:[eEF]*\d|[\[{])/.test(m[1]) &&
        !lookup(s.slice(s.indexOf(' ') + 1)) &&
        !/AnT-Black Hole/i.test(s)
      )
        return m[1] + ' ' + u;
    }
    if ((m = /^(\S+) (.+?)$/.exec(s))) {
      const u = term(m[2]);
      if (u !== m[2] && /^[+\-×^/\d.eEF(]/.test(m[1])) return m[1] + ' ' + u;
    }
    return term(s);
  }
  function comparison(s) {
    let m;
    if (
      (m =
        /^If every case were the size of SARS-VoC-3, and SARS-VoC-3 is (.+) in diameter, you would have enough to make (.+)\.$/.exec(
          s
        ))
    )
      return (
        '假设每例病例都是一颗直径为 ' +
        amount(m[1]) +
        '的 SARS-VoC-3 病毒，所有病例的总体积就相当于' +
        (m[2] === 'a SARS-CoV-2 virus' ? '一颗新冠病毒' : ' ' + amount(m[2])) +
        '。'
      );
    if (
      (m =
        /^If every 10 in the cases power tower were 1 centimeter tall, the power tower would be (.+?) tall(?: \((.+?)\))?\.$/.exec(
          s
        ))
    ) {
      let note = '';
      if (m[2]) {
        const c = /^(.+) times taller than (.+)$/.exec(m[2]);
        note = c ? '，相当于' + term(c[2]) + '的 ' + c[1] + ' 倍' : '，相当于你身高的 ' + m[2].split(' ')[0];
      }
      return '把病例数写成幂塔，假设每个 10 占 1 厘米高，整座幂塔将高达 ' + amount(m[1]) + note + '。';
    }
    if (
      (m =
        /^The time needed to finish writing your full cases amount at a rate of 3 digits per second would span (.+)\.$/.exec(
          s
        ))
    ) {
      const n = /^(\S+)(% of| times) the age of the universe$/.exec(m[1]);
      return (
        '每秒写 3 位数字，写完全部病例数需要' +
        (n ? '宇宙年龄的 ' + n[1] + (n[2] === '% of' ? '%' : ' 倍') : ' ' + amount(m[1])) +
        '。'
      );
    }
    if (
      (m =
        /^If you wanted to finish writing out your cases amount at a rate of 3 digits per second, you would need to start it in (.+?) BCE \((.+?) years before the (.+)\)\.$/.exec(
          s
        ))
    )
      return (
        '每秒写 3 位数字，想在今天写完病例数，你得从公元前 ' +
        m[1] +
        ' 年就开始写，比' +
        term(m[3]) +
        '还早 ' +
        m[2] +
        ' 年。'
      );
    if (
      (m =
        /^If you wrote 3 digits of your cases amount every second since you were born, you would (be a ghost for|waste) (.+?)% of .+\.$/.exec(
          s
        ))
    )
      return (
        '从出生起每秒写 3 位数字，想写完病例数，' +
        (m[1] === 'waste' ? '得花掉你预期寿命的 ' + m[2] + '%。' : '有 ' + m[2] + '% 的时间得靠你的幽灵接着写。')
      );
    if ((m = /^If you wrote 3 digits per second, it would take (.+) to write down your cases\.$/.exec(s)))
      return '每秒写 3 位数字，写完病例数需要 ' + time(m[1]) + '。';
  }
  const labels = {
    Max: '上限',
    Cooldown: '冷却时间',
    'Safe Cost': '安全花费',
    Cost: '花费',
    Requires: '需要',
    Req: '需要',
    Amount: '数量',
    Effect: '效果',
    Multiplier: '倍率',
    Bought: '已购',
    Base: '底数',
    Next: '下一个',
    Interval: '间隔',
    Power: '强度',
    Free: '免费等级',
    Limit: '上限',
    'Time left': '剩余时间',
    Level: '等级',
    Production: '产量',
    Bulk: '批量购买',
    Autobuy: '自动购买',
    Currently: '当前效果',
    Chance: '概率',
    'Cost formula': '花费公式',
  };
  const marker =
    /(?:^|(?<!Safe) )(?=(?:Cooldown|Max|Safe Cost|Cost|Requires|Req|Amount|Effect|Multiplier|Bought|Base|Next|Interval|Power|Free|Limit|Time left|Level|Production|Bulk|Autobuy|Currently|Chance|Cost formula):)/;
  function translate(s) {
    let m;
    if (s.startsWith('If ') || s.startsWith('The time needed')) {
      const cmp = comparison(s);
      if (cmp) return cmp;
    }
    if ((m = /^(.*)\. Warning: autosave is off$/.exec(s)))
      return (translate(m[1]) || m[1]) + '。警告，自动保存已关闭。';
    if ((m = /^(.*) \(You can mutate!\)$/.exec(s))) return (translate(m[1]) || m[1]) + '（可以变异了！）';
    if (
      (m =
        /^Get (.+?) cases in 'Booster Vaccine'\. Reward: 250 AP, time speed\*6, UBV gain exponent\+0\.05, AP\/10 adds to UBV effect exp at (.+?) cases\.$/.exec(
          s
        ))
    )
      return (
        '在「加强针疫苗」中达到 ' +
        m[1] +
        ' 病例。奖励 250 成就点，时间流速 ×6，未加强病毒收益指数 +0.05。达到 ' +
        m[2] +
        ' 病例后，未加强病毒效果指数增加成就点 ÷10。'
      );
    if ((m = /^(.+ UnBoosted Viruses?) \(\+(.+) on reset\)$/.exec(s)))
      return amount(m[1]) + '（重置可得 +' + m[2] + '）';
    if ((m = /^Reach (.+?) CRNA and COVID-19 mutation to unlock \(You have (.+?) CRNA and (.+)\)$/i.exec(s)))
      return '需要 ' + m[1] + ' CRNA 和 COVID-19 变异才能解锁（当前为 ' + m[2] + ' CRNA 和 ' + m[3] + '）';
    if (
      (m =
        /^((?:(?:Even|Green) )?(?:Win|Lose) Streak):(.+?) \(Win Multiplier:(.+?), Next:(.+?)\), Highest Win Streak:(.+)$/.exec(
          s
        ))
    )
      return term(m[1]) + ' ' + m[2] + ' 次（胜利倍率：' + m[3] + '，下一级：' + m[4] + '），最高连胜：' + m[5];
    if (
      (m =
        /^Play for (.+) in this Adverse Vaxxer reset\. Reward: (.+) AP, Adverse Vaxxer reset time boosts base anti-distance gain\.$/.exec(
          s
        ))
    )
      return '本次负面接种者重置后游玩 ' + amount(m[1]) + '。奖励 ' + m[2] + ' 成就点，本轮用时提高基础反距离收益。';
    if ((m = /^Your longest Adverse Vaxxer reset is (.+)$/.exec(s))) return '负面接种者最长重置用时：' + amount(m[1]);
    if ((m = /^per second \((.+)x every (.+)\) \(based on Unvaxxed Replicators\)\.$/.exec(s)))
      return '倍（每隔 ' + amount(m[2]) + '变为原来的 ' + m[1] + ' 倍，取决于未接种复制器数量）。';
    if ((m = /^Play for (.+) in this Adverse Vaxxer reset\. Reward: (.+) AP\.$/.exec(s)))
      return '本次负面接种者重置后游玩 ' + amount(m[1]) + '。奖励 ' + m[2] + ' 成就点。';
    if ((m = /^Last save was (.+?) ago\.(?: Average TPS = (.+?)s\/tick\.)?$/.exec(s)))
      return '上次保存于 ' + time(m[1]) + '前' + (m[2] ? '，平均每次更新耗时 ' + m[2] + ' 秒' : '') + '。';
    if ((m = /^Gain (.+) cases\/s\.$/.exec(s))) return '每秒获得 ' + m[1] + ' 个病例。';
    const fixed = lookup(s) ?? formatted(s);
    if (fixed) return fixed;
    if ((m = /^(.+?) \((Completed|softcapped|hardcapped)\)$/.exec(s)))
      return (translate(m[1]) || amount(m[1])) + term('(' + m[2] + ')');
    if ((m = /^(.+?) \(In Challenge\)$/.exec(s))) return (m[1] === '.' ? '' : translate(m[1]) || m[1]) + '（挑战中）';
    if ((m = /^(.+?)\s*\(MAXED\)(\.?)$/.exec(s))) {
      const name = m[1].trim() + m[2];
      return (lookup(name) || lookup(name.replace(/\.$/, '')) || name) + '（已满级）';
    }

    if ((m = /^Next at (.+?)\.?$/i.exec(s))) return '下一级需要 ' + amount(m[1]);
    if ((m = /^Notation: (.+)$/.exec(s))) return '记数法：' + (notation[m[1]] || m[1]);
    if ((m = /^(.+) \((\d+)\)$/.exec(s))) return (translate(m[1]) || amount(m[1])) + '（里程碑 ' + m[2] + '）';
    if ((m = /^Reset for (.+) in (.+)$/.exec(s))) return amount(m[1] + ' in ' + m[2]).replace('内获得', '内重置获得');
    if ((m = /^([a-zA-Z0-9+ -]{1,16}):\s*[Rr]eset for (.+)$/.exec(s))) return m[1] + '：重置以获得' + term(m[2]);
    if ((m = /^You have made a total of (.+?)\.?$/.exec(s))) return '累计获得 ' + amount(m[1]);
    if ((m = /^You have (.+?)\.?$/.exec(s))) return '你有 ' + amount(m[1]);
    if ((m = /^Your best reset time is (.+)$/.exec(s))) return '最快重置用时：' + time(m[1]);
    if ((m = /^Your best (.+?) (?:is|are) (.+?)\.?$/.exec(s))) return '最高' + term(m[1]) + '：' + amount(m[2]);
    if ((m = /^You are gaining (.+) per second[.!]?$/.exec(s))) return '每秒获得 ' + amount(m[1]);
    if ((m = /^Reach (.+?) to unlock \(You have (.*)\)$/.exec(s)))
      return '达到 ' + amount(m[1]) + ' 解锁（已有 ' + amount(m[2]) + '）';
    if ((m = /^which boost cases gain by (.+)$/.exec(s))) return '使病例增长速度乘以 ' + m[1];
    if ((m = /^(Get|Reach|Have) (.+?)\. Reward: ([\d.,]+) AP\.?$/.exec(s)))
      return (m[1] === 'Reach' ? '达到 ' : '获得 ') + amount(m[2]) + '。奖励 ' + m[3] + ' 成就点。';
    if ((m = /^Increase the anti-distancing to (.+) ly\. Reward: (.+) AP\.$/.exec(s)))
      return '将反距离提升至 ' + m[1] + ' 光年。奖励 ' + m[2] + ' 成就点。';
    if ((m = /^Complete (.+) challenges?\. Reward: (.+) AP\.$/.exec(s)))
      return '完成' + term(m[1]) + '挑战。奖励 ' + m[2] + ' 成就点。';
    // The game puts the description, price, effect and free levels in a
    // single text node. Each part changes independently on every tick.
    if (s.includes(':')) {
      const parts = s.split(marker);
      if (parts.length > 1) return parts.map((x) => translate(x) || amount(x)).join('\n');
      const i = s.indexOf(':'),
        k = s.slice(0, i),
        v = s.slice(i + 1).trim();
      const label = labels[k] || strings[k] || strings[k + ':'];
      if (label) return label.replace(/：$/, '') + '：' + amount(v);
    }
    if ((m = /^(Social Distant|Distant|Remote) (.+)$/.exec(s)))
      return term(m[1]) + '·' + (translate(m[2]) || term(m[2]));
    const qty = amount(s);
    if (qty !== s) return qty;
    if (/\d No(?:x)?$/.test(s)) return s;
    return dynamic(s);
  }
  pack.dynamic = translate;
  pack.context = (s, el) => {
    const prev = context(s, el);
    if (prev != null) return prev;
    if (el?.closest('.treeNode') && !el.closest('.tooltip') && /^[A-Za-z]{1,4}$/.test(s)) return s;
    // Five upgrade rows spell names one tile at a time. Keep the glyphs
    // on the tree and inside exponent formulas independent of these titles.
    if (s.length <= 3 && el?.closest('h3')) {
      const id = el.closest('.upg')?.id;
      const tile = /^upgrade-ct-(46|47|48|49|50)([1-6])$/.exec(id || '');
      if (tile) {
        const rows = ['反加强针系列', '负面接种者篇', '沃罗纳病毒株', '病原体的感染', '各类传染疾病'];
        return rows[+tile[1] - 46][+tile[2] - 1];
      }
    }
    if (/^(?:(?:Social )?Distant )?UI Gain$/.test(s) && el?.closest('#buyable-ct-181'))
      return (s === 'UI Gain' ? '' : term(s.slice(0, -8)) + '·') + '未接种感染收益';
    if (s === 'Start' && el?.closest('.challenge')) return '开始挑战';
    return null;
  };
})(galaxyZh);
