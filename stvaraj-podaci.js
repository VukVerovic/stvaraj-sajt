/* STVARAJ: zajednicki podaci za /stvaraj/mentori i /stvaraj/ziri.
   Kontakti ucesnika (mejl, telefon) namerno NISU ovde: stranice su na javnom linku.
   status: "potvrdjeno", "ceka" (ceka potvrdu dolaska) ili "nije-dosao" (nije dosao na hakaton). */
window.STVARAJ = {
  azurirano: "24. novembar 2026",
  dokument: "https://docs.google.com/document/d/1_i7nGyfqfZ10WY12mPibYMHXcUH_lQ86Mpka-HLcEWw",

  kriterijumi: [
    { id: "problem", naziv: "Problem i dokaz", tezina: 30,
      pitanje: "Koji problem, čiji je i koliko košta? Kako znaju da je stvaran: razgovori, brojevi? Promena pristupa posle razgovora sa korisnicima je plus, ne minus.",
      skala: ["Generičan problem, bez dokaza", "Jasan problem, dokaz iz druge ruke", "Konkretan problem sa brojem, potvrđen razgovorima"] },
    { id: "demo", naziv: "MVP", tezina: 20,
      pitanje: "Šta je napravljeno za dva dana i koliko fali da neko stvarno može da ga koristi? Demo uživo i snimak dema vrede isto.",
      skala: ["Malo napravljeno, daleko od upotrebe", "Glavni tok postoji, fali dosta do prvog korisnika", "Radi i blizu je toga da ga neko stvarno koristi"] },
    { id: "biznis", naziv: "Biznis i prvi kupci", tezina: 20,
      pitanje: "Ko plaća i koliko? Kako dolaze do prvih 10 kupaca? Zašto bi neko izabrao njih, a ne alternativu (uključujući Excel i \u201enemoj ništa\u201c)?",
      skala: ["Nije jasno ko plaća ni kako do kupaca", "Ima ko plaća, kanal nije proveren", "Platilac, cena i prvi kupci se slažu"] },
    { id: "tim", naziv: "Tim", tezina: 15,
      pitanje: "Da li su pravi ljudi za ovaj problem i kako su odradili vikend? Ne biografije. Solo učesnik se ocenjuje isto, kao osoba.",
      skala: ["Bez veze sa problemom, slab vikend", "Solidni, bez posebne prednosti", "Prava veza sa problemom i odličan vikend"] },
    { id: "prezentacija", naziv: "Pitch", tezina: 15,
      pitanje: "Jasna priča, u vremenu, dobri odgovori na pitanja žirija.",
      skala: ["Nejasno ili probijeno vreme", "Uredu", "Jasno i ubedljivo"] }
  ],

  /* Redosled pitchova u nedelju (29. 11.), objava u 17:15. Bez pauze između timova.
     Andrej Bantulić otkazao pitch (29. 11. 16:43), izbačen iz redosleda.
     Žiri i rezultati numerišu timove po ovom redosledu. */
  redosled: ["hallucination", "bg-pacers", "sova", "clyvio", "nucipal", "devojke",
             "pavlovic", "shortlist", "borojevic", "disruptor", "databaes", "edit", "fonizz"],
  pauzaPosle: 0,

  ziri: ["Zorana Branković", "Nemanja Đorđević", "Igor Ilić", "Marko Carević", "Jovan Milićević", "Bojan Jović", "Predrag Nikolić"],

  mentori: {
    "sava-pavlovic": { ime: "Sava Pavlović", uloga: "CEO, Farmit", oblast: "Biznis" },
    "vuk-verovic": { ime: "Vuk Verović", uloga: "Software Engineer, Valyrion", oblast: "Tehnika" },
    "sara-oluic": { ime: "Sara Oluić", uloga: "South Central Ventures", oblast: "Biznis i pitch" },
    "balsa-popovic": { ime: "Balša Popović", uloga: "Engineering Lead, Valyrion", oblast: "Tehnika" },
    "srdjan-radosavljevic": { ime: "Srđan Radosavljević", uloga: "COO/CFO, Smartsy", oblast: "Biznis i prodaja" },
    "bogdan-bakarec": { ime: "Bogdan Bakarec", uloga: "Senior Software Engineer, Tenderly", oblast: "Tehnika" },
    "svetislav-gajic": { ime: "Svetislav Gajić", uloga: "Head of Product, Valyrion", oblast: "Proizvod" },
    "srdjan-colak": { ime: "Srđan Čolak", uloga: "Fractional Product Leader, Waypoint", oblast: "Proizvod" },
    "milan-pajovic": { ime: "Milan Pajović", uloga: "Ex-founder, Bizzllet", oblast: "Tehnika" },
    "aleksandar-ilic": { ime: "Aleksandar Ilić", uloga: "Product Lead, Goodnotes", oblast: "Proizvod" },
    "milos-milunovic": { ime: "Miloš Milunović", uloga: "Senior Applied Scientist, Microsoft", oblast: "Tehnika" },
    "lazar-lekic": { ime: "Lazar Lekić", uloga: "Founder, Casper Agents", oblast: "Biznis" },
    "danilo-vranes": { ime: "Danilo Vraneš", uloga: "ML Engineer, Valyrion", oblast: "Tehnika" },
    "aleksa-grujovic": { ime: "Aleksa Grujović", uloga: "Casper Agents", oblast: "Biznis" },
    "darko-pavlovic": { ime: "Darko Pavlović", uloga: "Product Director, CrazyGames", oblast: "Proizvod" }
  },

  grupe: [
    { br: 1, mentori: ["sava-pavlovic", "vuk-verovic"], timovi: ["disruptor", "sova"],
      napomena: "Oba tima su iz istog sveta: veleprodaja i distributeri. Disruptor nema programera i gradi u Lovable-u. Sovi treba distributer i njegovi podaci, a Disruptor ga ima u porodici (veleprodaja na Pantheon-u), pa ih upoznajte odmah." },
    { br: 2, mentori: ["sara-oluic", "balsa-popovic"], timovi: ["databaes", "clyvio", "edit"],
      napomena: "Databaes su jaki programeri sa hobi problemom, Clyvio i EDIT dolaze iz sveta društvenih mreža i vide problem svake nedelje u svom poslu. Kod sva tri je glavni posao isti: suziti ugao i odgovoriti ko plaća." },
    { br: 3, mentori: ["srdjan-radosavljevic", "bogdan-bakarec", "svetislav-gajic"], timovi: ["c00kies", "devojke"],
      napomena: "Srđan stiže u subotu u 16h, pa Svetislav pokriva početak. Oba tima čine iskusni programeri koji mogu sami da grade." },
    { br: 4, mentori: ["srdjan-colak", "milan-pajovic"], timovi: ["shortlist", "trajkovic"],
      napomena: "Oboje prave alate za prodaju. ShortList su srednjoškolci, Dušan ne programira, pa mu treba praktična pomoć oko dema." },
    { br: 5, mentori: ["aleksandar-ilic", "milos-milunovic"], timovi: ["fonizz", "bg-pacers"],
      napomena: "AI verifikacija i edukacija. Oba tima imaju dobre graditelje i široke, prepune probleme, pa je glavni posao sužavanje." },
    { br: 6, mentori: ["lazar-lekic", "danilo-vranes"], timovi: ["hallucination", "nucipal"],
      napomena: "AI za firme koje nemaju svog stručnjaka (za procese i za bezbednost koda). Oba tima su iskusni programeri, najviše im treba pomoć oko problema i tržišta. Nucipal se preklapa sa fonizz-om iz grupe 5." },
    { br: 7, mentori: ["aleksa-grujovic", "darko-pavlovic"], timovi: ["bantulic", "pavlovic", "borojevic"],
      napomena: "Dva pojedinca i Dušan Pavlović, koji je od 26. nov tim od troje. Svi programiraju. Treba im pomoć oko proizvoda i priče, a za tehniku su na poziv Balša, Milan i Bogdan." }
  ],

  timovi: {
    "hallucination": { naziv: "Hallucination Station", grupa: 6, status: "potvrdjeno",
      kratko: "Alat koji mapira kako mala firma stvarno radi i pokazuje šta vredi automatizovati.",
      clanovi: [
        ["Nikola Vuksanović", "lider; full-stack product inženjer, frilenser, poslednje na AI video platformi"],
        ["Ivana Bandu", "ušla umesto Vladimira Dabića (26. nov)"]],
      problem: "Mala firma koja hoće da uvede softver ili AI prvo mora da sazna kako se posao zaista radi, a to nigde nije zapisano. Nikola je kao konsultant za firmu sportske opreme nedeljama ručno mapirao procese: oko 20 faktura dnevno olovkom protiv dostavnice, cene računate ručno, opis proizvoda pisan posebno za svaki sajt. Danas firma ili plati konsultanta nedeljama ili to preskoči.",
      pazite: ["Lako sklizne u konsalting. MVP mora da bude alat (na primer AI intervjuer koji mapira procese firme), ne usluga.", "Neka ga testiraju sa firmom sportske opreme sa kojom su već radili."] },
    "nucipal": { naziv: "Nucipal", grupa: 6, status: "potvrdjeno",
      kratko: "AI pregled bezbednosti koda za timove koji nemaju security inženjera.",
      clanovi: [
        ["Igor Đurić", "lider; inženjer u Swiss Marketplace Group"],
        ["Milan Došlić", "softverski inženjer u Tenderly-ju"]],
      problem: "Firma nema security tim, pa bezbednost koda nose fullstack inženjeri bez obuke: troši se vreme za proizvod, a ranjivosti promaknu. Bug bounty hakeri nemaju pristup kodu. Igor je AI-jem prošao oko četvrtinu koda, našao nekoliko kritičnih bagova i procenjuje da je firmi uštedeo oko 10.000 EUR na bounty-jima.",
      pazite: ["Prepun prostor (Snyk, Semgrep, AI code review). Treba im oštar ugao i jasan prvi korisnik.", "Imaju pravi broj iz prakse, neka ga stave u centar priče."] },
    "clyvio": { naziv: "Clyvio", grupa: 2, status: "potvrdjeno",
      kratko: "Sadržaj za društvene mreže za male biznise koji ne mogu da plate agenciju.",
      clanovi: [
        ["Vukan Janković", "lider; RAF 4. godina, radi u agenciji"],
        ["Jovan Pavlović", "RAF, završna godina"]],
      problem: "Mali biznisi (saloni, treneri, edukatori, lokalni brendovi) znaju da im treba redovan Instagram i TikTok sadržaj, ali agencija košta 1.000+ EUR mesečno. Rade sami uveče, ne znaju šta da snimaju ni kako da napišu hook, gube 20+ sati i odustanu posle par nedelja. Njihova agencija od 10 takvih upita odbije 8 zbog budžeta.",
      pazite: ["AI alati za sadržaj su prepuni. Nađite jedan uzak segment (na primer salone) i nedeljni ritual koji alat preuzima.", "Ako Clyvio već postoji kao proizvod, neka to prijave kao prethodni rad."] },
    "fonizz": { naziv: "fonizz", grupa: 5, status: "potvrdjeno",
      kratko: "Brza provera da li je ono što je AI napisao zaista tačno.",
      clanovi: [
        ["Isidora Popović", "liderka; ETF, frilens, startapi, marketing i programiranje"],
        ["Miloš Marinković", "MATF; proizvod i razvoj"],
        ["Đorđe Marković", "PMF Kosovska Mitrovica; full-stack i AI inženjer, vodi studio GrowthQ Lab"]],
      problem: "Od AI-ja dobiju kod ili tekst koji izgleda tačno, a nemaju brz način da to provere. Ili proveravaju ručno i gube vreme koje je AI trebalo da uštedi, ili preskoče proveru pa kasnije debaguju. Pozivaju se na Stack Overflow anketu iz 2026: skoro polovina developera veruje AI-ju samo kad lako može da proveri izlaz.",
      pazite: ["Široko i prepuno (code review, evals). Treba jedan uzak korisnik i jedna provera koju alat radi najbolje.", "Nemaju svoj broj. Neka ga nađu tokom vikenda, kroz istraživanje i brainstorming sa vama."] },
    "edit": { naziv: "EDIT", grupa: 2, status: "potvrdjeno",
      kratko: "Praćenje paketa objava i naplate za frilensere i male agencije za društvene mreže.",
      clanovi: [
        ["Jovan Ilić", "lider; BAPUSS; vodi društvene mreže za klijente"],
        ["Ognjen Stošić", "BAPUSS"]],
      problem: "Jovan vodi društvene mreže za više klijenata sa mesečnim paketima objava. Za svakog mora da zna koliko je objava urađeno, koliko još duguje i da li je paket plaćen, a to je proveravao na tri mesta: dogovor u porukama, urađene objave u svojoj evidenciji, uplate na računu. Ako nešto promakne, radi za klijenta koji nije platio prethodni paket. Danas to vodi u svojoj tabeli.",
      pazite: ["Njegov nedeljni problem sa jasnim gubitkom novca (rad bez naplate). Nemaju programera, grade sa AI alatima (Lovable).", "Postoje opšti alati (Notion, softver za agencije) i mali je iznos po korisniku: pitajte ko bi platio i koliko.", "Ušli su naknadno, umesto tima koji je odustao."] },
    "bg-pacers": { naziv: "BG PACERS", grupa: 5, status: "potvrdjeno",
      kratko: "Priprema za prijemni ispit na fakultetu.",
      clanovi: [
        ["Filip Nikolić", "lider; Seeze AI"],
        ["Mihajlo Đurović", "ETF master; Seeze AI"],
        ["Lazar Đukić", "ETF master; Seeze AI"]],
      problem: "Premalo je zvaničnih materijala za pripremu prijemnog ispita, pa novac ide na privatne časove koji ne rešavaju problem.",
      pazite: ["Problem je opisan u dve rečenice, B2C je i sezonski, a konkurencija su pripreme i tutori. Neka do podneva istraže ko plaća (maturanti, roditelji, škole), a ako mogu, neka pozovu nekog ko se sprema za prijemni.", "Jak tehnički tim, MVP im neće biti problem."] },
    "c00kies": { naziv: "C00kies", grupa: 3, status: "nije-dosao",
      kratko: "Brže zaustavljanje već poznatog štetnog sadržaja na malim platformama.",
      clanovi: [
        ["Aleksandar Veljković", "lider; ETF, 2. godina"],
        ["Nemanja Vlatković", "ETF; aeronautika i simulacioni softver"],
        ["Aleksei Akhundov", "Databricks Beograd; AI i ML"]],
      problem: "Štetan sadržaj, posebno onaj koji ugrožava decu, kopira se i ponovo postavlja po platformama. Moderacija se oslanja na prijave i ručni pregled, a reaguje tek kad je sadržaj već vani. Najteže je malim platformama bez resursa.",
      pazite: ["Osetljiva tema: nikako ne raditi sa pravim štetnim materijalom, samo sa bezbednim, sintetičkim primerima.", "Hash-matching alati već postoje. Pitajte šta je njihov ugao i ko je prvi korisnik (male platforme, forumi?).", "Dogovoreno prisustvo: u subotu su tu prvi deo dana, u nedelju od 15h. Najvažnije sa njima uradite u subotu pre podne."] },
    "sova": { naziv: "Sova", grupa: 1, status: "potvrdjeno",
      kratko: "Distributeri daju veće popuste nego što moraju; analiza ERP podataka to pokazuje.",
      clanovi: [
        ["Sonja Simović", "liderka; MATF master, primenjena matematika; data analyst u revenue timu KupujemProdajem"],
        ["Slaven Milić", "MATF 4. godina, statistika i aktuarska matematika"]],
      problem: "Distributeri svaki dan daju popuste poslovnim kupcima po osećaju prodavca i ranijim dogovorima, bez uvida u stvarni efekat na profit. Neki kupci dobiju veći popust nego što treba da bi ostali, i firma gubi maržu. Ideja: iz postojećih ERP podataka označiti preterane popuste, uporediti slične kupce i proceniti koliko marže može da se vrati.",
      pazite: ["Više je analitička ideja nego problem iz njihovog okruženja. Pitajte koji distributer im daje podatke za test tokom vikenda.", "U istoj grupi je Disruptor, koji ima veleprodaju na Pantheon-u u porodici: to im je prvi izvor podataka."] },
    "shortlist": { naziv: "ShortList", grupa: 4, status: "potvrdjeno",
      kratko: "Pronalaženje pravih potencijalnih klijenata za B2B agencije i prodaju.",
      clanovi: [
        ["Dušan Vasić", "lider; Računarska gimnazija"],
        ["Sergej Radomirović", "Računarska gimnazija; programira, igra šah"]],
      problem: "B2B agencije i prodajni timovi satima ručno traže firme kojima bi prodali, po LinkedIn-u, registrima i sajtovima, i završe sa zastarelim ili nebitnim kontaktima, bez znanja kojoj firmi njihova usluga baš sad treba.",
      pazite: ["Prepuno (Apollo, Clay, Lusha). Nađite uzak segment i signal da firmi usluga treba sada.", "Srednjoškolci su (2009. godište): subota traje do 23h, vodite računa o tome."] },
    "databaes": { naziv: "Databaes", grupa: 2, status: "potvrdjeno",
      kratko: "Dnevnik posmatranja i snimaka za astronome amatere.",
      clanovi: [
        ["Milica Bjelovuk", "liderka; ETF softversko inženjerstvo"],
        ["Nikola Basara", "ETF, diplomirao; AI, embedded, sajber bezbednost, Blender"],
        ["Gordan Đorđević", "ETF; AI, računarska grafika, sajber bezbednost"]],
      problem: "Astronomi amateri i astrofotografi vode sesije po tabelama, beleškama i razbacanim folderima slika, pa ne vide lako šta su snimili, kojom opremom i u kojim uslovima. Ideja je iz njihovog posmatranja neba. Zajedno imaju iskustvo sa hakatona.",
      pazite: ["Mala hobi niša, a nije jasno ko plaća. Pitajte: klubovi, prodavci opreme, opservatorije?", "Sami su korisnici, pa im intervjui ne bi trebalo da budu problem."] },
    "disruptor": { naziv: "Disruptor", grupa: 1, status: "potvrdjeno",
      kratko: "Naručivanje za veleprodajne kupce nad Pantheon-om, bez telefona i ručnih ponuda.",
      clanovi: [
        ["Nikola Luković", "lider; FEFA, 1. godina"],
        ["Mateja Rafailović", "FEFA, 1. godina"],
        ["Andrej Đurić", "FEFA, 1. godina"]],
      problem: "U očevoj firmi veleprodajni kupci su morali da zovu za tačne cene i porudžbine. Svaki kupac ima svoje uslove, cene su u Pantheon-u, pa je neko ručno proveravao i slao ponude. Liste krojenja su se diktirale i ručno kucale. Firma sada ima B2B portal, ali su pozivi, čekanje i ručne ponude bili bol pre toga.",
      pazite: ["Nema programera u timu: grade u Lovable-u i treba im praktična pomoć.", "Očeva firma je problem već rešila, pa je to odličan intervju: koliko je portal koštao i šta još boli."] },
    "devojke": { naziv: "DEVojke", grupa: 3, status: "potvrdjeno",
      kratko: "Elektronski zahtev za službeni put umesto papira.",
      clanovi: [
        ["Tamara Lukić", "liderka; AIK Banka"],
        ["Jana Ninić", "AIK Banka; ETF softversko inženjerstvo"]],
      problem: "Zahtev za službeni put danas ide na papiru. Ideja je jedan elektronski zahtev koji povezuje sve službe u odobravanju, sa bržom obradom i praćenjem statusa.",
      pazite: ["Napisano je kao rešenje, bez brojeva. Pitajte koliko jedan zahtev danas košta u vremenu i da li bi druge firme platile, a ne samo njihova.", "Interni workflow alati su generični, pa im treba ugao."] },
    "bantulic": { naziv: "Andrej Bantulić", solo: true, grupa: 7, status: "nije-dosao",
      kratko: "Prevod u realnom vremenu za događaje, umesto skupih simultanih prevodilaca.",
      clanovi: [["Andrej Bantulić", "ETF master, frilenser, programer"]],
      problem: "Simultani prevod za događaje košta do 2.000 EUR po jeziku. Andrej je razgovarao sa 30+ organizatora dok pravi proizvod za prevod u realnom vremenu (Vavilon).",
      pazite: ["Proizvod već postoji: neka prijavi šta je bilo pre vikenda i pokaže šta je novo.", "Najjači solo po uvidu u tržište."] },
    "pavlovic": { naziv: "Vodokaz", grupa: 7, status: "potvrdjeno",
      kratko: "Procena dubine vode za bušenje bunara iz podataka umesto napamet.",
      clanovi: [
        ["Dušan Pavlović", "lider; data science u Švajcarskoj, prelazi na AI master u Austriji; iz Kragujevca"],
        ["Vukoje Živković", "PMF Kragujevac, softversko inženjerstvo, 3. godina; aplikacije, sajtovi, prototipovi i dizajn"],
        ["Uroš Marković", "PMF Kragujevac, softversko inženjerstvo; full-stack (C#/.NET, Angular, React), praksa u Inovatec-u, AI i LLM API-ji"]],
      problem: "Očeva firma za bušenje bunara pogađa dubinu vode po starim papirnim beleškama i rašljama. Promašaj košta oko 3.000 EUR po bunaru.",
      pazite: ["Dobar B2B problem iznutra, sa brojem. Pitajte koje podatke stvarno imaju (beleške, geološke karte) i šta MVP za vikend može da dokaže.", "Prijavio se sam, pa doveo dvojicu programera sa PMF-a Kragujevac. Ideja je njegova: neka on vodi problem, a oni grade."] },
    "trajkovic": { naziv: "Dušan Trajković", solo: true, grupa: 4, status: "nije-dosao",
      kratko: "Prodajni razgovori sa svih kanala na jednom mestu, bez ručnog CRM-a.",
      clanovi: [["Dušan Trajković", "VIŠER; prodaja i proizvod; osnivač Telebux-a"]],
      problem: "Prodajni razgovori su razbacani po mejlu, LinkedIn-u i Telegramu, a ručno vođenje CRM-a pojede pola dana prodavca.",
      pazite: ["Jedini solo koji ne programira, pa mu treba tehnička pomoć.", "Telebux već postoji: neka prijavi prethodni rad i pokaže šta je novo."] },
    "borojevic": { naziv: "Marko Borojević", solo: true, grupa: 7, status: "potvrdjeno",
      kratko: "Objave za novinare po šablonu, bez deljenja lozinki naloga.",
      clanovi: [["Marko Borojević", "RAF 1. godina, radi kao programer"]],
      problem: "Napravio je aplikaciju koja popunjava šablone za objave i objavljuje ih za novinare, bez deljenja lozinki naloga. Koristi je 20 ljudi u jednoj medijskoj kući.",
      pazite: ["Postojeći proizvod sa korisnicima: neka prijavi prethodni rad i jasno kaže šta gradi za vikend."] }
  }
};
