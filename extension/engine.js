// Each content-script group loads this file, one game pack, then content.js.
// The table lives in Chrome's isolated world. No translation goes into game data.
const galaxyZh = (() => {
  const strings = Object.create(null);
  const normalize = s => s.replace(/\s+/g, ' ').trim();
  const common = {
    'Reset for +': '重置可得 +', 'Reset for': '重置可得',
    'You have': '你有', 'Cost:': '花费：', 'Reward:': '奖励：', 'Goal:': '目标：',
    'Currently:': '当前效果：', 'Sell One': '卖出一个', 'Sell All': '全部卖出',
    Respec: '重新分配', 'Disable respec confirmation': '重新分配时不再确认',
    'Click me!': '点我！', 'I am a button!': '我是个按钮！',
    Start: '开始', Finish: '完成', 'Exit Early': '提前退出', Completed: '已完成',
    Save: '保存', 'HARD RESET': '清空全部进度', 'Export to clipboard': '导出至剪贴板',
    Import: '导入存档', 'Hotkeys': '快捷键', ON: '开', OFF: '关',
    'Milestone Gotten!': '达成里程碑！', 'Achievement Gotten!': '获得成就！',
    'Achievement Unlocked!': '解锁成就！', 'Challenge Complete': '挑战完成',
    'Something Happened?': '发生了什么？', Changelog: '更新日志', 'Changelog:': '更新日志',
    'Play Again': '重新开始', 'Keep Going': '继续游戏',
    'Please check the Discord to see if there are new content updates!': '请到 Discord 社区查看是否有新内容！',
    'The Modding Tree Discord': '模组树 Discord 社区',
    'Main Prestige Tree server': '声望树主服务器', 'The Modding Tree': '模组树',
    'by Acamaeda and FlamemasterNXF': '由 Acamaeda 和 FlamemasterNXF 制作',
    'The Prestige Tree made by Jacorb and Aarex': '声望树由 Jacorb 和 Aarex 制作',
    'Loading... (If this takes too long it means there was a serious error!)←': '加载中……（如果等待太久，可能发生了严重错误。）←'
  };
  Object.assign(strings, common);
  const switches = {
    'Autosave': '自动保存', 'Offline Prod': '离线生产', 'High-Quality Tree': '高画质树形图',
    'Shift-Click to Toggle Tooltips': 'Shift + 单击固定提示', 'Show Milestone Popups': '里程碑弹窗',
    'Completed Challenges': '已完成的挑战', 'Single-Tab Mode': '单页模式',
    'Show Milestones': '里程碑显示', Theme: '主题'
  };
  const choices = {
    ON: '开', OFF: '关', HIDDEN: '隐藏', SHOWN: '显示', ALWAYS: '始终', AUTO: '自动',
    ALL: '全部', 'LAST, AUTO, INCOMPLETE': '最新、自动化和未完成',
    'AUTOMATION, INCOMPLETE': '自动化和未完成', INCOMPLETE: '仅未完成', NONE: '全部隐藏',
    default: '默认', aqua: '水蓝'
  };
  function duration(value) {
    const unit = {y:'年',d:'天',h:'小时',m:'分',s:'秒',ms:'毫秒'};
    return value.replace(/([\d.,]+)(ms|[ydhms])\b/g, (_, n, u) => n + unit[u]);
  }
  function general(s) {
    const i = s.indexOf(': ');
    if (i > 0) {
      const label = s.slice(0, i), value = s.slice(i + 2);
      if (Object.hasOwn(switches, label) && Object.hasOwn(choices, value))
        return switches[label] + '：' + choices[value];
      if (label === 'Time Played') return '游戏时长：' + duration(value);
      if (label === 'Offline Time') return '离线时间：' + duration(value);
      if (label === 'Dev Speed') return '调试速度：' + value;
    }
    if (/^It took you .+ to beat the game\.$/.test(s))
      return '通关用时 ' + duration(s.slice(12, -18)) + '。';
    if (/^\(?[-+.,\deEF⁻¹]+(?: OOM(?:\^(?:OOM|\d+))?s)?\/sec\)?$/.test(s))
      return s.replace(/OOM(\^(?:OOM|\d+))?s/, '数量级$1').replace('/sec', '/秒');
    return null;
  }
  // A pack may depend on the DOM context (e.g. one-letter pieces on a puzzle board).
  function translate(raw, element) {
    const key = normalize(raw);
    if (!key) return raw;
    const result = pack.context(key, element) ?? strings[key] ?? general(key) ?? pack.dynamic(key);
    if (!result) return raw;
    return raw.slice(0, raw.search(/\S/)) + result + raw.slice(raw.trimEnd().length);
  }
  const pack = {strings, choices, normalize, translate};
  return pack;
})();
