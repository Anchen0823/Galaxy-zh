(() => {
  'use strict';
  if (!/^\/cleansed\/(?:index\.html)?$/.test(location.pathname)) return;
  const active = () => document.documentElement?.dataset.galaxyZh === '44';
  const dialogs = new Map([
    ['Clear everything else first!', '请先净化地图上其余的黑暗！'],
    ['Are you sure you want to reset?', '确定重新开始吗？本轮进度会清空，下一轮的碎片收益将翻倍。'],
    ['Are you sure you want to hard reset?', '确定清空存档吗？当前进度和重玩加成都将丢失！']
  ]);
  for (const method of ['alert', 'confirm']) {
    const native = window[method];
    window[method] = function (...args) {
      if (active() && dialogs.has(args[0])) args[0] = dialogs.get(args[0]);
      return Reflect.apply(native, window, args);
    };
  }

  // CLEANSED draws its credits one cell at a time. Only translate those cells,
  // leaving the player's @, collision targets and the original map unchanged.
  const canvas = document.querySelector('canvas#canv');
  const ctx = canvas?.getContext('2d');
  if (!ctx) return;
  const rows = new Map([
    [2, [6, 'CLEANSED.', '净 化 完 成！']],
    [4, [2, 'Made by Yhvr', '作者  Yhvr']],
    [5, [2, 'Made for IGJ 2021', '参赛作品 IGJ 2021']],
    [7, [4, 'Discord', 'Discord']],
    [8, [4, 'Web', '官网']],
    [9, [4, 'Replay (buffed)', '重玩（收益翻倍）']],
    [10, [4, 'HARD Reset', '清空全部存档']]
  ]);
  const draw = ctx.fillText;
  ctx.fillText = function (char, x, y, ...rest) {
    if (typeof isEnd !== 'undefined' && isEnd && active() &&
        typeof playerCoord !== 'undefined' && typeof canvasSize !== 'undefined') {
      const row = Math.round(y / 25) - 1 - Math.floor(canvasSize[1] / 2) + playerCoord[1];
      const line = rows.get(row);
      if (line) {
        const [start, original, localized] = line;
        const col = Math.round((x - 3) / 20) - Math.floor(canvasSize[0] / 2) + playerCoord[0] - start;
        if (char === original[col] && col >= 0 && col < original.length && original !== localized)
          return draw.call(this, localized[col] ?? ' ', x, y, 19);
      }
    }
    return draw.call(this, char, x, y, ...rest);
  };
})();
