/* Sve ocene svih članova žirija, za organizatora.
   GET  /api/rezultati?admin=<ADMIN_KEY> -> { sada, ziri: [{ ime, ocene, zakljucano, azurirano }] }
   POST /api/rezultati?admin=<ADMIN_KEY> telo { akcija: "otkljucaj" | "obrisi", ime }
        otkljucaj: skida zaključavanje (ocene ostaju); obrisi: briše zapis tog člana (za probne ocene) */
const { kljuceviZirija, isto, citaj, pisi, brisi, telo, zaglavlja } = require('./_lib/zajednicko');

module.exports = async function (req, res) {
  zaglavlja(res);
  try {
    const adminKljuc = process.env.ADMIN_KEY;
    const ziri = kljuceviZirija();
    if (!adminKljuc || !ziri) return res.status(500).json({ greska: 'ADMIN_KEY ili JURY_KEYS nije podešen na serveru.' });

    const admin = typeof req.query.admin === 'string' ? req.query.admin : '';
    if (!admin || !isto(admin, adminKljuc)) return res.status(403).json({ greska: 'Nepoznat ključ.' });

    const kljucevi = Object.keys(ziri);

    if (req.method === 'GET') {
      const zapisi = await Promise.all(kljucevi.map(function (k) { return citaj(k); }));
      return res.status(200).json({
        sada: new Date().toISOString(),
        ziri: kljucevi.map(function (k, i) {
          const z = zapisi[i];
          return { ime: String(ziri[k]), ocene: (z && z.ocene) || {}, zakljucano: !!(z && z.zakljucano), azurirano: (z && z.azurirano) || null };
        })
      });
    }

    if (req.method === 'POST') {
      const p = telo(req);
      if (p.greska) return res.status(p.status).json({ greska: p.greska });
      const k = kljucevi.filter(function (x) { return String(ziri[x]) === p.t.ime; })[0];
      if (!k) return res.status(404).json({ greska: 'Nema tog člana žirija.' });
      if (p.t.akcija === 'otkljucaj') {
        const z = await citaj(k);
        if (z) await pisi(k, { ime: String(ziri[k]), ocene: z.ocene || {}, zakljucano: false, azurirano: new Date().toISOString() });
        return res.status(200).json({ ok: true });
      }
      if (p.t.akcija === 'obrisi') {
        await brisi(k);
        return res.status(200).json({ ok: true });
      }
      return res.status(400).json({ greska: 'Nepoznata akcija.' });
    }

    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ greska: 'Metod nije podržan.' });
  } catch (e) {
    console.error('api/rezultati', e);
    return res.status(500).json({ greska: 'Greška na serveru.' });
  }
};
