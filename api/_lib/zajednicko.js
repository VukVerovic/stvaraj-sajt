/* Zajednički deo za /api/ocene i /api/rezultati.
   Ocene žirija se čuvaju u Vercel Blob-u, po jedan JSON po članu žirija: ocene/<ključ>.json
   Env: JURY_KEYS (JSON {"ime-prezime-xxxxxx":"Ime Prezime"}), ADMIN_KEY, i veza sa Blob store-om
   (BLOB_STORE_ID uz OIDC ili BLOB_READ_WRITE_TOKEN; SDK ih sam nalazi).
   Store je privatan. Ako je napravljen kao javan, postavi env BLOB_ACCESS=public. */
const crypto = require('crypto');
const blob = require('@vercel/blob');

const PRISTUP = process.env.BLOB_ACCESS === 'public' ? 'public' : 'private';
const MAKS_TELO = 50 * 1024; // 50 KB

function kljuceviZirija() {
  const sirovo = process.env.JURY_KEYS;
  if (!sirovo) return null;
  try {
    const o = JSON.parse(sirovo);
    if (!o || typeof o !== 'object' || Array.isArray(o)) return null;
    return o;
  } catch (e) {
    return null;
  }
}

// poređenje u konstantnom vremenu (za ADMIN_KEY)
function isto(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

function putanja(kljuc) {
  return 'ocene/' + kljuc + '.json';
}

// Čitanje mora odmah da vidi poslednji upis: useCache:false zaobilazi keš (samo privatni store).
async function citaj(kljuc) {
  let tekst;
  if (PRISTUP === 'private') {
    const r = await blob.get(putanja(kljuc), { access: 'private', useCache: false });
    if (!r || r.statusCode !== 200 || !r.stream) return null;
    tekst = await new Response(r.stream).text();
  } else {
    let h;
    try {
      h = await blob.head(putanja(kljuc));
    } catch (e) {
      if (e instanceof blob.BlobNotFoundError) return null;
      throw e;
    }
    const r = await fetch(h.url + '?v=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) return null;
    tekst = await r.text();
  }
  try {
    const z = JSON.parse(tekst);
    return z && typeof z === 'object' ? z : null;
  } catch (e) {
    return null;
  }
}

async function pisi(kljuc, zapis) {
  await blob.put(putanja(kljuc), JSON.stringify(zapis), {
    access: PRISTUP,
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
    cacheControlMaxAge: 60
  });
}

async function brisi(kljuc) {
  await blob.del(putanja(kljuc));
}

// Telo zahteva kao objekat, najviše 50 KB. Vraća { greska, status } ako ne valja.
function telo(req) {
  if (Number(req.headers['content-length'] || 0) > MAKS_TELO) return { greska: 'Telo zahteva je preveliko.', status: 413 };
  let t;
  try {
    t = req.body; // Vercel parsira JSON; neispravan JSON baca grešku pri čitanju
  } catch (e) {
    return { greska: 'Neispravan JSON.', status: 400 };
  }
  if (Buffer.isBuffer(t)) t = t.toString('utf8');
  if (typeof t === 'string') {
    if (t.length > MAKS_TELO) return { greska: 'Telo zahteva je preveliko.', status: 413 };
    try {
      t = JSON.parse(t);
    } catch (e) {
      return { greska: 'Neispravan JSON.', status: 400 };
    }
  }
  if (!t || typeof t !== 'object' || Array.isArray(t)) return { greska: 'Telo zahteva mora biti JSON objekat.', status: 400 };
  if (Buffer.byteLength(JSON.stringify(t)) > MAKS_TELO) return { greska: 'Telo zahteva je preveliko.', status: 413 };
  return { t };
}

// Provera oblika: { <idTima>: { s: { <kriterijum>: 1..5 }, b: "beleška" } }. Baca Error sa porukom.
function ocistiOcene(ulaz) {
  if (!ulaz || typeof ulaz !== 'object' || Array.isArray(ulaz)) throw new Error('Polje ocene mora biti objekat.');
  const timovi = Object.keys(ulaz);
  if (timovi.length > 60) throw new Error('Previše timova.');
  const izlaz = {};
  for (const id of timovi) {
    if (!/^[a-z0-9-]{1,40}$/.test(id)) throw new Error('Neispravan tim.');
    const t = ulaz[id];
    if (!t || typeof t !== 'object' || Array.isArray(t)) throw new Error('Neispravne ocene za tim ' + id + '.');
    const sUlaz = t.s == null ? {} : t.s;
    if (typeof sUlaz !== 'object' || Array.isArray(sUlaz)) throw new Error('Neispravne ocene za tim ' + id + '.');
    const kriterijumi = Object.keys(sUlaz);
    if (kriterijumi.length > 12) throw new Error('Previše kriterijuma.');
    const s = {};
    for (const k of kriterijumi) {
      if (!/^[a-z0-9-]{1,30}$/.test(k)) throw new Error('Neispravan kriterijum.');
      const v = sUlaz[k];
      if (!Number.isInteger(v) || v < 1 || v > 5) throw new Error('Ocena mora biti ceo broj od 1 do 5.');
      s[k] = v;
    }
    const zapis = { s };
    if (t.b != null && t.b !== '') {
      if (typeof t.b !== 'string') throw new Error('Beleška mora biti tekst.');
      if (t.b.length > 4000) throw new Error('Beleška je preduga.');
      zapis.b = t.b;
    }
    izlaz[id] = zapis;
  }
  return izlaz;
}

function zaglavlja(res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
}

module.exports = { kljuceviZirija, isto, citaj, pisi, brisi, telo, ocistiOcene, zaglavlja };
