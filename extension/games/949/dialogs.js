// Native dialogs live in the page world. Translate only known game messages.
// Pass prompt values, decisions and return values straight through to the caller.
(() => {
  'use strict';
  if (!/^\/The-Christmas-Tree\/(?:index\.html)?$/.test(location.pathname)) return;
  const prompts = new Map([
    ['Paste your save here', '请在此粘贴存档'],
    ['This save appears to be for a different mod! Are you sure you want to import?',
      '这份存档似乎来自另一个模组。确定要导入吗？'],
    ['Are you sure you want to do this? You will lose all your progress!',
      '确定要清空存档吗？你将失去全部进度！'],
    ['Are you sure you want to reset this row? It is highly recommended that you wait until the end of your current run before doing this! Type "I WANT TO RESET THIS" to confirm',
      '确定要重置这一行吗？强烈建议等本轮结束后再操作。请输入 I WANT TO RESET THIS 确认。']
  ]);
  function localize(s) {
    if (prompts.has(s)) return prompts.get(s);
    const invalid = /^Invalid value found in player, named '(.+)'\. Please let the creator of this mod know! You can refresh the page, and you will be un-NaNed\.$/.exec(s);
    if (invalid) return '存档中的「' + invalid[1] + '」数值异常。请向作者反馈，并刷新页面以清除异常数值。';
    const respec = /^Are you sure you want to respec\? This will force you to do a "(.+)" reset as well!$/.exec(s);
    if (respec) {
      const names = new Map([['ornament boxes','挂饰盒'],['yule logs','圣诞柴'],['snowflakes','雪花'],['legacy essence','传承精华']]);
      return '确定要重新分配吗？这也会强制重置「' + (names.get(respec[1]) || respec[1]) + '」层！';
    }
    return s;
  }
  for (const method of ['alert', 'prompt', 'confirm']) {
    const native = window[method];
    window[method] = function (...args) {
      if (document.documentElement?.dataset.galaxyZh === '949' && typeof args[0] === 'string')
        args[0] = localize(args[0]);
      return Reflect.apply(native, window, args);
    };
  }
})();
