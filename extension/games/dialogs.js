(() => {
  'use strict';
  const routes = new Map([
    ['https://demonin.com/games/checkBackInfiniteDescent/', '503'],
    ['https://demonin.com/games/wogley/', '454'],
    ['https://dystopia-user181.github.io/connect-pipes-polygonal/', '107']
  ]);
  const id = routes.get(location.origin + location.pathname.replace(/\/index\.html$/, '/'));
  if (!id) return;
  const labels = new Map(id === '107' ? [
    ['You won!', '水管全部接通了！'],
    ['Width must be between 2 and 99!', '宽度必须在 2 到 99 之间。'],
    ['Height must be between 2 and 99!', '高度必须在 2 到 99 之间。'],
    ['Are you sure you want to reset? You can still redo your moves.', '确定重开本局吗？之后仍可用重做功能恢复操作。']
  ] : [
    ['Are you sure you want to reset? You will lose everything!', '确定清空存档吗？你将失去全部进度！'],
    ['Copied to clipboard!', '存档已复制到剪贴板。'],
    ['Error copying to clipboard, try again...', '复制失败，请重试。'],
    ['Input your save here:', '请在这里粘贴存档。'],
    ['Invalid input.', '存档无效。']
  ]);
  if (id === '454') labels.set('Are you sure you want to reset?', '确定重置以获得法力吗？');
  for (const method of ['alert','confirm','prompt']) {
    const native=window[method];
    window[method]=function (...args) {
      if (document.documentElement?.dataset.galaxyZh===id && labels.has(args[0]))
        args[0]=labels.get(args[0]);
      return Reflect.apply(native,window,args);
    };
  }
})();
