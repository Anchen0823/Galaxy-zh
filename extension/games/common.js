// Simple DOM-based games share entry checks, timers and ordered template rules.
galaxyZh.configure = function ({id, base, pages=['','index.html'], strings, patterns=[], context, options, hint}) {
  const pack = this;
  Object.assign(pack.strings,strings);
  pack.id = id;
  pack.accepts = loc => pages.some(page => loc.origin + loc.pathname === base + page);
  pack.options = options;
  pack.hint = hint;
  pack.context = context || (()=>null);
  pack.canSuggest = s => /^[a-z][a-z ,.!?'():-]{3,250}$/i.test(s) &&
    !/^(?:e+|Infinity|NaN|undefined|null)$/i.test(s) && !/[a-z]{30,}/i.test(s);
  pack.dynamic = s => {
    if (/^(?:\d+(?:\.\d+)?[dhms] *)+$/.test(s))
      return s.replace(/(\d)([dhms])/g,(_,n,u)=>n+({d:'天',h:'小时',m:'分',s:'秒'})[u]);
    for (const [re,to] of patterns) {
      if (re.test(s)) return s.replace(re,to);
    }
    return null;
  };
};
