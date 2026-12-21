# Worker Cloudflare « menus-bring » — reconstruction de sauvegarde

> ⚠️ Ceci est une **reconstruction** établie à partir des appels exacts faits par `index.html`
> (endpoints `/sync/save`, `/sync/load`, `/bring`) et des spécifications Bring! connues.
> Le code **réellement déployé** est visible dans le tableau de bord Cloudflare :
> dash.cloudflare.com → Workers & Pages → `menus-bring` → « Edit code ».
> En cas de différence, exporter la version du dashboard et remplacer ce fichier.

## Liaisons requises

- **KV** : namespace `menus-sync`, liaison nommée `MENUS_KV`.

## Endpoints (tous en POST, JSON)

| Route | Corps | Réponse |
|---|---|---|
| `/sync/save` | `{ code, data }` | `{ ok: true }` |
| `/sync/load` | `{ code }` | `{ ok: true, data }` ou `{ ok: false, error }` |
| `/bring` | `{ email, pass, listName, items: [{ itemId, spec? }] }` | `{ ok: true, envoyes, liste }` ou `{ ok: false, error }` |

`data` (synchronisation par rubriques horodatées) contient : `favoris`, `ingBannis`,
`platsBannis`, `menus`, `extras`, `realises`, `majFavoris`, `majIng`, `majPlats`,
`majMenus`, `majExtras`, `majRealises`, `maj` (horodatage global).

## Code

```js
// Worker « menus-bring » (reconstruction de sauvegarde)
// Liaison KV requise : MENUS_KV (namespace « menus-sync »)
const BRING_API = 'https://api.getbring.com/rest/';
const BRING_KEY = 'cof4Nc6D8saplXjE3h3HXqHH8m7VU2i1Gs0g85Sp'; // clé publique (dépôt miaucl/bring-api)

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json' } });

async function bringLogin(email, pass) {
  const r = await fetch(BRING_API + 'v2/bringauth', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'X-BRING-API-KEY': BRING_KEY,
      'X-BRING-CLIENT': 'android',
      'X-BRING-APPLICATION': 'bring'
    },
    body: new URLSearchParams({ email, password: pass })
  });
  if (!r.ok) throw new Error('connexion Bring refusee (' + r.status + ')');
  const rep = await r.json();
  return { uuid: rep.userUuid || rep.uuid, token: rep.access_token };
}

async function bringAjoute(email, pass, listName, items) {
  const auth = await bringLogin(email, pass);
  const lr = await fetch(BRING_API + 'bringusers/' + auth.uuid + '/lists', {
    headers: {
      'Authorization': 'Bearer ' + auth.token,
      'X-BRING-API-KEY': BRING_KEY,
      'X-BRING-CLIENT': 'android',
      'X-BRING-APPLICATION': 'bring'
    }
  });
  const lists = await lr.json();
  const liste = (lists.lists || lists).find(l => !listName || l.name === listName) || (lists.lists || lists)[0];
  if (!liste) throw new Error('aucune liste Bring trouvee');
  const changes = items.map(a => ({
    itemId: a.itemId, spec: a.spec || '', uuid: auth.uuid, operation: 'TO_PURCHASE'
  }));
  const pr = await fetch(BRING_API + 'v2/bringlists/' + liste.listUuid + '/items', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + auth.token,
      'X-BRING-API-KEY': BRING_KEY,
      'X-BRING-CLIENT': 'android',
      'X-BRING-APPLICATION': 'bring'
    },
    body: JSON.stringify({ changes, sender: '' })
  });
  if (!pr.ok) throw new Error('envoi Bring refusee (' + pr.status + ')');
  return { envoyes: changes.length, liste: liste.name };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method !== 'POST') return json({ ok: false, error: 'methode non autorisee' }, 405);
    let body;
    try { body = await request.json(); }
    catch (e) { return json({ ok: false, error: 'corps json invalide' }, 400); }

    if (url.pathname === '/sync/save') {
      if (!body.code || !body.data) return json({ ok: false, error: 'code ou data manquant' }, 400);
      await env.MENUS_KV.put('sync:' + body.code, JSON.stringify(body.data));
      return json({ ok: true });
    }
    if (url.pathname === '/sync/load') {
      if (!body.code) return json({ ok: false, error: 'code manquant' }, 400);
      const v = await env.MENUS_KV.get('sync:' + body.code);
      if (!v) return json({ ok: false, error: 'aucune donnee pour ce code' }, 404);
      return json({ ok: true, data: JSON.parse(v) });
    }
    if (url.pathname === '/bring') {
      if (!body.email || !body.pass || !Array.isArray(body.items)) return json({ ok: false, error: 'parametres manquants' }, 400);
      try {
        const res = await bringAjoute(body.email, body.pass, body.listName || '', body.items);
        return json({ ok: true, envoyes: res.envoyes, liste: res.liste });
      } catch (e) {
        return json({ ok: false, error: e.message }, 500);
      }
    }
    return json({ ok: false, error: 'route inconnue' }, 404);
  }
};
```