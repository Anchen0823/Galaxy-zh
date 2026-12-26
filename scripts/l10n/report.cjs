'use strict';

const {inspectPair, englishResidue, analyzeTemplates} = require('./inspect.cjs');
const {BASE_COMMIT, sha256} = require('./registry.cjs');

const KINDS = ['runtime','pinned-static','pinned-hidden','simulated','synthetic'];
const normalize = value => String(value ?? '').replace(/\s+/g, ' ').trim();
const percent = (n,d) => d ? Math.round(n / d * 10000) / 100 : null;
const languageCodes = new Set(['untranslated','residual-english']);

function recordKey(r) {
  // Do not count the same source at the same location again on every tick.
  return JSON.stringify([r.gameId,r.pageId,r.evidenceKind,r.type,r.selector,normalize(r.source)]);
}

function emptyCounts() {
  return {observations:0, uniqueSamples:0, eligible:0, translated:0, unchangedNaturalLanguage:0, residualEnglish:0,
    retained:0, formulaChecks:0, terminologyCandidates:0, numericCandidates:0, formulaFailures:0,
    qualityPassed:0, localizationCoveragePercent:null, qualityPassPercent:null};
}

function countRecords(records) {
  const counts = emptyCounts();
  for (const r of records) {
    counts.observations += r.observations;
    counts.uniqueSamples++;
    if (r.eligible) {
      counts.eligible++;
      if (!r.findings.some(f => languageCodes.has(f.code))) counts.translated++;
      if (!r.findings.some(f => f.severity === 'error' || f.severity === 'warning')) counts.qualityPassed++;
    } else counts.retained++;
    if (r.type === 'formula' || r.formulaBefore != null) counts.formulaChecks++;
    if (r.findings.some(f => f.code === 'untranslated')) counts.unchangedNaturalLanguage++;
    if (r.findings.some(f => f.code === 'residual-english')) counts.residualEnglish++;
    if (r.findings.some(f => f.code === 'term-inconsistent')) counts.terminologyCandidates++;
    if (r.findings.some(f => f.code === 'number-damaged')) counts.numericCandidates++;
    if (r.findings.some(f => f.code === 'formula-damaged')) counts.formulaFailures++;
  }
  counts.localizationCoveragePercent = percent(counts.translated, counts.eligible);
  counts.qualityPassPercent = percent(counts.qualityPassed, counts.eligible);
  return counts;
}

function evidenceCounts(records) {
  return Object.fromEntries(KINDS.map(kind => [kind, countRecords(records.filter(r => r.evidenceKind === kind))]));
}

function grouped(records, field) {
  const keys = [...new Set(records.map(r => r[field]))].sort();
  return keys.map(key => ({[field]:key, byEvidence:evidenceCounts(records.filter(r => r[field] === key))}));
}

function buildReport({games, records, snapshots = [], diagnostics = [], policy = {}, provenance = {}}) {
  const unique = new Map(), aliases = new Map(), originalRecords = new Map(), sourceSets = {};
  for (const raw of records) {
    if (!KINDS.includes(raw.evidenceKind)) throw new Error('Unrecognized record evidence kind: ' + raw.evidenceKind);
    const key = recordKey(raw);
    const id = 'sample-' + sha256(key).slice(0,20);
    const findings = inspectPair(raw, policy);
    let refs = raw.sourceRefs || [], sourceSetId = null;
    if (refs.length > 1) {
      sourceSetId = 'sources-' + sha256(JSON.stringify(refs)).slice(0,20);
      sourceSets[sourceSetId] ||= {files:refs, note:'Full upstream dependency set. Each sample retains the entry reference; DOM location does not identify which script emitted the text.'};
      refs = [refs.find(ref => /(?:^|\/)index\.html$/.test(ref.path || '')) || refs[0]];
    }
    const r = unique.get(key) || {...raw, sourceRefs:refs, sourceSetId, id, observations:0, stateIds:[], observedTranslations:[], findings:[],
      eligible: raw.type !== 'formula' && englishResidue(raw.source, raw, policy).length > 0};
    r.observations++;
    if (!r.stateIds.includes(raw.stateId)) r.stateIds.push(raw.stateId);
    if (!r.observedTranslations.includes(raw.translated)) r.observedTranslations.push(raw.translated);
    for (const f of findings) {
      let prior = r.findings.find(old => old.code === f.code && JSON.stringify(old.details) === JSON.stringify(f.details) && old.observedTranslation === raw.translated);
      if (!prior) {
        prior = {...f, observedSource:raw.source, observedTranslation:raw.translated, observedStateIds:[]};
        r.findings.push(prior);
      }
      if (!prior.observedStateIds.includes(raw.stateId)) prior.observedStateIds.push(raw.stateId);
    }
    if (raw.id) {aliases.set(raw.id, id);originalRecords.set(raw.id,raw);}
    unique.set(key,r);
  }
  const resultRecords = [...unique.values()].sort((a,b) => Number(a.gameId)-Number(b.gameId) || a.pageId.localeCompare(b.pageId) || a.selector.localeCompare(b.selector) || a.source.localeCompare(b.source));
  const templateFindings = analyzeTemplates(records, policy).map(f => ({...f, observation:originalRecords.get(f.recordId), recordId: aliases.get(f.recordId) || f.recordId}));
  const findings = [];
  for (const r of resultRecords) {
    for (const f of r.findings) findings.push({id:'finding-'+sha256(JSON.stringify([r.id,f.code,f.details,f.observedTranslation])).slice(0,20),recordId:r.id,
      gameId:r.gameId,pageId:r.pageId,stateIds:f.observedStateIds,type:r.type,evidenceKind:r.evidenceKind,
      selector:r.selector,source:f.observedSource,translated:f.observedTranslation,sourceRefs:r.sourceRefs || [],sourceSetId:r.sourceSetId,...f});
  }
  const seen = new Set(findings.map(f => f.id));
  for (const f of templateFindings) {
    const r = resultRecords.find(r => r.id === f.recordId);
    const {observation,...finding} = f;
    const item = {id:'finding-'+sha256(JSON.stringify([finding,observation?.id])).slice(0,20),...(r ? {gameId:r.gameId,pageId:r.pageId,stateIds:observation?[observation.stateId]:r.stateIds,type:r.type,evidenceKind:r.evidenceKind,selector:r.selector,source:observation?.source??r.source,translated:observation?.translated??r.translated,sourceRefs:r.sourceRefs,sourceSetId:r.sourceSetId} : {}),...finding};
    if (!seen.has(item.id)) {seen.add(item.id);findings.push(item);}
  }
  const outputGames = games.map(game => {
    const rows = resultRecords.filter(r => r.gameId === game.id);
    const captures = snapshots.filter(s => s.gameId === game.id);
    const unknownStates = [...(policy.unknownStates?.default || []), ...(policy.unknownStates?.[game.id] || []),
      ...(game.captureSource?.unknownStates || []).map(v => typeof v === 'string' ? {stateId:v,label:v,reason:'Unobserved by capture adapter'} : v),
      ...captures.flatMap(s => (s.unknownStates || []).map(v => typeof v === 'string' ? {stateId:v,label:v,reason:'Unobserved by capture adapter'} : v))];
    const unknown = [...new Map(unknownStates.map(s => [s.stateId,s])).values()];
    if (!captures.some(s => s.evidenceKind === 'runtime')) unknown.unshift({stateId:'runtime-not-sampled',label:'尚无真实原作运行页面采样',reason:game.captureSource?.reason || 'Neither dictionary entries nor generated examples establish runtime coverage.'});
    const evidence = evidenceCounts(rows);
    return {...game, totalGameCoveragePercent:null, byEvidence:evidence,
      stateStatus: evidence.runtime.eligible ? 'partially-sampled' : 'unknown',
      sampledStates: captures.map(s => ({pageId:s.pageId,stateId:s.stateId,evidenceKind:s.evidenceKind,capture:s.capture,snapshotFile:s.snapshotFile || null,snapshotSha256:s.snapshotSha256 || null})),
      unknownStates:unknown, pages:grouped(rows,'pageId'), textTypes:grouped(rows,'type'),
      findings:findings.filter(f => f.gameId === game.id).length};
  });
  return {
    schemaVersion:1, tool:'galaxy-zh-l10n-audit', extensionVersion:require('../../extension/manifest.json').version, baseline:{version:'1.4.4',commit:BASE_COMMIT},
    provenance,
    methodology:{
      denominator:'Unique source strings at a game/page/type/selector within one evidence kind; repeated ticks are observation counts only.',
      numerator:'Eligible natural-language samples with no untranslated or residual-English finding; terminology, number and formula findings are separate quality checks.',
      actualCoverage:'Only runtime captures enter runtime localizationCoveragePercent. This is observed-sample coverage, never total game coverage.',
      simulation:'Simulated unlocks and generated parameters have separate denominators; they do not prove reachability.',
      retained:'Formula-only strings, numbers and explicitly allowed proper names are retained, not counted as translated.',
      uncertainty:'English residue, terminology and inferred numeric/formula issues are candidates for review; a pass does not prove semantic accuracy.',
      unknown:'Unseen late states remain unknown. Zero eligible samples has a null percentage.',
      rendering:'JSDOM DOM replay is not a complete Chrome extension playthrough or pixel/layout/canvas test.'
    },
    byEvidence:evidenceCounts(resultRecords), games:outputGames, diagnostics, sourceSets, findings, records:resultRecords
  };
}

const esc = text => String(text ?? '').replace(/\|/g,'\\|').replace(/\r?\n/g,' ').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const rate = n => n == null ? '未知' : n.toFixed(2) + '%';
const evidenceNames = {'runtime':'原作运行采样','pinned-static':'固定源码可见文字','pinned-hidden':'静态隐藏文字','simulated':'模拟状态','synthetic':'合成回归/参数'};

function markdown(report) {
  const out = ['# Galaxy-zh v'+report.extensionVersion+' 汉化覆盖率检测报告','',
    '**本报告的百分比仅描述已采样的自然语言文本。全部游戏完成度、未触发后期状态均为未知。**','',
    '- 源码基线：`' + report.baseline.commit + '`。',
    '- 去重单位：游戏 + 页面 + 文本类型 + DOM 位置 + 规范化原文；同一位置重复 tick 单列观察次数。',
    '- 完整语言命中率：无未译/残余英语候选的样本数 ÷ 需要汉化的原文样本数。数值、公式和许可专名单列。',
    '- 术语和数值候选需人工确认；没有报错不等于翻译语义准确。模拟状态、静态页面和合成参数均不进入真实运行采样分母。','',
    '## 按游戏汇总','',
    '| 游戏 | 原作运行需译样本 | 完整命中 | 采样覆盖率 | 静态需译样本 | 隐藏需译样本 | 合成需译样本 | 问题数 | 全游戏完成度 |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |'];
  for (const g of report.games) {
    const e=g.byEvidence;
    out.push(`| #${g.id} ${esc(g.name)} | ${e.runtime.eligible} | ${e.runtime.translated} | ${rate(e.runtime.localizationCoveragePercent)} | ${e['pinned-static'].eligible} | ${e['pinned-hidden'].eligible} | ${e.synthetic.eligible} | ${g.findings} | 未知 |`);
  }
  out.push('', '## 采样证据与范围', '');
  for (const g of report.games) {
    if (!g.sampledStates.length && !g.playtime && !g.findings) continue;
    out.push(`### #${g.id} ${g.name}`, '');
    if(g.playtime)out.push(`选取参考：${g.playtime.date} 仓库记录的全站累计 ${g.playtime.hours.toLocaleString('en-US')} 小时（含放置时间），排名 ${g.playtime.rank}。`, '');
    out.push(`入口 pin：${g.pinScope}；列出的固定资源 ${Object.keys(g.originalPins).length} 项。入口哈希不能替代所有运行脚本的版本证明。`, '');
    if(g.captureSource?.status==='blocked')out.push('**本轮采样阻塞：** ' + esc(g.captureSource.reason), '');
    if (g.sampledStates.length) {
      out.push('| 页面 | 状态 | 证据类型 | 采样方法 |','| --- | --- | --- | --- |');
      for(const s of g.sampledStates)out.push(`| ${esc(s.pageId)} | ${esc(s.stateId)} | ${evidenceNames[s.evidenceKind]} | ${esc(s.capture?.method || '')} |`);
      out.push('');
    }
    out.push('未知范围：' + g.unknownStates.map(s=>esc(s.label || s.stateId)).join('；') + '。', '');
    if(g.pages.length){
      out.push('| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |', '| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |');
      for(const page of g.pages)for(const [kind,c] of Object.entries(page.byEvidence))if(c.uniqueSamples)out.push(`| ${esc(page.pageId)} | ${evidenceNames[kind]} | ${c.eligible} | ${c.translated} | ${rate(c.localizationCoveragePercent)} | ${c.terminologyCandidates} | ${c.numericCandidates} | ${c.formulaFailures} |`);
      out.push('', '| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |', '| --- | --- | ---: | ---: | ---: |');
      for(const type of g.textTypes)for(const [kind,c] of Object.entries(type.byEvidence))if(c.uniqueSamples)out.push(`| ${esc(type.type)} | ${evidenceNames[kind]} | ${c.eligible} | ${c.translated} | ${rate(c.localizationCoveragePercent)} |`);
      out.push('');
    }
  }
  out.push('## 全部漏译与质量候选','', '每项都有原文、当前实际译文、DOM 位置和证据类型；JSON/CSV 可按游戏、页面、类型、严重程度筛选。', '');
  if(!report.findings.length)out.push('本次样本未触发规则。未采样状态仍然未知。','');
  for(const f of report.findings){
    out.push(`### ${esc(f.id)} · #${f.gameId || '?'} · ${f.code}`, '',
      `- 页面 / 类型 / 证据：${esc(f.pageId)} / ${esc(f.type)} / ${evidenceNames[f.evidenceKind] || esc(f.evidenceKind)}`,
      `- 位置：\`${esc(f.selector)}\``,
      `- 原文：${esc(f.source)}`,
      `- 当前译文：${esc(f.translated)}`,
      `- ${f.severity}：${esc(f.message)}`, '');
  }
  out.push('## 可复查信息','',
    '报告 JSON 保留所有去重样本、观察次数、源文件 SHA-256、快照 SHA-256、脚本来源、完整选择器、动态模板诊断和未知状态。离线回放校验快照锁及来源清单，哈希不符会中止；采样器另行核验原作资源字节。离线回放不会重新下载或核验线上现状。','',
    '默认收集器不采集存档输入值或玩家输入。JSDOM 可检查 DOM 翻译和结构，不能证明画布、位图字体、浏览器布局、交互可达性和所有后期状态。','');
  if(report.diagnostics.length){
    out.push('### 采样诊断','');
    for(const d of report.diagnostics)out.push('- ' + esc(typeof d === 'string' ? d : JSON.stringify(d)));
    out.push('');
  }
  return out.join('\n');
}

function csv(report) {
  const fields=['id','gameId','pageId','stateIds','type','evidenceKind','severity','code','selector','source','translated','message','recordId'];
  // Quote every cell and neutralize spreadsheet formula injection in source text.
  const cell = v => {
    let s=Array.isArray(v)?v.join(';'):String(v??'');
    if(/^\s*[=+\-@]|^[\t\r\n]/u.test(s))s="'"+s;
    return '"'+s.replaceAll('"','""')+'"';
  };
  return '\uFEFF'+fields.map(cell).join(',')+'\r\n'+report.findings.map(f=>fields.map(k=>cell(f[k])).join(',')).join('\r\n')+'\r\n';
}

module.exports={KINDS,recordKey,countRecords,evidenceCounts,buildReport,markdown,csv};
