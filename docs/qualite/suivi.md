# Suivi de la qualité des textes — formation pont roulant

**Pour reprendre : lire ce fichier, puis le lot marqué ▶ ou, au tour de correction, le premier point `à faire` de « Tour 1 — corrections ».** Lire avant : `CLAUDE.md`, `docs/qualite/processus.md`,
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
| D16 | « règles essentielles » → « règles d'arrêt » partout | à faire |
| D8 | « pièces clés » partout | à faire |
| 1 | Zone de levage : repères | fait (BR-1) |
| 2 | Balancement p.0 : démarrez en vitesse lente, ralentissez tôt | fait (BR-2) |
| 3 | Feston : porte-câbles | fait (BR-3) |
| 4 | Élingage p.0 : cible d'angle dans le corps | fait, selon D1 (et non la proposition « Sous 30° ») : « Gardez au moins 45° … et visez 60°. Sous 45°, … palonnier. » |
| 5 | index.html 157, 525 : Opérateur → Pontier | à faire |
| 6 | Charge nominale p.1 : palonnier expliqué | à faire |
| 7 | Centre de gravité p.0 : terme défini | à faire |
| 8 | Centre de gravité d : même terme | à faire |
| 9 | Centre de gravité p.1 : levée d'essai nommée | à faire |
| 10 | Balancement p.2 : élingueur expliqué | à faire |
| 11 | Cadenassage d : barres collectrices expliquées | à faire |
| 12 | Cadenassage p.3 : rester au poste | à faire |
| 13 | QUIZ.20.e : rester au poste | à faire |
| 14 | QUIZ.20.a.0 : rester à mon poste | à faire |
| 15 | Élingage p.2 : pronom « elle » | à faire |
| 16 | Élingage d : force dans chaque élingue | à faire |
| 17 | Élingage img : doublon | à faire |
| 18 | QUIZ.22.e : « le câble guide le garde » | à faire |
| 19 | SIGNALS[lentement].d | à faire |
| 20 | PARTS[sectionneur].r : ouvrir = couper le courant | à faire |
| 21 | PARTS[galets].r : anticipez | à faire |
| 22 | QUIZ.13.q : luminaire | à faire |
| 23 | QUIZ.18.a.0 : avise mon superviseur | à faire |
| 24 | QUIZ.11.e : « lente » | à faire |
| 25 | QUIZ.27.q : question complète | à faire |
| 26 | Charge nominale p.2 : retirez l'élingue du service | à faire |
| 27 | QUIZ.23.e : retirez le crochet du service | à faire |
| 28 | Inspection p.3 : étiquette « Hors service », avisez | à faire |
| 29 | Inspection p.0 : « aussi » sans antécédent | à faire |
| 30 | Inspection p.1 : à vide / fin de course en vitesse lente | à faire |
| 31 | Balancement p.4 : boîte de commande | à faire |
| 32 | Balancement p.1 : au bout de sa course | à faire |
| 33 | Zone de levage p.4 : doublon | à faire |
| 34 | Signaux p.0 : faites-vous guider | à faire |
| 35 | Signaux p.1 + READY.3 : normalisés | à faire |
| 36 | Un seul verbe : faites répéter le signal | à faire |
| 37 | Balancement h, img : démarrer | fait : titre « Démarrer et arrêter en douceur », légende « Le chariot démarre d'un coup » |
| 38 | Vigilance : élingue qui casse avant le limiteur | à faire |
| 39 | Vigilance : le klaxon avertit, le trajet protège | à faire |
| 40 | Vigilance : fin de course = sécurité de secours | à faire |
| 41 | EXERCISES[caisse].text | à faire |
| 42 | EXERCISES[poutre].text | à faire |
| 43 | Charge nominale p.0 : passif | à faire |
| 44 | Charge nominale img : passif | à faire |
| 45 | exercises.js:40 : passif | à faire |
| 46 | PARTS[plaque].d | à faire |
| 47 | PARTS[guide].d | à faire |
| 48 | PARTS[sommier].d | à faire |
| 49 | PARTS[chemin].d | à faire |
| 50 | QUIZ.8.e : « encore » | à faire |
| 51 | main.js : règles d'arrêt (D16) | à faire |
| 52 | QUIZ.5.e | fait, selon D1 : « Gardez au moins 45°, et visez 60° : prenez des élingues plus longues ou un palonnier. » |
| 53 | DEMOS[biais].quiz.e | à faire |
| 54 | RULES.oblique.why | à faire |
| 55 | « ne balance plus » → immobile | à faire |
| 56 | PARTS[elingue].d | à faire |
| 57 | INSPECTION[boite].bad | à faire |
| 58 | INSPECTION[crochet].bad | à faire |
| 59 | QUIZ.6.e : × en mots | fait : « 1 000 kg multipliés par 2 donnent 2 000 kg. Cet angle est sous 45° : … » |
| 60 | QUIZ.29.e | à faire |
| 61 | RULES.bumper.why : pléonasme | à faire |
| 62 | rules.js:115 : pléonasme | à faire |
| 63 | WELCOME_VOICE : sujet concret | à faire |
| 64 | STEPS[synth].voice : épicène | à faire |
| 65 | index.html p@199 : épicène | à faire |
| 66 | STEPS[theory].voice : répétition | à faire |
| 67 | EXPLORE_INTRO.2 : 3 mouvements | à faire |
| 68 | tour.js segs.2 : touches | à faire |
| 69 | Zone de levage d : virgule | à faire |
| 70 | Élingage p.3 : arêtes vives | à faire |
| 71 | Objectifs des exercices à l'infinitif | à faire |
| 72 | PARTS[urgence].d : déverrouiller | à faire |
| 73 | RULES.inspection_false.why : ton | à faire |
| 74 | Caméraman | à faire |
| 75 | main.js:1209 : sans narration | à faire |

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

## Points ouverts pour le propriétaire

- **Points de vigilance terrain** (consigne SST : angles morts dus à l'habitude) : aucun n'a été ajouté, pour ne pas créer
  de règle de sécurité sans source (barrière 1). Exemples à valider par le formateur avant de les écrire : monter jusqu'à la
  fin de course par habitude ; passer « une seule fois » au-dessus d'un poste ; juger l'angle des élingues à l'œil.
- **« Pièces clés »** remplace « pièces essentielles » (anti-emphase). À confirmer.

- **Angle des élingues** : « Sous 30°, prenez des élingues plus longues » (fiche Élingage) laisse un vide entre 30° et 60°.
  Valeur gardée en attendant la réponse de la CNESST (demandée par la direction).
- **« Règles essentielles »** (règles qui arrêtent l'exercice) : le mot « essentiel » est sur la liste anti-emphase, mais ici il
  nomme une catégorie de règles. Proposition : « règles d'arrêt ». À trancher.
