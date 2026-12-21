import fs from 'fs';
let t = fs.readFileSync('index.html','utf8');
const log = [];
const fail = m => { fs.writeFileSync('tools-report/verify.txt', 'ECHEC: '+m+'\n'+log.join('\n')); throw new Error(m); };
const nOcc = s => t.split(s).length - 1;
log.push('depart len=' + t.length + ' v2.44=' + nOcc('v2.44'));

// 1 et 2. Replier les textes des etapes derriere un ? (popup)
const icon = '<span class="aideIcone" onclick="voirAideEtape(this)" title="Aide">?</span>';
const re1 = /(<p><b>Étape 1 :<\/b>)([^<]+)(<\/p>)/;
if (!re1.test(t) || t.split('<b>Étape 1 :').length - 1 !== 1) fail('Étape 1 introuvable');
t = t.replace(re1, '$1<span class="aideEtape">$2</span>' + icon + '$3');
const re2 = /(<p><b>Étape 2 :<\/b>)([\s\S]*?)(<\/p>)/;
if (!re2.test(t) || t.split('<b>Étape 2 :').length - 1 !== 1) fail('Étape 2 introuvable');
t = t.replace(re2, '$1<span class="aideEtape">$2</span>' + icon + '$3');
log.push('etapes wrapped=' + nOcc('class="aideEtape"') + ' icons=' + nOcc('class="aideIcone"'));

// 3. CSS : masquer le texte et afficher le ? sur smartphone
if (nOcc('</style>') !== 1) fail('</style>=' + nOcc('</style>'));
t = t.replace('</style>', `
  .aideIcone { display:none; }
  @media (max-width:600px) {
    .aideEtape { display:none; }
    .aideIcone { display:inline-block; width:1.25rem; height:1.25rem; line-height:1.2rem; text-align:center; border:1.5px solid var(--green); border-radius:50%; color:var(--green); font-weight:700; font-size:.8rem; cursor:pointer; vertical-align:middle; margin-left:.15rem; }
  }
</style>`);

// 4. Fonction popup
if (nOcc('function deApp(p)') !== 1) fail('deApp=' + nOcc('function deApp(p)'));
t = t.replace('function deApp(p) {', `function voirAideEtape(el) {
  const a = el.closest('p').querySelector('.aideEtape');
  if (a) alert(a.textContent.replace(/\\s+/g, ' ').trim());
}
function deApp(p) {`);
log.push('voirAideEtape present=' + (nOcc('function voirAideEtape') === 1));

// 5. Version v2.45
if (nOcc('v2.44') !== 2) fail('v2.44=' + nOcc('v2.44'));
t = t.split('v2.44').join('v2.45');
const reNv = /const NOUVEAUTES = '[^']*';/;
if ((t.match(reNv)||[]).length !== 1) fail('NOUVEAUTES');
t = t.replace(reNv, "const NOUVEAUTES = 'Sur smartphone, les textes des etapes sont reduits a Etape 1 : et Etape 2 :, le detail reste disponible dans la popup ? placee juste apres.';");

// Test de syntaxe bloquant
const mm = t.match(/<script>([\s\S]*)<\/script>/);
let synErr = null;
try { new Function(mm[1]); log.push('syntaxe script = OK'); } catch (e) { synErr = e.message; log.push('syntaxe script = FAIL: ' + synErr); }
fs.writeFileSync('tools/PHASE', 'idle');
if (synErr) fail('syntaxe invalide: ' + synErr);
fs.writeFileSync('index.html', t);

log.push('final len=' + t.length + ' v2.45=' + nOcc('v2.45'));
log.push('fin html=' + t.trimEnd().endsWith('</html>'));
log.push('apercu e1=' + t.slice(t.indexOf('<b>Étape 1')-10, t.indexOf('<b>Étape 1')+180));
fs.writeFileSync('tools-report/verify.txt', log.join('\n'));
console.log('edit2 ok');