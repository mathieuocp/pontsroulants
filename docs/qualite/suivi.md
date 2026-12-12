# Suivi de la qualité des textes — formation pont roulant

**Pour reprendre : lire ce fichier, puis le lot marqué ▶ ou, au tour de correction, le premier point `à faire` de « Tour 2 — corrections ».** Lire avant : `CLAUDE.md`, `docs/qualite/processus.md`,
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
| 1 | Accueil, présentation des sections, révision | `data.js` : `WELCOME_VOICE`, `STEPS` (lead, voice), `LEVELS`, `QUIZ_INVITE`, `GOLDEN_RULES`, `READY`, `NEXT_PATH` ; `index.html` : accueil, révision, guide de séance, narration | ✔ réécrit |
| 2 | Section 1 : fiches de sécurité et signaux | `data.js` : `THEORY` (d, p, img), `SIGNALS` ; `main.js` : calculateur d'élingage | ✔ réécrit |
| 3 | Section 2 : pièces du pont roulant | `data.js` : `PARTS` (d, r) ; `explore.js` : `EXPLORE_INTRO`, consignes du catalogue | ✔ réécrit |
| 4 | Quiz | `data.js` : `QUIZ` (q, a, e) | ✔ réécrit |
| 5 | Section 3 : prévention (films) | `demos.js` : `DEMOS` (summary, predict, focus, quiz, lesson, caps) | ✔ réécrit |
| 6 | Simulateur : exercices, inspection, règles notées | `exercises.js` : `EXERCISES` ; `data.js` : `INSPECTION` ; `rules.js` : `RULES.why`, avertissements | ✔ réécrit |
| 7 | Simulateur : visite guidée, démonstration d'une mission, messages | `tour.js`, `pilote.js`, `main.js` (toast, bilan, accueil des exercices), `index.html` (aide-mémoire, inspection) | ✔ réécrit |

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
État par point : `à faire` → `fait` ou `refusé (raison)`. **Pour reprendre : premier point `à faire` de ce tableau.**

| # | Point | État |
|---|---|---|
| EXT | Extraction complète : `balayage.py` à zéro (phone-ui.js, index.html : guides, aides, libellés, infobulles) ; relecture des textes nouvellement couverts | à faire |
| BR-A / 1 | « élève » → « participant » (phone-ui.js:194 et partout) | à faire |
| BR-B / 2 | THEORY[Énergie].p.0 : RSST art. 195 à 207 (D18) | à faire |
| BR-B / 3 | QUIZ.19.e et CLAUDE.md : RSST art. 195 à 207 | à faire |
| 4 | Cadre légal p.3 : « (CSA B167, édition en vigueur) » vérifié dans le RSST | à faire |
| 5 | tests/orientation.js, commentaire d'index.html : opérateur, Caméraman | à faire |
| 6 | voir critique, section 4 | à faire |
| 7 | voir critique, section 4 | à faire |
| 8 | voir critique, section 4 | à faire |
| 9 | voir critique, section 4 | à faire |
| 10 | voir critique, section 4 | à faire |
| 11 | voir critique, section 4 | à faire |
| 12 | voir critique, section 4 | à faire |
| 13 | voir critique, section 4 | à faire |
| 14 | voir critique, section 4 | à faire |
| 15 | voir critique, section 4 | à faire |
| 16 | voir critique, section 4 | à faire |
| 17 | voir critique, section 4 | à faire |
| 18 | voir critique, section 4 | à faire |
| 19 | voir critique, section 4 | à faire |
| 20 | voir critique, section 4 | à faire |
| 21 | voir critique, section 4 | à faire |
| 22 | voir critique, section 4 | à faire |
| 23 | voir critique, section 4 | à faire |
| 24 | voir critique, section 4 | à faire |
| 25 | voir critique, section 4 | à faire |
| 26 | voir critique, section 4 | à faire |
| 27 | voir critique, section 4 | à faire |
| 28 | voir critique, section 4 | à faire |
| 29 | voir critique, section 4 | à faire |
| 30 | voir critique, section 4 | à faire |
| 31 | voir critique, section 4 | à faire |
| 32 | voir critique, section 4 | à faire |
| 33 | voir critique, section 4 | à faire |
| 34 | voir critique, section 4 | à faire |
| 35 | voir critique, section 4 | à faire |
| 36 | voir critique, section 4 | à faire |
| 37 | voir critique, section 4 | à faire |
| 38 | voir critique, section 4 | à faire |
| 39 | voir critique, section 4 | à faire |
| 40 | voir critique, section 4 | à faire |
| 41 | voir critique, section 4 | à faire |
| 42 | voir critique, section 4 | à faire |
| 43 | voir critique, section 4 | à faire |
| 44 | voir critique, section 4 | à faire |
| 45 | voir critique, section 4 | à faire |
| 46 | voir critique, section 4 | à faire |
| 47 | voir critique, section 4 | à faire |
| 48 | voir critique, section 4 | à faire |
| 49 | voir critique, section 4 | à faire |
| 50 | voir critique, section 4 | à faire |
| 51 | voir critique, section 4 | à faire |
| 52 | voir critique, section 4 | à faire |
| 53 | voir critique, section 4 | à faire |
| 54 | voir critique, section 4 | à faire |
| 55 | voir critique, section 4 | à faire |
| 56 | voir critique, section 4 | à faire |
| 57 | voir critique, section 4 | à faire |
| 58 | voir critique, section 4 | à faire |
| 59 | voir critique, section 4 | à faire |
| 60 | voir critique, section 4 | à faire |
| 61 | voir critique, section 4 | à faire |

## Décisions

- Extracteur : seuil de 3 mots pour écarter les libellés ; tableaux des commandes de `index.html` écartés (listes de libellés).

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
  cadenassage du pont serait un fait technique à faire valider.
- Réglés par la direction (décisions communes) : angle des élingues (D1), « règles d'arrêt » (D16), « pièces clés » (D8),
  « Vue cinéma » (D12), signal d'arrêt d'urgence d'un seul bras (D6).
