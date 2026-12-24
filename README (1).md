# Persona 5 Royal jour par jour

Guide en français, pensé pour le téléphone, pour monter les confidents en une partie et se rattraper quand on est en retard.

- `index.html` : la page
- `page.js` : l'affichage
- `plan.js` : les règles du jeu et le calcul du plan de rattrapage
- `data.json` : le contenu du calendrier

Les quatre fichiers doivent rester dans le même dossier, servi par un site (GitHub Pages, par exemple). Ouvrir `index.html` d'un double-clic ne suffit pas : le navigateur bloque alors la lecture de `data.json`.

La progression est enregistrée dans le navigateur de chaque visiteur. Les sauvegardes de l'ancienne version sont reprises.

## Le plan de rattrapage

On donne sa date dans le jeu, ses stats, ses rangs et l'état du Palais. La page rejoue le reste de la partie plusieurs centaines de fois et garde le meilleur emploi du temps. Elle tient compte :

- des jours de présence, de la pluie et des jours sans temps libre
- des points de chaque rang, du persona de la bonne arcane, des cadeaux et des voyances
- des stats et des requêtes du Mémento demandées par chaque rang
- des dates limites des Palais, de Maruki, Akechi, Yoshida et Kasumi

C'est une recherche, pas une preuve : un plan annoncé comme possible a été déroulé jour par jour, mais un confident annoncé comme perdu pourrait parfois passer avec un autre emploi du temps.

## Sources

- Calendrier, présences, points et conditions : [aqiu384](https://aqiu384.github.io/megaten-database/p5r/ace-walkthrough), adapté et traduit
- Dates limites des Palais : [Apocanow](https://www.apocanow.com/walkthroughs/multi/6/persona-5), recoupées avec [Megaten Wiki](https://megatenwiki.com/wiki/Calendar_in_Persona_5_Royal)
- Réponses de cours en français : [Alucare](https://www.alucare.fr/persona-5-royal-toutes-les-reponses-de-la-salle-de-classe/)
- Faiblesses des cibles du Mémento : [Samurai Gamers](https://samurai-gamers.com/persona-5/mission-list/)

Guide de fan, sans lien avec Atlus ou Sega.
