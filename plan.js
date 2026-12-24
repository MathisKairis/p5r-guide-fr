// Règles du jeu et calcul du rattrapage. Aucun affichage ici : index.html s'en charge.
// Données : aqiu384/megaten-database (disponibilités, points, conditions), recoupées pour les dates limites.
(function (G) {
'use strict';
// [points de base du rang avec les meilleures réponses, points à avoir pour déclencher le rang suivant]
const PTS = {"Pri":{"2":[20,0],"3":[20,15],"4":[25,20],"5":[25,20],"6":[15,20],"7":[45,30],"8":[15,20],"9":[50,55]},"Ems":{"2":[40,0],"3":[30,14],"4":[55,28],"5":[30,15],"6":[50,20],"7":[45,40],"8":[45,22],"9":[35,20]},"Emp":{"2":[25,0],"3":[30,25],"4":[20,15],"5":[30,25],"6":[25,20],"7":[25,26],"8":[15,22],"9":[30,35]},"Hie":{"2":[20,30],"3":[15,40],"4":[25,43],"5":[30,20],"6":[25,20],"7":[10,14],"8":[15,0],"9":[30,40]},"Lov":{"2":[55,35],"3":[30,25],"4":[70,20],"5":[15,35],"6":[30,45],"7":[15,30],"8":[45,67],"9":[15,35]},"Cha":{"2":[25,20],"3":[20,30],"4":[20,20],"5":[30,30],"6":[45,45],"7":[30,45],"8":[40,60],"9":[40,60]},"Jus":{"2":[25,0],"3":[15,23],"4":[45,40],"5":[20,0],"6":[60,55],"7":[25,0],"8":[20,0]},"Her":{"2":[20,0],"3":[30,10],"4":[30,15],"5":[25,26],"6":[20,21],"7":[20,0],"8":[30,30],"9":[30,35]},"For":{"2":[10,0],"3":[0,15],"4":[15,15],"5":[10,15],"6":[20,30],"7":[20,20],"8":[45,46],"9":[20,21]},"Han":{"2":[5,5],"3":[20,15],"4":[15,25],"5":[25,40],"6":[25,40],"7":[25,0],"7.1":[15,0],"8":[20,25],"9":[40,40]},"Dea":{"2":[15,0],"3":[10,11],"4":[20,20],"5":[15,11],"6":[15,11],"7":[15,0],"7.1":[5,0],"8":[35,42],"9":[20,36]},"Tem":{"2":[15,20],"3":[25,37],"4":[20,0],"5":[15,11],"6":[25,37],"7":[25,0],"8":[55,0],"9":[30,0]},"Dev":{"2":[10,0],"3":[10,12],"4":[10,15],"5":[15,25],"6":[20,22],"7":[35,0],"7.1":[5,0],"8":[15,21],"9":[15,38]},"Tow":{"2":[40,0],"3":[10,11],"4":[10,14],"5":[35,20],"6":[25,25],"8":[30,0],"9":[35,30]},"Sta":{"2":[10,0],"3":[15,10],"4":[15,14],"5":[15,14],"6":[15,22],"7":[20,0],"7.1":[5,0],"8":[15,30],"9":[20,30]},"Moo":{},"Sun":{},"Fai":{"2":[15,15],"3":[45,51],"4":[40,20],"5":[65,0],"6":[10,0],"7":[35,55],"8":[60,40],"9":[50,80]},"Cou":{"3":[25,28],"4":[40,42],"5":[35,32],"6":[25,28],"7":[55,60],"8":[70,30],"9":[10,0]}};
// Bonus d'examen : seulement ces confidents
const LYCEE = new Set(['Pri', 'Ems', 'Hie', 'Lov', 'Cha', 'Tem', 'Fai']);
// Cadeau conseillé (3 notes pour ce confident, le moins cher) : ouvre le rang suivant d'un coup
const CADEAU = {
  Pri: ['Motorbike Figure', 4800, 'Akihabara, boutique de figurines'], Ems: ['Watercolor Postcard', 800, 'Kichijoji, papeterie'], Emp: ['Watercolor Postcard', 800, 'Kichijoji, papeterie'],
  Hie: ['Castella', 1500, 'Shibuya, galerie souterraine'], Lov: ['Castella', 1500, 'Shibuya, galerie souterraine'], Cha: ['Katana Keychain', 500, 'Akihabara, boutique de figurines'],
  Jus: ['Luxury Aroma Set', 3800, 'Shibuya, galerie souterraine'], Her: ['Katana Keychain', 500, 'Akihabara, boutique de figurines'], For: ['Star Mirror', 4000, 'Shinjuku, bazar'],
  Han: ['48-Sided 3D Puzzle', 3200, 'Shinjuku, bazar'], Dea: ['Mini Cactus', 1600, 'Shibuya, fleuriste de la galerie souterraine'], Tem: ['Face Beautifier', 9800, 'Akihabara, magasin d\'électronique'],
  Dev: ['Omni-Vitamin', 4500, 'Shibuya, Central Street'], Tow: ['Katana Keychain', 500, 'Akihabara, boutique de figurines'], Sta: ['Book Cover', 3000, 'Shibuya, galerie souterraine'],
  Fai: ['Mini Cactus', 1600, 'Shibuya, fleuriste de la galerie souterraine'], Cou: ['Mini Cactus', 1600, 'Shibuya, fleuriste de la galerie souterraine']
};
// Palais : premier jour jouable, puis chaque étape avec son dernier jour possible. Une étape = un après-midi.
const PALAIS = [
  { id: 'Château', nom: 'Palais du Château (Kamoshida)', debut: '4/18', fin: '5/02', et: [['voie', '4/29'], ['carte', '4/30'], ['coeur', '5/01']] },
  { id: 'Musée', nom: 'Palais du Musée (Madarame)', debut: '5/18', fin: '6/05', et: [['blocage', '5/31'], ['deblocage', '6/01'], ['voie', '6/02'], ['carte', '6/03'], ['coeur', '6/04']] },
  { id: 'Banque', nom: 'Palais de la Banque (Kaneshiro)', debut: '6/21', fin: '7/09', et: [['voie', '7/06'], ['carte', '7/07'], ['coeur', '7/08']] },
  { id: 'Pyramide', nom: 'Palais de la Pyramide (Futaba)', debut: '7/26', fin: '8/21', et: [['voie', '8/19'], ['coeur', '8/20']] },
  { id: 'Spatioport', nom: 'Palais du Spatioport (Okumura)', debut: '9/19', fin: '10/11', et: [['voie', '10/08'], ['carte', '10/09'], ['coeur', '10/10']] },
  { id: 'Casino', nom: 'Palais du Casino (Sae Niijima)', debut: '10/31', fin: '11/18', et: [['blocage', '11/16'], ['voie', '11/17']] },
  { id: 'Paquebot', nom: 'Palais du Paquebot (Shido)', debut: '11/25', fin: '12/18', et: [['voie', '12/16'], ['coeur', '12/17']] },
  { id: 'Laboratoire', nom: 'Palais du Laboratoire (Maruki)', debut: '1/13', fin: '2/03', et: [['blocage', '2/01'], ['voie', '2/02']] }
];
// Requêtes : titre anglais, disponible dès (date), ou après un rang, Palais à avoir fini pour atteindre l'étage, compte pour Mishima
const REQS = [
  ['The Bark and Bite of a Bully', '5/09', null, 'Musée', 1], ["An Elderly's Meaning of Life", '6/05', null, 'Musée', 1], ['One Who Bullies Bullies', null, ['Moo', 3], 'Musée', 1],
  ['If Cats Disappeared from the City', '5/24', null, 'Musée', 1], ['Sadism Is Just a Sign of Love', '6/06', null, 'Musée', 1], ['Part-time Job, Full-time Hell', null, ['Moo', 4], 'Banque', 1],
  ['Bad Medicine', null, ['Dea', 7.1], 'Banque', 0], ["Ending the Boyfriend's Abuse", null, ['For', 0.3], 'Banque', 0], ['Phantom Thieves VS Burglary Ring', '6/18', null, 'Banque', 0],
  ['A Teacher Maid to Suffer', null, ['Tem', 8.1], 'Banque', 0], ['The Lovesick Cyberstalking Girl', '7/10', null, 'Banque', 1], ['Debunking the Psychic!', null, ['For', 7.1], 'Pyramide', 0],
  ['Shady Deal in the Shadows', null, ['Han', 7.1], 'Pyramide', 0], ['Fighting for Truth of Journalism', null, ['Dev', 7.1], 'Pyramide', 0], ["Who's Muscling in Yongen-Jaya?", '8/29', null, 'Pyramide', 1],
  ['Man of Many Faces and Debts', null, ['Moo', 8], 'Pyramide', 1], ["Winners Don't Use Cheats", '9/04', null, 'Pyramide', 0], ['Upstaging the Stage Mother', null, ['Sta', 7.1], 'Pyramide', 0],
  ['The Killer Who Cleans Up Trash', '10/14', null, 'Pyramide', 1], ["Daughter's Just a Meal Ticket", null, ['Her', 7], 'Spatioport', 0], ["A Mother's Aggression", null, ['Tow', 8], 'Spatioport', 0],
  ['Swindling Old Folk is Pretty Low', '11/25', null, 'Spatioport', 1], ['The Head Honcho in Showbiz', '12/05', null, 'Paquebot', 1]
];
// Requêtes à missions annexes (3 services dans une boutique…) : jamais nécessaires, on ne les compte pas dans le plan
const REQ_LONGUES = ['Calling for Justice for Cats', "Who's Been Assaulting People?", "We Aren't Just Your Slaves"];
const CONFS = ['Pri', 'Ems', 'Emp', 'Hie', 'Lov', 'Cha', 'Jus', 'Her', 'For', 'Han', 'Dea', 'Tem', 'Dev', 'Tow', 'Sta', 'Moo', 'Sun', 'Fai', 'Cou'];
const STATS = ['Connaissance', 'Courage', 'Dextérité', 'Gentillesse', 'Charme'];
const PALIER = { Connaissance: [0, 34, 82, 126, 192], Courage: [0, 11, 38, 68, 113], 'Dextérité': [0, 12, 34, 60, 87], Gentillesse: [0, 14, 47, 94, 136], Charme: [0, 6, 52, 92, 132] };
// Dernier jour où une rencontre est encore possible, et rang à avoir atteint
const LIMITE = { Sun: ['11/13', 10], Cou: ['11/17', 9], Jus: ['11/17', 8], Fai: ['12/22', 5] };
const FERIES = new Set(['4/29', '5/03', '5/04', '5/05', '7/18', '9/19', '9/22', '10/10', '11/03', '11/23', '12/23']);
const MOIS = ['4', '5', '6', '7', '8', '9', '10', '11', '12', '1', '2'];
const JS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];

function creer(D) {
  const IX = {}; D.forEach((d, n) => { IX[d.d] = n; });
  const N = D.length, i = k => k === '2/03' ? N : IX[k];
  const jour = D.map((d, n) => {
    const occ = s => d.x.some(x => x.s === (s ? 's' : 'j') && !x.auto && x.k !== 'q' && !/^(Lis tes messages|Nouvelle requête|Bois un Aojiru|Échange|Achète|À partir)/.test(x.t));
    const av = [0, 1].map(s => new Set((d.av[s] || []).filter(a => !a.endsWith('?'))));
    const avq = [0, 1].map(s => new Set((d.av[s] || []).filter(a => a.endsWith('?')).map(a => a.slice(0, -1))));
    const dow = JS.indexOf(d.l.split(' ')[0]), m = +d.d.split('/')[0], q = +d.d.split('/')[1];
    const vac = m === 8 || (m === 7 && q >= 24) || (m === 12 && q >= 24) || (m === 1 && q < 10);
    return { n, d: d.d, dow, m, q, pluie: [(d.r || []).includes('j'), (d.r || []).includes('s')], av, avq, ecole: dow !== 0 && !vac && !FERIES.has(d.d), libre: [0, 1].map(s => d.av[s].length > 0 || occ(s)) };
  });
  // Étapes de chaque confident, lues dans le calendrier
  const ET = {};
  for (const c of CONFS) ET[c] = [];
  D.forEach((d, n) => { for (const x of d.x) if (x.cf && ET[x.cf] && x.rk % 1 !== 0.5 && !ET[x.cf].some(e => e.rk === x.rk)) ET[x.cf].push({ rk: x.rk, auto: !!x.auto, n, s: x.s === 's' ? 1 : 0, ...cond(x) }); });
  for (const c of CONFS) ET[c].sort((a, b) => a.rk - b.rk);
  function cond(x) {
    const o = { st: [], g: [] };
    for (const r of x.req || []) {
      let m;
      if ((m = r.match(/^(\S+) niveau (\d)$/))) o.st.push([m[1], +m[2]]);
      else if ((m = r.match(/^À partir du (\d+)\/(\d+)$/))) o.des = i(+m[2] + '/' + m[1].padStart(2, '0'));
      else if (/^Ne marche pas/.test(r)) o.sec = true;
      else if ((m = r.match(/^Requête terminée : .*\((.*)\)$/))) o.req = m[1];
      else if ((m = r.match(/^(\d+) requêtes? du/))) o.nreq = +m[1];
      else if ((m = r.match(/^Palais (?:du|de la) (\S+) terminé$/))) o.pal = [m[1], 0];
      else if ((m = r.match(/^2 jours après la fin du Palais (?:du|de la) (\S+)$/))) o.pal = [m[1], 2];
    }
    for (const g of x.g || []) { const m = g[1].match(/^(\S+) \+(\d+)$/); if (g[0] === 's' && m) o.g.push([m[1], Math.min(5, +m[2])]); }
    return o;
  }
  // Conditions que le texte du calendrier ne dit pas
  const e = (c, rk) => ET[c].find(o => o.rk === rk);
  e('Hie', 3).cafe = true; e('Sun', 0.1).beef = true; e('Tow', 1).tente = true; e('Jus', 7).casino = true; e('Hie', 8.1).solo = true;
  e('Ems', 1).pal = ['Spatioport', 0]; e('Emp', 1).pal = ['Musée', 0]; e('Dea', 10).s = 0;
  e('Tem', 0.2).gratuit = true;
  const BESOINS = []; for (const c of CONFS) for (const x of ET[c]) for (const [s, k] of x.st) BESOINS.push([c, x.rk, s, k]);
  // Gains de stats qui ne coûtent pas de créneau (questions, mots croisés, train, Aojiru, plante)
  const GR = D.map(d => { const o = {}; for (const x of d.x) { const classe = x.s === 'c' && /^(Lis|Fabrique)/.test(x.t); if (!(x.k === 'q' || x.s === 't' || x.s === 'c' || /^(Bois un Aojiru|Mets de l'engrais)/.test(x.t))) continue; for (const g of x.g || []) { const m = g[1].match(/^(\S+) \+(\d+)$/); if (g[0] === 's' && m) { o[m[1]] = o[m[1]] || [0, 0]; o[m[1]][classe ? 1 : 0] += Math.min(5, +m[2]); } } } return o; });
  const palFen = D.map((d, n) => PALAIS.findIndex(p => n >= i(p.debut) && n < i(p.fin)));
  const LIM = {}; for (const c in LIMITE) LIM[c] = [i(LIMITE[c][0]), LIMITE[c][1]];
  const FINJEU = i('12/22'), I524 = i('5/24');
  // Le même rang tombe-t-il ce jour-là dans le guide ? (cas particuliers que le tableau de présence ignore)
  const guide = D.map(d => new Set(d.x.filter(x => x.cf && !x.auto).map(x => x.cf + x.rk + x.s)));

  // --- Présence d'un confident ---
  function present(c, n, s, et, E) {
    const j = jour[n];
    if (!j.libre[s]) return 0;
    if (et && et.s !== s) return 0;
    if (!D[n].av[s].length) return et && guide[n].has(c + et.rk + (s ? 's' : 'j')) ? 1 : 0; // personne n'est dehors ce soir-là
    if (c === 'Cha' && et && et.rk === 7) return s === 1 && (j.dow === 3 || j.dow === 5) ? 1 : 0;
    if (c === 'Sun' && et && et.rk <= 1) return s === 1 && !j.pluie[1] && n >= i('5/22') ? 1 : 0;
    if (c === 'Tem' && et && et.rk < 1) return et.rk === 0.1 ? (s === 1 ? 1 : 0) : (s === 0 && j.ecole ? 1 : 0);
    if (c === 'For' && et && et.rk < 1 && s === 1 && n >= i('6/22') && !j.pluie[1] && [2, 4, 6].includes(j.dow)) return 1;
    if (c === 'Hie' && et && et.rk === 8.1) return s === 0 && !j.pluie[0] ? 1 : 0;
    if (j.av[s].has(c)) return 1;
    if (j.avq[s].has(c)) { const p = palFen[n]; return p < 0 || !E || E.pal[p] >= PALAIS[p].et.length ? 1 : 0; }
    if (et && guide[n].has(c + et.rk + (s ? 's' : 'j')) && !(c === 'Dea' && s)) return 1;
    return 0;
  }
  // --- État de départ ---
  function etatDe(P) {
    const E = { rg: {}, pts: {}, st: {}, pal: [], req: new Set(P.req || []), cafe: P.rg.Hie >= 3 || !!(P.fait || {}).cafe, beef: P.rg.Sun >= 1 ? 2 : ((P.fait || {}).beef || 0), dernier: {}, finPal: {}, dvd: { ...((P.fait || {}).dvd || {}) }, tente: P.rg.Tow >= 1 || (P.req || []).includes("Winners Don't Use Cheats") || !!(P.fait || {}).tente, tente7: false };
    for (const c of CONFS) { const d = (P.demi || {})[c]; E.rg[c] = d && Math.floor(d) === P.rg[c] ? d : P.rg[c]; const t = PTS[c][Math.floor(P.rg[c])]; E.pts[c] = (P.pts || {})[c] ?? (t ? Math.floor(t[0] * (P.opt.pers ? 1.5 : 1)) : 0); }
    for (const s of STATS) E.st[s] = Math.max(PALIER[s][P.st[s] - 1], (P.pst || {})[s] || 0);
    PALAIS.forEach((p, k) => { E.pal[k] = Math.min(p.et.length, (P.pal || {})[p.id] || 0); });
    // Un rang atteint prouve que la requête qui le bloquait est faite
    for (const c of CONFS) for (const x of ET[c]) if (x.req && x.rk <= E.rg[c]) E.req.add(x.req);
    for (const c in P.dern || {}) E.dernier[c] = i(P.dern[c]); for (const k in P.finPal || {}) E.finPal[k] = i(P.finPal[k]);
    E.extra = 0; const m = ET.Moo.filter(x => x.nreq && x.rk <= E.rg.Moo).reduce((a, x) => Math.max(a, x.nreq), 0);
    const nb = REQS.filter(r => r[4] && E.req.has(r[0])).length; if (nb < m) E.extra = m - nb;
    return E;
  }
  const niv = (E, s) => { let k = 1; while (k < 5 && E.st[s] >= PALIER[s][k]) k++; return k; };
  const nbReq = E => E.extra + REQS.filter(r => r[4] && E.req.has(r[0])).length;
  // Recherches fréquentes gardées en mémoire : le calcul rejoue la partie des centaines de fois
  const memS = {}, memR = {}; for (const c of CONFS) { memS[c] = {}; memR[c] = {}; }
  const suivante = (E, c) => { const m = memS[c], k = Math.round(E.rg[c] * 10); return k in m ? m[k] : (m[k] = ET[c].find(x => x.rk > E.rg[c])); };
  const restants = (c, rg, lim) => { const k = Math.round(rg * 10) * 20 + lim; return memR[c][k] ??= ET[c].filter(y => y.rk > rg && !y.auto && y.rk <= lim).length; };
  const RQ = REQS.map(r => { const k = PALAIS.findIndex(p => p.id === r[3]); return [r, r[1] ? i(r[1]) : -1, k, PALAIS[k].et.length]; });
    const reqDispo = (E, n) => RQ.filter(([r, q, k, l]) => !E.req.has(r[0]) && (q >= 0 ? n >= q : E.rg[r[2][0]] >= r[2][1]) && E.pal[k] >= l).map(x => x[0]);
  const palFini = (E, id) => { const k = PALAIS.findIndex(p => p.id === id); return E.pal[k] >= PALAIS[k].et.length; };

  // Actions qui montent une stat : [moment (2 = les deux), gain, texte, lieu, réserve]
  function monter(s, n, sl, E, maison) {
    const j = jour[n], P = j.pluie[sl], o = [], dvd = (id, des, t) => { const r = E.dvd[id] || 0; if (n >= i(des) && r < 2) o.push([3, 'DVD « ' + t + ' »', 'Ta chambre, télé', id]); };
    if (s === 'Connaissance') { if (sl) o.push([P ? 5 : 3, 'Étudier', 'Leblanc, table du milieu']); else { if (j.ecole) o.push([3, 'Étudier à la bibliothèque', 'Lycée Shujin']); o.push([P ? 4 : 2, 'Étudier au diner', 'Shibuya, Central Street']); } }
    if (s === 'Courage') { dvd('X', '4/21', 'The X Folders'); dvd('RD', '6/01', 'The Running Dead'); dvd('31', '8/01', '31'); if ((E.dvd.SF || 0) < 3 && n >= i('4/21')) o.push([3, 'Jeu rétro Star Forneus', 'Ta chambre, télé (Famidrive)', 'SF']); if (sl && !maison && P) o.push([2, 'Bains publics (il pleut)', 'Yongen-Jaya']); if (!maison && n >= i('5/06')) o.push([2, 'Commander un Surprise Sando', 'Shibuya, diner de Central Street']); }
    if (s === 'Dextérité') { if (sl && !maison) o.push([3.5, 'Job au beef bowl', 'Shibuya, Central Street']); o.push([3, 'Fabriquer des outils', 'Ta chambre, bureau']); }
    if (s === 'Gentillesse') { if (!sl && niv(E, 'Charme') >= 2) o.push([j.dow === 3 || j.dow === 6 ? 5 : 3, 'Job chez la fleuriste', 'Shibuya, galerie souterraine']); dvd('W', '4/21', 'Wraith'); dvd('ICU', '6/01', 'ICU'); dvd('MD', '8/01', 'Mouse MD'); if (!maison && n >= i('5/06')) o.push([2, 'Commander un Nostalgic Steak', 'Shibuya, diner de Central Street']); if (sl) o.push([2, 'Nettoyer le Leblanc', 'Leblanc, toilettes']); }
    if (s === 'Charme') { if (sl && !maison) o.push([j.dow === 0 ? 5 : 3, 'Bains publics', 'Yongen-Jaya']); if (!sl) o.push([j.q % 10 === 7 ? 5 : 3, 'Job à la supérette Triple Seven', 'Shibuya, Central Street']); dvd('BH', '4/21', 'Bubbly Hills, 90210'); dvd('B', '6/01', 'Not So Hot Betsy'); dvd('DH', '8/01', 'D Housewives'); }
    o.sort((a, b) => b[0] - a[0]); return o[0];
  }

  // --- Une partie complète, jouée avec un jeu de priorités ---
  function jouer(P, G, detail) {
    const cible = c => (P.but && P.but[c]) || 10;
    const E = etatDe(P), n0 = i(P.d), log = [], quand = {}, tot = {};
    for (const c of CONFS) if (E.rg[c] >= but(c, P)) tot[c] = n0;
    const pm = P.opt.pers ? 1.5 : 1;
    let exam = 1;
    const bonus = n => { if (n >= i('10/24') && niv(E, 'Connaissance') >= 5) exam = 1.5; else if (n >= i('7/19') && niv(E, 'Connaissance') >= 4 && exam < 1.2) exam = 1.2; };
    bonus(n0);
    const visites = P.opt.visites || 1, retard = [];
    // Début de chaque Palais : entre au plus tôt et au plus tard
    const etPal = k => { const p = PALAIS[k], v = []; p.et.slice(E.pal[k]).forEach((t, q) => { if (t[0] === 'voie') for (let z = 1 + (P.explo || 0); z < visites; z++) v.push('explore'); v.push(t[0]); }); return v; };
    const depart = PALAIS.map((p, k) => {
      const v = etPal(k); if (!v.length || n0 >= i(p.fin)) return -1;
      const js = []; for (let q = i(p.debut); q < i(p.fin); q++) if (jour[q].libre[0] && !(q === n0 && P.fini && P.fini[0])) js.push(q);
      const apres = js.filter(q => q >= n0), marge = apres.length - v.length;
      if (marge < 0) { retard.push(p.id); return n0; }
      if (E.pal[k] > 0) return n0; // déjà commencé : on enchaîne
      return Math.min(apres[marge], Math.max(n0, js[Math.min(js.length - 1, Math.round(G.pal[k]))]));
    });
    let file = [], filePal = -1;
    const jMax = N;
    for (let n = n0; n < jMax; n++) {
      const j = jour[n], L = { n, a: [null, null], n: n, lect: null };
      if (n > n0 || !P.matin) bonus(n);
      // L'histoire
      for (const c of CONFS) for (const x of ET[c]) if (x.auto && x.n <= n && E.rg[c] < x.rk) {
        if (c === 'Jus' && x.rk >= 9 && (E.rg.Jus < 8 || !palFini(E, 'Paquebot'))) continue;
        if (c === 'Cou' && x.rk === 10 && E.rg.Cou < 9) continue;
        if (c === 'Tem') continue;
        E.rg[c] = x.rk; if (PTS[c][x.rk]) E.pts[c] = Math.floor(PTS[c][x.rk][0] * pm); if (detail && n > n0) quand[c + x.rk] = n;
      }
      if (j.ecole && (E.rg.Tem === 8 || E.rg.Tem === 9) && E.temN !== n && (E.temN || -1) < n && n > n0) E.rg.Tem += 0.1;
      // Fin de partie sans Maruki
      if (n > FINJEU && E.rg.Cou < 9) break;
      const palN = palFen[n], actif = (c, x) => x && !x.auto;
      const lim = c => LIM[c] && E.rg[c] < LIM[c][1] ? LIM[c][0] : E.rg.Cou >= 9 || n < i('11/18') ? N - 1 : FINJEU;
      const ferme = c => (c === 'Sun' && n > LIM.Sun[0]) || (c === 'Jus') && (n > LIM.Jus[0] || E.rg.Jus >= 8) || (c === 'Cou') && (n > LIM.Cou[0] || E.rg.Cou >= 9) || (c === 'Fai' && E.rg.Fai < 5 && n > LIM.Fai[0]) || E.rg[c] >= cible(c);
      const val = {}, blocs = {}; let blq = {}, nxt = {};
      for (const c of CONFS) {
        const x = nxt[c] = suivante(E, c); if (!x || x.auto || ferme(c) || G.w[c] <= 0) { val[c] = 0; continue; }
        const reste = restants(c, E.rg[c], Math.min(cible(c), LIM[c] && E.rg[c] < LIM[c][1] ? LIM[c][1] : 10)), cr = CREN[c][n] - (CREN[c][lim(c) + 1] ?? 0);
        val[c] = G.w[c] * (1 + G.u * Math.min(3, reste / Math.max(1, cr / (c === 'Dea' || c === 'Moo' ? 3 : 1)))) * (reste > cr * 1.02 + 1 ? 0.25 : 1);
        for (const [s, v] of x.st) if (niv(E, s) < v) (blocs[s] = blocs[s] || []).push(c);
      }
      // Besoins de stats à venir, même si le rang n'est pas encore là
      const vs = {}, nv = {}; for (const s of STATS) { vs[s] = 0; nv[s] = niv(E, s); }
      for (const [c, rk, s, k] of BESOINS) if (val[c] && rk > E.rg[c] && rk <= cible(c) && nv[s] < k) { const dist = rk - E.rg[c]; vs[s] += val[c] * (dist <= 1 ? 1 : G.a / dist); }
      const cout = c => { const t = PTS[c][Math.floor(E.rg[c])] ; const b = PTS[c][E.rg[c]] || t; return E.rg[c] % 1 ? 0 : (t ? t[1] : 0); };
      const mult = c => pm * (LYCEE.has(c) ? exam : 1);
      const ouvert = (c, x, s) => {
        if (!x || x.auto || ferme(c)) return 0;
        if (x.des !== undefined && n < x.des) return 0;
        if (x.sec && j.pluie[s]) return 0;
        for (const [t, k] of x.st) if (niv(E, t) < k) return 0;
        if (x.req && !E.req.has(x.req)) return 0;
        if (x.nreq && nbReq(E) < x.nreq) return 0;
        if (x.pal && !(palFini(E, x.pal[0]) && n - (E.finPal[x.pal[0]] ?? -9) >= x.pal[1])) return 0;
        if (x.cafe && !E.cafe) return 0; if (x.beef && E.beef < 2) return 0;
        if (x.tente && !(E.tente && E.rg.Her >= 1 && jour[n].av[0].has('Her') | jour[n].avq[0].has('Her') | guide[n].has('Tow1j'))) return 0;
        if (x.casino && !(palFini(E, 'Casino') && n >= i('11/02'))) return 0;
        if (x.solo && !(palFini(E, 'Spatioport') && E.rg.Her >= 1)) return 0;
        if ((c === 'Dea' || c === 'Moo') && E.dernier[c] !== undefined && n - E.dernier[c] <= 3) return 0;
        return present(c, n, s, x, E);
      };
      // Étapes sans créneau
      if (E.rg.Tem === 0.1 && nxt.Tem && ouvert('Tem', nxt.Tem, 0)) { E.rg.Tem = 0.2; nxt.Tem = suivante(E, 'Tem'); if (detail) L.bonus = [['demi', 'Tem', 0.2]]; }
      // Voyance d'affinité : un confident par jour
      let lect = null;
      if (P.opt.argent !== false && E.rg.For >= 5) { let b = 0; for (const c of CONFS) { if (!val[c] || !cout(c) || c === 'Sun' || c === 'Moo') continue; const m = cout(c) - E.pts[c]; if (m > 0) { const p = ouvert(c, nxt[c], nxt[c].s) ? 3 : 1; if (val[c] * p > b) { b = val[c] * p; lect = c; } } } if (lect && (j.libre[0] || j.libre[1]) && !(n === n0 && P.lu)) { E.pts[lect] += Math.floor(5 * mult(lect)); L.lect = lect; } }
      let maison = n === n0 && !!P.maison;
      const poser = (s, act) => { L.a[s] = act; };
      const rang = (c, s) => { const x = nxt[c]; if (E.rg[c] % 1 === 0) E.pts[c] = Math.max(0, E.pts[c] - cout(c)); const avant = E.rg[c]; E.rg[c] = x.rk; if (x.solo) { E.req.add('The Money-grubbing Uncle'); maison = E.rg.Tem < 10; } E.dernier[c] = n; const t = PTS[c][x.rk]; if (t) E.pts[c] = (E.pts[c] || 0) + Math.floor(t[0] * mult(c)); for (const g of x.g) E.st[g[0]] += g[1]; if (c === 'Tem' && (x.rk === 8 || x.rk === 9)) E.temN = n; if (tot[c] === undefined && x.rk >= but(c, P)) tot[c] = n; if (c === 'Fai' && x.rk === 5) tot.Fai5 = n; if (detail) quand[c + x.rk] = n; poser(s, { t: 'rang', c, rk: x.rk, de: avant }); nxt[c] = suivante(E, c); };
      for (let s = 0; s < 2; s++) {
        if (n === n0 && P.fini && P.fini[s]) { poser(s, { t: 'fait' }); continue; }
        if (!j.libre[s] && !(s === 0 && palN >= 0 && file.length)) continue;
        // 1. Palais en cours ou à commencer
        if (s === 0 && palN >= 0 && depart[palN] >= 0 && E.pal[palN] < PALAIS[palN].et.length) {
          if (n >= depart[palN]) {
            if (filePal !== palN) { file = etPal(palN); filePal = palN; }
            const q = file.shift(); if (q !== 'explore') E.pal[palN]++;
            if (palFini(E, PALAIS[palN].id)) E.finPal[PALAIS[palN].id] = n;
            poser(0, { t: 'palais', id: palN, q, reste: file.length }); maison = q === 'carte' || E.rg.Tem < 10; continue;
          }
        }
        // Certains soirs, l'histoire te garde au Leblanc : personne n'est disponible
        const seul = s === 1 && (maison || !D[n].av[1].length);
        // 2. Candidats
        let best = 0, ch = null;
        const tester = (v, f) => { if (v > best) { best = v; ch = f; } };
        if (!seul) for (const c of CONFS) {
          const x = nxt[c]; if (!val[c] || !x || x.s !== s) continue;
          if (!ouvert(c, x, s)) { continue; }
          const m = cout(c) - E.pts[c];
          if (m > 0) tester(val[c] * 0.8, () => { const cad = CADEAU[c] && P.opt.argent !== false; E.pts[c] += Math.floor(((c === 'Hie' ? 5 : 10) + (cad ? 50 : 0)) * mult(c)); poser(s, { t: 'sortie', c, cad }); });
          else tester(val[c], () => rang(c, s));
        }
        if (s === 0 && n >= I524 && palFini(E, 'Musée') && CONFS.some(c => val[c] && nxt[c] && (nxt[c].req || nxt[c].nreq || nxt[c].tente))) {
          const R = reqDispo(E, n), nm = new Set(R.map(r => r[0])); let v = 0;
          for (const c of CONFS) { const x = nxt[c]; if (!val[c] || !x) continue; if (x.req && nm.has(x.req)) v += val[c]; if (x.nreq && nbReq(E) < x.nreq && nbReq(E) + R.filter(r => r[4]).length >= x.nreq) v += val[c]; if (x.tente && !E.tente && n >= i('9/04')) v += val[c]; }
          if (v) tester(v * G.mem, () => { const l = R.filter(r => r[0] !== "Winners Don't Use Cheats").map(r => r[0]); l.forEach(r => E.req.add(r)); const t = !E.tente && n >= i('9/04') && nm.has("Winners Don't Use Cheats"); if (t) E.tente = true; else if (E.rg.Tow >= 1 && nm.has("Winners Don't Use Cheats")) { l.push("Winners Don't Use Cheats"); E.req.add("Winners Don't Use Cheats"); } poser(0, { t: 'memento', req: l, tente: t }); maison = E.rg.Tem < 10; });
        }
        if (s === 1 && nxt.Hie && nxt.Hie.cafe && !E.cafe && val.Hie) tester(val.Hie * 0.95, () => { E.cafe = true; E.st.Charme += 2; poser(1, { t: 'cafe' }); });
        if (s === 1 && !seul && nxt.Sun && nxt.Sun.beef && E.beef < 2 && val.Sun && n >= i('4/21')) tester(val.Sun * 0.95, () => { E.beef++; E.st['Dextérité'] += 3; poser(1, { t: 'beef', k: E.beef }); });
        for (const st of STATS) if (vs[st] > 0) { const m = monter(st, n, s, E, seul); if (m) tester(vs[st] * G.s * m[0] / 3.5, () => { const g = E.rg.For >= 1 && P.opt.argent !== false ? Math.floor(m[0] * 1.5) : Math.floor(m[0]); if (m[3]) E.dvd[m[3]] = (E.dvd[m[3]] || 0) + 1; const av = niv(E, st); E.st[st] += g; if (/diner|Commander/.test(m[1]) && st !== 'Connaissance') E.st.Connaissance += 2; poser(s, { t: 'stat', st, q: m[1], w: m[2], id: m[3], g, voy: g > Math.floor(m[0]), up: niv(E, st) > av ? niv(E, st) : 0 }); }); }
        if (!ch && s === 0 && n >= i('1/13')) for (const c of ['Ems', 'Lov', 'Cha', 'Pri', 'Emp', 'Her', 'Fai']) if (!ch && P.rg[c] <= 10 && E.rg[c] === 10 && cible(c) >= 10) { const x = suivante(E, c); if (x && x.rk === 11 && !(x.sec && j.pluie[0]) && !(c === 'Fai' && n < i('2/02')) && present(c, n, 0, x, E)) ch = () => { E.rg[c] = 11; poser(0, { t: 'rang', c, rk: 11, de: 10 }); }; }
        if (ch) ch(); else poser(s, { t: 'libre', maison: seul });
      }
      // Gains gratuits du jour
      const g = GR[n]; if (n > n0) for (const s in g) E.st[s] += g[s][0] + (E.rg.Tem >= 5 ? g[s][1] : 0);
      // Rang 11 de l'équipe : après le 13 janvier
      if (detail) { L.st = STATS.map(s => niv(E, s)); log.push(L); }
    }
    const fin = {}; for (const c of CONFS) fin[c] = Math.min(10, Math.floor(E.rg[c]));
    return { fin, log, quand, tot, n0, retard, E };
  }
  // --- Avancer dans la vraie partie : note ce qui vient d'être fait dans P ---
  function ranger(P, E) {
    P.demi = P.demi || {}; P.pts = P.pts || {}; P.pst = P.pst || {}; P.fait = P.fait || {};
    for (const c of CONFS) { P.rg[c] = Math.floor(E.rg[c] + 1e-9); if (E.rg[c] % 1) P.demi[c] = E.rg[c]; else delete P.demi[c]; P.pts[c] = E.pts[c]; }
    for (const t of STATS) { P.pst[t] = E.st[t]; P.st[t] = niv(E, t); }
    P.pal = Object.fromEntries(PALAIS.map((p, k) => [p.id, E.pal[k]])); P.req = [...E.req];
    P.fait = { cafe: E.cafe, beef: E.beef, tente: E.tente, dvd: E.dvd };
    P.dern = {}; for (const c in E.dernier) P.dern[c] = D[E.dernier[c]].d; P.finPal = {}; for (const k in E.finPal) P.finPal[k] = D[E.finPal[k]].d;
  }
  const multi = (P, E, c, n) => (P.opt.pers ? 1.5 : 1) * (!LYCEE.has(c) ? 1 : n >= i('10/24') && niv(E, 'Connaissance') >= 5 ? 1.5 : n >= i('7/19') && niv(E, 'Connaissance') >= 4 ? 1.2 : 1);
  function faire(P, a, s) {
    const E = etatDe(P), n = i(P.d); P.fini = P.fini || [false, false];
    if (a.t === 'rang') {
      const x = ET[a.c].find(y => y.rk === a.rk), t0 = PTS[a.c][Math.floor(E.rg[a.c])], t = PTS[a.c][a.rk];
      if (E.rg[a.c] % 1 === 0 && t0) E.pts[a.c] = Math.max(0, E.pts[a.c] - t0[1]);
      if (t) E.pts[a.c] += Math.floor(t[0] * multi(P, E, a.c, n));
      E.rg[a.c] = a.rk; E.dernier[a.c] = n; if (x) for (const g of x.g) E.st[g[0]] += g[1];
      if (x && x.solo) { E.req.add('The Money-grubbing Uncle'); P.maison = P.rg.Tem < 10; }
    } else if (a.t === 'sortie') E.pts[a.c] += Math.floor(((a.c === 'Hie' ? 5 : 10) + (a.cad ? 50 : 0)) * multi(P, E, a.c, n));
    else if (a.t === 'stat') { E.st[a.st] += a.g; if (/diner|Commander/.test(a.q) && a.st !== 'Connaissance') E.st.Connaissance += 2; if (a.id) E.dvd[a.id] = (E.dvd[a.id] || 0) + 1; }
    else if (a.t === 'cafe') { E.cafe = true; E.st.Charme += 2; } else if (a.t === 'beef') { E.beef++; E.st['Dextérité'] += 3; }
    else if (a.t === 'memento') { a.req.forEach(q => E.req.add(q)); if (a.tente) E.tente = true; P.maison = P.rg.Tem < 10; }
    else if (a.t === 'palais') { if (a.q !== 'explore') E.pal[a.id]++; else P.explo = (P.explo || 0) + 1; if (E.pal[a.id] >= PALAIS[a.id].et.length) { E.finPal[PALAIS[a.id].id] = n; P.explo = 0; } P.maison = a.q === 'carte' || P.rg.Tem < 10; }
    ranger(P, E); P.fini[s] = true;
  }
  function lire(P, c) { const E = etatDe(P); E.pts[c] += Math.floor(5 * multi(P, E, c, i(P.d))); ranger(P, E); P.lu = true; }
  // Gagne des points de stat hors créneau (questions, livres…)
  function gagner(P, st, g) { const E = etatDe(P); E.st[st] = Math.max(0, E.st[st] + g); ranger(P, E); }
  function avancer(P) {
    let n = i(P.d); const E = etatDe(P), avant = n;
    do n++; while (n < N - 1 && !jour[n].libre[0] && !jour[n].libre[1] && !D[n].x.length);
    n = Math.min(n, N - 1);
    for (const c of CONFS) for (const x of ET[c]) if (x.auto && x.n <= n && E.rg[c] < x.rk && c !== 'Tem') {
      if (c === 'Jus' && x.rk >= 9 && (E.rg.Jus < 8 || !palFini(E, 'Paquebot'))) continue; if (c === 'Cou' && x.rk === 10 && E.rg.Cou < 9) continue;
      E.rg[c] = x.rk; if (PTS[c][x.rk]) E.pts[c] = Math.floor(PTS[c][x.rk][0] * multi(P, E, c, n));
    }
    if ((E.rg.Tem === 8 || E.rg.Tem === 9)) for (let q = avant + 1; q <= n; q++) if (jour[q].ecole) { E.rg.Tem += 0.1; break; }
    if (E.rg.Tem === 0.1) for (let q = avant + 1; q <= n; q++) if (jour[q].ecole && jour[q].libre[0]) { E.rg.Tem = 0.2; break; }
    ranger(P, E); P.d = D[n].d; P.fini = [false, false]; P.maison = false; P.lu = false;
  }
  // Pourquoi un rang est bloqué ce jour-là (liste vide : c'est possible)
  function freins(E, c, n, s, P) {
    const x = suivante(E, c), o = []; if (!x) return ['Déjà au maximum'];
    if (x.auto) return ['La suite vient avec l\'histoire'];
    if (LIM[c] && E.rg[c] < LIM[c][1] && n > LIM[c][0]) o.push('Date limite dépassée');
    if (x.des !== undefined && n < x.des) o.push('Possible à partir du ' + D[x.des].l.split(' ').slice(1).join(' '));
    for (const [t, k] of x.st) if (niv(E, t) < k) o.push(t + ' niveau ' + k + ' demandé (tu es au ' + niv(E, t) + ')');
    if (x.req && !E.req.has(x.req)) o.push('Requête du Mémento à finir d\'abord');
    if (x.nreq && nbReq(E) < x.nreq) o.push(x.nreq + ' requêtes du Mémento demandées (tu en as ' + nbReq(E) + ')');
    if (x.pal && !palFini(E, x.pal[0])) o.push(PALAIS.find(p => p.id === x.pal[0]).nom + ' à finir d\'abord');
    if (x.cafe && !E.cafe) o.push('Prépare d\'abord un café au Leblanc, un soir');
    if (x.beef && E.beef < 2) o.push('Fais d\'abord 2 services au beef bowl (' + E.beef + ' sur 2)');
    if (x.tente && !E.tente) o.push('Tente d\'abord la requête « Les gagnants ne trichent pas » dans le Mémento');
    if (x.casino && !palFini(E, 'Casino')) o.push('Sécurise d\'abord la voie du Casino');
    if (x.sec && jour[n].pluie[s]) o.push('Impossible s\'il pleut');
    if ((c === 'Dea' || c === 'Moo') && E.dernier[c] !== undefined && n - E.dernier[c] <= 3) o.push('Absent 3 jours après un rang');
    if (!present(c, n, s, x, E)) o.push(jour[n].avq[s].has(c) ? 'Seulement si le Palais est terminé' : 'Pas là aujourd\'hui');
    return o;
  }
  const manquePts = (E, c) => { const t = PTS[c][Math.floor(E.rg[c])]; return E.rg[c] % 1 || !t ? 0 : Math.max(0, t[1] - E.pts[c]); };
  // Créneaux de présence restants, cumulés depuis la fin
  const CREN = {}; for (const c of CONFS) { const t = new Float32Array(N + 2), s = ['Hie', 'Jus', 'For', 'Han', 'Tem', 'Dev', 'Sta', 'Moo', 'Sun'].includes(c) ? 1 : 0; for (let n = N - 1; n >= 0; n--) t[n] = t[n + 1] + (jour[n].libre[s] && (jour[n].av[s].has(c) || jour[n].avq[s].has(c)) ? 1 : 0); CREN[c] = t; }

  const but = (c, P) => Math.min((P && P.but && P.but[c]) || 10, c === 'Jus' ? 8 : c === 'Cou' ? 9 : 10);
  // Valeur d'une partie : ce qui va au bout. Un Palais manqué annule tout le reste.
  function valeur(r, V, P) { let s = 0; for (const c of CONFS) { const b = but(c, P), f = Math.min(b, r.fin[c]); s += V[c] * (f >= b ? 1 : 0.45 * f / b); if (c === 'Fai' && f >= 5 && b > 5) s += V[c] * 0.25; } return s - r.retard.length * 50; }
  // Finir tôt laisse de la marge pour les jours ratés, surtout pour les trois dont dépend la vraie fin
  function avance(r, V) { let s = 0; for (const c in r.tot) s += (c === 'Fai5' ? 0.15 * Math.min(1, V.Fai) : (c === 'Cou' || c === 'Jus' ? 0.15 : 0.04) * Math.min(1, V[c])) * (1 - (r.tot[c] - r.n0) / Math.max(1, N - r.n0)); return s; }
  const noter = (r, V, P) => valeur(r, V, P) + avance(r, V);
  // Hasard reproductible : même situation, même plan
  function alea(g) { return () => { g |= 0; g = g + 0x6D2B79F5 | 0; let t = Math.imul(g ^ g >>> 15, 1 | g); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const PATIENCE = 260, LACHE = 0.04;
  const genes = V => ({ w: Object.fromEntries(CONFS.map(c => [c, V[c]])), u: 1.2, a: 0.5, mem: 1, s: 0.8, pal: PALAIS.map(() => 0) });
  // Recherche locale. pas(k) : k essais, rend true quand c'est fini
  function chercher(P, V, essais, depuis) {
    const R = alea(7919 + i(P.d) * 31 + Object.values(P.rg).reduce((a, b) => a * 3 + b | 0, 7));
    const copie = g => ({ ...g, w: { ...g.w }, pal: [...g.pal] });
    let G = depuis ? copie(depuis) : genes(V); for (const c of CONFS) if (!V[c]) G.w[c] = 0; else if (!G.w[c]) G.w[c] = V[c];
    let s = noter(jouer(P, G), V, P), best = G, bs = s, k = 0; const max = CONFS.reduce((a, c) => a + V[c] * (c === 'Fai' && but(c, P) > 5 ? 1.25 : 1), 0); let calme = 0;
    return {
      pas(q) {
        while (q-- > 0 && k < essais && calme < PATIENCE && true) {
          k++; const H = copie(R() < 0.75 ? G : best), nb = 1 + (R() * 3 | 0);
          for (let z = 0; z < nb; z++) { const r = R(); if (r < LACHE) { const c = CONFS[R() * CONFS.length | 0]; if (V[c]) H.w[c] = H.w[c] < 0.05 * V[c] ? V[c] : 0.01 * V[c]; } else if (r < 0.68) { const c = CONFS[R() * CONFS.length | 0]; H.w[c] *= Math.exp((R() - 0.5) * 2.4); } else if (r < 0.76) H.u = R() * 4; else if (r < 0.82) H.a = R() * 1.5; else if (r < 0.88) H.mem = 0.4 + R() * 2; else if (r < 0.94) H.s = 0.3 + R() * 1.6; else H.pal[R() * 8 | 0] = R() * R() * 8; }
          const t = noter(jouer(P, H), V, P); calme++; if (t >= s - 0.12 * (1 - k / essais) * R()) { G = H; s = t; if (t > bs + 1e-9) { bs = t; best = H; calme = 0; } }
        }
        return k >= essais || calme >= PATIENCE;
      },
      get part() { return Math.max(k / essais, calme / PATIENCE); },
      fin() { const r = jouer(P, best, true); r.G = best; r.score = bs; r.complet = CONFS.every(c => !V[c] || r.fin[c] >= but(c, P)); return r; }
    };
  }
  return { faire, lire, gagner, avancer, multi, freins, manquePts, monter, GR, D, jour, i, ET, etatDe, jouer, chercher, genes, noter, valeur, present, palFen, but, niv, reqDispo, nbReq, suivante, palFini, CREN };
}
const API = { creer, PTS, LYCEE, CADEAU, PALAIS, REQS, REQ_LONGUES, CONFS, STATS, PALIER, LIMITE, FERIES, MOIS };
if (typeof module !== 'undefined') module.exports = API; else G.P5R = API;
})(typeof self !== 'undefined' ? self : this);
