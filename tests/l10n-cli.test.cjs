'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {JSDOM}=require('jsdom');
const {argumentsFor}=require('../scripts/l10n-audit.cjs');
const {validateSnapshotSources}=require('../scripts/l10n/registry.cjs');
const {buildReport}=require('../scripts/l10n/report.cjs');
const {html}=require('../scripts/l10n/html.cjs');

test('CLI rejects unknown flags, invalid gates, and missing values',()=>{
  assert.throws(()=>argumentsFor(['--games']),/Missing value/);
  assert.throws(()=>argumentsFor(['--publish']),/Unknown argument/);
  assert.throws(()=>argumentsFor(['--fail-on','all']),/must be/);
  assert.equal(argumentsFor(['--games','pilots','--no-probes','--fail-on','error']).probes,false);
});

test('a locked runtime claim must refer to the verified complete source set and existing entry pin',()=>{
  const digest='a'.repeat(64),dependency='b'.repeat(64);
  const resources=[{path:'index.html',url:'https://example.com/index.html',sha256:digest},{path:'game.js',url:'https://example.com/game.js',sha256:dependency}];
  const manifest={schemaVersion:1,games:{7:{status:'verified',sourceSet:'example@commit',entryPoint:'index.html',entrySha256:digest,files:resources}}};
  const games=[{id:'7',originalPins:{'index.html':{sha256:digest}}}];
  const sample={gameId:'7',evidenceKind:'runtime',capture:{sourceSet:'example@commit',simulated:false},sourceRefs:resources,snapshotFile:'sample.json'};
  assert.doesNotThrow(()=>validateSnapshotSources([sample],manifest,games));
  assert.throws(()=>validateSnapshotSources([{...sample,capture:{...sample.capture,simulated:true}}],manifest,games),/simulated/);
  assert.throws(()=>validateSnapshotSources([{...sample,sourceRefs:resources.slice(0,1)}],manifest,games),/incomplete/);
  assert.throws(()=>validateSnapshotSources([{...sample,capture:{...sample.capture,sourceSet:'different'}}],manifest,games),/sourceSet mismatch/);
  assert.throws(()=>validateSnapshotSources([sample],manifest,[{...games[0],originalPins:{'index.html':{sha256:dependency}}}]),/drifted/);
});

test('interactive HTML filters real issue data and treats original strings as inert text',()=>{
  const games=[{id:'7',name:'Test Game',originalPins:{},playtime:null}];
  const records=[
    {id:'a',gameId:'7',pageId:'main',stateId:'fresh',type:'button',evidenceKind:'runtime',selector:'#a',source:'Open upgrades',translated:'打开 upgrades'},
    {id:'b',gameId:'7',pageId:'probe',stateId:'generated',type:'description',evidenceKind:'synthetic',selector:'#b',source:'Untranslated </script><script>window.injected=true</script>',translated:'Untranslated </script><script>window.injected=true</script>'}
  ];
  const report=buildReport({games,records});
  const rendered=html(report),dom=new JSDOM(rendered,{runScripts:'dangerously'});
  try{
    const w=dom.window,doc=w.document;
    assert.equal(w.injected,undefined);
    assert.equal(doc.querySelectorAll('#rows tr').length,1);
    assert.match(doc.querySelector('#rows').textContent,/打开 upgrades/);
    const kind=doc.getElementById('evidence');kind.value='synthetic';kind.dispatchEvent(new w.Event('input'));
    assert.equal(doc.querySelectorAll('#rows tr').length,1);
    assert.match(doc.querySelector('#rows').textContent,/<script>/);
    assert.equal(w.injected,undefined);
    assert.equal(doc.querySelectorAll('script[src],link[rel=stylesheet],iframe').length,0);
    assert.match(doc.getElementById('metrics').textContent,/未知/);
  }finally{dom.window.close();}
});
