# 🗂️ Sauvegarde intégrale du site « Nos Repas Équilibrés »

## Lien de sauvegarde (toujours à jour)

**https://github.com/vfrmania/Menus/archive/refs/heads/main.zip**

Ce lien télécharge l'intégralité du dépôt (site + catalogue + ce dossier de sauvegarde)
au format zip, à la version du jour. Il fonctionnera toujours tant que le dépôt existe.
Alternative tar.gz : https://github.com/vfrmania/Menus/archive/refs/heads/main.tar.gz

## De quoi le site est fait

| Élément | Où il vit | Rôle |
|---|---|---|
| `index.html` | dépôt GitHub (branche main) | Toute l application : interface, filtres, cartes, panier, menus, synchronisation |
| `plats.js` | dépôt GitHub (branche main) | Les 1080 recettes actives + 500 recettes en réserve (ids 1-1656), valeurs nutritives, appareils |
| GitHub Pages | https://vfrmania.github.io/Menus/ | Hébergement gratuit du site, servi depuis la branche main |
| Worker Cloudflare `menus-bring` | https://menus-bring.mcarlier.workers.dev | Les flux : `/sync/save` + `/sync/load` (synchronisation multi-navigateurs via KV) et `/bring` (relais vers l application Bring!) |
| Namespace KV `menus-sync` (liaison `MENUS_KV`) | compte Cloudflare | Stockage des données de synchronisation (une entrée par code de sync) |
| Données utilisateur | localStorage du navigateur | Favoris, bannis, menus, réalisées, code de sync, identifiants Bring (jamais dans le dépôt) |

## Les flux (Cloudflare Worker)

Le code du worker est documenté et reconstruit dans **sauvegarde-worker.md** (même dossier) :
endpoints, formats de données et code source complet de secours.

⚠️ Le code réellement déployé se trouve dans le tableau de bord Cloudflare :
**dash.cloudflare.com → Workers & Pages → menus-bring → Edit code**.
Pour une sauvegarde exacte : copier le code depuis le dashboard et le coller dans
`sauvegarde-worker.js` en remplacement de la reconstruction.

## Restaurer le site en cas de pépin

1. Le dépôt GitHub est la source de vérité : le site est entièrement reconstruit par `index.html` + `plats.js`.
2. Cloner ou télécharger le zip, puis repousser vers un dépôt GitHub (nom `Menus`) et activer Pages (branche main) : le site remarche immédiatement.
3. Recréer le worker : dash.cloudflare.com → Workers & Pages → Create → coller le code de `sauvegarde-worker.md` → ajouter la liaison KV `MENUS_KV` (namespace `menus-sync`, à créer s il a disparu : Storage & Databases → KV → Create namespace).
4. Sur chaque téléphone/navigateur : bouton ⚙️ → URL du worker + code de synchronisation + identifiants Bring.

## Miroir hors GitHub (recommandé)

Télécharger le zip ci-dessus de temps en temps (ou à chaque évolution du catalogue)
et le conserver sur le NAS (dossier EMC2 de Mickael) : le site complet tient dans un
fichier de quelques mégaoctets.