// Affichage du guide. Les règles et le calcul du plan sont dans plan.js, le calendrier dans data.json.
{
const $ = s => document.querySelector(s), E = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const CONF=[["Akechi","Justice","Kichijoji, devant le Penguin Sniper","Soir","Mercredi, samedi"],["Ann","Amoureux","Lycée : salle 2-D. Dimanche et vacances : galerie souterraine de Shibuya","Journée","Mardi, mercredi, vendredi, dimanche"],["Caroline et Justine","Force","Entrée de la Chambre de velours","Quand tu veux","Tous"],["Chihaya","Fortune","Shinjuku, stand de voyance","Soir","Mardi, jeudi, samedi. Absente s'il pleut ou s'il fait froid"],["Futaba","Ermite","Yongen-Jaya, devant le Leblanc","Journée","Mercredi, jeudi, samedi, dimanche. Jamais sous la pluie"],["Haru","Impératrice","Lycée Shujin, toit","Journée","Surtout en semaine. Jamais sous la pluie"],["Hifumi","Étoile","Kanda, église","Soir","Lundi, mercredi, samedi"],["Igor","Fou","Histoire","Automatique",""],["Iwai","Pendu","Shibuya, boutique airsoft de Central Street","Soir","Week-ends et jours fériés surtout"],["Kasumi","Foi","Kichijoji, près de l'entrée","Journée","Mercredi, jeudi ; en semaine à partir du 13/01. Priorité dès qu'elle est là"],["Kawakami","Tempérance","Téléphone jaune du Leblanc","Soir","Vendredi, samedi"],["Makoto","Prêtresse","Lycée : salle du conseil des élèves. Dimanche et vacances : portail du lycée. Après le 26/11 : quai d'Aoyama-Itchome","Journée","Mardi, jeudi, samedi, dimanche"],["Maruki","Conseiller","Lycée, bâtiment annexe, rez-de-chaussée, infirmerie","Journée","Lundi, vendredi, jours de cours"],["Mishima","Lune","Shibuya Central Street, puis Shinjuku, puis Akihabara une fois ouverts","Soir","Tous, sauf les 3 jours après un rang"],["Morgana","Magicien","Histoire","Automatique",""],["Ohya","Diable","Shinjuku, bar Crossroads","Soir","Lundi, mardi, jeudi, vendredi"],["Ryuji","Chariot","Lycée : couloir devant la 2-D. Dimanche et vacances : salle d'arcade de Shibuya","Journée","Mardi, mercredi, vendredi, samedi"],["Sae","Jugement","Histoire","Automatique",""],["Shinya","Tour","Akihabara, salle d'arcade","Journée","Lundi, mardi, jeudi, samedi"],["Sojiro","Hiérophante","Café Leblanc","Soir","Lundi, mardi, jeudi"],["Takemi","Mort","Yongen-Jaya, clinique Takemi","Journée","Tous, sauf les 3 jours après un rang"],["Yoshida","Soleil","Shibuya, place devant la gare","Soir","Dimanche, jamais sous la pluie"],["Yusuke","Empereur","Shibuya, passage souterrain de la gare","Journée","Lundi, mardi, vendredi, dimanche"]];
const ACT=[["Fabriquer des outils","Ta chambre, bureau","Quand tu veux","Dextérité +3, parfois +5"],["Plante en pot","Ta chambre","Tous les 16 jours, sans perdre de temps","Gentillesse +3 (Bio Nutrients) ou +5 (Mega Fertilizer)"],["Mots croisés","Leblanc, table du fond","Certains soirs, sans perdre de temps","Connaissance +2"],["Étudier","Leblanc, table du milieu","Soir","Connaissance +3, +5 s'il pleut"],["Quiz télé","Leblanc, télé du bas","Certains soirs, sans perdre de temps","Connaissance +2"],["Bains publics","Yongen-Jaya, en face du Leblanc","Soir","Charme +3, +5 le dimanche ; Courage +2 s'il pleut"],["Aojiru","Shibuya, passage souterrain","Dimanche, sans perdre de temps","+2 dans une stat, à tour de rôle"],["Diner","Shibuya, Central Street","Quand tu veux","Connaissance +2, plus une stat selon le plat"],["Supérette Triple Seven (job)","Shibuya, Central Street","Journée","Charme +3, bonus les jours en 7"],["Fleuriste Rafflesia (job)","Shibuya, galerie souterraine","Journée","Gentillesse +3, bonus si le bouquet plaît"],["Beef bowl (job)","Shibuya, Central Street","Soir","Dextérité +3, bonus un service sur deux"],["Bar Crossroads (job)","Shinjuku","Soir","Stat bonus le dimanche selon le client"],["Big Bang Challenge","Shibuya, Big Bang Burger","Quand tu veux","Toutes les stats sauf Gentillesse"],["Cinéma","Shibuya, Shinjuku, Yongen-Jaya","Quand tu veux","+5 dans une stat, à la première séance de chaque film"],["Maid café","Akihabara","Quand tu veux","Charme +3, plus Gentillesse ou Courage"],["Fléchettes et billard","Kichijoji, Penguin Sniper","Quand tu veux","Rang de Relais ; rang technique de l'équipe"],["Voyance de Chihaya","Shinjuku, stand de voyance","À partir de Chihaya rang 1","Gains de stats +50 % (rang 1) ; points de confident à distance (rang 5)"],["Échanges de l'homme masqué","Kichijoji, ruelle","Certains soirs","Armes et objets rares"]];
const REQ=[["Gare à l'ex collant","Beware the Clingy Ex-boyfriend","Nakanohara (Obariyon)","Qimranut 1","Foudre, Confusion","Histoire, 7/05","7/05"],
["Un harceleur qui aboie et qui mord","The Bark and Bite of a Bully","Takanashi (Jack Frost)","Aiyatsbus 2","Confusion","Message de Mishima dès le 9/05","5/07"],
["Une raison de vivre pour les anciens","An Elderly's Meaning of Life","Ono (Koropokkuru)","Aiyatsbus 3","Feu","Dès le 5/06 : écoute les gens dans les ruelles à bars de Kichijoji, le soir","5/07"],
["Celui qui harcèle les harceleurs","One Who Bullies Bullies","Sakoda (Black Frost)","Aiyatsbus 5","Sacré","Lune rang 3 + « Bark and Bite » terminée : écoute au portail de Shujin un jour de cours","6/09"],
["Si les chats disparaissaient de la ville","If Cats Disappeared from the City","Aino (Nekomata)","Aiyatsbus 6","Vent","Lendemain du Palais du Musée : enquête dans les rues de Yongen-Jaya, en journée. Se finit par une négociation","5/07"],
["Le sadisme n'est qu'une preuve d'amour","Sadism Is Just a Sign of Love","Shimizu (Yaksini)","Aiyatsbus 7","Feu, Sacré","Message dès le 6/06","5/07"],
["Mi-temps, plein enfer","Part-time Job, Full-time Hell","Odo (Setanta)","Chemdah 1","Confusion","Lune (Mishima) rang 4","6/09"],
["Mauvaise médecine","Bad Medicine","Oyamada (Thoth)","Chemdah 2","Confusion","Mort (Takemi), après le rang 7","6/09"],
["Mettre fin aux abus du petit ami","Ending the Boyfriend's Abuse","Uchimura (Fuu-Ki)","Chemdah 3","Psy, Confusion","Fortune (Chihaya), avant le rang 1","5/07"],
["Voleurs fantômes contre cambrioleurs","Phantom Thieves VS Burglary Ring","Makigami (Mithras)","Chemdah 4","Malédiction, Confusion ; ses Onmoraki : Glace, Sacré","Message dès le 18/06","5/07"],
["Une prof-domestique à la peine","A Teacher Maid to Suffer","M. et Mme Takase (Oberon et Titania)","Chemdah 7","Titania : Feu ; Oberon : Psy, Confusion","Tempérance (Kawakami), après le rang 8","5/07"],
["La cyberharceleuse au cœur brisé","The Lovesick Cyberstalking Girl","Mogami (Bugbear)","Chemdah 8","Aucune","Message dès le 10/07","6/09"],
["Justice pour les chats","Calling for Justice for Cats","Tsuboi (Pisaca)","Kaitul 1","Feu, Sacré","Dès le 4/08 : 3e service à la supérette de Shibuya","6/09"],
["Démasquer la voyante !","Debunking the Psychic!","Fukurai (Baphomet)","Kaitul 3","Glace, Sacré","Fortune (Chihaya), après le rang 7","6/09"],
["Marché louche dans l'ombre","Shady Deal in the Shadows","Tsuda (Belphegor)","Kaitul 4","Aucune","Pendu (Iwai), après le rang 7","8/11"],
["Qui agresse les passants ?","Who's Been Assaulting People?","Naguri (Kin-Ki)","Kaitul 5","Confusion","Dès le 3/08 : 3e service chez la fleuriste de Shibuya","6/09"],
["Nous ne sommes pas vos esclaves","We Aren't Just Your Slaves","Kishi (Kumbhanda)","Kaitul 8","Sacré","Dès le 2/08 : 2e service au bar Crossroads","6/09"],
["Pour la vérité dans le journalisme","Fighting for Truth of Journalism","Honjo (Take-Minakata)","Kaitul 9","Vent","Diable (Ohya), après le rang 7","8/11"],
["Qui fait la loi à Yongen-Jaya ?","Who's Muscling in Yongen-Jaya?","Jochi (Ippon-Datara)","Kaitul 10","Foudre, Confusion","Dès le 29/08. Débloque le cinéma de Yongen-Jaya","6/09"],
["L'homme aux mille visages et mille dettes","Man of Many Faces and Debts","Akitsu (Legion)","Akzeriyyuth 3","Foudre, Confusion","Lune (Mishima) rang 8","8/11"],
["Les gagnants ne trichent pas","Winners Don't Use Cheats","Nejima (Ose)","Akzeriyyuth 5","Coup à terre au pistolet (Down Shot) uniquement","Dès le 4/09 : enquête à la salle d'arcade de Shibuya, en journée. Première tentative perdue d'avance : elle sert à débloquer Shinya (Tour)","8/11"],
["L'oncle cupide","The Money-grubbing Uncle","Isshiki (Girimehkala)","Adyeshach","Confusion","Hiérophante (Sojiro), après le rang 8. Mission en solo","7/10"],
["Voler la vedette à la mère","Upstaging the Stage Mother","Mme Togo (Lilim)","Akzeriyyuth 6","Sacré","Étoile (Hifumi), après le rang 7","8/11"],
["Le tueur qui nettoie les ordures","The Killer Who Cleans Up Trash","Kiritani (Rakshasa)","Akzeriyyuth 12","Aucune","Message dès le 14/10","8/11"],
["Une fille pour gagne-pain","Daughter's Just a Meal Ticket","M. et Mme Magario (Incubus et Succubus)","Adyeshach 3","Incubus : Feu ; Succubus : Glace ; les deux : Confusion","Ermite (Futaba) rang 7","8/11"],
["L'agressivité d'une mère","A Mother's Aggression","Mme Oda (Dakini)","Adyeshach 11","Feu","Tour (Shinya) rang 8","8/11"],
["Escroquer les vieux, c'est minable","Swindling Old Folk is Pretty Low","Wakasa (Chernobog)","Adyeshach 13","Confusion","Message dès le 25/11","22/12"],
["La ballade du tombeur","Lady-Killer's Ballad","Arihara (Tam Lin)","Sheriruth 8","Aucune. Il peut hypnotiser les équipières","Message dès le 10/12","22/12"],
["Le grand patron du show-business","The Head Honcho in Showbiz","Asakura (Mara)","Sheriruth 14","Nucléaire","Lendemain du Palais du Paquebot","22/12"],
["Un petit appel à l'aide","A Small Cry for Help","Kagami (Rangda)","Da'at 3","Sacré","Message dès le 13/01","28/01"],
["Ô ma jeune sœur, je pleure pour toi","O My Young Sister, I Cry For You","Minamoto (Yoshitsune)","Da'at 7","Aucune","Message dès le 14/01","28/01"],
["Une idole et une licorne","An Idol and a Unicorn","Fuwa (Unicorn)","Da'at 13","Malédiction","Enquête à Akihabara près du magasin d'outils, en journée, 2 jours après la voie sécurisée au Laboratoire. Se finit par une négociation","28/01"],
["Le spectacle du faux-homme","Fake-Man Show","Amasaki (Macabre)","Da'at 15","Sacré","Enquête dans la rue commerçante de Kichijoji, en journée, le lendemain de la voie sécurisée au Laboratoire","28/01"]];
const MOIS = [['4', 'avril', 'Avril'], ['5', 'mai', 'Mai'], ['6', 'juin', 'Juin'], ['7', 'juillet', 'Juillet'], ['8', 'aout', 'Août'], ['9', 'septembre', 'Septembre'], ['10', 'octobre', 'Octobre'], ['11', 'novembre', 'Novembre'], ['12', 'decembre', 'Décembre'], ['1', 'janvier', 'Janvier'], ['2', 'fevrier', 'Février']];
const SLOT = { t: 'Dans le train', c: 'En classe', j: 'En journée', s: 'Le soir' };
const ST = P5R.STATS;
// code : nom, arcane, moment (0 journée, 1 soir)
const NOM = { Pri: ['Makoto', 'Prêtresse', 0], Ems: ['Haru', 'Impératrice', 0], Emp: ['Yusuke', 'Empereur', 0], Hie: ['Sojiro', 'Hiérophante', 1], Lov: ['Ann', 'Amoureux', 0], Cha: ['Ryuji', 'Chariot', 0], Jus: ['Akechi', 'Justice', 1], Her: ['Futaba', 'Ermite', 0], For: ['Chihaya', 'Fortune', 1], Han: ['Iwai', 'Pendu', 1], Dea: ['Takemi', 'Mort', 0], Tem: ['Kawakami', 'Tempérance', 1], Dev: ['Ohya', 'Diable', 1], Tow: ['Shinya', 'Tour', 0], Sta: ['Hifumi', 'Étoile', 1], Moo: ['Mishima', 'Lune', 1], Sun: ['Yoshida', 'Soleil', 1], Fai: ['Kasumi', 'Foi', 0], Cou: ['Maruki', 'Conseiller', 0] };
const CS = P5R.CONFS;
// Ce que chaque rang apporte : sert à dire ce qu'on perd en s'arrêtant avant
const EQ = [[3, 'attaque en renfort'], [6, 'soigne tes altérations'], [8, 'survit à un coup fatal'], [9, 'te protège d\'un coup fatal'], [10, 'évolution de son persona']];
const APPORT = {
  Pri: [[1, 'voir les compétences et le butin des ennemis'], [7, 'repérer les attaques inutiles avant de frapper'], ...EQ], Ems: [[1, 'cultiver des légumes de combat'], [5, 'récolte plus grosse'], [7, 'culture plus rapide'], ...EQ],
  Emp: [[1, 'copier tes cartes de compétence'], [5, 'recréer une carte déjà copiée'], [7, 'copie instantanée'], ...EQ], Hie: [[2, 'café : 30 PS'], [4, 'curry : 20 PS pour tous'], [6, 'café : 100 PS'], [9, 'curry : 50 PS pour tous'], [10, 'curry : 100 PS pour tous']],
  Lov: [[2, 'relancer une négociation ratée'], [4, 'annuler parfois une attaque ennemie'], [5, 'ombres moins exigeantes en négociation'], ...EQ], Cha: [[4, 'course plus discrète'], [7, 'victoire instantanée sur les ombres 10 niveaux plus faibles'], ...EQ],
  Jus: [[2, 'révéler une faiblesse en début de combat'], [4, 'révéler toutes les faiblesses'], [8, 'ses scènes de janvier et la fin complète']], Her: [[1, 'soutien au hasard en combat'], [2, 'étages du Mémento révélés'], [4, 'embuscade dès le début du combat'], [6, 'soutien plus fort'], [7, 'objets des Palais qui réapparaissent'], [9, 'équipe de secours en cas de coup dur'], [10, 'bouclier contre un coup fatal pour tous']],
  For: [[1, '+50 % sur une stat pour la journée'], [3, 'argent doublé après un assaut général'], [5, 'points de confident à distance'], [8, 'alerte de fusion garantie'], [10, 'meilleures réponses affichées à l\'écran']], Han: [[1, 'personnaliser les pistolets'], [3, 'altérations sur les pistolets'], [5, 'personnalisation à moitié prix'], [7, 'pistolets haut de gamme'], [10, 'personnalisation gratuite']],
  Dea: [[1, 'soins de la clinique'], [3, 'meilleurs soins'], [5, 'objets de soutien et accessoires'], [7, 'toute la clinique à moitié prix'], [10, 'objets de réanimation']], Tem: [[1, 'temps libre pendant ses cours'], [3, 'elle fait ton café ou ta lessive'], [5, 'temps libre dans les autres cours'], [7, 'elle cuisine ou fabrique pour toi'], [10, 'sortir le soir après un Palais ou le Mémento']],
  Dev: [[1, 'alerte réduite dans les salles sûres'], [3, 'alerte qui monte moins vite'], [5, 'alerte de départ plus basse'], [7, 'alerte de départ encore plus basse'], [10, 'embuscade même en alerte haute']], Tow: [[1, 'mettre à terre au pistolet, 1 fois'], [2, 'ennemis affaiblis après une embuscade'], [5, 'altérations au pistolet plus fréquentes'], [6, 'mettre à terre au pistolet, 3 fois'], [8, 'embuscade au pistolet plus forte'], [10, 'ton pistolet perce toutes les résistances']],
  Sta: [[1, 'changer d\'équipier pendant ton tour'], [3, 'la réserve attaque en renfort'], [5, 'fuir même encerclé'], [7, 'argent doublé si tu gagnes en un tour'], [9, 'fuite instantanée'], [10, 'changer d\'équipier à tout moment']], Moo: [[2, 'la réserve gagne de l\'expérience'], [3, 'plus d\'expérience'], [5, 'plus d\'expérience pour la réserve'], [7, 'beaucoup plus d\'expérience'], [10, 'la réserve gagne autant que l\'équipe']],
  Sun: [[2, 'demander argent ou objets en plus'], [3, 'demander beaucoup plus d\'argent'], [5, 'objets rares plus fréquents'], [8, 'recruter parfois sans négocier'], [10, 'recruter des personas au-dessus de ton niveau']], Fai: [[2, 'embuscade même quand tu es repéré'], [4, 'embuscade au grappin'], [5, 'sa suite en janvier, rangs 6 à 10'], [10, 'évolution de son persona']],
  Cou: [[3, 'commencer parfois avec Charge et Concentration'], [5, 'regagner des PS quand tu es à sec'], [9, 'tout le troisième trimestre et la vraie fin']]
};
// Rang où l'essentiel est déjà acquis : base du plan allégé
const UTILE = { Pri: 7, Ems: 5, Emp: 5, Hie: 6, Lov: 5, Cha: 7, Jus: 8, Her: 7, For: 5, Han: 5, Dea: 7, Tem: 10, Dev: 7, Tow: 6, Sta: 1, Moo: 7, Sun: 5, Fai: 5, Cou: 9 };
const MODES = { tout: ['Tout au max', 'Tous les confidents au bout. Peu de temps libre.'], utile: ['Vraie fin et bonus utiles', 'Chacun s\'arrête à son rang le plus rentable. Tu souffles.'], fin: ['Vraie fin seulement', 'Maruki, Akechi et Kasumi. Le reste du temps est à toi.'] };
const FUS = ['Jack Frost avec Mabufu : Jack Frost l\'apprend au niveau 12', 'Ame-no-Uzume avec Frei : Inugami (Frei) × Angel', 'Flauros avec Tarukaja : Berith × Eligor (Tarukaja) × Orobas', 'Phoenix avec Counter : Yaksini (Counter) × Kelpie', 'Setanta avec Rakukaja : Lamia (Rakukaja) × Silky', 'Neko Shogun avec Dekaja : Kodama × Sudama (Dekaja) × Anzu', 'Lachesis avec Tetraja : Anubis (Tetraja) × Tam Lin', 'Hecatoncheires avec Masukunda : Belphegor (Masukunda) × Isis', 'Bugs avec Samarecarm : Pixie × Pisaca × Hariti (Samarecarm, niveau 41)', 'Seth avec High Counter : Isis (High Counter) × Anubis × Thoth × Horus'];
const ETP = { voie: 'Sécurise la voie jusqu\'au trésor', carte: 'Envoie la carte d\'annonce du vol', coeur: 'Vole le trésor et bats le boss', blocage: 'Avance jusqu\'au blocage', deblocage: 'Fais sauter le blocage', explore: 'Avance le plus loin possible' };
const ETC = { voie: 'voie sécurisée', carte: 'carte envoyée', coeur: 'cœur volé', blocage: 'blocage atteint', deblocage: 'blocage levé' };
const etp = (k, q) => k === 7 && q === 'blocage' ? 'Va au bout du nouveau chemin du Mémento' : q === 'coeur' && (k === 3 || k === 6) ? 'Envoie la carte et bats le boss, le même jour' : ETP[q];
const etc = (k, q) => k === 7 && q === 'blocage' ? 'bout du Mémento atteint' : ETC[q];

let D = [], M = null, etat = {}, sale = {}, pret = false, dbc = null, mois = '4', vueCour = 'jour', sInfo = 'lieux';
let P = null, br = null, edite = false, R = null, vu = null, guideSeul = false, ouvreAutres = [false, false], avantFin = null, nbLignes = 14, essais = {}, travail = 0, avance = 0;
const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
etat = lire('p5r-coches', {}); sale = lire('p5r-attente', {}); guideSeul = lire('p5r-guide', false);
$('#rom').value = lire('p5r-rom', ''); $('#cache').checked = lire('p5r-cache', false);
const copie = o => JSON.parse(JSON.stringify(o));
const cle = d => 'j' + d.replace('/', '-'), fait = (d, i) => (etat[cle(d)] || []).includes(i), idx = d => M.i(d);
const unites = d => { const m = new Map(); for (const x of d.x) { if (x.info) continue; const k = x.alt || x.i; m.set(k, (m.get(k) || false) || fait(d.d, x.i)); } return [...m.values()]; };
const compte = ds => { let a = 0, b = 0; for (const d of ds) for (const v of unites(d)) { b++; if (v) a++; } return [a, b]; };
const duMois = m => D.filter(d => d.d.split('/')[0] === m);
const premier = () => D.find(d => unites(d).some(v => !v)) || D[D.length - 1];
const montre = x => !(x.rom && $('#rom').value && x.rom !== $('#rom').value);
const pluriel = (n, s, p) => n + ' ' + (n > 1 ? p || s + 's' : s);
const jm = d => D[idx(d)].l.split(' ').slice(1).join(' ');
const abr = n => { const [a, b] = D[n].l.split(' '); return a.slice(0, 3) + '. ' + String(parseInt(b)).padStart(2, '0') + '/' + D[n].d.split('/')[0].padStart(2, '0'); };
const yen = v => v.toLocaleString('fr-FR').replace(/\s/g, ' ') + ' ¥';
let tt; function dire(t) { const b = $('#toast'); b.textContent = t; b.hidden = false; clearTimeout(tt); tt = setTimeout(() => { b.hidden = true; }, 5000); }

// ---------- Réponses et points ----------
const mult = (c, n) => { const o = P ? P.opt : { pers: true }, lyc = P5R.LYCEE.has(c), k = P ? P.st.Connaissance : 5; return (o.pers && n >= idx('4/20') ? 1.5 : 1) * (!lyc ? 1 : n >= idx('10/24') && k >= 5 ? 1.5 : n >= idx('7/19') && k >= 4 ? 1.2 : 1); };
const ARC = Object.fromEntries(CS.map(c => [NOM[c][1], c]));
function reponses(c, conf, n) {
  let h = '', i = 0; const pt = v => v ? '+' + Math.floor(v * mult(conf, n)) : '';
  while (i < c.length) {
    const x = c[i];
    if (x[0] === 'a') { let k = 1; while (c[i + k] && c[i + k][0] === 'a') k++; h += `<li class="x"><span class="n">libre</span><span class="mut">${k > 1 ? `Les ${k} questions suivantes : réponds ce que tu veux` : 'Réponds ce que tu veux'}</span><span></span></li>`; i += k; continue; }
    if (x[0] === 'i') h += `<li><span class="n a">à faire</span><span>${E(x[1])}</span><span class="t">${pt(x[2])}</span></li>`;
    else h += `<li><span class="n" aria-label="Choix ${x[1]}">${x[1]}</span><span>${x[0] === 'p' ? '<span class="tel">Au téléphone, après</span>' : ''}${E(x[2])}${x[6] ? ' <b class="al">Réponse obligatoire</b>' : ''}${x[5] ? ` <span class="mut">(avec ${E(x[5])})</span>` : ''}<em>${E(x[3])}</em></span><span class="t">${pt(x[4])}</span></li>`;
    i++;
  }
  return `<ol class="rep">${h}</ol>`;
}
const besoin = (c, rk) => (P5R.PTS[c] || {})[Math.floor(rk)];
function ptsTexte(x, c, n, rep) { const b = besoin(c, x.rk); if (!b || x.rk % 1 || !x.p) return ''; const g = rep.reduce((a, q) => a + ('cp'.includes(q[0]) && q[4] ? Math.floor(q[4] * mult(c, n)) : 0), 0); return `<p class="pt">Ces réponses donnent ${g} points. ${b[1] ? `Il en faut ${b[1]} pour ouvrir le rang ${x.rk + 1}.` : `Le rang ${x.rk + 1} ne demande pas de points.`}</p>`; }

// ---------- Où trouver un confident à une date donnée ----------
function lieu(c, n, x) {
  const e = M.jour[n].ecole;
  if (x.rk < 1 || x.rk % 1) return x.w;
  if (c === 'Pri') return n >= idx('11/26') ? 'Station Aoyama-Itchome, quai du métro' : e ? 'Lycée Shujin, salle du conseil des élèves' : 'Devant le portail du lycée Shujin';
  if (c === 'Lov') return e ? 'Lycée Shujin, salle de classe 2-D' : 'Shibuya, galerie marchande souterraine';
  if (c === 'Cha') return x.rk === 7 ? 'Il t\'écrit le soir, un mercredi ou un vendredi : accepte l\'invitation' : e ? 'Lycée Shujin, couloir devant la 2-D' : 'Shibuya, salle d\'arcade de Central Street';
  if (c === 'Moo') return n < idx('6/21') ? 'Shibuya, Central Street' : n < idx('9/02') ? 'Shinjuku' : 'Akihabara';
  if (c === 'Jus' && x.rk === 6) return 'Au Leblanc, le soir. S\'il n\'y est pas : Kichijoji, devant le Penguin Sniper';
  if (c === 'Dea') return 'Yongen-Jaya, clinique Takemi';
  return x.w;
}
const evt = (c, rk) => { const o = []; for (const d of D) for (const x of d.x) if (x.cf === c && x.rk === rk && montre(x)) o.push(x); return o; };

// ---------- État de la partie ----------
const statGuide = (s, n) => { let r = 1; for (let i = 0; i < n; i++) for (const x of D[i].x) for (const g of x.g || []) if (g[0] === 'l' && g[1].startsWith(s + ' niveau')) r = Math.max(r, +g[1].match(/\d/)[0]); return r; };
const rangGuide = (c, n) => { let r = 0; for (let i = 0; i < n; i++) for (const x of D[i].x) if (x.cf === c && montre(x)) r = Math.max(r, Math.floor(x.rk)); return r; };
const palGuide = n => Object.fromEntries(P5R.PALAIS.map((p, k) => { if (n >= idx(p.fin)) return [p.id, p.et.length]; let v = 0; for (let i = 0; i < n; i++) for (const x of D[i].x) if (/^Palais/.test(x.t) && x.t.includes(p.id)) v = /vole le/.test(x.t) ? p.et.length : /sécurise/.test(x.t) ? p.et.findIndex(e => e[0] === 'voie') + 1 : /sauter/.test(x.t) ? 2 : /blocage/.test(x.t) ? 1 : v; return [p.id, v]; }));
const titreEn = t => (t.match(/\(([^()]*)\)$/) || [])[1];
const reqGuide = (n, coche) => { const o = []; for (let i = 0; i < n; i++) for (const x of D[i].x) if (x.rq && (!coche || fait(D[i].d, x.i))) for (const r of x.rq) if (!(titreEn(r[0]) === "Winners Don't Use Cheats" && /^Tente/.test(r[3]))) o.push(titreEn(r[0])); return o; };
const autoRang = (c, n) => { let r = 0; for (const e of M.ET[c]) if (e.auto && e.n < n && !(['Jus', 'Cou'].includes(c) && e.rk >= 9)) r = Math.max(r, e.rk); return r; };
const maxRang = (c, n) => { const e = M.ET[c][0]; if (n >= idx('1/13')) return 11; return c === 'Cou' && n < idx('11/18') ? 9 : c === 'Jus' && n < idx('11/18') ? 8 : c === 'Fai' ? 5 : 10; };
const modele = (n, g) => ({ d: D[n].d, suivi: D[g].d, st: Object.fromEntries(ST.map(s => [s, statGuide(s, g)])), rg: { Str: 0, ...Object.fromEntries(CS.map(c => [c, Math.min(maxRang(c, n), Math.max(autoRang(c, n), rangGuide(c, g)))])) }, pal: { ...palGuide(n), ...Object.fromEntries(P5R.PALAIS.filter(p => n < idx(p.fin)).map(p => [p.id, n >= idx(p.debut) ? palGuide(g)[p.id] : 0])) }, opt: { pers: true, argent: true, visites: 1 }, avant: true });
const choixMode = m => Object.fromEntries(CS.map(c => [c, m === 'tout' ? 'max' : c === 'Cou' || c === 'Jus' ? 'max' : m === 'utile' || c === 'Fai' ? 'utile' : 'non']));
// Une sauvegarde de l'ancienne version n'a que la date, les stats et les rangs
function completer(p) {
  const n = idx(p.d); p.opt = { pers: true, argent: true, visites: 1, ...p.opt }; p.rg.Str = p.rg.Str || 0; for (const c of CS) p.rg[c] = p.rg[c] || 0;
  if (!p.pal) { p.pal = Object.fromEntries(P5R.PALAIS.map(q => { if (n >= idx(q.fin)) return [q.id, q.et.length]; let v = 0; for (const d of D) for (const x of d.x) if (/^Palais/.test(x.t) && x.t.includes(q.id) && fait(d.d, x.i)) v = Math.max(v, /vole le/.test(x.t) ? q.et.length : /sécurise/.test(x.t) ? q.et.findIndex(e => e[0] === 'voie') + 1 : /sauter/.test(x.t) ? 2 : 1); return [q.id, v]; })); }
  if (!p.req) p.req = reqGuide(n, true);
  if (!p.choix) { p.mode = 'tout'; p.choix = choixMode('tout'); }
  p.fini = p.fini || [false, false]; p.hist = p.hist || [null, null]; return p;
}
function partieLire() { try { const t = etat.partie?.[0], v = t ? JSON.parse(t) : null; P = v && v.rg && v.st && idx(v.d) >= 0 ? completer(v) : null; } catch { P = null; } }
function partieGarder() { garder('partie', P ? [JSON.stringify(P)] : []); }
function regler(p) { p.but = {}; for (const c of CS) p.but[c] = p.choix[c] === 'utile' ? UTILE[c] : 10; const ms = { Cou: 4, Jus: 3, Fai: 3 }; return Object.fromEntries(CS.map(c => [c, p.choix[c] === 'non' ? 0 : p.choix[c] === 'top' ? 6 : ms[c] || 1])); }

// ---------- Calcul du plan, par petites tranches pour ne pas figer le téléphone ----------
function chercher(p, v, n, depuis, suite, vif) {
  const id = vif ? ++travail : travail, c = M.chercher(p, v, n, depuis);
  const tour = () => { if (id !== travail) { if (!vif) comparer.en = null; return; } const t = performance.now(); let f = false; while (!f && performance.now() - t < 28) f = c.pas(1); if (vif) { avance = c.part; const b = $('.barre i'); if (b) b.style.width = Math.round(avance * 100) + '%'; } f ? suite(c.fin()) : setTimeout(tour, 0); };
  setTimeout(tour, 0);
}
function calculer(neuf) {
  if (!P) { R = null; return; }
  const v = regler(P); let r = null;
  if (P.G) { r = M.jouer(P, P.G, true); r.val = M.valeur(r, v, P); }
  if (r && !neuf && r.val >= (P.sc ?? 1e9) - 0.05) { r.complet = CS.every(c => !v[c] || r.fin[c] >= M.but(c, P)); R = r; avance = 0; geler(); return; }
  R = r || M.jouer(P, M.genes(v), true); R.brouillon = true; avance = 0.02;
  chercher(P, v, 500, neuf === 'zero' ? null : P.G, f => { R = f; P.G = f.G; P.sc = M.valeur(f, v, P); avance = 0; geler(); partieGarder(); rendre(true); }, true);
}
// Le programme du jour ne bouge plus une fois affiché
function geler() { const L = R && R.log[0]; if (!L || D[L.n].d !== P.d) return; if (!P.jr || P.jr.d !== P.d) P.jr = { d: P.d, a: L.a, lect: L.lect }; else for (const s of [0, 1]) if (!P.fini[s] && !P.jr.fixe?.[s]) P.jr.a[s] = L.a[s]; }
const jourPlan = n => { if (P && D[n].d === P.d && P.jr && P.jr.d === P.d) return P.jr; return R && R.log.find(L => L.n === n); };

// ---------- Cases ----------
function garder(k, liste) { etat[k] = liste; sale[k] = Date.now() + '-' + compteur++; ecrire('p5r-coches', etat); ecrire('p5r-attente', sale); pousser(); }
const noter = (d, l) => garder(cle(d), l);
let enCours = false, compteur = 1;
async function pousser() { if (!dbc || enCours) return; enCours = true; try { let k; while (k = Object.keys(sale)[0]) { const v = [...(etat[k] || [])], t = sale[k]; await dbc.doc(k).set({ f: v }); if (sale[k] === t) delete sale[k]; ecrire('p5r-attente', sale); } } catch { setTimeout(pousser, 15000); } finally { enCours = false; } }
function cocher(d, i, ok) { const l = (etat[cle(d)] || []).filter(x => x !== i); if (ok) l.push(i); noter(d, l); }
// Met les cases des rangs en accord avec la partie
function cocherRangs(cs) { for (const d of D) { const l = new Set(etat[cle(d.d)] || []), t = l.size; let ch = false; for (const x of d.x) if (x.cf && cs.includes(x.cf) && montre(x)) { const ok = x.rk <= (P.demi?.[x.cf] || P.rg[x.cf]); if (ok !== l.has(x.i)) { ok ? l.add(x.i) : l.delete(x.i); ch = true; } } if (ch) noter(d.d, [...l]); } }
function cocherActe(a) {
  if (a.t === 'rang') cocherRangs([a.c]);
  const f = (re, id) => { for (const d of D) for (const x of d.x) if (re.test(x.t) && (!id || x.t.includes(id)) && !fait(d.d, x.i)) { cocher(d.d, x.i, true); return; } };
  if (a.t === 'palais') { const id = P5R.PALAIS[a.id].id; if (a.q === 'voie') f(/^Palais.*sécurise/, id); if (a.q === 'blocage') f(/^Palais.*jusqu'au blocage/, id); if (a.q === 'deblocage') f(/^Palais.*fais sauter/, id); if (a.q === 'coeur') f(/^Palais.*vole le/, id); if (a.q === 'carte') f(/^Envoie la carte/); }
  if (a.t === 'memento') for (const d of D) for (const x of d.x) if (x.rq && !fait(d.d, x.i) && x.rq.every(r => P.req.includes(titreEn(r[0])) || /^Tente/.test(r[3]) && P.fait?.tente)) cocher(d.d, x.i, true);
}
function rangDepuis(d, i, ok) { if (!P) return; const x = D[idx(d)].x.find(y => y.i === i); if (!x || !x.cf || !(x.cf in P.rg)) return; const c = x.cf; if (x.rk % 1) { if (Math.floor(x.rk) !== P.rg[c]) return; P.demi = P.demi || {}; if (ok) P.demi[c] = x.rk; else delete P.demi[c]; } else { const r = P.rg[c], n = Math.min(x.rk, 11); if (ok && n > r) P.rg[c] = n; else if (!ok && r === n) P.rg[c] = n - 1; else return; if (P.demi) delete P.demi[c]; if (P.pts) delete P.pts[c]; } P.jr = null; partieGarder(); calculer(); }
function statsDepuis(d, i, ok) { if (!P || d !== P.d) return; const x = D[idx(d)].x.find(y => y.i === i); if (!x || x.cf) return; for (const g of x.g || []) { const m = g[1].match(/^(\S+) \+(\d+)$/); if (g[0] !== 's' || !m) continue; const av = P.st[m[1]]; M.gagner(P, m[1], (ok ? 1 : -1) * +m[2]); if (P.st[m[1]] > av) dire(`${m[1]} niveau ${P.st[m[1]]}, d'après mes calculs. Vérifie dans ton menu.`); } partieGarder(); }

// ---------- Vue Aujourd'hui ----------
const coutActe = (a, L) => { if (!a) return 0; let v = 0; if (a.t === 'rang' && a.c === 'Tem' && a.rk >= 1 && a.rk < 10) v += 5000; if (a.t === 'rang' && a.c === 'For' && a.rk === 0.2) v += 100000; if (a.t === 'sortie' && a.cad) v += P5R.CADEAU[a.c][1]; if (a.t === 'sortie' && a.c === 'Tem') v += 5000; if (a.t === 'stat' && a.voy) v += 5000; return v; };
const rangTexte = (c, rk) => rk % 1 || rk < 1 ? 'étape avant le rang ' + (Math.floor(rk) + 1) : 'rang ' + rk;
function bref(a) {
  if (!a) return ''; if (a.t === 'rang') return NOM[a.c][0] + ', ' + rangTexte(a.c, a.rk); if (a.t === 'sortie') return 'Sortie avec ' + NOM[a.c][0];
  if (a.t === 'stat') return a.q + ' (' + a.st + ')'; if (a.t === 'palais') return 'Palais : ' + ETC[a.q || 'voie'] || 'Palais'; if (a.t === 'memento') return a.req.length ? 'Mémento, ' + pluriel(a.req.length, 'requête') : 'Mémento, une tentative';
  if (a.t === 'cafe') return 'Prépare un café au Leblanc'; if (a.t === 'beef') return 'Job au beef bowl'; if (a.t === 'fait') return 'Fait'; return 'Libre';
}
const nomPal = k => P5R.PALAIS[k].nom;
const conditions = (x, c) => (x.req || []).filter(r => /^(Avoir|Futaba|Terminer|Il t'invite)/.test(r) && !(c === 'Hie' && x.rk === 3) && !(c === 'Sun'));
function acteHtml(a, n, s, L) {
  if (a.t === 'rang') {
    const xs = evt(a.c, a.rk), x = xs[0], c = a.c, prep = [];
    if (P.opt.pers && besoin(c, a.rk)) prep.push(`<li>Prends un persona de l'arcane <b>${NOM[c][1]}</b></li>`);
    if (L.lect === c) prep.push(voyance(c, n));
    for (const r of conditions(x, c)) prep.push(`<li>${E(r)}</li>`);
    if (c === 'Jus' && a.rk === 7) prep.push('<li>Avant, essaie d\'envoyer la carte du Casino : la tentative suffit, sans perdre de temps</li>');
    if (c === 'For' && a.rk === 0.2) prep.push('<li>Aie <b>100 000 ¥</b> sur toi</li>'); else if (c === 'Tem' && a.rk >= 1 && a.rk < 10) prep.push('<li>L\'appel coûte 5 000 ¥</li>');
    if (c === 'Dea' && a.rk === 10) prep.push('<li>Si tu sors avec elle, c\'est elle qui vient au Leblanc, le soir</li>');
    const corps = xs.map(y => { const rep = y.cr || y.c; return (y.rom && xs.length > 1 ? `<p class="pt"><b class="al">${y.rom === 'r' ? 'Pour la romance' : 'Pour rester amis'}</b></p>` : '') + (rep ? reponses(rep, c, n) + ptsTexte(y, c, n, rep) : ''); }).join('');
    return `<p class="qui">${NOM[c][0]}<small>${cap(rangTexte(c, a.rk))} <span class="mut">(${NOM[c][1]})</span></small></p><p class="ou">${E(lieu(c, n, x))}</p>${prep.length ? `<ul class="prep">${prep.join('')}</ul>` : ''}${corps || '<p class="pt">Réponds ce que tu veux, aucune réponse ne compte ici.</p>'}${x.cr ? '<p class="pt">Le guide d\'origine prend ici des réponses à 0 point pour débloquer une sortie. Celles-ci t\'évitent de perdre une journée.</p>' : ''}${a.de >= 1 && a.de % 1 === 0 && besoin(c, a.de)?.[1] ? `<details><summary>Et si le rang ne monte pas ?</summary><p class="note">Il te manque des points : le jeu te le dit avant de confirmer. Passe quand même du temps ensemble et offre-lui ${E(P5R.CADEAU[c][0])} (${yen(P5R.CADEAU[c][1])}, ${E(P5R.CADEAU[c][2])}). Puis touche « Autre chose » : le plan remettra ce rang plus tard.</p></details>` : ''}`;
  }
  if (a.t === 'sortie') { const c = a.c, k = P5R.CADEAU[c], x = evt(c, Math.max(1, Math.floor(P.rg[c]) || 1))[0] || {}; return `<p class="qui">${NOM[c][0]}<small>Passe du temps ensemble</small></p><p class="ou">${E(lieu(c, n, { rk: 5, w: (evt(c, 5)[0] || x).w }))}</p><p class="note">Il te manque des points pour le rang suivant : ce moment les donne.</p>${a.cad ? `<ul class="prep"><li>Offre-lui : <b>${E(k[0])}</b>, ${yen(k[1])}. ${E(k[2])}</li></ul>` : ''}`; }
  if (a.t === 'stat') { const pr = prepStat(a); if (a.voy) pr.push(`Avant, chez Chihaya à Shinjuku : voyance de la chance sur ${a.st}, 5 000 ¥`); return `<p class="qui">${E(a.q)}<small>${a.st} +${a.g}${a.up ? `, tu passes niveau ${a.up}` : ''}</small></p><p class="ou">${E(a.w)}</p>${pr.length ? `<ul class="prep">${pr.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${pourquoi(a.st)}`; }
  if (a.t === 'cafe') return '<p class="qui">Prépare un café<small>Débloque le rang 3 de Sojiro, Charme +2</small></p><p class="ou">Leblanc, côté gauche du comptoir</p>';
  if (a.t === 'beef') return `<p class="qui">Job au beef bowl<small>Service ${a.k || 1} sur 2 pour débloquer Yoshida, Dextérité +3</small></p><p class="ou">Shibuya, Central Street</p><p class="pt">La première fois, consulte les offres d'emploi dans le passage souterrain. Mémorise bien les commandes.</p>`;
  if (a.t === 'palais') {
    const p = P5R.PALAIS[a.id], e = p.et.find(z => z[0] === a.q), astuce = D.flatMap(d => d.x).find(x => /^Palais/.test(x.t) && x.t.includes(p.id) && x.n && (a.q !== 'coeur' ? /sécurise/.test(x.t) : /vole/.test(x.t)));
    return `<p class="qui">${E(etp(a.id, a.q))}<small>${E(p.nom)}</small></p>${e ? `<p class="note">Dernier jour possible : <b>${jm(e[1])}</b></p>` : ''}${a.q === 'voie' || a.q === 'explore' ? '<ul class="prep"><li>Fais le plein de café, curry et objets de PS avant d\'entrer</li><li>Sors par une salle sûre si tu es à sec, tu reprendras là</li></ul>' : ''}${a.q === 'carte' ? '<ul class="prep"><li>Fais-le dès le lendemain de la voie : tes équipiers ne sortent plus avec toi entre les deux</li><li>Le lendemain, tu ne pourras rien faire d\'autre que le boss</li></ul>' : ''}${astuce ? `<p class="pt">${E(astuce.n)}</p>` : ''}`;
  }
  if (a.t === 'memento') { const l = a.req.map(t => REQ.find(r => r[1] === t)).filter(Boolean); return `<p class="qui">Mémento<small>${a.req.length ? pluriel(a.req.length, 'requête') : 'Une tentative'} en une visite</small></p><p class="ou">Station de Shibuya, puis l'application Métavers</p><ul class="rq">${l.map(r => `<li><b>${E(r[3])}</b> ${E(r[0])}<em>Cible : ${E(r[2])}. Faiblesse : ${E(r[4])}</em></li>`).join('')}${a.tente ? '<li><b>Akzeriyyuth 5</b> Les gagnants ne trichent pas<em>Perds le combat exprès : ça débloque Shinya. D\'abord, enquête à la salle d\'arcade de Shibuya.</em></li>' : ''}</ul><p class="pt">Lis tes messages avant d'y aller, et va jusqu'à l'escalier bloqué suivant.</p>`; }
  return `<p class="qui">Temps libre<small>${a.maison ? 'Tu restes au Leblanc ce soir' : 'Rien d\'urgent'}</small></p><p class="note">${a.maison ? 'Fabrique des outils, lis un livre ou étudie.' : 'Avance un Palais, gagne de l\'argent dans le Mémento ou vois qui tu veux.'}</p>`;
}
const achete = re => D.some(d => d.x.some(x => re.test(x.t) && fait(d.d, x.i)));
function prepStat(a) {
  const o = [];
  if (/^DVD/.test(a.q)) { const m = []; if (!achete(/^Achète le lecteur DVD/)) m.push('le lecteur DVD, 2 800 ¥ à la brocante de Yongen-Jaya'); if (!achete(/^Prends la carte de membre/)) m.push('la carte de membre, 4 800 ¥ au loueur de Shibuya'); if (m.length) o.push('Il te faut ' + m.join(' et ')); o.push('Loue-le gratuitement à Shibuya, Central Street, un seul à la fois. Il se regarde deux fois'); }
  if (/^Jeu rétro/.test(a.q)) { if (!achete(/^Achète la console rétro/)) o.push('Il te faut la console Famidrive, 5 000 ¥ à la brocante de Yongen-Jaya'); o.push('Réussis le mini-jeu pour passer au niveau suivant'); }
  if (/^Job/.test(a.q) && !achete(/^Job/)) o.push('La première fois, consulte les offres d\'emploi dans le passage souterrain de Shibuya');
  if (/fleuriste/.test(a.q) && a.g >= 5) o.push('Réussis le bouquet demandé pour avoir le bonus');
  return o;
}
const cap = s => s[0].toUpperCase() + s.slice(1);
const voyance = (c, n) => `<li class="cb"><label for="lect"><input type="checkbox" id="lect" data-lect="${c}"${P.lu ? ' checked' : ''}${D[n].d === P.d ? '' : ' disabled'}><span>Voyance d'affinité sur <b>${NOM[c][0]}</b> chez Chihaya, Shinjuku. 5 000 ¥, ne prend pas de temps</span></label></li>`;
function pourquoi(st) { const o = []; for (const c of CS) if (P.choix[c] !== 'non') for (const x of M.ET[c]) if (x.rk > P.rg[c] && x.rk <= P.but?.[c]) for (const [t, k] of x.st) if (t === st && P.st[st] < k) o.push([k, NOM[c][0]]); o.sort((a, b) => a[0] - b[0]); if (!o.length) return ''; const k = o[0][0]; return `<p class="pt">Niveau ${k} demandé par ${[...new Set(o.filter(x => x[0] === k).map(x => x[1]))].join(', ')}.</p>`; }
// Tout ce qui est possible dans ce créneau, et pourquoi le reste ne l'est pas
function autres(n, s, deja) {
  const S = M.etatDe(P), ok = [], non = [], maison = s === 1 && (P.maison || !D[n].av[1].length);
  if (s === 0) { const k = M.palFen[n]; if (k >= 0 && S.pal[k] < P5R.PALAIS[k].et.length) ok.push([{ t: 'palais', id: k, q: P5R.PALAIS[k].et[S.pal[k]][0] }, nomPal(k)]); if (n >= idx('5/24')) { const r = M.reqDispo(S, n).map(x => x[0]).filter(t => t !== "Winners Don't Use Cheats" || S.rg.Tow >= 1), te = !S.tente && n >= idx('9/04') && M.palFini(S, 'Pyramide'); if (r.length || te) ok.push([{ t: 'memento', req: r, tente: te }, 'Avance tes requêtes']); } }
  if (!maison) for (const c of CS) {
    const x = M.suivante(S, c); if (!x || x.auto || (x.s !== s)) continue; const f = M.freins(S, c, n, s, P);
    if (f.length) { if (S.rg[c] > 0 || x.n <= n) non.push([c, x, f[0]]); continue; }
    const m = M.manquePts(S, c); ok.push([m ? { t: 'sortie', c, cad: !!P5R.CADEAU[c] && P.opt.argent !== false } : { t: 'rang', c, rk: x.rk, de: S.rg[c] }, m ? `Il manque ${m} points pour le rang suivant` : 'Prêt à monter']);
  }
  for (const st of ST) if (P.st[st] < 5) { const m = M.monter(st, n, s, S, maison); if (m) ok.push([{ t: 'stat', st, q: m[1], w: m[2], id: m[3], g: Math.floor(m[0]) }, m[2]]); }
  autres.l = autres.l || [[], []]; autres.l[s] = ok.map(o => o[0]);
  const cle = a => a.t + (a.c || a.st || '');
  return `<div class="autres"><h3>Possible à la place</h3>${ok.map((o, i) => deja && cle(o[0]) === cle(deja) ? '' : `<button type="button" class="o" data-choix="${i}" data-s="${s}">${E(bref(o[0]))}<small>${E(o[1])}</small></button>`).join('')}<button type="button" class="o" data-rate="${s}">J'ai fait autre chose ou j'ai raté ce créneau<small>Le plan se recalcule sans ce créneau</small></button>${non.length ? `<details><summary>Pas possible aujourd'hui (${non.length})</summary>${non.map(([c, x, f]) => `<p class="note"><b>${NOM[c][0]}, ${rangTexte(c, x.rk)}</b> : ${E(f)}</p>`).join('')}</details>` : ''}</div>`;
}
const CRENEAU = /^(Job |Fabrique|Regarde le DVD|Joue à|Va aux|Va voir|Va au maid|Va pêcher|Va jusqu|Relève|Nettoie|Mange|Répare|Billard|Fléchettes|Prépare du café|Temps libre)/, HORSPLAN = /^(Voyance|Appelle Kawakami|Ressors|Ramasse|Récupère|Sauvegarde|À partir|Palais|Mémento|Essaie|Envoie)/;
const gratuit = x => !x.cf && x.k !== 'h' && x.k !== 'q' && !x.info && !HORSPLAN.test(x.t) && !(CRENEAU.test(x.t) && x.s !== 'c') && !(/^Lis «/.test(x.t) && !'tc'.includes(x.s));
const caseQ = (d, x) => `<div class="qz"><input type="checkbox" id="q-${x.i}" data-d="${d.d}" data-i="${x.i}"${fait(d.d, x.i) ? ' checked' : ''}><label for="q-${x.i}">${E(x.t)}${x.q.map(q => `<b>${E(q[0])}</b>${q[1] && q[1] !== q[0] ? `<em>${E(q[1])}</em>` : ''}`).join('')}</label></div>`;
function echeances(n) {
  const o = [], k = M.palFen[n], S = P && M.etatDe(P);
  if (k >= 0) { const p = P5R.PALAIS[k], v = P ? S.pal[k] : 0; if (P && v < p.et.length) { const e = p.et[v], der = p.et[p.et.length - 1], q = idx(der[1]); let libres = 0; for (let i = n + (P.fini[0] && D[n].d === P.d ? 1 : 0); i <= q; i++) if (M.jour[i].libre[0]) libres++; const faut = p.et.length - v; o.push([idx(e[1]), libres < faut ? `<span class="al">Trop tard pour finir le ${E(p.nom)} : il faut ${pluriel(faut, 'après-midi', 'après-midi')}, il en reste ${libres}. Recharge une sauvegarde plus ancienne.</span>` : `<span><b>${E(p.nom)}</b> : ${etc(k, e[0])} ${idx(e[1]) === n ? '<b>aujourd\'hui dernier délai</b>' : 'au plus tard le ' + jm(e[1])}. ${pluriel(libres, 'après-midi libre', 'après-midi libres')} pour ${pluriel(faut, 'étape')}.</span>`]); } }
  if (P) for (const c of ['Sun', 'Cou', 'Jus', 'Fai']) { const [d, r] = P5R.LIMITE[c], q = idx(d); if (P.choix[c] !== 'non' && P.rg[c] < Math.min(r, P.but?.[c] || 10) && n <= q && q - n <= 45) { const c0 = M.CREN[c][n] - (M.CREN[c][q + 1] || 0); o.push([q, `<span><b>${NOM[c][0]}</b> : rang ${Math.min(r, P.but?.[c] || 10)} au plus tard le ${jm(d)}. Tu es au ${P.rg[c]}, encore ${pluriel(c0, 'jour possible', 'jours possibles')}.</span>`]); } }
  return o.sort((a, b) => a[0] - b[0]).slice(0, 3);
}
function rendreJour(garde) {
  const n = vu ?? (P ? idx(P.d) : idx(premier().d)), d = D[n], j = M.jour[n], actuel = P && d.d === P.d, plan = P && !guideSeul, L = plan ? jourPlan(n) : null, [jn, q, m] = d.l.split(' ');
  $('#dat').innerHTML = `<b>${parseInt(q)}</b><span>${cap(m)}<em>${cap(jn)}, ${!P ? 'jour du guide' : actuel ? 'ta date' : n > idx(P.d) ? 'aperçu' : 'déjà passé'}</em></span>`;
  $('#prec').disabled = n <= 0; $('#suiv').disabled = n >= D.length - 1;
  let h = '';
  if (P) h += `<div class="seg" role="group" aria-label="Affichage"><button type="button" data-g="0" aria-pressed="${!guideSeul}">Mon plan</button><button type="button" data-g="1" aria-pressed="${guideSeul}">Le guide</button></div>`;
  else h += `<div class="ech"><p>En retard, ou pas au même rang que le guide ? Donne ta date et tes niveaux, je calcule un plan de rattrapage.</p><button type="button" class="bt" data-aller="rattraper">Dire où j'en suis</button></div>`;
  if (vu !== null && P && !actuel) h += `<p class="mom" style="margin-top:12px"><button type="button" class="lien" data-retour>Revenir à ma date, le ${jm(P.d)}</button></p>`;
  const ec = echeances(n); if (ec.length) h += `<div class="ech">${ec.map(e => `<p>${e[1]}</p>`).join('')}</div>`;
  if (R && R.brouillon && plan) h += '<p class="pt">Je cherche un meilleur plan…</p><div class="barre"><i style="width:' + Math.round(avance * 100) + '%"></i></div>';
  if (!plan) {
    let b = ''; for (const s of 'tcjs') { const y = d.x.filter(x => x.s === s && montre(x)); if (y.length) b += `<section class="mom"><h2>${SLOT[s]}${(d.r || []).includes(s) ? '<span class="pluie">Pluie</span>' : ''}</h2>${y.map(x => tache(d, x)).join('')}</section>`; }
    h += b || '<p class="mom">Rien à faire, l\'histoire avance toute seule.</p>';
  } else {
    const qs = d.x.filter(x => x.k === 'q' && x.s === 'c'); if (qs.length) h += `<section class="mom"><h2>En classe</h2>${qs.map(x => caseQ(d, x)).join('')}</section>`;
    let b = ''; const argent = (L ? L.a : []).reduce((a, x) => a + coutActe(x), 0) + (L && L.lect ? 5000 : 0);
    for (const s of [0, 1]) {
      const titre = `<h2>${s ? 'Le soir' : 'En journée'}${j.pluie[s] ? '<span class="pluie">Pluie</span>' : ''}</h2>`, a = L && L.a[s];
      if (actuel && P.fini[s]) { b += `<section class="mom">${titre}<div class="carte ok"><span>${E(P.hist[s]?.txt || 'Fait')}</span><button type="button" class="lien" data-annule="${s}">Annuler</button></div></section>`; continue; }
      if (!a || a.t === 'fait') { b += `<section class="mom">${titre}<p class="mut">L'histoire prend la main, tu ne choisis rien.</p></section>`; continue; }
      b += `<section class="mom">${titre}<div class="carte">${acteHtml(a, n, s, L)}${actuel ? `<div class="bts"><button type="button" class="bt" data-fait="${s}">C'est fait</button><button type="button" class="bt b" data-autre="${s}" aria-expanded="${ouvreAutres[s]}">Autre chose</button></div>${ouvreAutres[s] ? autres(n, s, a) : ''}` : ''}</div></section>`;
    }
    h += L || j.libre[0] || j.libre[1] ? `<div class="deux">${b}</div>` : '<p class="mom">Pas de temps libre aujourd\'hui, l\'histoire avance.</p>';
    if (argent) h += `<p class="pt">Argent à prévoir : <b>${yen(argent)}</b></p>`;
    const seul = L && L.lect && !L.a.some(a => a && a.t === 'rang' && a.c === L.lect) && j.libre.some(Boolean);
    const gr = d.x.filter(x => gratuit(x) && !(/^Vérifie ton billet/.test(x.t) && !D.some(y => y.x.some(z => /^Achète un billet/.test(z.t) && fait(y.d, z.i))))), mc = d.x.filter(x => x.k === 'q' && x.s !== 'c');
    if (gr.length || mc.length || seul) h += `<section class="mom"><h2>Sans perdre de temps</h2>${seul ? `<ul class="prep">${voyance(L.lect, n)}</ul>` : ''}${mc.concat(gr).map(x => tache(d, x)).join('')}</section>`;
    const lib = d.x.filter(x => x.auto); if (lib.length) h += `<p class="pt">L'histoire s'en charge : ${lib.map(x => E(x.t.replace(' : ', ', '))).join(' ; ')}.</p>`;
  }
  if (actuel && n < D.length - 1) { const k = suivantJour(n); h += `<div class="fin"><button type="button" class="bt w" data-avance>Journée finie, passer au ${D[k].l}</button></div>`; } else h += '<div class="fin"></div>';
  $('#jr').innerHTML = h; if (!garde) scrollTo(0, 0);
}
const suivantJour = n => { do n++; while (n < D.length - 1 && !M.jour[n].libre[0] && !M.jour[n].libre[1] && !D[n].x.length); return Math.min(n, D.length - 1); };

// ---------- Vue Rattraper ----------
function formulaire() {
  const n = idx(br.d), g = idx(br.suivi), sel = (id, d, max) => { const m = d.split('/')[0]; return `<div class="dates"><select id="${id}m" aria-label="Mois">${MOIS.filter(x => idx(duMois(x[0])[0].d) <= max).map(x => `<option value="${x[0]}"${x[0] === m ? ' selected' : ''}>${x[2]}</option>`).join('')}</select><select id="${id}j" aria-label="Jour">${duMois(m).filter(x => idx(x.d) <= max).map(x => `<option value="${x.d}"${x.d === d ? ' selected' : ''}>${x.l.split(' ').slice(0, 2).join(' ')}</option>`).join('')}</select></div>`; };
  const pas = (k, c, v, min, max) => `<span class="pas"><button type="button" data-pas="${k}" data-c="${c}" data-v="-1" aria-label="Moins"${v <= min ? ' disabled' : ''}>−</button><output>${v}</output><button type="button" data-pas="${k}" data-c="${c}" data-v="1" aria-label="Plus"${v >= max ? ' disabled' : ''}>+</button></span>`;
  const k = M.palFen[n], p = P5R.PALAIS[k], vus = CS.filter(c => M.ET[c][0].n <= n + 3 || br.rg[c] > 0), pas0 = CS.filter(c => !vus.includes(c));
  const lig = c => `<div><span>${NOM[c][0]}<small>${NOM[c][1]}, guide : ${Math.min(maxRang(c, n), rangGuide(c, n))}</small></span>${pas('rg', c, br.rg[c], autoRang(c, n), maxRang(c, n))}</div>`;
  return `<div class="f"><h2>Ta date dans le jeu</h2>${sel('f', br.d, D.length - 1)}</div>
  <div class="f"><h2>Tu as suivi le guide jusqu'à quand ?</h2><p>Je remplis tes niveaux d'un coup avec cette date. Corrige ensuite ce qui est différent.</p>${sel('g', br.suivi, n)}</div>
  ${p ? `<div class="f rad"><h2>${E(p.nom)}</h2>${[['Pas encore', 0], ...p.et.map((e, i) => [cap(etc(k, e[0])), i + 1])].map(([t, v]) => `<label for="pal${v}"><input type="radio" name="pal" id="pal${v}" value="${v}"${(br.pal[p.id] || 0) === v ? ' checked' : ''}>${t}</label>`).join('')}</div>` : ''}
  <div class="f"><h2>Tes stats</h2><div class="niv">${ST.map(s => `<div><span>${s}<small>guide : ${statGuide(s, n)}</small></span>${pas('st', s, br.st[s], 1, 5)}</div>`).join('')}</div></div>
  <div class="f"><h2>Tes confidents</h2><p>Igor, Morgana et Sae montent tout seuls.</p><div class="niv">${vus.map(lig).join('')}</div>${pas0.length ? `<p class="pt">Pas encore disponibles : ${pas0.map(c => NOM[c][0]).join(', ')}.</p>` : ''}</div>
  <div class="f rad"><h2>Ta façon de jouer</h2>${optHtml(br.opt)}<label for="favant"><input type="checkbox" id="favant"${br.avant ? ' checked' : ''}> Cocher les achats, livres et requêtes du guide avant ma dernière date suivie</label></div>
  <div class="colle"><button type="button" class="bt w" data-a="valider">Calculer mon plan</button>${P ? '<button type="button" class="lien" data-a="annuler" style="min-height:44px">Annuler</button>' : ''}</div>`;
}
const optHtml = o => `<label for="opers"><input type="checkbox" id="opers" data-opt="pers"${o.pers ? ' checked' : ''}> J'ai un persona de la bonne arcane avec moi</label><label for="oarg"><input type="checkbox" id="oarg" data-opt="argent"${o.argent !== false ? ' checked' : ''}> J'ai de l'argent pour les voyances et les cadeaux</label><label for="ovis"><input type="checkbox" id="ovis" data-opt="visites"${o.visites > 1 ? ' checked' : ''}> Il me faut deux après-midi pour explorer un Palais</label>`;
const visable = c => c === 'Cou' ? 9 : c === 'Jus' ? 8 : 10;
const atteint = (r, c) => { const f = r.fin[c]; return c === 'Cou' ? Math.min(9, f) : c === 'Jus' ? Math.min(8, f) : f; };
const cibleDe = (ch, c) => ch[c] === 'utile' ? Math.min(UTILE[c], visable(c)) : visable(c);
const tenus = (r, ch) => { const v = CS.filter(c => ch[c] !== 'non'); return v.filter(c => atteint(r, c) >= cibleDe(ch, c)).length + '/' + v.length; };
const auBout = r => CS.filter(c => atteint(r, c) >= visable(c)).length;
const libres = r => r.log.reduce((a, L) => a + L.a.filter(x => x && x.t === 'libre').length, 0);
const datePour = (r, c) => { const b = Math.min(visable(c), r.fin[c]); return r.quand[c + b]; };
function perte(c, f) { return APPORT[c].filter(x => x[0] > f && x[0] <= visable(c)); }
function carteMode(m) { const r = P.mode === m ? R : essais[m]?.r, b = r && !r.brouillon; return `<button type="button" data-mode="${m}" aria-pressed="${P.mode === m}"><b>${MODES[m][0]}</b><small>${MODES[m][1]}</small><i>${b ? tenus(r, P.mode === m ? P.choix : choixMode(m)) : '…'}<small>${b ? pluriel(libres(r), 'créneau libre', 'créneaux libres') : 'calcul'}</small></i></button>`; }
function rattrapage() {
  const n = idx(P.d), r = R, retard = CS.filter(c => P.rg[c] < Math.min(maxRang(c, n), rangGuide(c, n))), pal = r.retard.map(id => P5R.PALAIS.find(p => p.id === id)), vf = r.fin.Cou >= 9, moins = CS.filter(c => atteint(r, c) < visable(c)), fin = P.rg.Cou >= 9 || r.fin.Cou >= 9;
  const voulus = moins.filter(c => P.choix[c] !== 'non' && atteint(r, c) < cibleDe(P.choix, c)), choisis = moins.filter(c => !voulus.includes(c));
  let titre, txt;
  if (r.brouillon) { titre = 'Je calcule ton plan'; txt = 'Quelques secondes : j\'essaie des centaines d\'emplois du temps.'; }
  else if (pal.length) { titre = 'Ce Palais ne passe plus'; txt = `${pal[0].nom} : plus assez d'après-midi d'ici au ${jm(pal[0].et[pal[0].et.length - 1][1])}. Recharge une sauvegarde plus ancienne, puis reviens ici.`; }
  else if (!vf) { titre = 'La vraie fin n\'est plus possible'; txt = 'Maruki ne peut plus atteindre le rang 9 au 17 novembre. La partie s\'arrêtera en décembre. Si tu as une sauvegarde plus ancienne, c\'est le moment.'; }
  else if (!voulus.length) { titre = P.mode === 'tout' ? 'Tout est rattrapable' : 'Ce plan tient'; txt = `${retard.length ? 'Tu as ' + pluriel(retard.length, 'confident') + ' en retard sur le guide, et le temps de ' + (retard.length > 1 ? 'les' : 'le') + ' rattraper.' : 'Tu es au niveau du guide ou devant.'} Il reste ${pluriel(libres(r), 'créneau libre', 'créneaux libres')} dans le plan.`; }
  else { titre = `Il faut lâcher ${voulus.length > 1 ? voulus.length + ' confidents' : NOM[voulus[0]][0]}`; txt = `Je ne trouve pas d'emploi du temps qui amène tout le monde au bout. ${tenus(r, P.choix).replace('/', ' objectifs tenus sur ')}. Choisis ci-dessous ce que tu sacrifies.`; }
  const pertes = l => l.map(c => { const f = atteint(r, c), pe = perte(c, f); return `<div class="perd"><h3>${NOM[c][0]} s'arrête au rang ${f}</h3>${pe.length ? `<ul>${pe.map(x => `<li>${E(x[1])}</li>`).join('')}</ul>` : ''}${c === 'Fai' && !fin && f >= 5 ? '<p class="note">Sa suite se joue en janvier, qui n\'existe pas sans Maruki.</p>' : P5R.LIMITE[c] && n > idx(P5R.LIMITE[c][0]) && P.rg[c] < P5R.LIMITE[c][1] ? '<p class="note">Sa date limite est passée.</p>' : P.choix[c] === 'top' ? '<p class="note">Même en priorité, je ne trouve pas d\'emploi du temps qui l\'amène au bout.</p>' : `<button type="button" class="lien" data-top="${c}">${P.choix[c] === 'max' ? 'Le sauver en priorité, et voir ce que ça coûte' : 'Le pousser au maximum'}</button>`}</div>`; }).join('');
  let ech = ''; if (avantFin && !r.brouillon) { const df = CS.filter(c => Math.min(visable(c), avantFin.fin[c]) !== atteint(r, c)); ech = `<div class="echange"><h3>Ce que ton choix change</h3>${df.length ? df.map(c => `<p>${NOM[c][0]} : rang ${Math.min(visable(c), avantFin.fin[c])} → <b>${atteint(r, c)}</b></p>`).join('') : '<p>Aucun autre confident n\'y perd.</p>'}<button type="button" class="lien" data-a="revenir" style="min-height:44px">Revenir au choix d'avant</button></div>`; }
  const opts = c => [['top', 'Priorité'], ['max', 'Rang max'], ...(UTILE[c] < visable(c) ? [['utile', 'Rang ' + UTILE[c]]] : []), ['non', 'Je laisse']].map(([v, t]) => `<option value="${v}"${P.choix[c] === v ? ' selected' : ''}>${t}</option>`).join('');
  const ligneC = c => { const f = atteint(r, c), q = datePour(r, c), ap = APPORT[c].find(x => x[0] === UTILE[c]); return `<div class="cf"><span><b>${NOM[c][0]}</b><small>${P.rg[c] >= f ? (f >= visable(c) ? 'Au bout' : 'Rang ' + P.rg[c]) : `Rang ${P.rg[c]}, puis ${f}${q !== undefined ? ' le ' + D[q].l.split(' ').slice(1).join(' ') : ''}`}${UTILE[c] < visable(c) ? `<br>Rang ${UTILE[c]} : ${E(ap[1])}` : ''}</small></span><select id="ch-${c}" data-ch="${c}" aria-label="Objectif pour ${NOM[c][0]}">${opts(c)}</select><div class="jauge"><i style="width:${f * 100 / visable(c)}%"></i><i style="width:${Math.min(1, P.rg[c] / visable(c)) * 100}%"></i></div></div>`; };
  const niveaux = []; const cour = { ...P.st }; for (const L of r.log) ST.forEach((s, i) => { if (L.st && L.st[i] > cour[s]) { cour[s] = L.st[i]; niveaux.push([L.n, s, L.st[i]]); } });
  const lignes = r.log.filter(L => L.a.some(Boolean)), prog = lignes.slice(0, nbLignes);
  const cl = a => a && (a.t === 'palais' || a.t === 'memento') ? 'p' : a && a.t === 'libre' ? 'm' : '';
  const lbl = a => a.t === 'palais' ? 'Palais : ' + (a.q === 'explore' ? 'exploration' : etc(a.id, a.q)) : bref(a);
  const manque = D.slice(0, n).flatMap(y => y.x.filter(x => x.k === 'x' && !fait(y.d, x.i) && /^(Lis «|Achète le livre|Billard|Répare|Achète le lecteur|Achète la console|Prends la carte|Emprunte)/.test(x.t)).map(x => ({ y, x })));
  const tete = `<div class="verdict"><h2>${titre}</h2><p>${txt}</p>${r.brouillon ? `<div class="barre"><i style="width:${Math.round(avance * 100)}%"></i></div>` : pal.length ? '<p><button type="button" class="bt" data-a="modifier">Corriger ma date et mes niveaux</button></p>' : `<p><button type="button" class="bt" data-aller="aujourdhui">Voir ce que je fais aujourd'hui</button></p>`}</div>`;
  if (pal.length && !r.brouillon) return tete + `<section class="sec"><h2>${E(pal[0].nom)}, au plus tard</h2><ul class="ech2">${pal[0].et.map(e => `<li>${cap(etc(P5R.PALAIS.indexOf(pal[0]), e[0]))} : <b>${jm(e[1])}</b></li>`).join('')}</ul><p class="pt">Compte un après-midi par étape. En chargeant une sauvegarde plus ancienne, corrige ta date et je refais le plan.</p></section><div class="fin"></div>`;
  return tete + `
  ${ech}
  <section class="sec"><h2>Choisis ton plan</h2><p>À droite, le nombre d'objectifs que tu peux encore tenir.</p><div class="plans">${Object.keys(MODES).map(carteMode).join('')}</div>${P.mode === 'perso' ? '<p class="pt">Tu suis ton propre mélange, réglé plus bas.</p>' : ''}</section>
  ${voulus.length && !r.brouillon ? `<section class="sec"><h2>Ce que tu perds</h2>${pertes(voulus)}</section>` : ''}
  ${choisis.length && !r.brouillon ? `<section class="sec"><details><summary>Ce que ce plan laisse de côté (${choisis.length})</summary>${pertes(choisis)}</details></section>` : ''}
  <section class="sec prog"><h2>Ton programme</h2><p>Touche un jour pour voir le détail et les réponses.</p>${prog.map(L => `<button type="button" data-voir="${L.n}"><b>${abr(L.n)}</b><span>${L.a[0] ? `<span class="${cl(L.a[0])}">${E(lbl(L.a[0]))}</span>` : ''}${L.a[1] ? `<span class="${cl(L.a[1])}">${E('Soir : ' + lbl(L.a[1]))}</span>` : ''}</span></button>`).join('')}${lignes.length > nbLignes ? '<button type="button" class="bt b w" data-a="plus" style="display:block;border:2px solid;margin-top:12px;text-align:center">Voir 14 jours de plus</button>' : ''}</section>
  <section class="sec"><h2>Tes objectifs</h2><p>Change un objectif, le plan se recalcule.</p>${CS.map(ligneC).join('')}</section>
  ${niveaux.length ? `<section class="sec"><h2>Stats à venir</h2><ul class="ech2">${niveaux.slice(0, 12).map(x => `<li><b>${x[1]} niveau ${x[2]}</b> vers le ${jm(D[x[0]].d)}</li>`).join('')}</ul></section>` : ''}
  <section class="sec"><h2>Caroline et Justine</h2>${P.rg.Str >= 10 ? '<p>Rang 10 atteint.</p>' : n < idx('5/18') ? '<p>Elles se débloquent le 18 mai, dans la Chambre de velours.</p>' : `<p>Rang ${P.rg.Str}. Ne prend pas de créneau. Prochaine fusion à leur montrer, avant le 22 décembre :</p><p><b>${E(FUS[P.rg.Str])}</b></p><p style="margin-top:10px"><button type="button" class="bt b" data-a="jumelles">Rang ${P.rg.Str + 1} fait</button></p>`}</section>
  ${manque.length ? `<section class="sec"><details><summary>Achats et livres pas encore cochés (${manque.length})</summary>${manque.slice(0, 20).map(o => `<div class="t"><input type="checkbox" id="m-${o.x.i}" data-md="${o.y.d}" data-mi="${o.x.i}"><div><label for="m-${o.x.i}">${E(o.x.t)}</label><p class="note mut">${E(o.x.w)}</p></div></div>`).join('')}</details></section>` : ''}
  <section class="sec rad"><h2>Réglages</h2>${optHtml(P.opt)}<p style="margin-top:14px"><button type="button" class="bt b w" data-a="modifier">Corriger ma date et mes niveaux</button></p></section><div class="fin"></div>`;
}
const cleEssai = () => JSON.stringify([P.d, P.rg, P.st, P.pal, P.fini, P.opt, (P.req || []).length]);
// Calcule en arrière-plan les plans qu'on n'a pas choisis, pour pouvoir comparer
function comparer() { if (!P || !R || R.brouillon || vueCour !== 'rattraper' || edite) return; const k = cleEssai(), m = Object.keys(MODES).find(x => x !== P.mode && essais[x]?.k !== k); if (!m || comparer.en === m + k) return; comparer.en = m + k; const q = copie(P); q.choix = choixMode(m); const v = regler(q); chercher(q, v, 200, null, r => { comparer.en = null; essais[m] = { k, r }; const b = $(`[data-mode="${m}"]`); if (b) b.outerHTML = carteMode(m); comparer(); }, false); }
function rendreRattraper() { if (!P || edite) { if (!br) { const b = lire('p5r-brouillon2', null); br = b && b.rg && b.pal && idx(b.d) >= 0 ? b : modele(idx(premier().d), idx(premier().d)); } $('#partie').innerHTML = formulaire(); } else { $('#partie').innerHTML = rattrapage(); comparer(); } }
const brouillon = () => { ecrire('p5r-brouillon2', br); const f = document.activeElement, k = f?.dataset?.pas ? [f.dataset.pas, f.dataset.c, f.dataset.v] : null, id = f?.id; rendreRattraper(); const e = k ? [...document.querySelectorAll('[data-pas]')].find(b => b.dataset.pas === k[0] && b.dataset.c === k[1] && b.dataset.v === k[2]) : id && document.getElementById(id); if (e) e.focus({ preventScroll: true }); };
function valider() {
  const n = idx(br.d), g = idx(br.suivi), v = br.avant, vieux = edite ? P : null;
  P = completer({ d: br.d, st: br.st, rg: br.rg, pal: br.pal, opt: br.opt, req: vieux ? vieux.req : v ? reqGuide(g) : [], mode: vieux?.mode || 'tout', choix: vieux?.choix || choixMode('tout'), fait: vieux?.fait });
  if (vieux) { P.demi = Object.fromEntries(Object.entries(vieux.demi || {}).filter(([c, r]) => Math.floor(r) === P.rg[c])); P.pts = Object.fromEntries(Object.entries(vieux.pts || {}).filter(([c]) => vieux.rg[c] === P.rg[c])); P.pst = Object.fromEntries(Object.entries(vieux.pst || {}).filter(([s]) => vieux.st[s] === P.st[s])); }
  edite = false; br = null; ecrire('p5r-brouillon2', null); vu = null; avantFin = null; essais = {}; nbLignes = 14;
  if (v) for (let i = 0; i < g; i++) { const d = D[i], l = new Set(etat[cle(d.d)] || []), t = l.size; for (const x of d.x) if (!x.info && !(x.cf && x.cf in P.rg)) l.add(x.i); if (l.size !== t) noter(d.d, [...l]); }
  cocherRangs(CS); mois = P.d.split('/')[0]; calculer('zero'); partieGarder(); rendre(); scrollTo(0, 0);
}

// ---------- Vue Calendrier (le guide d'origine) ----------
function tache(d, x) {
  const ok = fait(d.d, x.i), id = 'c-' + cle(d.d) + '-' + x.i, n = idx(d.d); let p = '';
  if (x.w) p += `<p class="note mut">${E(x.w)}</p>`;
  if (x.q) p += x.q.map(q => `<p><b>${E(q[0])}</b>${q[1] && q[1] !== q[0] ? ` <span class="mut">(${E(q[1])})</span>` : ''}</p>`).join('');
  if (x.opt === 2) p += '<p class="note">Bonus : sauvegarde avant, regarde l\'événement, puis recharge.</p>';
  if (x.n) p += `<p class="note">${E(x.n)}</p>`;
  if (x.req) p += `<p class="note"><b>Conditions</b> : ${x.req.map(E).join(' ; ')}</p>`;
  if (x.rq) p += `<ul class="rq">${x.rq.map(r => `<li><b>${E(r[2])}</b> ${E(r[0])}<em>Cible : ${E(r[1])}. ${/^Tente/.test(r[3]) ? E(r[3]) : 'Faiblesse : ' + E(r[3])}</em></li>`).join('')}</ul>`;
  const c = x.cf || ARC[x.a]; if (x.c) p += reponses(x.c, c, n); if (x.p) p += ptsTexte(x, c, n, x.c);
  if (x.cr) p += `<details><summary>En retard ? Prends plutôt celles-ci</summary><p class="note">Le guide choisit des réponses à 0 point pour débloquer une sortie. Celles-ci t'évitent une journée.</p>${reponses(x.cr, c, n)}</details>`;
  if (x.g) p += `<div class="g">${x.g.map(g => `<span class="${g[0]}">${E(g[1])}</span>`).join('')}</div>`;
  return `<div class="t${ok ? ' ok' : ''}">${x.info ? '<i></i>' : `<input type="checkbox" id="${id}" data-d="${d.d}" data-i="${x.i}"${ok ? ' checked' : ''}>`}<div><label${x.info ? '' : ` for="${id}"`}>${E(x.t)}</label>${x.a ? `<span class="tag">${E(x.a)}</span>` : ''}${x.rom ? `<span class="tag r">${x.rom === 'r' ? 'Romance' : 'Amitié'}</span>` : ''}${x.opt ? '<span class="tag">Facultatif</span>' : ''}<div class="plus">${p}</div></div></div>`;
}
const ouverts = new Set();
function corpsJour(d, filtre) { const xs = d.x.filter(x => montre(x) && (!filtre || filtre(x, d)) && !($('#cache').checked && fait(d.d, x.i))), [a, b] = compte([d]); let h = b ? `<div class="outj"><button type="button" class="lien" data-tout="${d.d}" style="min-height:44px">${a === b ? 'Tout décocher' : 'Tout cocher'}</button></div>` : ''; for (const s of 'tcjs') { const y = xs.filter(x => x.s === s); if (y.length) h += `<div class="bloc"><h3>${SLOT[s]}${(d.r || []).includes(s) ? ' <span class="pluie">Pluie</span>' : ''}</h3>${y.map(x => tache(d, x)).join('')}</div>`; } return h; }
function jourCal(d, filtre) {
  const [a, b] = compte([d]), xs = d.x.filter(x => montre(x) && (!filtre || filtre(x, d)) && !($('#cache').checked && fait(d.d, x.i))), [j, q, m] = d.l.split(' ');
  if (!xs.length) return filtre || $('#cache').checked ? '' : `<div class="vide"><b>${parseInt(q)}</b><span>${cap(j)}, l'histoire avance toute seule</span></div>`;
  const ouv = filtre || ouverts.has(d.d), imp = xs.filter(x => x.cf || x.k === 'h' || /^(Palais|Mémento|Envoie)/.test(x.t)), res = (imp.length ? imp : xs).map(x => x.t.split(/ \(| : sécurise| : vole/)[0]);
  return `<details class="jour${b && a === b ? ' f' : ''}${P && P.d === d.d ? ' ici' : ''}" id="${cle(d.d)}" data-o="${d.d}"${ouv ? ' open' : ''}><summary><b>${parseInt(q)}<small>${filtre ? m.slice(0, 4) : j.slice(0, 3)}</small></b><span>${E([...new Set(res)].slice(0, 3).join(', '))}${res.length > 3 ? '…' : ''}</span><span class="pc">${b ? a + '/' + b : ''}</span></summary><div>${ouv ? corpsJour(d, filtre) : ''}</div></details>`;
}
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function rendreCal() {
  $('#mois').innerHTML = MOIS.map(([k, , l]) => { const [a, b] = compte(duMois(k)); return `<button type="button" data-m="${k}" aria-pressed="${k === mois}">${l}<small>${a}/${b}</small></button>`; }).join('');
  const q = norm($('#cherche').value.trim());
  if (q) { const h = []; let n = 0; for (const d of D) { const s = jourCal(d, x => norm(JSON.stringify(x) + ' ' + d.l).includes(q)); if (s && n++ < 40) h.push(s); } $('#info').textContent = n ? `${n} jour${n > 1 ? 's' : ''} trouvé${n > 1 ? 's' : ''}${n > 40 ? ', les 40 premiers sont affichés' : ''}` : 'Aucun résultat. Essaie un prénom, un lieu ou un objet.'; $('#jours').innerHTML = h.join(''); }
  else { const h = duMois(mois).map(d => jourCal(d)).join(''); $('#info').textContent = h ? '' : 'Tout est fait ce mois-ci.'; $('#jours').innerHTML = h; }
}
const montrerMois = () => { const b = $('#mois [aria-pressed=true]'); if (b) $('#mois').scrollLeft = b.offsetLeft - 16; };
$('#jours').addEventListener('toggle', e => { const t = e.target; if (!t.dataset?.o || $('#cherche').value.trim()) return; const d = t.dataset.o; if (t.open) { ouverts.add(d); const b = t.querySelector(':scope>div'); if (!b.innerHTML) b.innerHTML = corpsJour(D[idx(d)]); } else ouverts.delete(d); }, true);
function majJour(d) { const o = D[idx(d)], [a, b] = compte([o]), el = document.getElementById(cle(d)); if (el) { el.querySelector('.pc').textContent = `${a}/${b}`; el.classList.toggle('f', a === b); const t = el.querySelector('[data-tout]'); if (t) t.textContent = a === b ? 'Tout décocher' : 'Tout cocher'; for (const c of el.querySelectorAll('input[data-i]')) { c.checked = fait(d, c.dataset.i); c.closest('.t').classList.toggle('ok', c.checked); } } const m = d.split('/')[0], [x, y] = compte(duMois(m)), s = $(`#mois [data-m="${m}"] small`); if (s) s.textContent = `${x}/${y}`; }

// ---------- Infos ----------
const tab = (id, h, rows) => { $(id).innerHTML = '<thead><tr>' + h.map(x => `<th>${x}</th>`).join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map((c, i) => `<td data-l="${h[i]}">${c}</td>`).join('') + '</tr>').join('') + '</tbody>'; };
function infosInit() {
  tab('#tconf', ['Qui', 'Arcane', 'Où', 'Quand', 'Jours', 'Cadeau'], CONF.map(r => { const c = CS.find(k => NOM[k][0] === r[0]), g = c && P5R.CADEAU[c]; return [...r.map(E), g ? E(`${g[0]}, ${yen(g[1])}. ${g[2]}`) : '']; }));
  tab('#tact', ['Activité', 'Où', 'Quand', 'Gains'], ACT.map(r => r.map(E)));
  tab('#treq', ['Requête', 'Cible', 'Étage', 'Faiblesses', 'Comment l\'obtenir', 'Le guide la fait le'], REQ.map(r => [E(r[0]) + `<em>${E(r[1])}</em>`, ...r.slice(2, 6).map(E), jm(r[6].split('/').reverse().map((x, i) => i ? x.padStart(2, '0') : +x).join('/')) ]));
  tab('#tpal', ['Palais', 'Étapes'], P5R.PALAIS.map((p, k) => [E(p.nom), p.et.map(e => `${cap(etc(k, e[0]))} : <b>${jm(e[1])}</b>`).join('<br>')]));
  $('#tpalier').innerHTML = ST.map(s => `<tr><td>${s}</td>${P5R.PALIER[s].slice(1).map(v => `<td>${v}</td>`).join('')}</tr>`).join('');
}
function rendreInfos() { for (const b of document.querySelectorAll('#sinf button')) b.setAttribute('aria-pressed', b.dataset.i === sInfo); for (const s of ['lieux', 'requetes', 'reperes']) $('#i-' + s).hidden = s !== sInfo; }

// ---------- Navigation ----------
function vue() {
  let h = location.hash.slice(1); if (h === 'ma-partie') h = 'rattraper'; const m = MOIS.find(x => x[1] === h);
  if (['lieux', 'requetes', 'reperes'].includes(h)) { vueCour = 'infos'; sInfo = h; } else if (m) { vueCour = 'cal'; mois = m[0]; } else vueCour = h === 'rattraper' ? 'rattraper' : 'jour';
  for (const s of ['jour', 'rattraper', 'cal', 'infos']) $('#v-' + s).hidden = s !== vueCour;
  $('#dj').hidden = vueCour !== 'jour'; $('#tt').hidden = vueCour === 'jour'; $('#tt h1').textContent = vueCour === 'rattraper' ? (P && !edite ? 'Rattraper' : 'Où en es-tu ?') : vueCour === 'cal' ? 'Calendrier du guide' : 'Infos';
  for (const a of document.querySelectorAll('nav a')) a.dataset.v === vueCour ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  $('nav a[data-v=cal]').href = '#' + MOIS.find(x => x[0] === mois)[1]; $('nav a[data-v=infos]').href = '#' + sInfo;
}
function rendre(garde) { if (!pret) return; const y = scrollY; vue(); if (vueCour === 'jour') rendreJour(true); else if (vueCour === 'rattraper') rendreRattraper(); else if (vueCour === 'cal') rendreCal(); else rendreInfos(); if (garde) scrollTo(0, y); }
const aller = h => { if (location.hash === '#' + h) { rendre(); scrollTo(0, 0); } else location.hash = h; };
addEventListener('hashchange', () => { if (vueCour === 'jour') ouvreAutres = [false, false]; rendre(); scrollTo(0, 0); if (vueCour === 'cal') montrerMois(); });
const bouger = q => { const n = vu ?? idx(P ? P.d : premier().d), k = Math.max(0, Math.min(D.length - 1, n + q)); vu = P && D[k].d === P.d ? null : k; ouvreAutres = [false, false]; rendreJour(); };
$('#prec').addEventListener('click', () => pret && bouger(-1)); $('#suiv').addEventListener('click', () => pret && bouger(1));
// Balayer pour changer de jour
let tx = null; $('#v-jour').addEventListener('touchstart', e => { const t = e.touches[0]; tx = e.touches.length === 1 ? [t.clientX, t.clientY, Date.now()] : null; }, { passive: true });
$('#v-jour').addEventListener('touchend', e => { if (!tx || !pret) return; const t = e.changedTouches[0], x = t.clientX - tx[0], y = t.clientY - tx[1]; if (Math.abs(x) > 90 && Math.abs(y) < 40 && Date.now() - tx[2] < 500) bouger(x < 0 ? 1 : -1); tx = null; }, { passive: true });

const surCase = (c, cal) => { const { d, i } = c.dataset; cocher(d, i, c.checked); statsDepuis(d, i, c.checked); rangDepuis(d, i, c.checked); if (cal) majJour(d); else c.closest('.t')?.classList.toggle('ok', c.checked); };
$('#jr').addEventListener('change', e => { const c = e.target; if (c.dataset.i) surCase(c); if (c.dataset.lect) { if (c.checked) { P.luav = copie(P.pts || {}); M.lire(P, c.dataset.lect); } else { P.pts = P.luav || {}; P.lu = false; } partieGarder(); } });
$('#jr').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const q = b.dataset;
  if (q.g) { guideSeul = q.g === '1'; ecrire('p5r-guide', guideSeul); rendreJour(true); return; }
  if (q.aller) { aller(q.aller); return; }
  if ('retour' in q) { vu = null; rendreJour(); return; }
  if (q.autre) { ouvreAutres[q.autre] = !ouvreAutres[q.autre]; rendreJour(true); $(`[data-autre="${q.autre}"]`)?.focus({ preventScroll: true }); return; }
  if (q.choix) { const s = +q.s; P.jr = P.jr || { d: P.d, a: [null, null], lect: null }; P.jr.fixe = P.jr.fixe || {}; P.jr.fixe[s] = true; P.jr.a[s] = autres.l[s][q.choix]; ouvreAutres[s] = false; partieGarder(); rendreJour(true); document.querySelectorAll('.mom')[0]?.parentElement && $(`[data-fait="${s}"]`)?.closest('.mom').scrollIntoView({ block: 'start' }); return; }
  if (q.fait || q.rate) {
    const s = +(q.fait ?? q.rate), a = q.fait ? P.jr.a[s] : { t: 'libre' }, av = copie({ ...P, hist: null }), st = { ...P.st }, change = P.jr?.fixe?.[s] || q.rate;
    P.hist = P.hist || [null, null]; P.hist[s] = { txt: q.fait ? cap(bref(a)) : 'Créneau passé', av };
    if (a.t === 'libre') P.fini[s] = true; else { M.faire(P, a, s); cocherActe(a); }
    if (s === 1 && !P.fini[0] && !M.jour[idx(P.d)].libre[0]) P.fini[0] = true;
    const up = ST.filter(x => P.st[x] > st[x]); if (up.length) dire(up.map(x => `${x} niveau ${P.st[x]}`).join(', ') + ', d\'après mes calculs. Vérifie dans ton menu.');
    ouvreAutres[s] = false; calculer(); partieGarder(); rendreJour(true); return;
  }
  if (q.annule) { const s = +q.annule, h = P.hist, v = h[s].av; if (s === 0 && P.fini[1] && h[1]) { /* le soir dépendait de la journée */ } v.hist = s ? [h[0], null] : [null, null]; P = v; cocherRangs(CS); calculer(); partieGarder(); rendreJour(true); return; }
  if ('avance' in q) { M.avancer(P); P.hist = [null, null]; P.jr = null; vu = null; ouvreAutres = [false, false]; cocherRangs(CS); mois = P.d.split('/')[0]; calculer(); partieGarder(); rendreJour(); }
});
$('#partie').addEventListener('change', e => {
  const t = e.target, q = t.dataset;
  if (/^[fg][mj]$/.test(t.id)) { const n = idx(t.id[1] === 'm' ? duMois(t.value)[0].d : t.value), f = t.id[0] === 'f'; let a = f ? n : idx(br.d), g = f ? (P || idx(br.suivi) !== idx(br.d) ? Math.min(n, idx(br.suivi)) : n) : Math.min(n, idx(br.d)); if (P && f) { br.d = D[a].d; br.suivi = D[g].d; for (const p of P5R.PALAIS) if (a >= idx(p.fin)) br.pal[p.id] = p.et.length; for (const c of CS) br.rg[c] = Math.max(br.rg[c], autoRang(c, a)); } else br = { ...modele(a, g), opt: br.opt, avant: br.avant }; brouillon(); return; }
  if (t.name === 'pal') { br.pal[P5R.PALAIS[M.palFen[idx(br.d)]].id] = +t.value; ecrire('p5r-brouillon2', br); return; }
  if (t.id === 'favant') { br.avant = t.checked; ecrire('p5r-brouillon2', br); return; }
  if (q.opt) { const o = !P || edite ? br.opt : P.opt; o[q.opt] = q.opt === 'visites' ? (t.checked ? 2 : 1) : t.checked; if (!P || edite) ecrire('p5r-brouillon2', br); else { P.jr = null; calculer(true); partieGarder(); rendre(true); } return; }
  if (q.ch) { avantFin = { fin: { ...R.fin }, choix: { ...P.choix }, mode: P.mode }; P.choix[q.ch] = t.value; P.mode = 'perso'; P.jr = null; calculer(true); partieGarder(); rendre(true); scrollTo(0, 0); return; }
  if (q.mi) { cocher(q.md, q.mi, t.checked); t.closest('.t').classList.toggle('ok', t.checked); }
});
$('#partie').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const q = b.dataset;
  if (q.pas) { br[q.pas][q.c] += +q.v; brouillon(); return; }
  if (q.aller) { aller(q.aller); return; }
  if (q.voir) { vu = D[q.voir].d === P.d ? null : +q.voir; guideSeul = false; ecrire('p5r-guide', false); aller('aujourdhui'); return; }
  if (q.mode) { avantFin = null; P.mode = q.mode; P.choix = choixMode(q.mode); P.jr = null; const x = essais[q.mode]; if (x && x.k === cleEssai()) { regler(P); R = x.r; P.G = x.r.G; P.sc = M.valeur(x.r, regler(P), P); travail++; geler(); } else calculer('zero'); partieGarder(); rendre(true); return; }
  if (q.top) { avantFin = { fin: { ...R.fin }, choix: { ...P.choix }, mode: P.mode }; P.choix[q.top] = P.choix[q.top] === 'max' ? 'top' : 'max'; P.mode = 'perso'; P.jr = null; calculer(true); partieGarder(); rendre(); scrollTo(0, 0); return; }
  const a = q.a;
  if (a === 'revenir') { P.choix = avantFin.choix; P.mode = avantFin.mode; avantFin = null; P.jr = null; calculer(true); partieGarder(); rendre(true); }
  if (a === 'plus') { nbLignes += 14; rendre(true); }
  if (a === 'jumelles') { P.rg.Str++; partieGarder(); rendre(true); }
  if (a === 'modifier') { edite = true; br = { ...copie({ d: P.d, suivi: P.d, st: P.st, rg: P.rg, pal: P.pal, opt: P.opt }), avant: false }; rendre(); scrollTo(0, 0); }
  if (a === 'annuler') { edite = false; br = null; ecrire('p5r-brouillon2', null); rendre(); scrollTo(0, 0); }
  if (a === 'valider') valider();
});
$('#jours').addEventListener('change', e => { if (e.target.dataset.i) surCase(e.target, true); });
$('#jours').addEventListener('click', e => { const d = e.target.dataset.tout; if (!d) return; const o = D[idx(d)], [a, b] = compte([o]); noter(d, a === b ? [] : o.x.filter(x => !x.info && montre(x)).map(x => x.i)); if (a !== b) o.x.filter(montre).forEach(x => rangDepuis(d, x.i, true)); majJour(d); });
$('#mois').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; $('#cherche').value = ''; const x = $('#mois').scrollLeft; aller(MOIS.find(m => m[0] === b.dataset.m)[1]); requestAnimationFrame(() => { $('#mois').scrollLeft = x; }); });
let tq; $('#cherche').addEventListener('input', () => { clearTimeout(tq); tq = setTimeout(rendreCal, 180); });
$('#rom').addEventListener('change', () => { ecrire('p5r-rom', $('#rom').value); rendreCal(); });
$('#cache').addEventListener('change', () => { ecrire('p5r-cache', $('#cache').checked); rendreCal(); });
$('#sinf').addEventListener('click', e => { const i = e.target.dataset.i; if (i) { history.replaceState(null, '', '#' + i); rendre(); } });
let sur = 0; $('#raz').addEventListener('click', () => { const b = $('#raz'); if (!sur) { sur = 1; b.textContent = 'Appuie encore pour tout effacer'; setTimeout(() => { sur = 0; b.textContent = 'Effacer ma progression'; }, 5000); return; } sur = 0; for (const d of D) if ((etat[cle(d.d)] || []).length) noter(d.d, []); garder('partie', []); P = null; R = null; br = null; edite = false; vu = null; travail++; ecrire('p5r-brouillon2', null); b.textContent = 'Progression effacée'; rendre(true); });
addEventListener('claude:export', e => e.detail.setRows('#jours', D.flatMap(d => d.x.map(x => ({ Date: d.l, Moment: SLOT[x.s], Fait: fait(d.d, x.i) ? 'oui' : 'non', Action: x.t, Lieu: x.w || '', Réponses: (x.q || []).map(q => q[0]).concat((x.c || []).map(c => c[0] === 'a' ? 'libre' : c[0] === 'i' ? c[1] : `${c[0] === 'p' ? 'Tél. ' : ''}Choix ${c[1]} : ${c[2]}`)).join(' / '), Gains: (x.g || []).map(g => g[1]).join(', '), Note: x.n || '' })))));

vue();
fetch('data.json').then(r => { if (!r.ok) throw 0; return r.json(); }).then(j => {
  D = j; M = P5R.creer(D); pret = true; infosInit(); partieLire(); const p = P ? P.d : premier().d; if (!MOIS.some(m => '#' + m[1] === location.hash)) mois = p.split('/')[0]; ouverts.add(p); calculer(); rendre(); if (vueCour === 'cal') montrerMois();
}).catch(() => { $('#dat').innerHTML = '<b>!</b><span>Le guide n\'a pas pu se charger<em>Recharge la page</em></span>'; });
// Sauvegarde : ce navigateur d'abord, puis le compte de la personne
(async () => { try { const u = await window.claude?.use('user'), db = await window.claude?.use('db'); if (!u || !db) return; const id = await u.id(); if (!id) return; const col = db.collection('data/users/' + id); let premierLu = false;
  col.onSnapshot(s => { if (!premierLu && s.metadata?.fromCache) return; let ch = false; for (const x of s.docs) { const f = x.data()?.f; if (!Array.isArray(f) || sale[x.id]) continue; if (JSON.stringify(etat[x.id] || []) !== JSON.stringify(f)) { etat[x.id] = [...f]; ch = true; } }
    if (!premierLu) { premierLu = true; dbc = col; for (const k of Object.keys(etat)) if (!sale[k] && etat[k].length && !s.docs.some(x => x.id === k)) sale[k] = 'init'; pousser(); }
    if (ch) { ecrire('p5r-coches', etat); if (pret && !edite) { partieLire(); if (P) calculer(); rendre(true); } } }, () => { }); } catch { } })();
}
