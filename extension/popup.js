'use strict';
const id = name => document.getElementById(name);
const prefs = chrome.storage.local;
let frame, game;
function render(enabled) {
  for (const lang of ['zh','en']) {
    id(lang).disabled = false;
    id(lang).setAttribute('aria-pressed', String(enabled === (lang === 'zh')));
  }
  const playing = !!game && frame.ready;
  id('status').classList.toggle('live', playing && enabled);
  id('status').textContent = playing ? (enabled ? '汉化已启用' : '显示英文原文') : '内置离线汉化包';
  id('name').textContent = playing ? game.name : '选择游戏';
  id('original').textContent = playing ? game.en : 'Galaxy.click';
  id('detail').textContent = playing ? '#' + game.id + ' · ' + game.detail : '已支持 ' + galaxyPacks.length + ' 款游戏';
  id('hint').textContent = playing
    ? '切换对所有支持的游戏生效。存档由原游戏管理。'
    : '从下方打开游戏。若已打开，安装后请刷新游戏页。';
  id('filter').hidden = playing;
  id('launch').hidden = playing;
  id('assist').hidden = !playing || !enabled;
  if (playing) {
    const n = frame.pending.length;
    id('assist').firstChild.textContent = n ? '本地补译 · ' + n + ' 条新文本 ' : '新版本补译工具 ';
  }
}
async function start() {
  id('version').textContent = 'v' + chrome.runtime.getManifest().version;
  for (const item of galaxyPacks) {
    const link = document.createElement('a');
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.href = 'https://galaxy.click/play/' + item.id;
    link.textContent = item.name;
    link.title = item.en + ' · ' + item.detail;
    link.setAttribute('aria-label',item.name + '，' + item.en + '，' + item.detail);
    const label = document.createElement('span');
    label.textContent = (item.short || item.en) + ' ↗';
    link.append(label);
    id('launch').append(link);
  }
  id('filter').addEventListener('input', () => {
    const query = id('filter').value.toLowerCase().trim();
    let count = 0;
    galaxyPacks.forEach((item, i) => {
      const hit = /^#\d+$/.test(query) ? item.id === query.slice(1) :
        [item.id, item.name, item.en, item.detail].some(s => s.toLowerCase().includes(query));
      id('launch').children[i].hidden = !hit;
      if (hit) count++;
    });
    id('no-games').hidden = count > 0;
    id('launch').scrollTop = 0;
  });
  const [tab] = await chrome.tabs.query({active:true, currentWindow:true});
  if (tab?.id != null) {
    try {
      frame = await chrome.tabs.sendMessage(tab.id,{type:'galaxy-zh/status'});
      game = galaxyPacks.find(p => p.id === frame?.id);
      if (game) id('assist').href = 'assist.html?tab=' + tab.id + '&game=' + game.id;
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
