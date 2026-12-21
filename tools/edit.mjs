import fs from 'fs';
let t = fs.readFileSync('index.html','utf8');
const log = [];
const fail = m => { fs.writeFileSync('tools-report/verify.txt', 'ECHEC: '+m+'\n'+log.join('\n')); throw new Error(m); };
const nOcc = s => t.split(s).length - 1;
log.push('depart len=' + t.length + ' v2.43=' + nOcc('v2.43'));

// 1. Capturer et retirer le bloc Nos appareils en haut de page
const m = t.match(/[ \t]*<h2>🍳 Nos appareils<\/h2>\s*<p>([\s\S]*?)<\/p>/);
if (!m) fail('bloc appareils introuvable');
t = t.replace(/[ \t]*<h2>🍳 Nos appareils<\/h2>\s*<p>([\s\S]*?)<\/p>/, '');
let inner = m[1].trim();

// 2. Supprimer les 4 bulles inutilisees
const reUnused = /<span class="tag">\s*(?:Trancheuse|Râpe électrique|Grand réfrigérateur|Congélateur)\s*<\/span>/g;
const removed = (inner.match(reUnused) || []).length;
if (removed !== 4) fail('bulles a supprimer=' + removed + ' (attendu 4)');
inner = inner.replace(reUnused, '');

// 3. Ajouter le choix Sans cuisson
inner += ' <span class="tag" data-app="sanscuisson" onclick="filtrerApp(\'sanscuisson\')" title="Filtrer les recettes sans cuisson">Sans cuisson</span>';

// 4. Inserer le bloc juste avant les chips de categories
if (nOcc('<div id="filtresCat"') !== 1) fail('filtresCat=' + nOcc('<div id="filtresCat"'));
const bloc = '          <div id="appareilsFiltre" style="margin:.2rem 0 .6rem;font-size:.95rem"><b>🍳 Nos appareils :</b> ' + inner + '</div>\n';
t = t.replace('<div id="filtresCat"', bloc + '          <div id="filtresCat"');

// 5. Filtre Sans cuisson dans deApp
const reDe = /function deApp\(p\)\s*\{\s*return !appFiltre \|\| APP_MAP\[appFiltre\]\.some\(a => p\.app\.includes\(a\)\);\s*\}/;
if (!reDe.test(t) || (t.match(reDe) || []).length !== 1) fail('deApp introuvable ou multiple');
t = t.replace(reDe, "function deApp(p) { return !appFiltre || (appFiltre === 'sanscuisson' ? p.mode === 'Sans cuisson' : APP_MAP[appFiltre].some(a => p.app.includes(a))); }");

// 6. Version v2.44 + NOUVEAUTES
if (nOcc('v2.43') !== 2) fail('v2.43=' + nOcc('v2.43'));
t = t.split('v2.43').join('v2.44');
const reNv = /const NOUVEAUTES = '[^']*';/;
if ((t.match(reNv) || []).length !== 1) fail('NOUVEAUTES introuvable');
t = t.replace(reNv, "const NOUVEAUTES = 'La section Nos appareils demenage juste sous la barre de recherche (onglet Selection, etape 2) : cliquez sur une bulle pour filtrer par appareil. Nouveau filtre Sans cuisson (recettes sans cuisson) et suppression des bulles inutilisees : trancheuse, rape electrique, refrigerateur, congelateur.';");

// Test de syntaxe du script edite (bloquant : aucun commit si FAIL)
const mm = t.match(/<script>([\s\S]*)<\/script>/);
let synErr = null;
try { new Function(mm[1]); log.push('syntaxe script = OK'); } catch (e) { synErr = e.message; log.push('syntaxe script = FAIL: ' + synErr); }
fs.writeFileSync('tools/PHASE', 'idle');
if (synErr) fail('syntaxe script invalide apres edition: ' + synErr);
fs.writeFileSync('index.html', t);

// 7. Rapport de verification
const plats = fs.existsSync('plats.js') ? fs.readFileSync('plats.js','utf8') : '';
const nSc = plats ? plats.split('"mode":"Sans cuisson"').length - 1 : -1;
log.push('final len=' + t.length);
log.push('v2.44=' + nOcc('v2.44'));
log.push('appareilsFiltre present=' + t.includes('appareilsFiltre'));
log.push('ancien h2 appareils absent=' + !t.includes('<h2>🍳 Nos appareils</h2>'));
log.push('bulles inutilisees restantes=' + (t.split('Trancheuse').length-1) + (t.split('Râpe').length-1) + (t.split('réfrigérateur').length-1) + (t.split('Congélateur').length-1));
log.push('deApp sanscuisson present=' + t.includes("appFiltre === 'sanscuisson'"));
log.push('recettes Sans cuisson dans plats.js=' + nSc);
log.push('fin html=' + t.trimEnd().endsWith('</html>'));
log.push('apercu bloc=' + t.slice(t.indexOf('appareilsFiltre')-30, t.indexOf('appareilsFiltre')+400));
fs.writeFileSync('tools-report/verify.txt', log.join('\n'));
fs.writeFileSync('tools/PHASE', 'idle');
console.log('edit ok');