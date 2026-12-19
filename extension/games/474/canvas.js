// The same translation table runs in the page world for the barrel board.
// Touch only the displayed strings, leaving values, click targets and data intact.
(()=>{
  const pack=galaxyZh;
  if(!pack.accepts(location)||!window.CanvasRenderingContext2D)return;
  const proto=window.CanvasRenderingContext2D.prototype;
  const cache=new Map();
  function label(raw){
    if(cache.has(raw))return cache.get(raw);
    const zh=pack.translate(raw);
    if(cache.size>=1024)cache.clear();
    cache.set(raw,zh);
    return zh;
  }
  for(const key of ['fillText','strokeText','measureText']){
    const draw=proto[key];
    if(typeof draw!=='function')continue;
    proto[key]=function(...args){
      if(this.canvas?.id==='gameCanvas' && document.documentElement?.dataset.galaxyZh==='474' &&
          typeof args[0]==='string' && /(?:[a-z]{2}|[0-9/]s$)/i.test(args[0])) args[0]=label(args[0]);
      return Reflect.apply(draw,this,args);
    };
  }
})();
