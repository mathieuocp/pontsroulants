# Suivi de la qualité des textes — formation pont roulant

**Pour reprendre : lire ce fichier, puis le lot marqué ▶ ou, au tour de correction, le premier point `à faire` du dernier tableau « Tour n — corrections ».** Lire avant : `CLAUDE.md`, `docs/qualite/processus.md`,
`docs/qualite/grille.md`. Ne pas refaire un lot coché.

Branche : `claude/qualite-textes`. Demande 152 du propriétaire (12 décembre 2026).

**Cible (demande 154) : 90 / 100, aucun critère B sous 8 / 10, aucune barrière.** La formation est publiée dès qu'elle l'atteint.

Mesure :

```
node tools/qualite/extraire.mjs > /tmp/textes.json
python3 tools/qualite/analyse.py /tmp/textes.json            # note A sur 40
python3 tools/qualite/analyse.py /tmp/textes.json --details  # chaque signalement, avec son id
```

L'extracteur laisse de côté les titres, libellés et étiquettes (moins de 3 mots), et les listes de libellés
des tableaux de commandes (`·`) : la grille ne note pas leur construction. Les ids `main.js:<ligne>` suivent
les numéros de ligne du fichier (ils bougent quand le fichier change).

## Lots

| Lot | Section | Fichiers et clés | État |
|---|---|---|---|
| 1 | Accueil, présentation des sections, révision | `data.js` : `WELCOME_VOICE`, `STEPS` (lead, voice), `LEVELS`, `QUIZ_INVITE`, `GOLDEN_RULES`, `READY`, `NEXT_PATH` ; `index.html` : accueil, révision, guide de séance, narration | ✔ validé (tour 3 : 90,3) |
| 2 | Section 1 : fiches de sécurité et signaux | `data.js` : `THEORY` (d, p, img), `SIGNALS` ; `main.js` : calculateur d'élingage | ✔ validé (tour 3 : 90,3) |
| 3 | Section 2 : pièces du pont roulant | `data.js` : `PARTS` (d, r) ; `explore.js` : `EXPLORE_INTRO`, consignes du catalogue | ✔ validé (tour 3 : 90,3) |
| 4 | Quiz | `data.js` : `QUIZ` (q, a, e) | ✔ validé (tour 3 : 90,3) |
| 5 | Section 3 : prévention (films) | `demos.js` : `DEMOS` (summary, predict, focus, quiz, lesson, caps) | ✔ validé (tour 3 : 90,3) |
| 6 | Simulateur : exercices, inspection, règles notées | `exercises.js` : `EXERCISES` ; `data.js` : `INSPECTION` ; `rules.js` : `RULES.why`, avertissements | ✔ validé (tour 3 : 90,3) |
| 7 | Simulateur : visite guidée, démonstration d'une mission, messages | `tour.js`, `pilote.js`, `main.js` (toast, bilan, accueil des exercices), `index.html` (aide-mémoire, inspection) | ✔ validé (tour 3 : 90,3) |

États : `à faire` → `▶ en cours` → `réécrit` → `critiqué (note)` → `corrigé` → `validé`.

## Notes

| Tour | Date | Textes | Phrases | Moyenne (mots) | A1 | A2 | A3 | A4 | A5 | **A /40** | B1 | B2 | B3 | B4 | B5 | B6 | B /60 | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Départ (1re version d'analyse.py) | 2026-12-12 | 679 | 983 | 8,7 | 7,2 | 7,6 | 5,1 | 7,1 | 6,5 | **33,4** | | | | | | | | |
| Départ (analyse.py corrigé, typographie OQLF) | 2026-12-12 | 679 | 983 | 8,7 | | | | | | **31,5** | | | | | | | | |
| Après lot 1 | 2026-12-12 | 679 | 979 | 8,8 | 7,4 | 7,8 | 5,0 | 7,0 | 6,5 | **33,8** | | | | | | | | |
| Après lot 2 | 2026-12-12 | 679 | 967 | 9,0 | 8,0 | 7,7 | 5,1 | 7,2 | 6,6 | **34,5** | | | | | | | | |
| Après lot 3 (analyse.py avec filtre « style IA ») | 2026-12-12 | 679 | 964 | 9,1 | 8,0 | 7,5 | 5,1 | 6,8 | 6,7 | **34,0** | | | | | | | | |
| Après lot 4 | 2026-12-12 | 679 | 966 | 9,1 | 8,0 | 7,4 | 5,1 | 6,9 | 6,9 | **34,3** | | | | | | | | |
| Après lot 5 | 2026-12-12 | 679 | 963 | 9,2 | 8,0 | 7,4 | 5,1 | 6,9 | 7,0 | **34,4** | | | | | | | | |
| Après lot 6 | 2026-12-12 | 679 | 950 | 9,4 | 8,0 | 7,4 | 4,8 | 6,9 | 7,0 | **34,1** | | | | | | | | |
| Après lot 7 et repasse (titre–corps, phrases longues) | 2026-12-12 | 682 | 947 | 9,5 | 8,0 | 7,8 | 4,7 | 7,2 | 7,1 | **34,7** | | | | | | | | |
| Tour 1, groupe 1 (barrières, D1 ; analyse.py recalibré D15) | 2026-12-12 | 682 | 947 | 9,5 | 8,0 | 7,8 | 5,9 | 7,2 | 7,1 | **36,0** | | | | | | | | |
| Tour 1, corrections faites (P0 à P3, D6, D8, D11, D16) | 2026-12-12 | 682 | 957 | 9,6 | 8,0 | 7,9 | 6,2 | 7,7 | 7,2 | **36,9** | | | | | | | | |
| Critique du tour 2 | 2026-12-12 | 682 | 957 | 9,6 | 8,0 | 7,9 | 6,2 | 7,7 | 7,2 | **36,9** | 8,5 | 8,5 | 9 | 8,5 | 7,5 | 8 | 50 | **86,9** |
| Tour 2, extraction complète (831 textes, titres, libellés, infobulles) et corrections P0 à P3 | 2026-12-12 | 832 | 1140 | 9,2 | 8,0 | 8,0 | 6,2 | 7,8 | 6,9 | **36,8** | | | | | | | | |
| Critique du tour 3 (deux lecteurs simulés) | 2026-12-12 | 831 | 1140 | 9,2 | 8,0 | 8,0 | 6,2 | 7,8 | 6,9 | **36,8** | 9 | 9 | 9 | 9 | 8,5 | 9 | 53,5 | **90,3** |
| Tour 3, corrections R1 à R6 et M1 à M11 | 2026-12-12 | 831 | | | 8,0 | 8,0 | 6,2 | 7,8 | 6,8 | **36,8** | | | | | | | | |

## Critique initiale (12 décembre, direction) : 71,4 / 100

A 32,4 ; B1 6, B2 5, B3 7, B4 7, B5 7, B6 7. Source : `chariotelevateur/docs/qualite/critiques/2026-12-12-initiale.md`, section 2.

| # | Défaut | Traitement |
|---|---|---|
| 1 | « Aucun klaxon. » (film personne) | fait, lot 5 : « Le pont part en vitesse rapide sans avertissement sonore, en ligne droite. » |
| 2 | « Démarrage direct en vitesse rapide. » | fait, lot 5 : « Le pont démarre tout de suite en vitesse rapide. » |
| 3 | « Ralentissement tôt, avant la pile. » | fait, lot 5 : « Le pontier ralentit tôt, avant la pile. » |
| 4 | « Monter. Descendre. » (visite) | fait, lot 7 : « Ces boutons montent et descendent le crochet. » |
| 5 | « Ici, la caméra, le son et la pause. » | fait, lot 7 : « Ces boutons règlent la caméra, le son et la pause. » |
| 6 | « donc » circulaire (zone de levage) | fait, lot 2 : « Une charge suspendue peut tomber : gardez la zone sous la charge libre. » |
| 7 | « quand même » (limiteur) | fait, lot 2 : « Avec ou sans limiteur, trouvez le poids avant de lever. » |
| 8 | « Sous 30° » (barrière) | **en attente** : la direction fait vérifier la règle à la CNESST ; valeur inchangée d'ici là. « bien droites » remplacé par « Gardez un angle d'au moins 60° entre chaque élingue et le dessus de la charge. » |
| 9 | « l'élingue sans nœud » ambigu | fait : « Utilisez une élingue droite, sans nœud ni torsion. » |
| 10 | parenthèse « (la petite barrière) » | fait : « Vérifiez ensuite que le linguet, la petite barrière du crochet, est fermé. » |
| 11 | risque en fin de fiche (poutres, butoirs) | fait, lot 3 : risque d'abord, geste à la fin, sur toutes les fiches de pièces |
| 12 | charge nominale en trois phrases | fait, lot 2 : « Elle est inscrite sur la plaque du pont : restez sous cette valeur. » |
| 13 | « À vous de jouer. » | fait, lot 7 : « La démonstration est terminée. Faites maintenant l'exercice vous-même. » |
| 14 | « n'utilisez pas le pont » (câble) | fait, lot 3 : « retirez le pont du service et avisez votre superviseur » |
| 15 | « Marche, touche E » | fait, lot 7 : « Le bouton Marche, touche E, remet le pont en service. » |
| B6 | trois facteurs d'angle en fragments | fait, lot 2 : une phrase (« … multipliée par 1,15 à 60°, par 1,41 à 45° et par 2 à 30°. ») |

## Tour 1 — corrections

Critique : `docs/qualite/critiques/tour-1.md` (82,7 / 100, refusé : 3 barrières, 75 corrections). Fichiers communs recopiés
de `chariotelevateur` (grille, décisions D1 à D16, références OQLF, `analyse.py` recalibré D15). État par point :
`à faire` → `fait` ou `refusé (raison)`. **Pour reprendre : premier point `à faire` de ce tableau.**

| # | Point | État |
|---|---|---|
| BR-1 | Zone de levage : repères H([…]) décalés (trajet vert éclairé pendant « Restez au poste ») | fait : poste H([0, 1]), trajet vert H([1, 3]) ; « Restez au poste » (hl-4) n'éclaire plus rien |
| BR-2 | Balancement p.0 : flèche « Démarrage brusque » éclairée pendant « avancez lentement » | fait : point 1 « Démarrez en vitesse lente… » ; flèche H([0, 1]), pendule H([0, 2, 4]) |
| BR-3 | `PARTS[feston].d` « petits chariots » → porte-câbles | fait : « porte-câbles qui roulent sur un rail » |
| BR-* | Vérifier les repères H([…]) de toutes les autres fiches | fait : les 9 fiches relues point par point (hl-0 = risque, hl-k = point k) ; Cadre légal, Charge nominale, Centre de gravité, Signaux (dessin remplacé par la grille des signaux), Inspection, Cadenassage justes ; Élingage : 45° ajouté au point 1 |
| D1 | Angle des élingues : au moins 45°, idéal 60° (fiche, démo, quiz 216-217, simulateur) | fait : titre « Garder les élingues à 45° ou plus », point 1, règle d'or 3, quiz 5 et 6, démo (titre, leçon), calculateur : refus sous 45°, avertissement de 45° à 59°, conforme à 60° et plus |
| D16 | « règles essentielles » → « règles d'arrêt » partout | fait : main.js (consigne, bandeau, bilan, offre du niveau Normal) ; aucune autre occurrence |
| D8 | « pièces clés » partout | fait : déjà en place au lot 3 ; dernier commentaire « essentielles » (explore.js) corrigé |
| D6 | Signal d'arrêt d'urgence (demande de la direction, barrière) : UN bras tendu, paume vers le bas, la main va vite de gauche à droite ; arrêt = même position, mouvement lent ; texte, dessin, quiz des signaux | fait : arrêt et arrêt d'urgence d'un seul bras ; « lentement » pour l'arrêt, « vite » pour l'urgence ; dessin de l'urgence redessiné (un bras, trois flèches, « Vite ») ; le quiz des signaux reprend ces descriptions ; la visite n'en parle pas |
| 1 | Zone de levage : repères | fait (BR-1) |
| 2 | Balancement p.0 : démarrez en vitesse lente, ralentissez tôt | fait (BR-2) |
| 3 | Feston : porte-câbles | fait (BR-3) |
| 4 | Élingage p.0 : cible d'angle dans le corps | fait, selon D1 (et non la proposition « Sous 30° ») : « Gardez au moins 45° … et visez 60°. Sous 45°, … palonnier. » |
| 5 | index.html 157, 525 : Opérateur → Pontier | fait : bouton caméra « Pontier », infobulle « comme le pontier » |
| 6 | Charge nominale p.1 : palonnier expliqué | fait, reformulé : « … ses accessoires. Ce sont les élingues, les manilles qui les fixent à la charge et le palonnier, une poutre de levage. » (manilles expliquées aussi) |
| 7 | Centre de gravité p.0 : terme défini | fait |
| 8 | Centre de gravité d : même terme | fait (et légende de l'image : « centre de gravité ») |
| 9 | Centre de gravité p.1 : levée d'essai nommée | fait |
| 10 | Balancement p.2 : élingueur expliqué | fait, reformulé : « L'élingueur, la personne qui attache la charge, guide une charge longue de loin avec un câble guide. » |
| 11 | Cadenassage d : barres collectrices expliquées | fait en partie : « qui amènent le courant au pont » ajouté ; « sont aussi sous tension » gardé, car « restent sous tension » ajoute un fait technique sans source |
| 12 | Cadenassage p.3 : rester au poste | fait |
| 13 | QUIZ.20.e : rester au poste | fait |
| 14 | QUIZ.20.a.0 : rester à mon poste | fait |
| 15 | Élingage p.2 : pronom « elle » | fait |
| 16 | Élingage d : force dans chaque élingue | fait |
| 17 | Élingage img : doublon | fait, reformulé : « La même charge de 2 t pend à 60°, à 45° et à 30°. Le chiffre sous chaque dessin multiplie la force dans chaque élingue. » |
| 18 | QUIZ.22.e : « le câble guide le garde » | fait : « Avec le câble guide, il reste à distance. » |
| 19 | SIGNALS[lentement].d | fait |
| 20 | PARTS[sectionneur].r : ouvrir = couper le courant | fait |
| 21 | PARTS[galets].r : anticipez | fait : « Le pont roule sur une certaine distance avant de s'arrêter. Ralentissez tôt… » (« glisse » écarté : les galets roulent) |
| 22 | QUIZ.13.q : luminaire | fait |
| 23 | QUIZ.18.a.0 : avise mon superviseur | fait |
| 24 | QUIZ.11.e : « lente » | fait |
| 25 | QUIZ.27.q : question complète | fait |
| 26 | Charge nominale p.2 : retirez l'élingue du service | fait |
| 27 | QUIZ.23.e : retirez le crochet du service | fait |
| 28 | Inspection p.3 : étiquette « Hors service », avisez | fait |
| 29 | Inspection p.0 : « aussi » sans antécédent | fait, reformulé sans « aussi » : « Au début du quart, inspectez le câble, le crochet et son linguet, puis les élingues et les autres accessoires. » (point 1 éclaire câble, crochet, linguet et élingues) |
| 30 | Inspection p.1 : à vide / fin de course en vitesse lente | fait |
| 31 | Balancement p.4 : boîte de commande | fait |
| 32 | Balancement p.1 : au bout de sa course | fait, en deux phrases (23 mots sinon) : « … attendez que la charge arrive au bout de sa course. Faites alors un petit mouvement dans le même sens qu'elle. » |
| 33 | Zone de levage p.4 : doublon | fait |
| 34 | Signaux p.0 : faites-vous guider | fait |
| 35 | Signaux p.1 + READY.3 : normalisés | fait |
| 36 | Un seul verbe : faites répéter le signal | fait : fiche, quiz 16 (réponse et explication) ; règle d'or 9 déjà juste |
| 37 | Balancement h, img : démarrer | fait : titre « Démarrer et arrêter en douceur », légende « Le chariot démarre d'un coup » |
| 38 | Vigilance : élingue qui casse avant le limiteur | fait : « Il protège le pont, mais une élingue peut casser avant qu'il bloque la levée. » (fait du quiz 4) |
| 39 | Vigilance : le klaxon avertit, le trajet protège | fait (fait du film « personne ») |
| 40 | Vigilance : fin de course = sécurité de secours | fait : « … pas une commande » (fait du quiz 17) |
| 41 | EXERCISES[caisse].text | fait |
| 42 | EXERCISES[poutre].text | fait : « L'élingueur attend pour accrocher une poutre… Il la contrôle ensuite à distance avec un câble guide. » |
| 43 | Charge nominale p.0 : passif | fait |
| 44 | Charge nominale img : passif | fait |
| 45 | exercises.js:40 : passif | fait |
| 46 | PARTS[plaque].d | fait |
| 47 | PARTS[guide].d | fait |
| 48 | PARTS[sommier].d | fait |
| 49 | PARTS[chemin].d | fait : « … Elles portent les rails sur lesquels le pont roule, d'un bout à l'autre de la travée. » |
| 50 | QUIZ.8.e : « encore » | fait |
| 51 | main.js : règles d'arrêt (D16) | fait (D16 tranche) : « Un écart à l'une de ces règles arrête l'exercice, comme lors d'une vraie évaluation. » |
| 52 | QUIZ.5.e | fait, selon D1 : « Gardez au moins 45°, et visez 60° : prenez des élingues plus longues ou un palonnier. » |
| 53 | DEMOS[biais].quiz.e | fait |
| 54 | RULES.oblique.why | fait (« centre de gravité ») |
| 55 | « ne balance plus » → immobile | fait (pilote et règle notée) |
| 56 | PARTS[elingue].d | fait |
| 57 | INSPECTION[boite].bad | fait |
| 58 | INSPECTION[crochet].bad | fait |
| 59 | QUIZ.6.e : × en mots | fait : « 1 000 kg multipliés par 2 donnent 2 000 kg. Cet angle est sous 45° : … » |
| 60 | QUIZ.29.e | fait |
| 61 | RULES.bumper.why : pléonasme | fait |
| 62 | rules.js:115 : pléonasme | fait |
| 63 | WELCOME_VOICE : sujet concret | fait, avec « élingage » expliqué : « …, c'est-à-dire une charge bien attachée » (voix et page d'accueil) |
| 64 | STEPS[synth].voice : épicène | fait, en deux phrases : « Vous saurez ainsi ce qu'il reste à revoir. Ensuite vient la pratique… » |
| 65 | index.html p@199 : épicène | fait |
| 66 | STEPS[theory].voice : répétition | fait |
| 67 | EXPLORE_INTRO.2 : 3 mouvements | fait, en trois phrases (29 mots sinon) |
| 68 | tour.js segs.2 : touches | fait |
| 69 | Zone de levage d : virgule | fait |
| 70 | Élingage p.3 : arêtes vives | fait |
| 71 | Objectifs des exercices à l'infinitif | fait (4 objectifs) |
| 72 | PARTS[urgence].d : déverrouiller | fait (même geste que le simulateur) ; à confirmer par le formateur : point ouvert |
| 73 | RULES.inspection_false.why : ton | fait |
| 74 | Caméraman | fait selon D12 : « Caméraman » → « Vue cinéma » (CAM_NAMES, aide-mémoire, test d'orientation) |
| 75 | main.js:1209 : sans narration | fait |

## Tour 2 — corrections

Critique : `docs/qualite/critiques/tour-2.md` (86,9 / 100, refusé : 2 barrières, B5 7,5, 61 corrections P0 à P3). Fichiers communs
recopiés de `chariotelevateur` (grille avec la demande 157, décisions D1 à D18, processus avec le balayage, `analyse.py`, `balayage.py`).
État par point : `à faire` → `fait` ou `refusé (raison)`. **Pour reprendre : premier point `à faire` de ce tableau.** Tous les points sont traités (fait ou refusé avec raison).

| # | Point | État |
|---|---|---|
| EXT | Extraction complète, balayage à zéro | fait : `balayage.py` corrigé (lecture des chaînes dans l'ordre, commentaires sautés, `\'` et `\n` décodés : 147 faux et vrais manques → 83 vrais) ; `extraire.mjs` complété : titres `THEORY.h`, `DEMOS.title` / `.risk`, `RULES.label`, `phone-ui.js`, tableaux d'aide (`·` repris), puis passe « balayage » (chaînes de `src/*.js`, texte et infobulles `title`, `aria-label`, `alt` d'`index.html`) : 682 → 831 textes ; **83 → 0** hors extraction, 2 exclusions notées (Décisions). 150 textes nouveaux relus selon la grille ; corrigés : « élève » (phone-ui), WebGL, « fautes » → « écarts » (bilan, sans reproche), voix « fr-CA » → « voix québécoise », « point(s) signalé(s) à tort », avertissement de l'accueil en formulation positive (« complète la formation… »), infobulle du plan, aide-mémoire (souris, 22 mots coupés), « À quoi ça sert » → « Rôle » |
| BR-A / 1 | « élève » → « participant » | fait : `phone-ui.js:194` « Le participant ouvre les sections dans l'ordre. » ; aucune autre occurrence dans `src/`, `index.html`, tests |
| BR-B / 2 | THEORY[Énergie].p.0 : RSST art. 195 à 207 | fait (D18 ; vérifié : RSST l. 1272-1334, § 4 « Cadenassage et autres méthodes de contrôle des énergies ») |
| BR-B / 3 | QUIZ.19.e et CLAUDE.md | fait : `QUIZ.19.e` et `CLAUDE.md` (références réglementaires) |
| 4 | Cadre légal p.3 « (CSA B167, édition en vigueur) » | fait : le RSST, art. 254, cite « ACNOR B167-1964 » (`RSST-S-2.1-r13.txt` l. 1468 ; même édition au CSTC 2.15.7.5) → « (RSST, art. 254 : norme ACNOR B167-1964) ». « Édition en vigueur » retiré. Note : *Le pont roulant et ses accessoires* (Carrefour SST, p. 25-27) dit que l'inspecteur s'appuie aussi sur la version en vigueur (CSA B167-16) par la LSST, art. 51, 7° : point ouvert pour le formateur |
| 5 | opérateur / Caméraman (tests, commentaires) | fait : `tests/orientation.js` (pontier, vue cinéma), commentaire d'`index.html`, commentaires de `src/` (crane, explore, illustrations, main, pilote, sim, sim-camera, world) et `CLAUDE.md` du dépôt ; `npm run test:orientation` : 261 / 261 |
| 6 | Élingage p.3 : arêtes vives | fait : « … : une arête vive peut couper ou user l'élingue. » (*Gréage et levage*, p. 57 du .txt : « rupture ou la détérioration du câble en frottant contre les arêtes vives » ; Carrefour SST p. 20) |
| 7 | Élingage p.4 : nœud | fait : « … : un nœud réduit beaucoup la résistance de l'élingue. » (*Gréage et levage*, p. 39 : « Les nœuds… réduisent considérablement la résistance ») |
| 8 | Centre de gravité p.2 : verticale | fait : « Levez à la verticale, sans tirer ni traîner la charge. Une levée en biais fait balancer la charge au décollage. » (fait de `QUIZ.9.e` ; RSST art. 255, 2°) |
| 9 | Centre de gravité p.3 : fond du crochet | fait, raison selon la source (et non « le crochet peut s'ouvrir ») : « … : sur la pointe, le crochet porte beaucoup moins. » (*Gréage et levage*, p. 89 : « à la pointe du crochet, la charge pratique de sécurité en sera réduite considérablement ») |
| 10 | Balancement p.3 : changer de direction | fait (fait de `RULES.reversal`) |
| 11 | Zone p.1 : cônes | fait, reformulé : « … : les passants voient sa limite. » (raison tirée du geste ; *Grutier*, p. 22 : « Délimiter les zones de travail ») |
| 12 | Zone p.2 : charge basse | fait (fait de `QUIZ.12.e`) |
| 13 | Zone p.3 : rester au poste | fait (fait de `QUIZ.21.e` ; RSST art. 255, 5°) |
| 14 | Charge nominale p.4 : geste à la fin | fait : « Trouvez le poids avant de lever, même avec un limiteur. » |
| 15 | Énergie d : électrisation | fait : « Les barres collectrices amènent le courant au pont. Elles sont sous tension : les toucher cause une électrisation. » (CNESST, *Tolérance zéro, danger d'électrisation*, p. 1) |
| 16 | Énergie p.1 : cadenas personnel | fait : « … : vous seul pouvez alors remettre le courant. » (RSST art. 197 et 205 : cadenassage par chaque personne, cadenas à cléage unique) |
| 17 | Énergie p.2 : permission de qui | fait : « … avec l'autorisation de votre superviseur. Restez loin des barres collectrices : elles sont sous tension. » |
| 18 | Énergie p.4 : fin du quart | fait, en formulation positive : « Le crochet reste ainsi hors de portée, et le pont reste arrêté. » |
| 19 | Inspection p.1 : essai à vide | fait (même raison que `QUIZ.8.e` : un défaut se voit tôt) |
| 20 | PARTS[crochet].r | fait, même raison que n° 9 |
| 21 | PARTS[manille].r | fait : « … : un axe mal vissé peut se dévisser quand la charge bouge. Utilisez seulement l'axe d'origine : il est fait pour la charge nominale de la manille. » (*Gréage et levage*, p. 92 : « Les manillons sont conçus en fonction de la capacité de la manille » ; « risque de se dévisser sous l'effet du déplacement de la charge ») |
| 22 | PARTS[feston].r | fait, autre raison : « … sans tirer sur son câble : ce câble électrique alimente la boîte. » (fait de `PARTS[feston].d`) ; « tirer abîme les fils » écarté : aucune source |
| 23 | PARTS[tambour].r | fait (fait de `QUIZ.27.e`) |
| 24 | RULES low, fast_near, bumper, hard_set | fait : « à au » retiré ; fast_near : « En vitesse lente, le pont s'arrête plus court et la charge balance moins. » (faits de `PARTS[galets].r` et de la fiche Balancement) ; bumper : raison de `PARTS[butoirs].r` ; hard_set : « une charge qui balance peut frapper une personne ou un objet » (fiche Balancement, d) au lieu de « glisser hors des élingues » (sans source pour la dépose) |
| 25 | Cadre légal p.4 | fait |
| 26 | Centre de gravité p.1 : pronom | fait |
| 27 | Balancement p.4 : pronom | fait |
| 28 | Énergie p.3 : panne | fait, avec la raison de `QUIZ.20.e` : « Si le courant coupe … relâchez tous les boutons. Ainsi, le pont reste immobile au retour du courant. Faites dégager la zone sous la charge. Restez à votre poste et surveillez la charge. » |
| 29 | « jusqu'au dessus » | fait : `pilote.js` et `main.js` (rigAdvice) « jusqu'à ce qu'il touche la caisse / la charge » (le code pose le crochet sur la charge) |
| 30 | PARTS[butoirs].d | fait |
| 31 | Élingage p.1 : chiffres | fait : « À 60°, … 1,15. À 45°, elle est multipliée par 1,41. À 30°, elle double. » (repères inchangés) |
| 32 | Élingage img | fait |
| 33 | tour : touches C et Échap | fait |
| 34 | tour : arrêt d'urgence | fait (« appuyez sur l'arrêt d'urgence », touche seulement au clavier) |
| 35 | tour : « Dessous » | fait : « Sous ce panneau, l'état du pont montre la marche, l'arrêt d'urgence et la vitesse choisie. » |
| 36 | tour : plan | fait |
| 37 | tour : « avance » | fait |
| 38 | PARTS[marques].d | fait |
| 39 | PARTS[pont].d | fait : « … Il roule sur 2 rails fixés en hauteur. Le pont roule, le chariot traverse et le palan lève : ce sont ses 3 mouvements. » |
| 40 | DEMOS[fdc].quiz.e | fait |
| 41 | DEMOS[biais].quiz.q | fait |
| 42 | explore.js : rôle | fait (et titre « À quoi ça sert » → « Rôle ») |
| 43 | s'éclaire → s'allume | fait |
| 44 | PARTS[plaque].d | fait |
| 45 | PARTS[collecteur].d | fait (et `.r` : électrisation) |
| 46 | vitesse 1 → vitesse lente | fait (indice et avertissement de l'exercice ; les tableaux gardent « vitesse 1 (lente) ») |
| 47 | 5 m du sol | fait |
| 48 | chevalet B | fait : « le chevalet B, au nord », puis « le chevalet B » |
| 49 | admissible | fait dans le texte de l'exercice ; gardé dans l'objectif et l'étape (« Choisir la charge admissible ») : terme court, expliqué par le texte |
| 50 | tache bleue | fait |
| 51 | LSST, CNESST au long | fait : question au long ; CNESST nommée en entier dans `THEORY[Cadre légal].p.0` |
| 52 | QUIZ.6.e : facteur d'angle | fait : « Avec des élingues verticales, chaque élingue porterait la moitié du poids, soit 1 000 kg. À 30°, cette force double… » |
| 53 | ON / OFF | fait : « Marche » / « Arrêt » (dessin vérifié) |
| 54 | index.html p@166 | fait |
| 55 | QUIZ.26.e | fait |
| 56 | Balancement p.2 | fait (raison : fait de `QUIZ.22.e`) |
| 57 | DEMOS[personne].lesson.2 | fait |
| 58 | DEMOS[fdc].lesson.1 | fait |
| 59 | QUIZ.18.a.0 | fait |
| 60 | Balancement d / img | fait : « Si le pont ou le chariot démarre… » |
| D1 (précisé) | Sous 45° : « élingues plus longues ou poutre d'écartement » (et non « palonnier ») | fait : fiche Élingage p.0 (« … une **poutre d'écartement** : elle empêche les angles trop aigus »), `QUIZ.5.e`, film « angle » (réponse, explication, leçon), calculateur (`main.js`) ; palonnier = répartit la charge également entre les élingues : `PARTS[palonnier].d`, quiz « À quoi sert un palonnier ? » (réponse et explication). Source : *Gréage et levage*, p. 99 du .txt (« Poutres d'écartement et palonniers ») |
| 61 | Nom dit sans parenthèse | fait : `partName()` (`explore.js`) ; « Pont roulant (vue d'ensemble) » se dit « Pont roulant » |

## Tour 3 — corrections

Critique : `docs/qualite/critiques/tour-3.md` (90,3 / 100, **cible atteinte** : aucune barrière, aucun critère B sous 8).
R1 et R2 corrigés avant la publication (demande 154), puis les finitions. Partie A après corrections : 36,8 (A5 6,8) ;
balayage : 2 exclusions justifiées ; `node tools/narration-texts.mjs` sans erreur. Tous les points sont traités.

| # | Point | État |
|---|---|---|
| R1 | Zone de levage p.4 et règle d'or 6 : geste interdit, raison, référence | fait : « Le crochet transporte **des charges seulement**. Ne montez jamais sur le crochet, la charge ou une élingue : au moindre mouvement, vous pouvez chuter (RSST, art. 255, 7°). » ; règle d'or 6 : « Ne montez jamais sur le crochet ni sur la charge », comme le dessin (« Sur la charge : non », « Sur le crochet : non »). Source vérifiée : `RSST-S-2.1-r13.txt` l. 1488 (art. 255, 7° : « il est interdit à toute personne de se tenir sur une charge, sur un crochet ou sur une élingue suspendus ») |
| R2 | DEMOS[mains].lesson.1 : place de la personne | fait : « Tenez-vous loin de la charge, jamais entre la charge et un obstacle : elle peut vous coincer. » (fait du film et de `DEMOS[mains].quiz.e` ; Carrefour SST, *Le pont roulant*, p. 9 : « dangers de coincement » ; *Appareils de levage*, p. 10 : « Heurter / coincer une personne ») |
| R3 | Zone p.0 et DEMOS[personne].quiz.e : « seul le trajet protège » | fait : « Le klaxon avertit les personnes, mais il ne les protège pas d'une chute de la charge. Faites passer la charge à côté… » (*Gréage et levage*, l. 4991 : « Ne pas faire passer de charge au-dessus d'autres travailleurs ») ; point 1 du dessin inchangé (repères justes) |
| R4 | PARTS[guide].r : pronom « y » | fait : « … guidez-la avec le câble guide. Gardez vos mains loin de la charge : elle peut les coincer contre un obstacle. » (*Gréage et levage*, l. 641 : « Tenir les mains à l'écart des endroits où elles risquent d'être coincées ») |
| R5 | Élingage p.0 : « angles trop aigus » | fait : « elle empêche les élingues d'être trop à plat » (*Gréage et levage*, l. 4359 ; « à plat » = mot de la fiche et du film) |
| R6 | Calculateur : « toujours » | fait : « Avec 3 ou 4 brins sur une charge rigide, comptez seulement 2 brins. La charge peut se répartir de façon inégale. » (*Gréage et levage*, l. 544, 2393) ; deux phrases (21 mots sinon) |
| M1 | PARTS[feston].r : raison | fait : « … sans tirer sur son câble. Au début du quart, vérifiez que ce câble n'a ni entaille ni usure. » (*Gréage et levage*, l. 4970). « sans tirer » garde le geste ; aucune source ne donne l'effet d'une traction : aucune raison inventée |
| M2 | Exercice capacité : « admissible » | fait : étape « Choisissez la charge que le pont peut lever, puis faites-la élinguer. » et objectif « Choisir la charge que le pont peut lever » |
| M3 | Cadre légal d : « La loi » | fait : « Le règlement exige une **formation** … (RSST, art. 254.1). » (`RSST-S-2.1-r13.txt` l. 1470) |
| M4 | Zone p.3 : « Restez au poste » | fait : « Restez à votre poste… » (une seule forme) |
| M5 | Objectifs de l'exercice poutre | fait : « Déplacer la poutre lentement » ; « Faire passer la poutre à côté de l'allée et de l'élingueur » (reprend le texte de l'exercice ; aucune règle notée ne dépend du libellé) |
| M6 | « niveau » à deux sens | fait : guide de séance « … faire les exercices, des plus simples (Débutant) aux plus difficiles (Avancé). » ; « niveau Initiation / Normal » gardé (réglage du simulateur, nommé ainsi partout) |
| M7 | PARTS[chemin].d : « travée » | fait : « Elles portent les rails du pont d'un bout à l'autre de la travée, l'espace que le pont couvre. » (18 mots) |
| M8 | QUIZ.19 : réponses à l'infinitif | fait par la question : « Que faut-il faire avant qu'il monte ? » (réponses gardées : le cadenassage est fait par chaque personne, RSST art. 197 ; « Je… » aurait désigné qui cadenasse) |
| M9 | Balancement p.4 : « la charge » deux fois | fait : « Si vous déplacez le pont avec la boîte de commande, **marchez à côté** de la charge, face au trajet. » |
| M10 | Bilan : « Félicitations » | fait : « Vos manœuvres respectent toutes les règles. » |
| M11 | Fin de course : deux descriptions | fait : fiche Inspection p.2 « … arrête la montée avant que le bloc-crochet touche le tambour. » (comme `PARTS[fdc].d`) |
| — | Signaleur et élingueur formés (RSST, art. 254.1, dernier alinéa) | point ouvert pour le formateur (proposition du critique, pas une correction) |

## Décisions

- Extracteur : seuil de 3 mots pour écarter les libellés. Tour 2 : les tableaux des commandes (`·`) sont repris, et une passe
  « balayage » ajoute toute autre chaîne rédigée (id `fichier:ligne`). **Exclusions justifiées** (balayage) : `src/voice-text.js:17`
  (expression de prononciation, du code) ; `src/main.js:1470` (ligne d'état d'un exercice construite dans le code : niveau · étapes ·
  « noté sur 100 » · meilleur résultat ; libellés seulement). La note A du tour 2 porte sur 831 textes au lieu de 682 : elle compte
  maintenant les titres, libellés, tableaux et infobulles (symboles = et flèches des tableaux d'aide : A5 baisse un peu).
- `balayage.py` (commun) corrigé ici : il lisait une fausse chaîne entre une apostrophe et la suivante (« , d: "Le signaleur lève l »),
  lisait les commentaires et ne décodait pas `\'` ni `\n`. **À propager** aux autres dépôts par la direction.

- `references-oqlf.md` ajouté ; `analyse.py` recopié (typographie : espace insécable avant « : » seulement). La note de départ
  remesurée avec cet outil est 31,5 : c'est la référence avant / après.
- Présentation d'une section au futur (« Vous y apprendrez… ») comme le demande la grille (B3), malgré R9 de l'aide-mémoire
  (présent plutôt que futur) : R9 vise les descriptions et les consignes, qui restent au présent.
- Lot 1 : « pas à pas » retiré de l'accueil (consigne : pas de « étape par étape »). Règle d'or 6 en formulation positive
  (« le crochet transporte des charges seulement »). « Section Conduite » → « section Simulateur » (nom actuel de la section).
- Guide de séance (texte pour le formateur) : l'infinitif des consignes est gardé (BDL 24216), un seul mode par texte.
- Lot 2 : signaux à bras décrits avec le signaleur pour sujet (« Le signaleur tend les deux bras… »), comme l'exemple de la grille. « quand même » retiré (limiteur de charge). Calculateur : « la charge n'est jamais répartie de façon égale » → « se répartit toujours de façon inégale » (même sens, formulation positive). « Utilisez les signaux à bras officiels » (adressé à l'opérateur) → « Le signaleur utilise… » : c'est lui qui fait les signaux.
- Lot 3 : fiches de pièces sur le gabarit « pièce + verbe », puis le risque et le geste à la fin (critique 11). « Pièces essentielles » → « pièces clés » partout (consigne anti-emphase ; mot « essentiel » interdit) : texte, filtre du catalogue, infobulle, progression. « Opérateur » → « pontier » (arbitrage du propriétaire), défini une fois dans la présentation du catalogue (« La personne qui utilise le pont, le pontier, … »). « écrasement » du câble gardé : terme du métier pour un câble aplati (critère de mise au rebut), pas un mot alarmiste. Voix : « ° » et « t » dits « degrés » et « tonnes » (`forVoice`, `src/voice-text.js`) ; les clés d'enregistrement de ces phrases changent, la narration les refait après la fusion.
- Lot 4 : explications du quiz terminées par le geste quand elles finissaient sur le risque (levée en biais, câble guide, tambour, sectionneur). « peut tuer » retiré (mot alarmiste) : « Une personne sur le crochet peut chuter au moindre mouvement imprévu. » Question 2 en épicène (« Une personne nouvellement embauchée »). Réponses fausses gardées telles quelles (elles doivent rester plausibles), sauf « opérateur » → « pontier ». « 4,9 t + 0,3 t = 5,2 t » écrit en mots (« plus », « donnent ») : la voix lit l'explication.
- Lot 5 : toutes les légendes des films en phrases complètes au présent, sujet visible (le pont, le pontier, la sangle), troisième personne (gabarit « Film »). Critique 1, 2 et 3 faites. « Personne ne se trouve sous la charge » → « La zone sous la charge reste libre » (formulation positive). Légendes un peu plus longues : la voix les met en file (`narrator.say(…, false)`), aucune n'est coupée.
- Lot 6 : constats de l'inspection en phrases complètes (« La plaque se lit du sol : 5 t. ») ; A3 baisse un peu, car l'outil compte « est dégagée », « est relâché » comme passifs : ce sont des attributs qui décrivent un état visible, gardés. « Personne près du trajet » (lu « aucune personne ») → « Une personne est près du trajet de la charge ». « on » retiré des constats. Consignes des exercices liées par « puis » au lieu de suites d'impératifs isolés (« Amenez… Contournez… Arrêtez. »). Valeurs inchangées (5 t, 800 kg, 10 cm, 4°, 2,3 m…).
- Lot 7 : visite guidée en phrases complètes (« Ces boutons montent et descendent le crochet. », « Ces boutons règlent la caméra, le son et la pause. ») ; au clavier, la touche est nommée en incise (« Le bouton Marche, touche E, remet le pont en service. »). « Voici » retiré. Fin de démonstration : « La démonstration est terminée. Faites maintenant l'exercice vous-même. » Messages du simulateur avec un verbe (« La charge est bloquée. », « L'élingueur a retiré les élingues. »). Vue de caméra « Opérateur » → « Pontier » (`CAM_NAMES`, aide-mémoire). Test d'interface : conforme (1920×1080, 1366×768, 1024×768).
- Repasse des lots 1 à 7 (consignes SST du propriétaire) : aucune ouverture de fiche qui répète le titre (zone de levage, élingues, crochet, balancement, inspection) ; chaque fiche de sécurité a 4 ou 5 points (la fiche Zone de levage passe de 6 à 5 : klaxon et trajet réunis) ; phrases de plus de 20 mots coupées (0 %). Le signalement « passif » restant (A3) vise surtout des attributs d'état (« La plaque est absente », « le crochet est ouvert ») : gardés, ils décrivent ce que l'image montre. Le signalement « nominalisation » vise des noms du métier (balancement, mouvement, inspection) : gardés.
- Tour 1 (corrections) : D1 appliqué partout (45° au moins, 60° idéal ; calculateur : refus sous 45°, avertissement de 45° à 59°,
  conforme à 60° et plus) ; la proposition de la critique (« Visez 60° ; sous 30° ») est remplacée par D1. Toute réécriture d'un point
  de fiche relit les repères `H([…])` du dessin (hl-0 = risque, hl-k = point k). Phrases que les corrections portaient au-delà de 20 mots
  coupées en deux (corrections 32, 64, 67). « restez près de la charge » → « restez à votre poste » (une seule consigne avec `PARTS[guide]`).
  Un défaut d'équipement → « retirez … du service » partout. « Avisez » partout. « Faites répéter le signal » partout.

## Points ouverts pour le propriétaire

- **Points de vigilance terrain** : trois ajoutés au tour 1, tirés de faits déjà dans la formation (limiteur et élingue, klaxon
  et trajet, fin de course = sécurité de secours). D'autres restent à valider par le formateur avant de les écrire : monter jusqu'à
  la fin de course par habitude ; passer « une seule fois » au-dessus d'un poste ; juger l'angle des élingues à l'œil.
- **Bouton d'arrêt d'urgence** (`PARTS[urgence].d`, correction 72) : « Tournez-le pour le déverrouiller, puis appuyez sur Marche »
  suit le simulateur ; à confirmer par le formateur selon les boîtes de commande de l'atelier.
- **Barres collectrices** (correction 11) : « sont aussi sous tension » gardé ; dire qu'elles « restent » sous tension après le
  cadenassage du pont serait un fait technique à faire valider. Tour 2 : le risque est nommé (« électrisation »).
- **Norme CSA B167** (tour 2, n° 4) : la fiche cite maintenant ce que dit le RSST (art. 254 : ACNOR B167-1964). Le document
  *Le pont roulant et ses accessoires* (Carrefour SST, p. 25-27) indique que l'inspecteur peut aussi exiger la version en vigueur
  (CSA B167-16) par la LSST, art. 51, 7°. Ajouter cette nuance ? (décision du formateur ou de la direction)
- **Autorisation pour monter sur le pont** (tour 2, n° 17) : « l'autorisation de votre superviseur » remplace « une permission » ;
  à confirmer selon la procédure de l'établissement.
- **Formation du signaleur et de l'élingueur** (tour 3) : le RSST, art. 254.1, dernier alinéa, l'exige aussi. Ajouter la mention à la fiche Cadre légal ?
- Réglés par la direction (décisions communes) : angle des élingues (D1), « règles d'arrêt » (D16), « pièces clés » (D8),
  « Vue cinéma » (D12), signal d'arrêt d'urgence d'un seul bras (D6).
