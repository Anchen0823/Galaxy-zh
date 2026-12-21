'use strict';

const samples = require('../../tests/collection-samples.cjs');
const escapeHtml = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

function regressionSnapshots(games) {
  return games.filter(g => samples[g.id]).map(game => {
    const [label,, dynamic] = samples[game.id];
    // Decimal/scientific suffixes only make sense for quantities; levels/timers
    // retain integer syntax. These are generated probes, never observed progress.
    const quantities = /Costs |Buy for |Next at |Rocket Fuel|EXP$|\bP: |Gain |cases\/s/i.test(dynamic);
    const values = quantities ? ['0','1','2','1,234','1.234e57','1.234E+57','11.280e45','1.234 Qa','ee7.3210e56'] : ['0','1','2','19','1,234'];
    const texts = [...new Set([label, dynamic, ...values.map(value => dynamic.replace(/\d+(?:,\d{3})*(?:\.\d+)?(?:e[+-]?\d+)?/i, value))])];
    return {
      schemaVersion: 1, gameId: game.id, pageId: 'regression-templates', stateId: 'generated-notation-boundaries',
      url: game.url, evidenceKind: 'synthetic',
      capture: {method: 'existing-collection-regressions-plus-generated-number-variants', simulated: true, notes: 'Does not establish that these values are reachable or that the game emits this notation.'},
      html: '<!doctype html><html><body>' + texts.map((s,i) => '<button id="probe-' + i + '">' + escapeHtml(s) + '</button>').join('\n') + '</body></html>',
      sourceRefs: [{path: 'tests/collection-samples.cjs', kind: 'hand-authored-regression'}]
    };
  });
}

module.exports = {regressionSnapshots, escapeHtml};
