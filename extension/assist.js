// A visible extension page provides the user gesture and lifetime needed by
// Chrome Translator. A cross-origin game iframe need not request AI permission.
'use strict';
const select = id => document.getElementById(id);
const start = select('start'), reset = select('clear'), progress = select('progress');
const params = new URLSearchParams(location.search);
const tab = Number(params.get('tab'));
const game = galaxyPacks.find(p => p.id === params.get('game'));
const key = game && 'glossary:' + game.id;
const pair = {sourceLanguage:'en',targetLanguage:'zh'};
let translator, timer, available=false, running=false;
const attempted = new Set();

async function status() {
  const frame = await chrome.tabs.sendMessage(tab,{type:'galaxy-zh/status'});
  if (!frame?.ready || frame.id !== game.id) throw new Error('No game');
  return frame;
}
async function saved() {
  const data = (await chrome.storage.local.get([key]))[key] || {};
  reset.disabled = running || !Object.keys(data).length;
  return data;
}
function result(source, translation) {
  const line = document.createElement('li');
  line.textContent = source;
  const text = document.createElement('span');
  text.textContent = translation;
  line.append(text);
  const list = select('results');
  list.prepend(line);
  if (list.children.length > 30) list.lastChild.remove();
}
function stop(message) {
  running=false;
  clearTimeout(timer);
  translator?.destroy();
  translator=undefined;
  start.textContent = '开始补译';
  start.disabled = !available;
  progress.textContent = message;
  saved();
}
async function step() {
  try {
    const frame = await status();
    if (!running) return;
    if (!frame.active) return stop('已暂停。请先在扩展中切换到简体中文。');
    const items = frame.pending.filter(s => !attempted.has(s)).slice(0,12);
    const entries = [];
    for (const s of items) {
      if (!running) return;
      attempted.add(s);
      const zh = (await translator.translate(s)).trim();
      if (/[\u4e00-\u9fff]/.test(zh) && zh.length < 900) entries.push([s,zh]);
    }
    if (!running) return;
    const cache = await saved();
    if (entries.length) {
      for (const [s,zh] of entries) result(s,zh);
      Object.assign(cache, Object.fromEntries(entries));
      await chrome.storage.local.set({[key]:Object.fromEntries(Object.entries(cache).slice(-500))});
    }
    if (!running) return;
    const count = Math.min(500,Object.keys(cache).length);
    progress.textContent = '正在监听新文本 · 本机已缓存 ' + count + ' 条译文';
    timer = setTimeout(step,2500);
  } catch {
    if (running) stop('无法继续。请检查游戏标签页是否仍开启，或重新启动本地补译。');
  }
}
start.onclick = async () => {
  if (running) return stop('已停止监听。本地译文仍然生效。');
  start.disabled = true;
  progress.textContent = '正在准备 Chrome 本地语言包…';
  try {
    translator = await Translator.create({...pair, monitor(m) {
      m.addEventListener('downloadprogress', e => {
        progress.textContent = '正在下载本地语言包 ' + Math.round(e.loaded * 100) + '%';
      });
    }});
    running = true;
    attempted.clear();
    start.disabled = false;
    reset.disabled = true;
    start.textContent = '停止补译';
    await step();
  } catch { stop('语言包暂不可用。游戏内置译文仍可正常使用。'); }
};
reset.onclick = async () => {
  await chrome.storage.local.remove(key);
  reset.disabled = true;
  select('results').replaceChildren();
  progress.textContent = '已清除补译缓存。内置词典保持不变。';
};
async function init() {
  if (!game || !Number.isSafeInteger(tab) || tab <= 0) {
    progress.textContent = '请从打开游戏的标签页进入补译工具。';
    return;
  }
  select('game').textContent = '#' + game.id + '　' + game.name;
  await saved();
  try { await status(); }
  catch { progress.textContent = '请从打开游戏的标签页进入补译工具。'; return; }
  try {
    available = 'Translator' in window && await Translator.availability(pair) !== 'unavailable';
  } catch { available = false; }
  start.disabled = !available;
  progress.textContent = available ? '准备就绪，点击开始后将在本机处理。' :
    '当前 Chrome 不支持本地英中翻译。内置汉化包仍可正常使用。';
}
init().catch(() => { progress.textContent = '无法读取补译缓存，请重新打开此页。'; });
