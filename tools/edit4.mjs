import fs from 'fs';
let t = fs.readFileSync('index.html','utf8');
const log = [];
const fail = m => { fs.writeFileSync('tools-report/verify.txt', 'ECHEC: '+m+'\n'+log.join('\n')); throw new Error(m); };
const nOcc = s => t.split(s).length - 1;
log.push('depart len=' + t.length + ' v2.46=' + nOcc('v2.46'));

// 1. CSS : espacer les bulles et pastilles sur smartphone
if (nOcc('</style>') !== 1) fail('</style>=' + nOcc('</style>'));
if (!t.includes('id="appareilsFiltre"') || !t.includes('id="filtresCat"')) fail('ids manquants');
t = t.replace('</style>', `
  /* v2.47 : espacement des boutons sur smartphone */
  @media (max-width:600px) {
    #appareilsFiltre, #filtresCat { display:flex; flex-wrap:wrap; gap:.4rem; }
    #appareilsFiltre > b { flex:0 0 auto; }
    .recherche { display:flex; flex-wrap:wrap; gap:.4rem; }
    .recherche input[type="text"] { flex:1 1 100%; }
    #accFavoris, #accBannis { margin-top:.4rem; }
  }
</style>`);
log.push('css ajoute=' + t.includes('v2.47 : espacement'));

// 2. Version v2.47
if (nOcc('v2.46') !== 2) fail('v2.46=' + nOcc('v2.46'));
t = t.split('v2.46').join('v2.47');
const reNv = /const NOUVEAUTES = '[^']*';/;
if ((t.match(reNv)||[]).length !== 1) fail('NOUVEAUTES');
t = t.replace(reNv, "const NOUVEAUTES = 'Sur smartphone, espacement entre les bulles Nos appareils, les pastilles de categories et la barre de recherche : plus de boutons colles, plus facile a viser.';");

// Test de syntaxe bloquant
const mm = t.match(/<script>([\s\S]*)<\/script>/);
let synErr = null;
try { new Function(mm[1]); log.push('syntaxe script = OK'); } catch (e) { synErr = e.message; log.push('syntaxe script = FAIL: ' + synErr); }
fs.writeFileSync('tools/PHASE', 'idle');
if (synErr) fail('syntaxe invalide: ' + synErr);
fs.writeFileSync('index.html', t);
log.push('final len=' + t.length + ' v2.47=' + nOcc('v2.47'));
log.push('fin html=' + t.trimEnd().endsWith('</html>'));
fs.writeFileSync('tools-report/verify.txt', log.join('\n'));
console.log('edit4 ok');