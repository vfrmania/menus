import fs from 'fs';
let t = fs.readFileSync('index.html','utf8');
const log = [];
const fail = m => { fs.writeFileSync('tools-report/verify.txt', 'ECHEC: '+m+'\n'+log.join('\n')); throw new Error(m); };
const nOcc = s => t.split(s).length - 1;
log.push('depart len=' + t.length + ' v2.47=' + nOcc('v2.47'));

// 1. Renommage des boutons
if (nOcc('✓ Valider</button>') !== 1) fail('Valider=' + nOcc('✓ Valider</button>'));
t = t.replace('✓ Valider</button>', '✓ Choisir cette recette</button>');
if (nOcc('✕ Refuser</button>') !== 1) fail('Refuser=' + nOcc('✕ Refuser</button>'));
t = t.replace('✕ Refuser</button>', '✕ Pas pour cette fois</button>');
log.push('renommages ok');

// 2. Deplacer l etoile pres du nom : retirer la ligne star de .actions
const reStar = /  html \+= '<button class="star'[\s\S]*?<\/button>';\n/;
if ((t.match(reStar) || []).length !== 1) fail('ligne star=' + (t.match(reStar) || []).length);
const starBtn = " <button class=\"star' + (FAVORIS.includes(p.id) ? ' actif' : '') + '\" onclick=\"event.stopPropagation();toggleFavori(' + p.id + ')\" title=\"' + (FAVORIS.includes(p.id) ? 'Retirer des favoris' : 'Ajouter aux favoris : proposé plus fréquemment') + '\">' + (FAVORIS.includes(p.id) ? '⭐' : '☆') + '</button>";
t = t.replace(reStar, '');
log.push('star retiree de actions');

// 3. Inserer l etoile juste apres le nom (avant la description)
const reTitre = / \+ '<\/b><small>' \+ p\.desc \+ '<\/small>';/;
if ((t.match(reTitre) || []).length !== 1) fail('titre=' + (t.match(reTitre) || []).length);
t = t.replace(reTitre, " + '</b>" + starBtn + "<small>' + p.desc + '</small>';");
log.push('star inseree pres du nom');

// 4. CSS smartphone : boutons plus grands et écartés, étoile agrandie
if (nOcc('</style>') !== 1) fail('</style>=' + nOcc('</style>'));
t = t.replace('</style>', `
  /* v2.48 : boutons plus grands et écartes, etoile pres du nom */
  @media (max-width:600px) {
    .actions { width:100%; max-width:none; justify-content:space-between; gap:.8rem; }
    .valider, .refuser { font-size:1.05rem; padding:.8rem 1rem; }
    .star { font-size:1.5rem; padding:.4rem .8rem; }
  }
</style>`);
log.push('css ajoute=' + t.includes('v2.48 : boutons'));

// 5. Version v2.48
if (nOcc('v2.47') !== 3) fail('v2.47=' + nOcc('v2.47')); // badge + VERSION + commentaire CSS v2.47
t = t.split('v2.47').join('v2.48');
const reNv = /const NOUVEAUTES = '[^']*';/;
if ((t.match(reNv)||[]).length !== 1) fail('NOUVEAUTES');
t = t.replace(reNv, "const NOUVEAUTES = 'Sur smartphone : boutons Choisir cette recette et Pas pour cette fois plus grands et écartes aux deux extremites de la carte, étoile favoris agrandie et placee juste apres le nom.';");

// Test de syntaxe bloquant
const mm = t.match(/<script>([\s\S]*)<\/script>/);
let synErr = null;
try { new Function(mm[1]); log.push('syntaxe script = OK'); } catch (e) { synErr = e.message; log.push('syntaxe script = FAIL: ' + synErr); }
fs.writeFileSync('tools/PHASE', 'idle');
if (synErr) fail('syntaxe invalide: ' + synErr);
fs.writeFileSync('index.html', t);
log.push('final len=' + t.length + ' v2.48=' + nOcc('v2.48'));
log.push('fin html=' + t.trimEnd().endsWith('</html>'));
log.push('choisir=' + nOcc('Choisir cette recette') + ' paspour=' + nOcc('Pas pour cette fois') + ' starPresNom=' + (t.indexOf('star') < t.indexOf('<small>') && t.includes("'</b> <button class=\"star'")));
fs.writeFileSync('tools-report/verify.txt', log.join('\n'));
console.log('edit5 ok');