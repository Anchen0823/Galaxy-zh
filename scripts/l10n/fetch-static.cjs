#!/usr/bin/env node
'use strict';

// Populate the optional static cache separately from offline replay. A moved
// resource is accepted only if its original pinned bytes can be recovered.
const fs = require('node:fs');
const path = require('node:path');
const {ROOT, loadPins, inside, sha256} = require('./registry.cjs');
const alternatives = {
  '512/index.html': 'https://yatseng.com/midnight-idle/v3/index.html',
  '527/index.html': 'https://raw.githubusercontent.com/Troxi54/Points-Progression/2735a7d43490b951a39560deabec06354cabf748/index.html'
};

async function populate(root, pins=loadPins(), request=fetch) {
  const tasks = Object.entries(pins).flatMap(([id,files]) =>
    Object.entries(files).map(([file,pin])=>({relative:id+'/'+file,pin})));
  const verified = tasks.length;
  let fetched = 0;
  const missing = [];
  async function worker() {
    while (tasks.length) {
      const {relative,pin} = tasks.shift();
      const target = inside(root,relative);
      if (fs.existsSync(target) && sha256(fs.readFileSync(target)) === pin.sha256) continue;
      const errors = [];
      for (const url of [alternatives[relative],pin.url].filter(Boolean)) {
        try {
          if (new URL(url).protocol !== 'https:') throw new Error('Expected HTTPS');
          const response = await request(url,{signal:AbortSignal.timeout(30000)});
          if (!response.ok) throw new Error('HTTP '+response.status);
          const bytes = Buffer.from(await response.arrayBuffer());
          if (sha256(bytes) !== pin.sha256) throw new Error('SHA-256 mismatch');
          fs.mkdirSync(path.dirname(target),{recursive:true});
          fs.writeFileSync(target,bytes);
          fetched++;
          errors.length=0;
          break;
        } catch (error) {
          errors.push(url+' ('+error.message+')');
        }
      }
      if (errors.length) missing.push(relative+' '+errors.join(', '));
    }
  }
  await Promise.all(Array.from({length:4},worker));
  if (missing.length) throw new Error('Unverified resources:\n'+missing.sort().join('\n'));
  return {games:Object.keys(pins).length,verified,fetched};
}

if (require.main===module) {
  populate(path.resolve(process.argv[2] || path.join(ROOT,'.cache/pins')))
    .then(stats=>console.log(JSON.stringify(stats)))
    .catch(error=>{console.error(error.message);process.exitCode=2;});
}

module.exports = {populate};
