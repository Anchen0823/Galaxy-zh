'use strict';

const samples = require('../../tests/collection-samples.cjs');
const edition = require('../../tests/edition-samples.cjs');
const packs = require('../../tests/pack-probes.cjs');
const escapeHtml = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

function examples(id) {
  if (edition[id]) {
    const [label,, dynamic] = edition[id];
    return {texts: [label, dynamic], file: 'edition-samples.cjs'};
  }
  if (packs[id]) return {texts: packs[id], file: 'pack-probes.cjs'};
  if (!samples[id]) throw new Error('Missing regression probes for #' + id);
  const [label,, dynamic] = samples[id];
  // Decimal/scientific suffixes only make sense for quantities; levels/timers
  // retain integer syntax. These are generated probes, never observed progress.
  const quantities = /Costs |Buy for |Next at |Rocket Fuel|EXP$|\bP: |Gain |cases\/s/i.test(dynamic);
  const values = quantities ? ['0','1','2','1,234','1.234e57','1.234E+57','11.280e45','1.234 Qa','ee7.3210e56'] : ['0','1','2','19','1,234'];
  const texts = [...new Set([label, dynamic, ...values.map(value => dynamic.replace(/\d+(?:,\d{3})*(?:\.\d+)?(?:e[+-]?\d+)?/i, value))])];
  return {texts, file: 'collection-samples.cjs', generated: true};
}

function regressionSnapshots(games) {
  return games.map(game => {
    const {texts, file, generated} = examples(game.id);
    return {
      schemaVersion: 1, gameId: game.id, pageId: 'regression-templates', stateId: generated ? 'generated-notation-boundaries' : 'regression-examples',
      url: game.url, evidenceKind: 'synthetic',
      capture: {method: generated ? 'existing-collection-regressions-plus-generated-number-variants' : 'hand-authored-examples', simulated: true, notes: 'Does not establish that these values are reachable or that the game emits this notation.'},
      html: '<!doctype html><html><body>' + texts.map((s,i) => '<button id="probe-' + i + '">' + escapeHtml(s) + '</button>').join('\n') + '</body></html>',
      sourceRefs: [{path: 'tests/' + file, kind: 'hand-authored-regression'}]
    };
  });
}

module.exports = {regressionSnapshots, escapeHtml};
