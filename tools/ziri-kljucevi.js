#!/usr/bin/env node
/* Tajni ključevi za žiri: pravi ih, upisuje u Vercel i ispisuje linkove.

   Pokretanje (iz korena repoa):   node tools/ziri-kljucevi.js
   Samo ispis linkova:             node tools/ziri-kljucevi.js --samo-linkovi

   Šta radi:
   1. Pravi Blob store "stvaraj-ocene" (privatan) i povezuje ga sa projektom. Ako već postoji, preskače.
   2. Pravi JURY_KEYS (po jedan ključ za svakog člana žirija iz stvaraj-podaci.js, plus probni nalog "Proba")
      i ADMIN_KEY, i upisuje ih u Vercel env (production, preview, development).
   3. Ispisuje lične linkove za žiri i link za rezultate.

   Ključevi se čuvaju samo u .ziri-kljucevi.json (u .gitignore) i u Vercelu. Ne idu u repo.
   Ponovno pokretanje koristi iste ključeve, pa linkovi koji su već poslati ostaju isti. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const { spawnSync } = require('child_process');

const KOREN = path.join(__dirname, '..');
const FAJL = path.join(KOREN, '.ziri-kljucevi.json');
const SAJT = process.env.STVARAJ_SAJT || 'https://buildsessions.seeup.net';
const SCOPE = process.env.VERCEL_SCOPE || 'valyrion';
const SAMO_LINKOVI = process.argv.includes('--samo-linkovi');
const BEZ_STORE = process.argv.includes('--bez-store'); // ako je Blob store već napravljen ručno u Vercelu

function slug(t) {
  return String(t).toLowerCase().replace(/đ/g, 'dj').replace(/[čć]/g, 'c').replace(/š/g, 's').replace(/ž/g, 'z').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
function nasumicno(n) {
  const A = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let s = '';
  for (let i = 0; i < n; i++) s += A[crypto.randomInt(A.length)];
  return s;
}
function vercel(args) {
  const r = spawnSync('npx', ['--yes', 'vercel@latest'].concat(args, ['--scope', SCOPE]), { cwd: KOREN, stdio: 'inherit' });
  return r.status === 0;
}

// članovi žirija iz stvaraj-podaci.js
const pesak = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(KOREN, 'stvaraj-podaci.js'), 'utf8'), pesak);
const ZIRI = pesak.window.STVARAJ.ziri;

// ključevi: postojeći se čuvaju, pravi se samo ono što fali
let k = { JURY_KEYS: {}, ADMIN_KEY: '' };
if (fs.existsSync(FAJL)) {
  k = JSON.parse(fs.readFileSync(FAJL, 'utf8'));
  console.log('Koristim postojeće ključeve iz .ziri-kljucevi.json.');
}
const imena = Object.keys(k.JURY_KEYS).map(function (x) { return k.JURY_KEYS[x]; });
ZIRI.concat(['Proba']).forEach(function (ime) {
  if (imena.indexOf(ime) < 0) k.JURY_KEYS[slug(ime) + '-' + nasumicno(6)] = ime;
});
if (!k.ADMIN_KEY) k.ADMIN_KEY = nasumicno(16);
fs.writeFileSync(FAJL, JSON.stringify(k, null, 2) + '\n', { mode: 0o600 });

const neuspelo = [];
if (!SAMO_LINKOVI) {
  if (!BEZ_STORE) {
    console.log('\n1/2 Blob store\n');
    if (!vercel(['blob', 'create-store', 'stvaraj-ocene', '--access', 'private', '--yes'])) {
      neuspelo.push('Blob store: napravi ga u Vercelu (projekat stvaraj-sajt, Storage, Create, Blob, pristup Private, poveži sa projektom za Production i Preview), pa pokreni: node tools/ziri-kljucevi.js --bez-store');
    }
  }

  console.log('\n2/2 Env promenljive\n');
  [['JURY_KEYS', JSON.stringify(k.JURY_KEYS)], ['ADMIN_KEY', k.ADMIN_KEY]].forEach(function (p) {
    if (!vercel(['env', 'add', p[0], '--environment', 'production,preview', '--value', p[1], '--yes', '--force'])) {
      neuspelo.push(p[0] + ': dodaj ručno u Vercelu (Settings, Environment Variables, Production i Preview). Vrednost je u .ziri-kljucevi.json.');
    }
    // za `vercel dev` lokalno; ako ne uspe, produkciji ne smeta
    vercel(['env', 'add', p[0], '--environment', 'development', '--value', p[1], '--yes', '--force']);
  });
}

console.log('\n================ LINKOVI (ne u repo, samo u DM) ================\n');
Object.keys(k.JURY_KEYS).forEach(function (kljuc) {
  const ime = k.JURY_KEYS[kljuc];
  if (ime === 'Proba') return;
  console.log(ime + ': ' + SAJT + '/stvaraj/ziri?z=' + kljuc);
});
console.log('\nRezultati (organizator): ' + SAJT + '/stvaraj/rezultati?admin=' + k.ADMIN_KEY);
const proba = Object.keys(k.JURY_KEYS).filter(function (x) { return k.JURY_KEYS[x] === 'Proba'; })[0];
console.log('\nProbni nalog (za testiranje, ne ulazi u rang listu): ' + SAJT + '/stvaraj/ziri?z=' + proba);
console.log('\n================================================================\n');

if (neuspelo.length) {
  console.log('OVO NIJE PROŠLO, uradi ručno pre push-a:');
  neuspelo.forEach(function (x) { console.log(' - ' + x); });
  console.log('');
  process.exitCode = 1;
} else if (!SAMO_LINKOVI) {
  console.log('Vercel je podešen. Env važi od sledećeg deploy-a: uradi git push, pa node tools/proba.js');
}
