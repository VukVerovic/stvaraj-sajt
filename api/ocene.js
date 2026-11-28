/* Ocene jednog člana žirija.
   GET /api/ocene?k=<ključ>  -> { ime, ocene, zakljucano, azurirano } (azurirano je null ako na serveru još nema ničega)
   PUT /api/ocene?k=<ključ>  telo { ocene, zakljucano } -> upisuje; 409 ako je na serveru već zaključano */
const { kljuceviZirija, citaj, pisi, telo, ocistiOcene, zaglavlja } = require('./_lib/zajednicko');

module.exports = async function (req, res) {
  zaglavlja(res);
  try {
    const ziri = kljuceviZirija();
    if (!ziri) return res.status(500).json({ greska: 'JURY_KEYS nije podešen na serveru.' });

    const k = typeof req.query.k === 'string' ? req.query.k : '';
    if (!k || !Object.prototype.hasOwnProperty.call(ziri, k)) return res.status(403).json({ greska: 'Nepoznat ključ.' });
    const ime = String(ziri[k]);

    if (req.method === 'GET') {
      const z = await citaj(k);
      if (!z) return res.status(200).json({ ime, ocene: {}, zakljucano: false, azurirano: null });
      return res.status(200).json({ ime, ocene: z.ocene || {}, zakljucano: !!z.zakljucano, azurirano: z.azurirano || null });
    }

    if (req.method === 'PUT') {
      const p = telo(req);
      if (p.greska) return res.status(p.status).json({ greska: p.greska });
      let ocene;
      try {
        ocene = ocistiOcene(p.t.ocene);
      } catch (e) {
        return res.status(400).json({ greska: e.message });
      }
      const staro = await citaj(k);
      if (staro && staro.zakljucano) {
        return res.status(409).json({ greska: 'Ocene su zaključane.', ime, ocene: staro.ocene || {}, zakljucano: true, azurirano: staro.azurirano || null });
      }
      const zapis = { ime, ocene, zakljucano: p.t.zakljucano === true, azurirano: new Date().toISOString() };
      await pisi(k, zapis);
      return res.status(200).json(zapis);
    }

    res.setHeader('Allow', 'GET, PUT');
    return res.status(405).json({ greska: 'Metod nije podržan.' });
  } catch (e) {
    console.error('api/ocene', e);
    return res.status(500).json({ greska: 'Greška na serveru.' });
  }
};
