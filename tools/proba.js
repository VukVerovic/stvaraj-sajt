#!/usr/bin/env node
/* Proba na živom sajtu posle deploy-a:   node tools/proba.js
   Koristi probni nalog "Proba" i ADMIN_KEY iz .ziri-kljucevi.json. Ocene pravih članova žirija ne dira.
   Proverava: ključeve, upis pa odmah čitanje, proveru ocena 1 do 5, zaključavanje (409), rezultate,
   otključavanje i da stare adrese sajta i dalje rade. Na kraju briše probne ocene. */
const fs = require('fs');
const path = require('path');

const KOREN = path.join(__dirname, '..');
const SAJT = (process.env.STVARAJ_SAJT || 'https://buildsessions.seeup.net').replace(/\/$/, '');
const k = JSON.parse(fs.readFileSync(path.join(KOREN, '.ziri-kljucevi.json'), 'utf8'));
const PROBA = Object.keys(k.JURY_KEYS).filter(function (x) { return k.JURY_KEYS[x] === 'Proba'; })[0];
const OCENE = SAJT + '/api/ocene?k=';
const REZ = SAJT + '/api/rezultati?admin=';

let palo = 0, bilo500 = false;
function proveri(naziv, uslov, detalj) {
  if (uslov) console.log('  ok   ' + naziv);
  else { palo++; console.log('  PAD  ' + naziv + (detalj ? '  ->  ' + detalj : '')); }
}
async function zahtev(url, opcije) {
  const r = await fetch(url, Object.assign({ redirect: 'manual' }, opcije || {}));
  let d = null;
  try { d = await r.json(); } catch (e) { /* nije JSON */ }
  if (r.status === 500) bilo500 = true;
  return { st: r.status, d: d };
}
function put(telo) {
  return zahtev(OCENE + PROBA, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(telo) });
}
function admin(telo) {
  return zahtev(REZ + k.ADMIN_KEY, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(telo) });
}
function pauza(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

(async function () {
  console.log('Sajt: ' + SAJT + '\n');

  // sačekaj da deploy sa /api funkcijama i novim env promenljivama bude živ (najviše 4 minuta)
  let spremno = false, poslednje = '';
  for (let i = 0; i < 48 && !spremno; i++) {
    try {
      const r = await zahtev(OCENE + 'nema-takvog-kljuca');
      poslednje = r.st + ' ' + JSON.stringify(r.d);
      spremno = r.st === 403;
    } catch (e) { poslednje = String(e.message); }
    if (!spremno) { if (i === 0) process.stdout.write('Čekam deploy'); process.stdout.write('.'); await pauza(5000); }
  }
  console.log('');
  if (!spremno) {
    console.log('API se ne javlja kako treba posle 4 minuta. Poslednji odgovor: ' + poslednje);
    console.log('404 = deploy još nije gotov ili nije prošao. 500 = fali JURY_KEYS (env važi tek od deploy-a posle upisa).');
    process.exit(1);
  }

  let r;
  console.log('Ključevi');
  r = await zahtev(OCENE + 'nema-takvog-kljuca'); proveri('nepoznat ključ žirija dobija 403', r.st === 403, r.st);
  r = await zahtev(REZ + 'pogresan'); proveri('pogrešan admin ključ dobija 403', r.st === 403, r.st);

  console.log('Upis pa odmah čitanje');
  r = await admin({ akcija: 'obrisi', ime: 'Proba' }); proveri('brisanje probnih ocena', r.st === 200, r.st + ' ' + JSON.stringify(r.d));
  r = await zahtev(OCENE + PROBA); proveri('prazno pre prvog upisa', r.st === 200 && r.d.ime === 'Proba' && r.d.azurirano === null, r.st + ' ' + JSON.stringify(r.d));
  for (let v = 1; v <= 5; v++) {
    const ocene = { disruptor: { s: { problem: v, demo: 6 - v }, b: 'proba ' + v } };
    r = await put({ ocene: ocene, zakljucano: false });
    const upis = r.st === 200;
    r = await zahtev(OCENE + PROBA);
    proveri('upis ' + v + ' pa čitanje vraća novu verziju', upis && r.st === 200 && JSON.stringify(r.d.ocene) === JSON.stringify(ocene), r.st + ' ' + JSON.stringify(r.d));
  }

  console.log('Provera unosa');
  r = await put({ ocene: { disruptor: { s: { problem: 6 } } } }); proveri('ocena 6 se odbija (400)', r.st === 400, r.st);
  r = await put({ ocene: { disruptor: { s: { problem: 2.5 } } } }); proveri('ocena 2,5 se odbija (400)', r.st === 400, r.st);
  r = await put({ ocene: 'tekst' }); proveri('ocene koje nisu objekat se odbijaju (400)', r.st === 400, r.st);
  r = await put({ ocene: { disruptor: { s: {}, b: 'x'.repeat(60000) } } }); proveri('telo veće od 50 KB se odbija (413)', r.st === 413, r.st);
  r = await zahtev(OCENE + PROBA, { method: 'DELETE' }); proveri('nepodržan metod dobija 405', r.st === 405, r.st);

  console.log('Rezultati');
  r = await zahtev(REZ + k.ADMIN_KEY);
  const p = r.st === 200 && r.d.ziri.filter(function (z) { return z.ime === 'Proba'; })[0];
  proveri('rezultati vraćaju sve članove žirija', r.st === 200 && r.d.ziri.length === Object.keys(k.JURY_KEYS).length, r.st);
  proveri('probne ocene se vide u rezultatima', !!p && p.ocene.disruptor && p.ocene.disruptor.s.problem === 5, JSON.stringify(p));

  console.log('Zaključavanje');
  r = await put({ ocene: { disruptor: { s: { problem: 3 } } }, zakljucano: true }); proveri('zaključavanje prolazi', r.st === 200 && r.d.zakljucano === true, r.st);
  r = await put({ ocene: { disruptor: { s: { problem: 1 } } }, zakljucano: false }); proveri('izmena posle zaključavanja dobija 409', r.st === 409 && r.d.ocene.disruptor.s.problem === 3, r.st + ' ' + JSON.stringify(r.d));
  r = await admin({ akcija: 'otkljucaj', ime: 'Proba' }); proveri('organizator otključava', r.st === 200, r.st);
  r = await put({ ocene: { disruptor: { s: { problem: 1 } } }, zakljucano: false }); proveri('posle otključavanja izmena prolazi', r.st === 200, r.st);

  console.log('Stare adrese');
  r = await zahtev(SAJT + '/'); proveri('/ preusmerava na /stvaraj', r.st === 307 || r.st === 302, r.st);
  for (const put_ of ['/stvaraj', '/stvaraj/ziri', '/stvaraj/mentori', '/stvaraj/ucesnici', '/stvaraj/rezultati']) {
    const o = await fetch(SAJT + put_); proveri(put_ + ' vraća 200', o.status === 200, o.status);
  }

  console.log('Čišćenje');
  r = await admin({ akcija: 'obrisi', ime: 'Proba' });
  const posle = await zahtev(OCENE + PROBA);
  proveri('probne ocene su obrisane', r.st === 200 && posle.st === 200 && posle.d.azurirano === null, JSON.stringify(posle.d));

  if (bilo500) console.log('\nAPI je vraćao 500. Pogledaj Vercel, projekat stvaraj-sajt, Logs. Najčešći uzrok: Blob store nije povezan sa projektom ili funkcija nema token.\nU Vercelu: Storage, stvaraj-ocene, Projects: poveži projekat i uključi read-write token env var, pa Redeploy i ponovo node tools/proba.js');
  console.log(palo ? '\n' + palo + ' provera nije prošlo. Ne šalji linkove žiriju dok se ovo ne reši.' : '\nSve je prošlo.');
  process.exit(palo ? 1 : 0);
})().catch(function (e) {
  console.log('\nProba je prekinuta: ' + (e && e.message));
  process.exit(1);
});
