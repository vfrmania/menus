import fs from 'fs';
const phase = fs.readFileSync('tools/PHASE','utf8').trim();
if (phase === 'idle') { console.log('phase idle, rien a faire'); process.exit(0); }
try { await import('./' + phase + '.mjs'); }
catch (e) {
  fs.appendFileSync('tools-report/verify.txt', '\nECHEC SCRIPT: ' + e.message + '\n');
  console.log('echec: ' + e.message);
}