'use strict';

function html(report) {
  // Full samples and dependency sets are in report.json; the interactive view
  // only needs issue rows, summaries and methodology, keeping it fast on mobile.
  const display = {baseline:report.baseline,byEvidence:report.byEvidence,methodology:report.methodology,
    games:report.games.map(({originalPins,extensionFiles,captureSource,...game})=>game),
    findings:report.findings.map(({sourceRefs,details,observedSource,observedTranslation,observedStateIds,...finding})=>finding)};
  const data = JSON.stringify(display).replaceAll('<','\\u003c').replaceAll('\u2028','\\u2028').replaceAll('\u2029','\\u2029');
  return `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Galaxy 汉化覆盖率检测 · v${report.extensionVersion}</title>
<style>
:root{font-family:system-ui,-apple-system,"Noto Sans SC",sans-serif;color:#183141;background:#f4f7f9;line-height:1.55;color-scheme:light}*{box-sizing:border-box}body{margin:0}header,main{max-width:1440px;margin:auto;padding:28px}header{padding-bottom:8px}h1{font-size:28px;margin:0 0 10px}h2{font-size:20px}.sub,.muted{color:#536978}.boundary{background:#e9f1f6;padding:16px 20px;border-left:4px solid #306580;border-radius:6px}.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;margin:20px 0}.metric{background:white;border:1px solid #dbe5eb;border-radius:10px;padding:18px}.metric strong{display:block;font-size:28px;line-height:1.3}.metric span{font-size:13px;color:#607382}.filters{display:flex;flex-wrap:wrap;gap:14px;align-items:end;padding:18px;background:white;border:1px solid #dbe5eb;border-radius:10px}label{display:grid;gap:5px;font-size:13px}select,input{font:inherit;font-size:14px;border:1px solid #b6c9d3;border-radius:5px;padding:8px;min-width:155px;background:white;color:#183141}input{min-width:250px}.table-wrap{max-height:650px;overflow:auto;border:1px solid #dbe5eb;border-radius:8px;background:white}table{border-collapse:collapse;width:100%;font-size:13px}th{position:sticky;top:0;background:#eaf1f5;text-align:left;z-index:1}th,td{padding:10px 12px;border-bottom:1px solid #e3ebf0;vertical-align:top}td.source,td.target{min-width:220px;max-width:400px;white-space:pre-wrap;overflow-wrap:anywhere}code{font:12px ui-monospace,monospace;overflow-wrap:anywhere}.error{color:#a02729}.warning{color:#94601c}.chip{display:inline-block;border-radius:4px;background:#f2f5f7;padding:1px 5px;font-size:11px}details{background:white;border:1px solid #dbe5eb;border-radius:8px;padding:14px;margin-top:18px}summary{cursor:pointer;font-weight:600}p{margin:8px 0}.unknown{font-size:13px;color:#526878}footer{font-size:12px;color:#6a7d8a;padding:20px 0}a{color:#27627b}#count{font-size:14px}button{border:1px solid #7997a9;border-radius:5px;color:#183141;background:white;padding:8px;cursor:pointer}@media(max-width:650px){header,main{padding:18px}h1{font-size:23px}input{min-width:200px;width:100%}th,td{padding:8px}.filters label{width:100%}}
</style></head><body>
<header><h1>Galaxy 汉化覆盖率检测</h1><p class="sub">v${report.extensionVersion} · 可复查样本、漏译候选与未知状态</p>
<p class="boundary"><b>这里显示的是已采样文本覆盖率。</b>未触发的后期状态、画布与图片文字仍为未知。静态文本、模拟解锁及合成参数分开统计；词典数量不能证明整款游戏完成度。</p></header>
<main><div class="metrics" id="metrics"></div>
<div class="filters">
<label>游戏<select id="game"><option value="">全部游戏</option></select></label>
<label>证据类型<select id="evidence"><option value="runtime">原作运行采样</option><option value="pinned-static">固定源码静态采样</option><option value="pinned-hidden">静态隐藏文字</option><option value="simulated">模拟状态</option><option value="synthetic">合成回归与参数</option><option value="">所有类型（不合并覆盖率）</option></select></label>
<label>文本类型<select id="type"><option value="">全部类型</option></select></label>
<label>问题类型<select id="code"><option value="">全部问题</option></select></label>
<label>查找原文 / 译文 / 页面<input id="query" type="search" placeholder="例如 Gold、花费、settings"></label>
</div>
<p id="scope" class="unknown"></p><h2>漏译与质量候选</h2><p id="count"></p>
<div class="table-wrap"><table><thead><tr><th>游戏 / 页面</th><th>类型 / 证据</th><th>原文</th><th>当前译文</th><th>问题与位置</th></tr></thead><tbody id="rows"></tbody></table></div>
<details><summary>按游戏核对覆盖率与未知范围</summary><div class="table-wrap" style="margin-top:12px"><table><thead><tr><th>游戏</th><th>原作运行完整命中 / 需译</th><th>采样覆盖率</th><th>静态需译</th><th>隐藏需译</th><th>合成需译</th><th>未采样范围</th></tr></thead><tbody id="games"></tbody></table></div></details>
<details><summary>解释统计口径与证据</summary><div id="method"></div></details>
<footer>源码基线 <code>${report.baseline.commit}</code>。本页面完全离线，不读取或上传存档。JSON 报告保留全量原译样本、哈希和来源；CSV 便于分派复核。</footer>
</main><script type="application/json" id="audit-data">${data}</script>
<script>
'use strict';
const report=JSON.parse(document.getElementById('audit-data').textContent);
const names={'runtime':'原作运行','pinned-static':'固定静态','pinned-hidden':'静态隐藏文字','simulated':'模拟状态','synthetic':'合成参数'};
const labels={'untranslated':'未翻译','residual-english':'残余英语','term-inconsistent':'术语不一致','number-damaged':'数值疑似损坏','formula-damaged':'公式疑似损坏','dynamic-template-gap':'动态模板缺口'};
const q=id=>document.getElementById(id),rate=x=>x==null?'未知':x.toFixed(2)+'%';
function el(tag,text,cls){const n=document.createElement(tag);if(text!=null)n.textContent=String(text);if(cls)n.className=cls;return n;}
for(const g of report.games)q('game').append(new Option('#'+g.id+' '+g.name,g.id));
for(const t of [...new Set(report.findings.map(f=>f.type))].filter(Boolean).sort())q('type').append(new Option(t,t));
for(const c of [...new Set(report.findings.map(f=>f.code))].sort())q('code').append(new Option(labels[c]||c,c));
function refresh(){
 const selected=q('game').value,kind=q('evidence').value,type=q('type').value,code=q('code').value,query=q('query').value.toLowerCase();
 const game=report.games.find(g=>g.id===selected),stats=(game||report).byEvidence.runtime;
 q('metrics').replaceChildren();
 for(const [value,label] of [[stats.translated+'/'+stats.eligible,'原作运行：完整语言命中 / 需译样本'],[rate(stats.localizationCoveragePercent),'已采样文本覆盖率'],[stats.uniqueSamples,'原作运行去重样本（含公式/专名）'],['未知','全游戏与全部后期完成度']]){const card=el('div',null,'metric');card.append(el('strong',value),el('span',label));q('metrics').append(card);}
 q('scope').textContent=game?'未知范围：'+game.unknownStates.map(s=>s.label||s.stateId).join('；'):'上方指标始终为原作运行采样。下方可分别查看静态、模拟和合成测试，不能合并成全游戏覆盖率。';
 const findings=report.findings.filter(f=>(!selected||f.gameId===selected)&&(!kind||f.evidenceKind===kind)&&(!type||f.type===type)&&(!code||f.code===code)&&(!query||[f.source,f.translated,f.pageId,f.selector,f.message].join(' ').toLowerCase().includes(query)));
 q('count').textContent=findings.length+' 条候选；自动检测结果需要结合原文和游戏语境复核。'+(!findings.length?' 当前筛选未发现候选，不代表未知状态已通过。':'');
 q('rows').replaceChildren();
 for(const f of findings){const tr=el('tr'),where=el('td'),typ=el('td'),detail=el('td');where.append(el('b','#'+(f.gameId||'?')),el('p',f.pageId||''));typ.append(el('span',f.type,'chip'),el('p',names[f.evidenceKind]||f.evidenceKind));detail.append(el('b',labels[f.code]||f.code,f.severity),el('p',f.message),el('code',f.selector||''));tr.append(where,typ,el('td',f.source,'source'),el('td',f.translated,'target'),detail);q('rows').append(tr);}
}
for(const id of ['game','evidence','type','code','query'])q(id).addEventListener('input',refresh);
for(const g of report.games){const c=g.byEvidence.runtime,tr=el('tr');for(const s of ['#'+g.id+' '+g.name,c.translated+'/'+c.eligible,rate(c.localizationCoveragePercent),g.byEvidence['pinned-static'].eligible,g.byEvidence['pinned-hidden'].eligible,g.byEvidence.synthetic.eligible,g.unknownStates.map(s=>s.label||s.stateId).join('；')])tr.append(el('td',s));q('games').append(tr);}
for(const [key,value] of Object.entries(report.methodology))q('method').append(el('p',key+': '+value));
refresh();
</script></body></html>`;
}

module.exports={html};
