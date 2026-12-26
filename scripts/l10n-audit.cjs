#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const {ROOT,sha256,inventory,selectGames,readJson,readSnapshots,verifyCache,validateSnapshotSources} = require('./l10n/registry.cjs');
const {auditSnapshot} = require('./l10n/dom.cjs');
const {regressionSnapshots} = require('./l10n/probes.cjs');
const {buildReport,markdown,csv} = require('./l10n/report.cjs');
const {html} = require('./l10n/html.cjs');

function argumentsFor(argv) {
  const options={games:'all',out:path.join(ROOT,'reports/l10n-audit'),snapshots:path.join(ROOT,'tests/audit/snapshots'),lock:path.join(ROOT,'tests/audit/snapshots.lock.json'),sources:path.join(ROOT,'tests/audit/pilot-sources.json'),policy:path.join(ROOT,'tests/audit/policy.json'),probes:true,failOn:'never'};
  const valueFlags={'--games':'games','--out':'out','--snapshots':'snapshots','--lock':'lock','--sources':'sources','--policy':'policy','--static-cache':'staticCache','--fail-on':'failOn'};
  for(let i=0;i<argv.length;i++){
    const flag=argv[i];
    if(flag==='--no-probes')options.probes=false;
    else if(flag==='--help'||flag==='-h')options.help=true;
    else if(valueFlags[flag]){if(!argv[i+1]||argv[i+1].startsWith('--'))throw new Error('Missing value for '+flag);options[valueFlags[flag]]=argv[++i];}
    else throw new Error('Unknown argument: '+flag);
  }
  if(!['never','warning','error'].includes(options.failOn))throw new Error('--fail-on must be never, warning, or error');
  return options;
}

async function main(argv=process.argv.slice(2)) {
  const options=argumentsFor(argv);
  if(options.help){
    console.log('Usage: node scripts/l10n-audit.cjs [--games all|pilots|7,262,19] [--out DIR]\n  [--snapshots DIR --lock FILE] [--policy FILE] [--no-probes]\n  [--static-cache DIR] [--fail-on never|warning|error]\n\nReplays SHA-256 locked original-DOM snapshots with the current extension.\nThe report separates runtime, pinned-static, simulated, and synthetic samples.\n--static-cache reads <DIR>/<gameId>/<pinned-resource> and verifies every existing pin.\nNo original game code is downloaded or executed by this replay command.');
    return {exitCode:0};
  }
  const sourceManifest=readJson(options.sources);
  const games=selectGames(inventory(),options.games).map(g=>({...g,captureSource:sourceManifest.games[g.id] || null}));
  const wanted=new Set(games.map(g=>g.id));
  const policy=readJson(options.policy);
  if(policy.schemaVersion!==1)throw new Error('Unsupported audit policy');
  const locked=readSnapshots(path.resolve(options.snapshots),path.resolve(options.lock));
  const snapshots=locked.snapshots.filter(s=>wanted.has(s.gameId));
  validateSnapshotSources(snapshots,sourceManifest,games);
  if(options.staticCache){
    for(const game of games){
      const files=verifyCache(game,path.resolve(options.staticCache));
      for(const file of files.filter(f=>/\.html?$/.test(f.name))){
        snapshots.push({schemaVersion:1,gameId:game.id,pageId:'static/'+file.name,stateId:'pinned-unexecuted-html',url:game.url,evidenceKind:'pinned-static',
          capture:{method:'sha256-verified-original-html-without-game-execution',notes:'Uncompiled templates are excluded. This is not a rendered runtime state.'},
          html:file.bytes.toString('utf8'),sourceRefs:files.map(({bytes,...f})=>({path:f.name,...f}))});
      }
    }
  }
  if(options.probes)snapshots.push(...regressionSnapshots(games));
  const records=[],diagnostics=games.filter(g=>g.captureSource?.status==='blocked').map(g=>({gameId:g.id,code:'source-version-blocked',severity:'warning',message:g.captureSource.reason,details:g.captureSource}));
  for(const snapshot of snapshots){
    const result=await auditSnapshot(snapshot);
    records.push(...result.records.map(r=>({...r,snapshotFile:snapshot.snapshotFile || null,snapshotSha256:snapshot.snapshotSha256 || null})));
    diagnostics.push(...result.diagnostics.map(d=>({gameId:snapshot.gameId,pageId:snapshot.pageId,stateId:snapshot.stateId,...(typeof d==='string'?{message:d}:d)})));
    console.error('[audit] #' + snapshot.gameId + ' ' + snapshot.pageId + '/' + snapshot.stateId + ': ' + result.records.length + ' samples (' + snapshot.evidenceKind + ')');
  }
  const inputFiles=['scripts/l10n-audit.cjs',...fs.readdirSync(path.join(ROOT,'scripts/l10n')).filter(f=>f.endsWith('.cjs')).map(f=>'scripts/l10n/'+f),'tests/harness.cjs','tests/collection-samples.cjs','tests/edition-samples.cjs','tests/pack-probes.cjs','package-lock.json'];
  const report=buildReport({games,records,snapshots,diagnostics,policy,provenance:{
    node:process.version, jsdom:require('jsdom/package.json').version,
    snapshotLockSha256:locked.lockSha256,sourceManifestSha256:sha256(fs.readFileSync(options.sources)),policySha256:sha256(fs.readFileSync(options.policy)),
    toolFiles:inputFiles.sort().map(file=>({path:file,sha256:sha256(fs.readFileSync(path.join(ROOT,file)))})),
    command:{games:options.games,probes:options.probes,staticCache:!!options.staticCache},
    note:'No timestamp is injected so replay is deterministic for unchanged inputs and dependencies.'
  }});
  const out=path.resolve(options.out);fs.mkdirSync(out,{recursive:true});
  const outputs={'report.json':JSON.stringify(report,null,2)+'\n','report.md':markdown(report),'findings.csv':csv(report),'report.html':html(report)};
  for(const [file,contents]of Object.entries(outputs))fs.writeFileSync(path.join(out,file),contents);
  const checksums=Object.keys(outputs).sort().map(file=>sha256(fs.readFileSync(path.join(out,file)))+'  '+file).join('\n')+'\n';
  fs.writeFileSync(path.join(out,'SHA256SUMS'),checksums);
  const stats=report.byEvidence.runtime;
  console.log(JSON.stringify({games:games.length,snapshots:snapshots.length,runtimeEligible:stats.eligible,runtimeTranslated:stats.translated,runtimeSampleCoverage:stats.localizationCoveragePercent,issues:report.findings.length,out},null,2));
  const eligibleSeverities=options.failOn==='warning'?new Set(['warning','error']):options.failOn==='error'?new Set(['error']):new Set();
  const failed=report.findings.some(f=>eligibleSeverities.has(f.severity))||report.diagnostics.some(d=>eligibleSeverities.has(d.severity));
  return {report,exitCode:failed?1:0};
}

if(require.main===module)main().then(({exitCode})=>{process.exitCode=exitCode;}).catch(error=>{console.error('Audit refused: '+error.message);process.exitCode=2;});
module.exports={main,argumentsFor};
