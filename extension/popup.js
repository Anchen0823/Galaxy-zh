'use strict';
const id = name => document.getElementById(name);
const prefs = chrome.storage.local;
let frame;
function render(enabled) {
  for (const lang of ['zh','en']) {
    id(lang).disabled = false;
    id(lang).setAttribute('aria-pressed', String(enabled === (lang === 'zh')));
  }
  const playing = frame?.id === '949' && frame.ready;
  id('status').classList.toggle('live', playing && enabled);
  id('status').textContent = playing ? (enabled ? '汉化已启用' : '显示英文原文') : '内置汉化包';
  id('hint').textContent = playing
    ? '切换语言即时生效。存档仍由原游戏管理。'
    : '尚未检测到游戏。安装后请刷新已打开的游戏页。';
  id('launch').hidden = playing;
  id('assist').hidden = !playing || !enabled;
  if (playing) {
    const n = frame.pending.length;
    id('assist').firstChild.textContent = n ? '本地补译 · ' + n + ' 条新文本 ' : '新版本补译工具 ';
  }
}
async function start() {
  id('version').textContent = 'v' + chrome.runtime.getManifest().version;
  const [tab] = await chrome.tabs.query({active:true, currentWindow:true});
  if (tab?.id != null) {
    try {
      frame = await chrome.tabs.sendMessage(tab.id,{type:'galaxy-zh/status'});
      id('assist').href = 'assist.html?tab=' + tab.id;
    } catch { /* A different website, or a page opened before installation. */ }
  }
  render((await prefs.get(['enabled'])).enabled !== false);
  for (const lang of ['zh','en']) id(lang).onclick = async () => {
    try {
      await prefs.set({enabled:lang === 'zh'});
      render(lang === 'zh');
    } catch { id('hint').textContent = '无法保存语言选择，请重新打开扩展。'; }
  };
}
start().catch(() => { id('hint').textContent = '扩展初始化失败，请重新加载扩展。'; });
