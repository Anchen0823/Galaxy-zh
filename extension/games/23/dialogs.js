(() => {
  'use strict';
  if (!/^\/games\/arrayGame\/(?:index\.html)?$/.test(location.pathname)) return;
  const labels = new Map([
    ['Are you sure you want to reset? You will lose everything!', '确定清空存档吗？你将失去全部进度！'],
    ['Copied to clipboard!', '已复制到剪贴板！'],
    ['Error copying to clipboard, try again...', '复制到剪贴板失败，请重试。'],
    ['Input your save here:', '请在此粘贴存档。'],
    ['Invalid input.', '无效的存档。'],
    ['Are you sure you want to enter this challenge?', '确定进入此挑战吗？'],
    ['Are you sure you want to leave this challenge early?', '确定提前退出挑战吗？'],
    ["You don't have enough D to upgrade your separator!", 'D 不足，无法升级分隔符！'],
    ['Are you sure you want to upgrade your separator?', '确定升级分隔符吗？'],
    ['Are you sure you want to refund your SP?', '确定返还 SP 吗？这会触发一次分隔符重置。']
  ]);
  for (const [from, to] of ['AB', 'BC', 'CD']) {
    labels.set("You don't have enough " + from + " to reset for " + to + "!", from + ' 不足，无法重置获得 ' + to + '！');
    labels.set('Are you sure you want to reset for ' + to + '?', '确定重置以获得 ' + to + ' 吗？');
  }
  for (const method of ['alert', 'prompt', 'confirm']) {
    const native = window[method];
    window[method] = function (...args) {
      if (document.documentElement?.dataset.galaxyZh === '23' && labels.has(args[0]))
        args[0] = labels.get(args[0]);
      return Reflect.apply(native, window, args);
    };
  }
})();
