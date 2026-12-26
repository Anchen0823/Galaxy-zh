'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {JSDOM} = require('jsdom');
const {readManifest,readSources,serializeSnapshot,writeLock,sha256,captureGame} = require('../scripts/l10n/pilots.cjs');
const manifest = readManifest();
const directory = path.join(__dirname,'audit/snapshots');
const load = file => JSON.parse(fs.readFileSync(path.join(directory,file),'utf8'));

test('pilot source sets preserve the v1.4.4 homepage pins and the reviewed game dependencies', () => {
  const pins = require('./collection.json');
  assert.deepEqual(manifest.priority,['7','262','19']);
  for(const [id,game] of Object.entries(manifest.games)) {
    assert.equal(game.entrySha256,pins[id]['index.html'][1]);
    if(game.status==='verified') {
      if (id === '7') {
        assert.equal(game.files.length, 24);
        assert.ok(game.files.every(f => f.url.startsWith(game.url)));
        assert.equal(game.vendors[0].sha256, require('./originals.json')['23'].jquery[1]);
      } else {
        assert.match(game.commit,/^[a-f0-9]{40}$/);
        assert.ok(game.files.every(file=>file.url.includes('/'+game.commit+'/')));
      }
      assert.equal(game.files.find(file=>file.path==='index.html').sha256,game.entrySha256);
    }
  }
  assert.ok(manifest.priority.every(id => manifest.games[id].status==='verified'));
});

test('blocked and corrupted sources fail closed before game execution', t => {
  const temporary = fs.mkdtempSync(path.join(os.tmpdir(),'galaxy-pilot-'));
  t.after(()=>fs.rmSync(temporary,{recursive:true,force:true}));
  assert.throws(()=>readSources('7',temporary,{games:{'7':{status:'blocked'}}}),/blocked/);
  assert.throws(()=>readSources('no-such-game',temporary),/Unknown pilot/);
  fs.mkdirSync(path.join(temporary,'19'));
  const original = manifest.games['19'];
  const altered = {...manifest,games:{'19':{...original,files:[original.files.find(file=>file.path==='index.html')],vendors:[]}}};
  fs.writeFileSync(path.join(temporary,'19/index.html'),'tampered original page');
  assert.throws(()=>readSources('19',temporary,altered),/Source hash mismatch/);
});

test('snapshot serialization removes executable content and freeform player input', t => {
  const dom = new JSDOM('<!doctype html><style>.hidden{display:none}</style><body><script>sendSave()</script><iframe src="https://example.com"></iframe><button onclick="reset()">Reset</button><input value="PRIVATE_SAVE"><input type="button" value="Import"><textarea>PRIVATE_SAVE</textarea><div contenteditable>PRIVATE_SAVE</div><span class="hidden">Secret branch</span></body>');
  t.after(()=>dom.window.close());
  const result = serializeSnapshot(dom.window.document);
  assert.doesNotMatch(result,/PRIVATE_SAVE|<script|<iframe|onclick=/);
  assert.match(result,/value="Import"/);
  assert.match(result,/display:none/);
  assert.match(result,/Secret branch/);
});

test('checked-in runtime evidence retains source provenance and explicitly unknown later states', () => {
  const files=fs.readdirSync(directory).filter(file=>file.endsWith('.json'));
  assert.equal(files.filter(file=>file.startsWith('19-')).length,5);
  assert.equal(files.filter(file=>file.startsWith('262-')).length,6);
  assert.equal(files.filter(file=>file.startsWith('7-')).length,7);
  for(const file of files) {
    const snapshot=load(file),game=manifest.games[snapshot.gameId];
    assert.equal(snapshot.schemaVersion,1);
    assert.equal(snapshot.evidenceKind,'runtime');
    assert.equal(snapshot.capture.simulated,false);
    assert.equal(snapshot.capture.sourceSet,game.sourceSet);
    assert.ok(snapshot.unknownStates.length>0);
    assert.equal(snapshot.sourceRefs.find(ref=>ref.path==='index.html').sha256,game.entrySha256);
    assert.doesNotMatch(snapshot.html,/<script\b|\sonclick=|\{\{format\(/i);
  }
});

test('recorded pages really change with legitimate game actions and navigation', () => {
  const fresh=load('19-generation-fresh.json'),clicks=load('19-generation-after-25-clicks.json');
  assert.match(fresh.html,/Number = 0\.00/);
  assert.match(clicks.html,/Number = 25\.00/);
  assert.notEqual(fresh.html,clicks.html);
  assert.match(load('19-options-fresh-progress.json').html,/id="tab2disp"/);
  assert.doesNotMatch(fresh.html,/id="tab2disp"/);
  assert.match(load('19-textbook-unlocked-chapters-expanded.json').html,/id="tab5disp"/);
  assert.notEqual(load('262-basic-points-fresh.json').html,load('262-basic-points-after-1-second.json').html);
  assert.match(load('262-changelog-fresh-progress.json').html,/The major rebalance/);
  assert.match(load('7-gold-first-miner.json').html,/id="minerCost">22</);
  assert.doesNotMatch(load('7-dragon-young-dragon.json').html,/eeeNaN/);
  assert.match(load('7-dragon-young-dragon.json').html,/id="unlockDragonButton"[^>]*display: none/);
});

test('snapshot lock is deterministic and hashes the exact evidence bytes', t => {
  const temporary=fs.mkdtempSync(path.join(os.tmpdir(),'galaxy-lock-'));
  t.after(()=>fs.rmSync(temporary,{recursive:true,force:true}));
  const lock=path.join(temporary,'lock.json');
  const entries=writeLock(directory,lock);
  const before=fs.readFileSync(lock,'utf8');writeLock(directory,lock);
  assert.equal(fs.readFileSync(lock,'utf8'),before);
  assert.ok(entries.length>=11);
  for(const entry of entries) assert.equal(entry.sha256,sha256(fs.readFileSync(path.join(directory,entry.path))));
});

test('optional fresh upstream execution reproduces the checked-in evidence byte for byte', {skip:!process.env.GALAXY_L10N_SOURCE_CACHE}, async () => {
  for(const id of manifest.priority) {
    const snapshots=await captureGame(id,process.env.GALAXY_L10N_SOURCE_CACHE);
    for(const snapshot of snapshots) {
      const file=`${id}-${snapshot.pageId}-${snapshot.stateId}.json`;
      assert.equal(JSON.stringify(snapshot,null,2)+'\n',fs.readFileSync(path.join(directory,file),'utf8'),file);
    }
  }
});
