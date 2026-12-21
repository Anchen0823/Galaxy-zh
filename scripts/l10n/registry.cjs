'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');

const ROOT = path.resolve(__dirname, '../..');
const BASE_COMMIT = 'eb17e5d36f8be80b68aac4ec2b70494985396233';
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const readJson = file => JSON.parse(fs.readFileSync(file, 'utf8'));

function inside(root, relative) {
  if (typeof relative !== 'string' || !relative || path.isAbsolute(relative)) throw new Error('Expected a relative resource path');
  const full = path.resolve(root, relative);
  if (!full.startsWith(path.resolve(root) + path.sep)) throw new Error('Resource path escapes its root: ' + relative);
  return full;
}

function verifiedBytes(file, expected) {
  if (!/^[0-9a-f]{64}$/.test(expected || '')) throw new Error('Missing or invalid SHA-256: ' + file);
  const bytes = fs.readFileSync(file);
  const actual = sha256(bytes);
  if (actual !== expected) throw new Error('SHA-256 mismatch: ' + file + ' (expected ' + expected + ', got ' + actual + ')');
  return bytes;
}

function loadPins(root = ROOT) {
  const games = {};
  for (const name of ['originals.json', 'wave.json', 'batch.json', 'collection.json']) {
    const source = 'tests/' + name;
    for (const [id, entries] of Object.entries(readJson(path.join(root, source)))) {
      games[id] ||= {};
      for (const [file, [url, hash]] of Object.entries(entries)) {
        if (games[id][file] && games[id][file].sha256 !== hash) throw new Error('Conflicting original pin: #' + id + '/' + file);
        games[id][file] = {url, sha256: hash, pinFile: source};
      }
    }
  }
  const pin = readJson(path.join(root, 'tests/pin.json'));
  games['949'] = Object.fromEntries(Object.entries(pin.sha256).map(([file, hash]) => [file, {
    url: 'https://raw.githubusercontent.com/theothertallguy/The-Christmas-Tree/' + pin.commit + '/' + file,
    sha256: hash, pinFile: 'tests/pin.json', commit: pin.commit
  }]));
  return games;
}

function inventory(root = ROOT) {
  const ctx = vm.createContext({});
  new vm.Script(fs.readFileSync(path.join(root, 'extension/catalog.js'), 'utf8')).runInContext(ctx, {timeout: 1000});
  const catalog = JSON.parse(vm.runInContext('JSON.stringify(galaxyPacks)', ctx));
  const manifest = readJson(path.join(root, 'extension/manifest.json'));
  const pins = loadPins(root);
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  const rankings = new Map();
  for (const match of readme.matchAll(/^\|\s*(\d+)\s*\|\s*\[#(\d+) [^\n]+?\|\s*([\d,]+)\s*\|/gm)) {
    rankings.set(match[2], {rank: Number(match[1]), hours: Number(match[3].replaceAll(',', ''))});
  }
  return catalog.map(game => {
    const group = manifest.content_scripts.find(g => g.world !== 'MAIN' && g.js.includes('games/' + game.id + '/rules.js'));
    if (!group) throw new Error('No isolated content-script group for #' + game.id);
    if (!pins[game.id]) throw new Error('No original pin for #' + game.id);
    const dictionary = path.join(root, 'extension/games', game.id, 'dictionary.js');
    let dictionaryInventory = null;
    if (fs.existsSync(dictionary)) {
      const table = vm.createContext({galaxyZh: {}});
      new vm.Script(fs.readFileSync(dictionary, 'utf8')).runInContext(table, {timeout: 3000});
      const locale = table.galaxyZh.locale || {};
      dictionaryInventory = Object.fromEntries(['manual','phrases','templates'].map(k => [k, Object.keys(locale[k] || {}).length]));
    }
    const files = [...group.js, ...(group.css || [])];
    return {
      ...game, url: group.matches[0].replace(/\*$/, ''),
      specialistReviewed: ['111','570','893'].includes(game.id),
      playtime: rankings.has(game.id) ? {...rankings.get(game.id), date: '2026-12-20', metric: 'Galaxy global cumulative hours, including idle time', source: 'README.md', sourceCommit: BASE_COMMIT} : null,
      originalPins: pins[game.id],
      pinScope: Object.keys(pins[game.id]).length === 1 ? 'entry-only' : 'listed-resources-only',
      dictionaryInventory,
      extensionFiles: files.map(file => ({path: 'extension/' + file, sha256: sha256(fs.readFileSync(path.join(root, 'extension', file)))}))
    };
  });
}

function selectGames(games, value = 'all', pilotCount = 3) {
  if (value === 'all') return games;
  if (value === 'pilots') return games.filter(g => !g.specialistReviewed && g.playtime).sort((a,b) => b.playtime.hours - a.playtime.hours).slice(0,pilotCount);
  const ids = value.split(',').map(s => s.trim());
  if (ids.some(id => !games.some(g => g.id === id))) throw new Error('Unknown game selection: ' + value);
  return games.filter(g => ids.includes(g.id));
}

function readSnapshots(directory, lockFile) {
  const lock = readJson(lockFile);
  if (lock.schemaVersion !== 1 || !Array.isArray(lock.files)) throw new Error('Unsupported snapshot lock schema');
  const paths = new Set();
  const snapshots = [];
  for (const item of lock.files) {
    if (paths.has(item.path)) throw new Error('Duplicate locked snapshot: ' + item.path);
    paths.add(item.path);
    const file = inside(directory, item.path);
    const bytes = verifiedBytes(file, item.sha256);
    const input = JSON.parse(bytes.toString('utf8'));
    const batch = Array.isArray(input) ? input : Array.isArray(input.snapshots) ? input.snapshots : [input];
    for (const snapshot of batch) {
      if (snapshot.schemaVersion !== 1 || !snapshot.gameId || !snapshot.pageId || !snapshot.stateId || typeof snapshot.html !== 'string') throw new Error('Invalid snapshot: ' + item.path);
      if (!['runtime','pinned-static','simulated','synthetic'].includes(snapshot.evidenceKind)) throw new Error('Unknown evidence kind in ' + item.path);
      if (snapshot.evidenceKind !== 'synthetic' && (!snapshot.sourceRefs?.length || snapshot.sourceRefs.some(r => !r.url || !/^[0-9a-f]{64}$/.test(r.sha256 || '')))) throw new Error('Snapshot lacks hashed source references: ' + item.path);
      snapshots.push({...snapshot, gameId: String(snapshot.gameId), snapshotFile: item.path, snapshotSha256: item.sha256});
    }
  }
  return {snapshots, lockSha256: sha256(fs.readFileSync(lockFile))};
}

function verifyCache(game, cacheRoot) {
  return Object.entries(game.originalPins).map(([name, pin]) => {
    const bytes = verifiedBytes(inside(path.join(cacheRoot, game.id), name), pin.sha256);
    return {name, ...pin, bytes};
  });
}

function validateSnapshotSources(snapshots, manifest, games) {
  if (manifest.schemaVersion !== 1 || !manifest.games) throw new Error('Unsupported capture source manifest');
  for (const snapshot of snapshots) {
    if (snapshot.evidenceKind === 'synthetic') continue;
    const source = manifest.games[snapshot.gameId];
    const game = games.find(g => g.id === snapshot.gameId);
    if (!source || source.status !== 'verified' || !game) throw new Error('No verified source set for snapshot #' + snapshot.gameId);
    if (snapshot.capture?.sourceSet !== source.sourceSet) throw new Error('Snapshot sourceSet mismatch: ' + snapshot.snapshotFile);
    if (snapshot.evidenceKind === 'runtime' && snapshot.capture?.simulated !== false) throw new Error('Runtime snapshot must explicitly disclaim simulated unlocks');
    const pinnedEntry = game.originalPins[source.entryPoint];
    if (!pinnedEntry || pinnedEntry.sha256 !== source.entrySha256) throw new Error('Capture entry drifted from the existing original pin: #' + game.id);
    const resources = [...source.files, ...(source.vendors || [])];
    const refs = new Map((snapshot.sourceRefs || []).map(r=>[r.path,r]));
    if (refs.size !== resources.length || refs.size !== snapshot.sourceRefs.length) throw new Error('Snapshot source inventory is incomplete or duplicated: ' + snapshot.snapshotFile);
    for (const file of resources) {
      const ref = refs.get(file.path);
      if (!ref || ref.url !== file.url || ref.sha256 !== file.sha256) throw new Error('Snapshot source reference mismatch: ' + file.path);
    }
  }
}

module.exports = {ROOT, BASE_COMMIT, sha256, readJson, inside, verifiedBytes, loadPins, inventory, selectGames, readSnapshots, verifyCache, validateSnapshotSources};
