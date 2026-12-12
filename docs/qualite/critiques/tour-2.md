# Critique du tour 2 — formation pont roulant (angle : l'oreille)

Critique indépendant (jury), 12 décembre 2026. Branche `claude/qualite-textes` (9393bb5), comparée à `origin/main` (a4f1d01).
Notes posées **avant** la lecture de `docs/qualite/suivi.md` et de `critiques/tour-1.md` ; ces deux fichiers ont été lus ensuite
pour la vérification (section 5). Grille notée **avec l'ajout de la demande 157** (ton des guides de la CNESST, consigne + raison
technique, risque nommé par son mot exact, « Ne… jamais » permis pour une interdiction absolue) et la décision **D18**
(cadenassage : RSST, art. 195 à 207), reçus pendant le tour.

Méthode « oreille » : chaque texte dit par la voix a été relu tel que `forVoice(clean(...))` le produit (liste de
`tools/narration-texts.mjs` : accueil, présentation des sections, fiches `h + d + p`, signaux, règles d'or, pièces `n + d + r`,
visite guidée, démonstration d'une mission, films `title`, `predict`, `caps`, `lesson`). Les textes non dits (quiz, exercices,
messages) ont été lus comme par une personne qui lit difficilement.

Mesure : `node tools/qualite/extraire.mjs` → 682 textes, 957 phrases, moyenne 9,6 mots, 0 % de plus de 20 mots ;
`python3 chariotelevateur/tools/qualite/analyse.py` (même outil que le tour 1, barème D15).

## 1. Notes

| A1 | A2 | A3 | A4 | A5 | **A /40** | B1 | B2 | B3 | B4 | B5 | B6 | **B /60** | **Total** |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 8,0 | 7,9 | 6,2 | 7,7 | 7,2 | **36,9** | 8,5 | 8,5 | 9 | 8,5 | **7,5** | 8 | **50** | **86,9 / 100** |

**Verdict : refusé au tour 2.** Total sous 90, B5 sous 8 (règle « consigne + raison » de la demande 157), et deux barrières
(section 3). Sans la nouvelle règle, B5 serait à 8,5 et le total à 87,9 : la cible n'était pas atteinte non plus.

Pour atteindre 90 : B à 53,5 au moins (A ne montera guère : A3 reste à 15 signalements pour 100 phrases, presque tous des
attributs d'état ou des termes du métier, justifiés au suivi). Il faut donc **B5 à 9** (raisons techniques), **B6 à 9**
(pronoms et tournures qui se lisent mal à la première écoute), **B1 et B4 à 9**. Les corrections P0 et P1 suffisent.

## 2. Justification des notes B (citations exactes)

### B1 Phrase complète et bien construite : 8,5
Presque toutes les phrases ont un sujet visible et un verbe ; les signaux et les constats d'inspection sont exemplaires.
- + `data.js:SIGNALS[urgence].d` « Le signaleur tend un bras à l'horizontale, la paume vers le bas. Il balance vite la main de gauche à droite. »
- + `data.js:INSPECTION[boite].bad` « Un bouton relâché reste enfoncé. »
- − `data.js:THEORY[Élingage et angle des élingues].img` « Le chiffre sous chaque dessin multiplie la force dans chaque élingue. » (le chiffre ne multiplie rien ; et « La même charge de 2 t pend à 60° » : ce sont les élingues qui font 60°, pas la charge)
- − `demos.js:DEMOS[fdc].quiz.e` « L'essai à vide trouve une fin de course défectueuse avant le levage. » (sujet abstrait) ; `explore.js:112` « Lisez à quoi elle sert et sa règle de sécurité. » (deux compléments de nature différente)

### B2 Cohésion et fluidité : 8,5
Les liens sont justes (« puis », « alors », « ensuite ») et les fiches se lisent d'un trait.
- + `data.js:QUIZ.19.e` « Un arrêt d'urgence se réarme, et un avertissement s'oublie : seul le cadenas empêche un démarrage imprévu »
- + `data.js:THEORY[Balancement de la charge].p.1` « Pour arrêter le balancement, attendez que la charge arrive au bout de sa course. Faites alors un petit mouvement dans le même sens qu'elle. »
- − `tour.js:tourSteps[1].segs.0` « Dessous, l'état du pont indique la marche, l'arrêt d'urgence et la vitesse. » (« Dessous » renvoie à un panneau de l'étape précédente)
- − `index.html:p@166` « Des mises en situation montrent ensuite les situations à risque et les bonnes pratiques. » ; `data.js:QUIZ.26.e` « Un mauvais bouton envoie la charge dans le mauvais sens. » ; `THEORY[Balancement].p.2` « guide une charge longue de loin … Gardez vos mains loin de la charge » (répétitions proches)

### B3 Ton de manuel (avec la demande 157) : 9
Ton sobre et factuel, vouvoiement, aucune emphase ni formule d'animateur ; proche des guides de la CNESST.
- + `data.js:QUIZ.13.e` « Une personne sur le crochet peut chuter au moindre mouvement imprévu. »
- + `pilote.js:missionPhases.12` « La démonstration est terminée. Faites maintenant l'exercice vous-même. »
- − Le risque n'est pas toujours nommé par son mot exact : `THEORY[Énergie et cadenassage].d` « … sont aussi sous tension » (le risque est l'**électrisation**) ; `PARTS[collecteur].r` « Les barres sont sous tension. »
- − `phone-ui.js:194` « L'élève ouvre les sections dans l'ordre. » (vocabulaire exclu, voir BR-A)

### B4 Langue et norme (OQLF) : 8,5
Typographie propre, « pontier », « luminaire », « avisez » partout, loi 101 respectée dans l'aide-mémoire. Restent des écarts
de terme (« un terme pour une chose », `CLAUDE.md`) et des tournures maladroites.
- + `data.js:THEORY[Inspection et fin de course].p.3` « … mettez une **étiquette** « Hors service » sur la boîte de commande et avisez votre superviseur. »
- − `tour.js:tourSteps[5].segs.0` « En cas de doute, appuyez sur Arrêt, touche Espace » (le bouton s'appelle « Arrêt d'urgence » partout ailleurs) ; `exercises.js:EXERCISES[prise].steps.0.hint` « en vitesse 1 » contre « vitesse lente » dans la même étape ; `PARTS[plaque].d` « la charge maximale » contre « charge nominale » ; `explore.js:349` « elle s'éclaire » contre « elle s'allume » (`STEPS[discover].voice`)
- − `rules.js:RULES.low.why` « gardez la charge à au moins 30 cm » (« à au ») ; `illustrations.js` (Énergie) « ON » / « OFF » sur le sectionneur (anglais à l'écran)
- − `data.js:QUIZ.0.q` « … faire respecter la LSST et ses règlements ? » : sigle sans forme longue dans la question (R5) ; la CNESST n'est jamais nommée en entier.

### B5 Pédagogie de sécurité : 7,5
Titres = bon geste (`h`), structure geste – risque – geste dans les fiches et les films, chiffres attachés à leur grandeur
(« la force dans chaque élingue est multipliée par 1,15 »). Mais, avec la demande 157, environ 20 consignes importantes
n'ont pas leur raison technique, et une référence légale est périmée (BR-B).
- + `data.js:THEORY[Zone de levage et personnes].p.0` « **Klaxonnez** avant de déplacer le pont : le klaxon avertit, mais seul le trajet protège. » (angle mort d'habitude, bien choisi)
- + `data.js:QUIZ.27.e` « Les tours qui restent sur le tambour soulagent la fixation du câble. Sans eux, la fixation porte toute la charge et peut céder. Gardez au moins 2 tours sur le tambour. »
- − Consignes sans raison : `THEORY[Élingage…].p.3` « Mettez des **protections** sur les arêtes vives de la charge. » ; `THEORY[Centre de gravité…].p.3` « Accrochez l'élingue **au fond du crochet**. » ; `PARTS[manille].r` « Vissez l'axe à fond. Utilisez seulement l'axe d'origine de la manille. » ; `THEORY[Balancement…].p.3` « Attendez que le pont soit **arrêté** avant de changer de direction. » (liste complète en P1)
- − `data.js:THEORY[Charge nominale].p.4` « Il protège le pont, mais une élingue peut casser avant qu'il bloque la levée. » (le point finit sur le risque, sans geste)

### B6 Écoute et lecture difficile : 8
Phrases courtes, termes du métier expliqués une fois (linguet, palonnier, élingueur, centre de gravité, levée d'essai) ;
`forVoice` dit bien « 45 degrés », « 0,1 tonne », « 10 centimètres » et retire les références entre parenthèses. Mais une
douzaine de phrases dites se comprennent mal à la première écoute.
- + `data.js:THEORY[Centre de gravité et crochet].p.0` « Repérez le **centre de gravité** de la charge, le point où son poids s'équilibre. Placez le crochet juste au-dessus. »
- − Pronoms ambigus : `THEORY[Centre de gravité…].p.1` « … c'est la **levée d'essai**. Vérifiez qu'elle reste droite » (« elle » = la levée d'essai à l'oreille) ; `THEORY[Balancement…].p.4` « Quand vous déplacez la charge avec la boîte de commande, **marchez à côté** d'elle » (« elle » = la boîte de commande, nom le plus proche) ; `THEORY[Énergie…].p.3` « Faites ensuite dégager la zone sous la charge, et restez à votre poste pour la surveiller. » (la zone ou la charge ?)
- − Homophone : `pilote.js:missionPhases.2` « Descendez le crochet jusqu'au dessus de la caisse. » s'entend « jusqu'au-dessus » (s'arrêter au-dessus), alors qu'il faut toucher la caisse.
- − Collision de termes : `PARTS[butoirs].d` « Les butoirs amortissent le choc en fin de course. » (« fin de course » est aussi le nom d'une pièce, dite deux écrans plus loin).
- − Suite de chiffres : `THEORY[Élingage…].p.1` « La force dans chaque élingue est multipliée par 1,15 à 60°, par 1,41 à 45° et par 2 à 30°. » (22 mots, six nombres d'affilée à l'oreille)
- − Incise sur la touche : `tour.js:tourSteps[4].segs.2` « Ces boutons règlent la caméra, touche C, le son et la pause, touche Échap. » (à qui va « touche Échap » ? le son n'a pas de touche)

## 3. Barrières

Méthode : `git diff origin/main...HEAD -- src index.html` (12 fichiers) ; comparaison des valeurs, références, touches et
termes ; lecture des repères `H([…])` de `src/illustrations.js` (hl-0 = phrase de risque, hl-k = point k) pour les 9 fiches ;
lecture des scripts des films (`demos.js`) ; recherche des consignes du `CLAUDE.md` du dépôt et des décisions D1 à D18.

**Contrôlé, sans problème**
- Valeurs : inchangées hors D1 (5 t ; 4,9 + 0,3 = 5,2 t ; 4,2 + 0,1 t ; 1,15 / 1,41 / 2 / 3,2 ; 18°, 30°, 45°, 60° ; 10 cm, 30 cm,
  50 cm, 2 m, 2,3 m, 2,4 m, 3 m, 4 m, 5 m ; 4°, 6°, 1,5° ; 2 tours ; 800 / 1 000 / 1 200 / 1 500 / 2 000 / 2 500 kg ; 80 % ;
  25 questions = 3 + 8 × 2 + 6 films, vérifié dans `main.js`). « Sous 30° » → « Sous 45° » : voulu (D1). Calculateur conforme à D1
  (`main.js:854` : refus sous 45°, avertissement sous 60°).
- Références : LSST art. 186 et RSST art. 254.1 vérifiées dans `chariotelevateur/docs/sources/` ; CSA B167, CSA B335 inchangées.
- Touches : R, F, C, E, H, Entrée, Espace, Échap, Maj, RT, A, X, B inchangées ; aucune touche dans un texte affiché hors
  tableaux d'aide (consigne « touches seulement dans la voix » respectée).
- Termes du métier : aucun perdu (mât sans objet ; élingue, manille, palonnier, linguet, tambour, mouflage, feston, sommier…).
- Image ↔ texte : les 9 fiches concordent point par point (Cadre légal 0-2 / 3 / 4 ; Charge nominale 1 / 2-4 / 0 ; Élingage
  60° et 45° = 1-2, 30° = 0-2 ; Centre de gravité 1-2-3 / 0 ; Balancement 0-2-4 / colonne 1 / flèche 0-1 ; Zone 0-1 / 0 / 1-3 ;
  Signaux 2, urgence 2-3, arrêt 2-4 ; Inspection 2-3 / 0-1 / 2-4 / 1 ; Énergie 2-5 / 1-2 / 0). Films : « Le chariot part en
  vitesse lente » (personne, bonne pratique) suit bien le script (`trolley: 1` d'abord) ; « 2,4 m » (biais) = décalage du script.
  Signal d'arrêt d'urgence redessiné d'un bras (D6).
- Clés de code : `CAM_NAMES` est lu par indice (`main.js:343`) ; ids, `THEORY.t`, `RULES` intacts ; les nouvelles phrases dites
  sont dans `tools/narration-texts.mjs` (D14).
- `forVoice` : la règle « ° → degré(s), t → tonne(s) » ne touche ni « tours » ni d'autres mots.

**Barrières trouvées**

| # | Barrière | Où | Constat |
|---|---|---|---|
| BR-A | 4 (`CLAUDE.md` du dépôt : « formateur » et « participant » partout, jamais « élève ») | `src/phone-ui.js:194` | Texte affiché sur téléphone : « L'élève ouvre les sections dans l'ordre. » L'extracteur ne lit pas ce fichier, ce qui explique qu'il ait échappé aux deux tours. |
| BR-B | 1 (référence légale périmée ; D18) | `src/data.js:152` (`THEORY[Énergie et cadenassage].p.0`), `src/data.js:230` (`QUIZ.19.e`) ; aussi `CLAUDE.md:115` | « (RSST, art. 188.1 à 188.13) » : articles remplacés (D. 1112-2023). Citer « (RSST, art. 195 à 207) ». |

**Presque-barrières (à corriger en P0, non comptées)**
- `THEORY[Cadre légal].p.3` « (CSA B167, édition en vigueur) » : l'obligation légale est l'art. 254 du RSST, qui renvoie à
  « ACNOR B167-1964 » (`RSST-S-2.1-r13.txt`, l. 1468). « Édition en vigueur » n'a pas de source : écrire « (RSST, art. 254 ; CSA B167) »
  ou faire valider la mention.
- Vocabulaire interne : `index.html:185` (commentaire) et `tests/orientation.js:157-160, 191` gardent « opérateur » et
  « Caméraman » ; invisibles au participant, mais le suivi (n° 74) dit le test mis à jour : à aligner sur D11 et D12.

## 4. Corrections pour atteindre 90 (par priorité)

Critères : B1 à B6, A3 (tournures), A4 (ton), A5 (forme), BR (barrière). Toute correction d'un point de fiche relit ses repères
`H([…])` ; toute nouvelle phrase dite passe par `tools/narration-texts.mjs` (D14) ; une phrase de consigne reste sous 20 mots,
une description sous 25.

### P0 — barrières et références (5)

| # | id | Phrase actuelle | Réécriture proposée | Vise |
|---|---|---|---|---|
| 1 | `phone-ui.js:194` | « L'élève ouvre les sections dans l'ordre. » | « Le participant ouvre les sections dans l'ordre. » | BR-A |
| 2 | `THEORY[Énergie et cadenassage].p.0` (data.js:152) | « … **cadenassez** le pont (RSST, art. 188.1 à 188.13). » | « … **cadenassez** le pont (RSST, art. 195 à 207). » | BR-B, D18 |
| 3 | `QUIZ.19.e` (data.js:230) | « … seul le cadenas empêche un démarrage imprévu (RSST, art. 188.1 à 188.13). » | « … seul le cadenas empêche un démarrage imprévu (RSST, art. 195 à 207). » ; même mise à jour dans `CLAUDE.md:115` | BR-B, D18 |
| 4 | `THEORY[Cadre légal (Québec)].p.3` | « … utiliser un pont roulant (CSA B167, édition en vigueur). » | « … utiliser un pont roulant (RSST, art. 254 ; CSA B167). » (ou mention validée par la direction) | barrière 1 (source) |
| 5 | `tests/orientation.js:157-160, 191`, `index.html:185` | « opérateur », « Caméraman » | « pontier », « Vue cinéma » | D11, D12 |

### P1 — B5 : consigne + raison technique (demande 157) (20)

Raisons tirées de faits **déjà présents** dans la formation (quiz, films, pièces) ou de la mécanique élémentaire ; aucune valeur nouvelle.

| # | id | Phrase actuelle | Réécriture proposée | Vise |
|---|---|---|---|---|
| 6 | `THEORY[Élingage…].p.3` | « Mettez des **protections** sur les arêtes vives de la charge. » | « Mettez des **protections** sur les arêtes vives de la charge : une arête vive coupe la sangle. » | B5 |
| 7 | `THEORY[Élingage…].p.4` | « Utilisez une élingue droite, **sans nœud ni torsion**. » | « Utilisez une élingue droite, **sans nœud ni torsion** : un nœud affaiblit l'élingue. » | B5 |
| 8 | `THEORY[Centre de gravité…].p.2` | « Levez **à la verticale**, sans tirer la charge de côté ni la traîner sur le plancher. » | « Levez **à la verticale**. Une charge tirée de côté part en balancier au décollage. » (fait de `QUIZ.9.e`) | B5, A5 |
| 9 | `THEORY[Centre de gravité…].p.3` | « Accrochez l'élingue **au fond du crochet**. » | « Accrochez l'élingue **au fond du crochet** : sur la pointe, le crochet peut s'ouvrir. » | B5 |
| 10 | `THEORY[Balancement…].p.3` | « Attendez que le pont soit **arrêté** avant de changer de direction. » | « Attendez que le pont soit **arrêté** avant de changer de direction : un changement de sens brusque fait balancer la charge. » (fait de `RULES.reversal`) | B5 |
| 11 | `THEORY[Zone de levage…].p.1` | « Mettez des **cônes, des balises ou un ruban** autour de la zone de levage. » | « Mettez des **cônes, des balises ou un ruban** autour de la zone de levage : les passants restent hors de la zone. » | B5 |
| 12 | `THEORY[Zone de levage…].p.2` | « Transportez la charge **le plus bas possible**, juste au-dessus des obstacles. » | « Transportez la charge **le plus bas possible**, juste au-dessus des obstacles : elle balance moins et tombe de moins haut. » (fait de `QUIZ.12.e`) | B5 |
| 13 | `THEORY[Zone de levage…].p.3` | « Restez au poste tant que la charge est **suspendue**. Déposez-la avant de partir. » | « Restez au poste tant que la charge est **suspendue** : elle peut tomber ou être heurtée. Déposez-la avant de partir. » (fait de `QUIZ.21.e`) | B5 |
| 14 | `THEORY[Charge nominale].p.4` | « Il protège le pont, mais une élingue peut casser avant qu'il bloque la levée. » | Ajouter le geste : « … avant qu'il bloque la levée. Trouvez le poids, même avec un limiteur. » | B5 (geste à la fin) |
| 15 | `THEORY[Énergie…].d` | « … Les **barres collectrices**, qui amènent le courant au pont, sont aussi sous tension. » | « … Les **barres collectrices**, qui amènent le courant au pont, sont sous tension : risque d'**électrisation**. » | B3, B5 (mot exact) |
| 16 | `THEORY[Énergie…].p.1` | « Coupez le courant avec le **sectionneur principal** et mettez votre **cadenas personnel**. » | « … et mettez votre **cadenas personnel** : vous seul pouvez alors remettre le courant. » | B5 |
| 17 | `THEORY[Énergie…].p.2` | « Montez sur le pont seulement **avec une permission**, et restez **loin des barres collectrices**. » | « Montez sur le pont seulement **avec la permission de votre superviseur**. Restez **loin des barres collectrices** : elles sont sous tension. » | B5, B6 (« une permission » : de qui ?) |
| 18 | `THEORY[Énergie…].p.4` | « À la fin du quart, **déposez la charge**, montez le crochet plus haut que les têtes et coupez le courant. » | Ajouter la raison : « … et coupez le courant. Ainsi, personne ne heurte le crochet ni ne démarre le pont. » | B5 |
| 19 | `THEORY[Inspection…].p.1` | « À vide, essayez l'**arrêt d'urgence**, le **frein** et le **klaxon**. » | « À vide, essayez l'**arrêt d'urgence**, le **frein** et le **klaxon** : un défaut se voit alors sans charge suspendue. » | B5 |
| 20 | `PARTS[crochet].r` | « … Placez l'élingue au fond du crochet, loin de la pointe. » | « … Placez l'élingue au fond du crochet : sur la pointe, le crochet peut s'ouvrir. » | B5 |
| 21 | `PARTS[manille].r` | « Vissez l'axe à fond. Utilisez seulement l'axe d'origine de la manille. » | « Vissez l'axe à fond : un axe desserré peut sortir. Utilisez seulement l'axe d'origine de la manille, fait pour sa charge nominale. » | B5 |
| 22 | `PARTS[feston].r` | « Tenez la boîte de commande par son boîtier, sans tirer sur son câble. » | « Tenez la boîte de commande par son boîtier : tirer sur le câble abîme les fils. » | B5 |
| 23 | `PARTS[tambour].r` | « Gardez au moins 2 tours de câble sur le tambour quand le crochet est au plus bas. » | Ajouter : « Ces tours soulagent la fixation du câble. » (fait de `QUIZ.27.e`) | B5 |
| 24 | `RULES.low.why`, `RULES.fast_near.why`, `RULES.bumper.why`, `RULES.hard_set.why` | « Pendant le déplacement, gardez la charge à au moins 30 cm … » ; « Utilisez la vitesse lente à moins de 3 m … » ; « Passez en vitesse lente près des extrémités … » ; « Déposez la charge en vitesse lente, sans balancement. » | « Gardez au moins 30 cm entre la charge et le sol ou l'obstacle : elle ne les accroche pas. » ; « … à moins de 3 m d'un obstacle, d'une personne ou de la zone de dépose : la charge s'arrête plus vite. » ; « … : les butoirs servent seulement en dernier recours. » ; « … : une charge qui frappe les cales peut glisser hors des élingues. » | B5, B4 (« à au ») |
| 25 | `THEORY[Cadre légal].p.4` | « … Suivez ces règles. » | « Suivez ces règles : elles tiennent compte de votre atelier. » | B5 |

### P1 — B6 : la première écoute (14)

| # | id | Phrase actuelle | Réécriture proposée | Vise |
|---|---|---|---|---|
| 26 | `THEORY[Centre de gravité…].p.1` | « … c'est la **levée d'essai**. Vérifiez qu'elle reste droite et que les élingues tiennent. » | « … c'est la **levée d'essai**. Vérifiez que la charge reste droite et que les élingues tiennent. » | B6 (pronom) |
| 27 | `THEORY[Balancement…].p.4` | « … **marchez à côté** d'elle, face au trajet. » | « … **marchez à côté** de la charge, face au trajet. » | B6 (pronom) |
| 28 | `THEORY[Énergie…].p.3` | « Lors d'une **panne de courant** avec une charge en l'air, relâchez tous les boutons. Faites ensuite dégager la zone sous la charge, et restez à votre poste pour la surveiller. » | « Si le courant coupe pendant que la charge est en l'air, relâchez tous les boutons. Faites ensuite dégager la zone sous la charge. Restez à votre poste et surveillez la charge. » | B6, B1 |
| 29 | `pilote.js:missionPhases.2` (dit) et `main.js:1568` | « Descendez le crochet jusqu'au dessus de la caisse. » ; « Descendez le crochet jusqu'au dessus de la charge, puis faites élinguer. » | « Descendez le crochet jusqu'à ce qu'il touche la caisse. » ; « Descendez le crochet jusqu'à ce qu'il touche la charge, puis faites élinguer. » | B6 (homophone) |
| 30 | `PARTS[butoirs].d` (dit) | « Les butoirs amortissent le choc en fin de course. Les arrêts empêchent … » | « Les butoirs amortissent le choc au bout des rails. Les arrêts de fin de voie empêchent le pont et le chariot de sortir des rails. » | B6, B4 |
| 31 | `THEORY[Élingage…].p.1` (dit) | « La force dans chaque élingue est multipliée par 1,15 à 60°, par 1,41 à 45° et par 2 à 30°. » | « À 60°, la force dans chaque élingue est multipliée par 1,15. À 45°, elle est multipliée par 1,41. À 30°, elle double. » (repères hl-2 inchangés) | B6, A2 |
| 32 | `THEORY[Élingage…].img` | « La même charge de 2 t pend à 60°, à 45° et à 30°. Le chiffre sous chaque dessin multiplie la force dans chaque élingue. » | « La même charge de 2 t pend à des élingues à 60°, à 45° et à 30°. Sous chaque dessin, le chiffre indique par combien la force dans chaque élingue est multipliée. » | B1, B5 (chiffre attaché) |
| 33 | `tour.js:tourSteps[4].segs.2` (clavier, dit) | « Ces boutons règlent la caméra, touche C, le son et la pause, touche Échap. » | « Ces boutons règlent la caméra, le son et la pause. La touche C change la caméra, et la touche Échap ouvre la pause. » | B6 |
| 34 | `tour.js:tourSteps[5].segs.0` (dit, deux appareils) | « En cas de doute, appuyez sur Arrêt, touche Espace : … » / « … appuyez sur Arrêt : … » | « En cas de doute, appuyez sur l'arrêt d'urgence, touche Espace : tous les mouvements s'arrêtent. » (et sans la touche pour la manette et le tactile) | B4, B6 (un terme) |
| 35 | `tour.js:tourSteps[1].segs.0` (dit) | « Dessous, l'état du pont indique la marche, l'arrêt d'urgence et la vitesse. » | « Sous ce panneau, l'état du pont montre s'il est en marche, l'arrêt d'urgence et la vitesse choisie. » | B6, B2 |
| 36 | `tour.js:tourSteps[4].segs.1` (dit) | « Sur le plan, le nord est en haut, comme devant vous. » | « Sur le plan, le nord est en haut. Dans la vue du pontier, le nord est devant vous. » | B6 |
| 37 | `tour.js:tourSteps[0].segs.2` (dit) | « La barre montre votre avance dans l'exercice. » | « La barre montre où vous en êtes dans l'exercice. » | B6 (« avance » : deux sens) |
| 38 | `PARTS[marques].d` (dit, 21 mots) | « Les lettres N, S, E et O marquent le nord, le sud, l'est et l'ouest sur le pont et au sol. » | « Sur le pont et au sol, des lettres marquent le nord, le sud, l'est et l'ouest. » (les lettres se voient sur l'image ; la voix ne les épelle plus) | B6, A5 |
| 39 | `PARTS[pont].d` (dit) | « … et fait 3 mouvements : le pont, le chariot et le levage. » | « … Le pont avance, le chariot traverse et le palan lève : ce sont ses 3 mouvements. » (ou reprendre `EXPLORE_INTRO.2`) | B6 (« le pont » comme mouvement du pont roulant) |

### P2 — B1, B4, B5 et cohérence des termes (14)

| # | id | Phrase actuelle | Réécriture proposée | Vise |
|---|---|---|---|---|
| 40 | `DEMOS[fdc].quiz.e` | « L'essai à vide trouve une fin de course défectueuse avant le levage. » | « Avec l'essai à vide, vous trouvez une fin de course défectueuse avant le levage. » | B1 |
| 41 | `DEMOS[biais].quiz.q` | « Quel geste prévient le départ en balancier de la charge au décollage ? » | « Quel geste empêche la charge de partir en balancier quand elle décolle ? » | B6, A3 |
| 42 | `explore.js:112` | « Lisez à quoi elle sert et sa règle de sécurité. » | « Lisez son rôle et sa règle de sécurité. » | B1 |
| 43 | `explore.js:349` | « … cliquer sur une pièce du pont : elle s'éclaire. » | « … : elle s'allume. » (même verbe que la section 2) | B4 |
| 44 | `PARTS[plaque].d` (dit) | « La plaque indique la charge maximale que le pont peut lever. » | « La plaque indique la charge nominale, le poids maximal que le pont peut lever. » | B4 (un terme), B6 |
| 45 | `PARTS[collecteur].d` (dit) | « Les barres le long du chemin de roulement amènent le courant au pont. » | « Les barres collectrices longent le chemin de roulement et amènent le courant au pont. » | B4 |
| 46 | `EXERCISES[prise].steps.0.hint`, `exercises.js:40` | « Appuyez sur Monter, en vitesse 1 … » ; « … en vitesse 1. » | « Appuyez sur Monter, en vitesse lente … » ; « … en vitesse lente. » (« vitesse 1 » reste dans les tableaux, avec « lente ») | B4, B6 |
| 47 | `EXERCISES[prise].steps.1.text` | « Descendez le crochet à environ 5 m. » | « Descendez le crochet à environ 5 m du sol. » | B6 |
| 48 | `EXERCISES[personnes].text` / `.steps.3.text` | « … déposez-la sur le chevalet du nord. » / « … au-dessus du chevalet B … » | Un seul nom : « le chevalet B, au nord » la première fois, puis « le chevalet B ». | B4, B6 |
| 49 | `EXERCISES[capacite].text` | « Déposez ensuite dans la zone verte la seule charge admissible. » | « Déposez ensuite dans la zone verte la seule charge que le pont peut lever. » | B6 (mot rare, ordre) |
| 50 | `main.js:1485` | « La tache bleue au sol montre l'aplomb du crochet : visez avec elle. » | « La tache bleue au sol se trouve juste sous le crochet : servez-vous-en pour viser. » | B6 |
| 51 | `QUIZ.0.q`, `QUIZ.0.e` | « … faire respecter la LSST et ses règlements ? » | « … faire respecter la Loi sur la santé et la sécurité du travail ? » ; nommer une fois la CNESST en entier dans `THEORY[Cadre légal].p.0` : « la Commission des normes, de l'équité, de la santé et de la sécurité du travail (CNESST) » | B4 (R5), B6 |
| 52 | `QUIZ.6.e` | « Chaque élingue porte la moitié du poids (1 000 kg), multipliée par le facteur d'angle. » | « Sans angle, chaque élingue porterait la moitié du poids, soit 1 000 kg. À 30°, cette force double : … » | B6 (« facteur d'angle » jamais défini) |
| 53 | `illustrations.js` (Énergie) | « ON » / « OFF » | « Marche » / « Arrêt » (ou « I » / « O », symboles normalisés) | B4 (loi 101) |

### P3 — finitions (8)

| # | id | Phrase actuelle | Réécriture proposée | Vise |
|---|---|---|---|---|
| 54 | `index.html:p@166` | « Des mises en situation montrent ensuite les situations à risque et les bonnes pratiques. » | « Des mises en situation montrent ensuite les risques et les bonnes pratiques. » | B2 |
| 55 | `QUIZ.26.e` | « Un mauvais bouton envoie la charge dans le mauvais sens. » | « Un bouton mal choisi envoie la charge dans le mauvais sens. » (comme `PARTS[marques].r`) | B2 |
| 56 | `THEORY[Balancement…].p.2` | « … guide une charge longue de loin avec un **câble guide**. Gardez vos mains loin de la charge. » | « … guide une charge longue à distance avec un **câble guide**. Gardez vos mains loin de la charge : elle peut les coincer. » | B2, B5 |
| 57 | `DEMOS[personne].lesson.2` (dit) | « Contournez les postes de travail, ou attendez que la personne s'éloigne. » | « … ou attendez que les personnes s'éloignent. » | B6 |
| 58 | `DEMOS[fdc].lesson.1` (dit) | « Si elle reste sans effet, retirez le pont du service. » | « Si la fin de course reste sans effet, retirez le pont du service. » | B6 |
| 59 | `QUIZ.18.a.0` | « Je l'étiquette hors service et j'avise mon superviseur » | « J'étiquette le pont hors service et j'avise mon superviseur » | B6 |
| 60 | `THEORY[Balancement…].d` / `.img` | « Si le pont démarre … » / « Le chariot démarre d'un coup … » | Même machine dans les deux : « Si le pont ou le chariot démarre … » | B2, barrière 3 (légère) |
| 61 | `PARTS[pont].n` (dit) | « Pont roulant (vue d'ensemble). » | La voix lit la parenthèse : dire « Pont roulant. » (`partVoice` sans la parenthèse) | B6 |

**Total : 61 corrections — P0 : 5 ; P1 : 34 (20 raisons techniques, 14 écoute) ; P2 : 14 ; P3 : 8.**

Les 5 plus importantes : n° 1 (élève → participant), n° 2-3 (RSST art. 195 à 207), n° 6 à 25 en bloc (raison après chaque
consigne de fiche), n° 26-28 (pronoms ambigus dans des consignes de sécurité), n° 29 (« jusqu'au dessus » s'entend « au-dessus »).

**Ne plus corriger** (avec la demande 157) : `THEORY[Zone de levage].img` « Jamais de charge au-dessus d'une personne » est une
interdiction absolue : « Ne… jamais » y est permis. « écrasement » (câble) reste : terme de mise au rebut.

## 5. Vérification du tour 1 (lue après la notation)

Échantillon : **toutes les barrières et décisions** (BR-1, BR-2, BR-3, BR-*, D1, D6, D8, D11, D12, D16) et **48 points** de la
liste (n° 4 à 38, 41 à 75). Méthode : texte actuel de `src/` et `index.html`, `git diff`, code des repères.

| Point | Constat |
|---|---|
| BR-1 | fait : poste `H([0, 1])`, trajet vert `H([1, 3])` ; « Restez au poste » (hl-4) n'éclaire plus rien. Le trajet vert s'éclaire pendant « le plus bas possible » (hl-3) sur une vue de dessus qui ne montre pas la hauteur : accepté, proposé par le tour 1. |
| BR-2 | fait : point 1 « Démarrez en vitesse lente… », flèche `H([0, 1])`, pendule `H([0, 2, 4])`. |
| BR-3 | fait : « porte-câbles qui roulent sur un rail ». |
| BR-* | fait : les 9 fiches concordent (section 3). |
| D1 | fait partout : titre, point 1, règle d'or 3, quiz 5 et 6, film (titre, leçon), calculateur (`main.js:854`). |
| D6 | fait : texte et dessin d'un bras ; « lentement » / « vite » distinguent l'arrêt de l'urgence ; « Toute personne peut donner… » gardé. |
| D8 | fait : aucun « essentiel » dans `src/` ni `index.html`. |
| D11 | fait dans tout ce que voit le participant ; reste « opérateur » dans `index.html:185` (commentaire) et `tests/orientation.js` (libellés). |
| D12 | fait (`CAM_NAMES`, aide-mémoire) ; le suivi dit le test d'orientation mis à jour, mais ses libellés disent encore « Caméraman » (n° 5 du P0). |
| D16 | fait : « règles d'arrêt » dans les quatre textes de `main.js`. |
| n° 5, 6-10, 12-16, 18-31, 33-37 | faits, conformes au tableau. |
| n° 11 | fait en partie, comme le dit le suivi ; avec la demande 157, le mot exact (électrisation) est maintenant attendu (n° 15). |
| n° 17 | fait, mais la nouvelle légende crée deux défauts (« la charge pend à 60° », « le chiffre multiplie ») : n° 32. |
| n° 31 | fait, mais « à côté d'elle » renvoie à « la boîte de commande » à l'oreille : n° 27. |
| n° 32 | fait (deux phrases). |
| n° 38 | fait comme proposé par le tour 1 ; le point finit maintenant sur le risque (le geste « trouvez le poids » a été retiré) : n° 14. |
| n° 39-40 | faits. |
| n° 41-50, 52-75 | faits, conformes (vérifiés un par un : textes des exercices, inspection, règles, visite, accueil, épicène, objectifs à l'infinitif, déverrouiller, « sans narration »). |
| n° 51 | fait selon D16. |

**Bilan** : tous les points marqués « fait » le sont réellement ; trois corrections du tour 1 (n° 17, 31, 38) ont introduit un
défaut nouveau, repris ci-dessus. Deux défauts ont échappé aux deux tours parce que l'extracteur ne les lit pas :
`phone-ui.js` (BR-A) et la référence RSST périmée (BR-B, révélée par D18). Recommandation : ajouter `src/phone-ui.js` à
`tools/qualite/extraire.mjs`.
