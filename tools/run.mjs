import fs from 'fs';
const phase = fs.readFileSync('tools/PHASE','utf8').trim();
await import('./' + phase + '.mjs');