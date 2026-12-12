# Critique du tour 1 — formation pont roulant

Critique indépendant (jury), 12 décembre 2026. Branche `claude/qualite-textes` (9b74ef7), comparée à `origin/main`.
Notes posées **avant** la lecture de `docs/qualite/suivi.md` ; le suivi a été lu ensuite pour vérifier les décisions (section 5).

Mesure : `node tools/qualite/extraire.mjs` → 682 textes, 946 phrases, moyenne 9,5 mots ; `python3 tools/qualite/analyse.py`.
Tous les textes extraits ont été lus, ainsi que les titres (`THEORY.h`, `DEMOS.title/risk`, `RULES.label`, `EXERCISES.title`),
que l'extracteur laisse de côté.

## 1. Notes

| A1 | A2 | A3 | A4 | A5 | **A /40** | B1 | B2 | B3 | B4 | B5 | B6 | **B /60** | **Total** |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 8,0 | 7,8 | 4,7 | 7,2 | 7,1 | **34,7** | 8,5 | 8 | 8,5 | 8 | 8 | **7** | **48** | **82,7 / 100** |

**Verdict : refusé au tour 1.** Total sous 90, B6 sous 8, et trois barrières légères (section 3).

Pour atteindre 90, il faut gagner environ 8 points : B à 53 environ (moyenne 8,8) **et** A à 37 environ. La partie A ne
montera pas sans A3 (tournures) : 15,9 signalements pour 100 phrases aujourd'hui, il en faut 10 ou moins pour 6 / 8.
Les corrections P2-A ci-dessous visent les passifs et les nominalisations qui ne sont pas des termes du métier.

## 2. Justification des notes B (citations exactes)

### B1 Phrase complète et bien construite : 8,5
Le texte n'est plus télégraphique : légendes de films, signaux et constats d'inspection ont un sujet et un verbe.
- + `data.js:SIGNALS[urgence].d` « Le signaleur tend les deux bras, les paumes vers le bas, et les balance vite de gauche à droite. »
- + `demos.js:DEMOS[balancement].good.caps.1` « Le pontier ralentit tôt, avant la pile. »
- − `data.js:QUIZ.27.q` « Crochet au plus bas, combien de tours de câble restent sur le tambour ? » (tête nominale, question ambiguë : « restent » ou « doivent rester » ?)
- − `data.js:QUIZ.11.e` « Une charge suspendue peut tomber à tout moment, même haute, lente ou annoncée par le klaxon. » (« une charge lente ») ; `exercises.js:EXERCISES[arret].goals.2` « Balancement sous 1,5° » et `EXERCISES[poutre].goals.0` « Mouvements lents et progressifs » : objectifs sans verbe, alors que les autres objectifs commencent par un infinitif.

### B2 Cohésion et fluidité : 8
Les liens « puis », « alors », « ensuite » sont justes, mais reviennent en boucle ; quelques « aussi » renvoient à rien.
- + `data.js:QUIZ.19.e` « Un arrêt d'urgence se réarme, et un avertissement s'oublie : seul le cadenas empêche un démarrage imprévu »
- + `data.js:STEPS[demo].voice` « Le film montre d'abord la pratique à risque, puis la même scène au ralenti. Il se termine par la bonne pratique. »
- − `data.js:THEORY[Inspection et fin de course].p.0` « L'inspection du début de quart comprend aussi les élingues, les manilles et le palonnier. » (« aussi » : rien avant dans le corps de la fiche)
- − `data.js:THEORY[Élingage et angle des élingues].d` et `.img` répètent presque mot pour mot « plus les élingues sont à plat, plus elles forcent » ; `THEORY[Zone de levage et personnes].p.4` « Le pont roulant lève des charges seulement. Restez au sol : seules les charges montent avec le crochet. » (même idée deux fois).

### B3 Ton de manuel : 8,5
Ton neutre, vouvoiement, aucun mot d'animateur ni alarme ; les fins de démonstration sont sobres.
- + `pilote.js:missionPhases.12` « La démonstration est terminée. Faites maintenant l'exercice vous-même. »
- + `data.js:QUIZ.13.e` « Une personne sur le crochet peut chuter au moindre mouvement imprévu. »
- − `main.js:900` « Si une règle essentielle n'est pas respectée, l'exercice s'arrête » (emphase « essentielle », formulation négative)
- − épicène absent : `data.js:STEPS[synth].voice` « Vous saurez ainsi si vous êtes prêt pour la suite » ; `index.html:p@199` « Réfléchissez d'abord seul » (consigne 6 de la grille).

### B4 Langue et norme (OQLF) : 8
Typographie propre (0 signalement), « pontier » adopté, loi 101 respectée dans l'aide-mémoire. Restent des calques et des écarts de terme.
- + `explore.js:EXPLORE_INTRO.2` « La personne qui utilise le pont, le **pontier**, commande les mouvements avec la **boîte de commande**. »
- − `data.js:PARTS[galets].r` « Anticipez l'arrêt, surtout avec une charge lourde. » (*anticiper* = prévoir : emprunt déconseillé, références-oqlf n° 17)
- − `data.js:QUIZ.13.q` « pour atteindre une lumière au plafond » (*lumière* pour luminaire, n° 30) ; `data.js:QUIZ.18.a.0` « Je l'étiquette hors service et j'avise » (*aviser* sans complément)
- − `data.js:PARTS[feston].d` « suspendus à de petits chariots » (« chariot » = chariot porte-palan, `CLAUDE.md`) ; `index.html:525` infobulle « comme l'opérateur » et `index.html:157` « Opérateur » (calque, et contraire à la décision « pontier partout »).

### B5 Pédagogie de sécurité : 8
Titres = bon geste partout (« Centrer le crochet sur la charge », « Guider la charge avec un câble guide ») ; films en structure geste – risque – geste ; chiffres attachés à leur grandeur. Mais des gestes ont quitté le corps des fiches, des consignes se contredisent, et aucun point de vigilance terrain n'existe.
- + `data.js:QUIZ.3.e` « Le poids des accessoires compte : 4,9 t plus 0,3 t donnent 5,2 t. Ce total dépasse la charge nominale de 5 t. »
- + `demos.js:DEMOS[personne].quiz.e` « Le klaxon avertit les personnes, mais seul le trajet les protège : faites passer la charge à côté d'elles. » (vrai angle mort d'habitude, bien dit)
- − `data.js:THEORY[Élingage et angle des élingues].p.0` « Mesurez l'angle entre chaque élingue et le dessus de la charge. Sous 30°, prenez des élingues plus longues ou un palonnier. » (la cible 60° a quitté le corps ; le point lu éclaire le cas à 60° du dessin)
- − `data.js:THEORY[Énergie et cadenassage].p.3` « … et restez près d'elle. » et `QUIZ.20.e` « Restez près de la charge » contredisent `PARTS[guide].r` « Tenez-vous loin de la charge » ; le geste devant un équipement défectueux varie : « mettez l'élingue de côté » (`THEORY[Charge nominale].p.2`), « n'utilisez pas le crochet » (`QUIZ.23.e`), « retirez le crochet du service » (`PARTS[linguet].r`).

### B6 Écoute et lecture difficile : 7
Phrases courtes et claires, mais la section 1 (lue avant les pièces) emploie des termes du métier jamais expliqués, et quelques pronoms se lisent mal à la première écoute.
- + `data.js:THEORY[Centre de gravité et crochet].p.3` « Vérifiez ensuite que le **linguet**, la petite barrière du crochet, est fermé. » (terme gardé et expliqué)
- − termes non expliqués à leur première apparition (section 1) : « palonnier », « manilles » (`THEORY[Charge nominale].p.1`), « centre de gravité » (titre de la fiche, jamais défini ; « centre » seul dans le corps), « l'élingueur » (`THEORY[Balancement de la charge].p.2`), « barres collectrices » (`THEORY[Énergie et cadenassage].d`), « élingage » (accueil).
- − `data.js:QUIZ.22.e` « Le câble guide le garde à distance. » (à l'oreille : « le câble guide le garde » ?) ; `data.js:SIGNALS[lentement].d` « Le signaleur donne le signal du mouvement d'une main. » (« le mouvement d'une main ») ; `THEORY[Élingage…].p.2` « Elle est plus basse en nœud coulant » (« elle » : l'élingue ou sa charge nominale ?).
- − `data.js:PARTS[sectionneur].r` « Pour l'entretien, ouvrez-le et cadenassez-le. » (« ouvrir » un sectionneur = couper : contre-intuitif pour le débutant, non expliqué).

## 3. Barrières

Méthode : extraction des textes de `origin/main` avec le même extracteur, comparaison par id (valeurs numériques, termes du
métier, noms de touches, références légales), `git diff origin/main...HEAD -- src index.html`, lecture du code des
illustrations (`H([…])` dans `src/illustrations.js` : `hl-0` = phrase de risque, `hl-1` = premier point, etc.).

**Contrôlé, sans problème** : aucune valeur changée (5 t, 4,9 + 0,3 = 5,2 t, 1,15 / 1,41 / 2 / 3,2, 18°, 30°, 60°, 10 cm,
30 cm, 50 cm, 2 m, 2,3 m, 2,4 m, 3 m, 4 m, 4°, 6°, 1,5°, 2 tours, 800 / 1 000 / 1 200 / 2 000 / 2 500 kg, 80 %) ; références
légales identiques (LSST art. 186, RSST art. 254.1, art. 188.1 à 188.13, CSA B167, CSA B335) ; noms de touches identiques
(R, F, C, E, H, Entrée, Espace, Échap, Maj, RT, A, X, B) ; aucun terme du métier perdu (le « vitesse lente » de `QUIZ.11.e`
devient « lente », le sens reste) ; clés intactes (`THEORY.t`, ids, `CAM_NAMES` utilisé par indice, aucun test ne cherche une
chaîne modifiée) ; nouvelles phrases dites présentes dans `tools/narration-texts.mjs` (« Choisissez Commencer… » via
`tourTexts`) ; `forVoice` : la nouvelle règle « ° → degrés, t → tonnes » ne touche pas « 2 tours » ni les autres mots.

**Barrières trouvées (légères, mais une seule suffit) :**

| # | Barrière | Où | Constat |
|---|---|---|---|
| BR-1 | 3 (texte ≠ animation) | `THEORY[Zone de levage et personnes]` + `src/illustrations.js:176` | Les points ont été réordonnés (klaxon fusionné en p.0) sans revoir les repères. Pendant « Restez au poste tant que la charge est suspendue » (p.3 = `hl-4`), le **trajet vert qui contourne le poste** s'éclaire ; pendant « Transportez la charge le plus bas possible » (p.2 = `hl-3`), rien ne s'éclaire. |
| BR-2 | 3 (texte ≠ animation) | `THEORY[Balancement de la charge].p.0` + `src/illustrations.js:162` | Le point 1 disait « Partez et arrêtez doucement » ; il dit maintenant « Près des obstacles et pour déposer la charge, avancez lentement ». La flèche « Démarrage brusque » (`hl-1`) s'éclaire pendant « avancez lentement ». |
| BR-3 | 4 (consigne de `CLAUDE.md` : « un terme pour une chose ; Chariot = le chariot porte-palan ») | `PARTS[feston].d` | Phrase réécrite dans cette branche, qui garde « suspendus à de petits chariots ». |

**Presque-barrière (à corriger en P0, non comptée)** : `THEORY[Élingage…].p.0` a perdu « au moins 60° » ; la règle reste dans
le titre (« Garder les élingues à 60° ou plus », dit par la voix), donc aucune règle n'est perdue, mais le point lu éclaire
le cas à 60° (`hl-1`) pendant une phrase qui ne parle que de 30°, et le suivi (critique initiale n° 8) affirme une phrase
« Gardez un angle d'au moins 60° … » qui n'existe plus dans le texte.

## 4. Corrections pour atteindre 90 (par priorité)

Critères : B1 à B6, A3 (tournures), A4 (ton), A5 (forme), BR (barrière).

### P0 — barrières et incohérences avec le suivi (5)

| # | id | Phrase actuelle | Réécriture proposée | Vise |
|---|---|---|---|---|
| 1 | `THEORY[Zone de levage et personnes]` + `illustrations.js:171-176` | repères `H([0, 2])`, `H([1, 4])` | Mettre le trajet vert sur `H([1, 3])` (p.0 « faites passer la charge à côté », p.2 « le plus bas possible ») ; vérifier que `hl-4` (« Restez au poste ») n'éclaire plus le trajet. | BR-1 |
| 2 | `THEORY[Balancement de la charge].p.0` | « Près des obstacles et pour déposer la charge, avancez **lentement**. » | « Démarrez en vitesse lente, puis ralentissez **tôt** près des obstacles et avant la dépose. » (la flèche « Démarrage brusque » redevient juste ; « démarrez » reprend la règle d'or 7) | BR-2, B5 |
| 3 | `PARTS[feston].d` | « Le feston est formé de câbles électriques souples, suspendus à de petits chariots. » | « Le feston est formé de câbles électriques souples, suspendus à des porte-câbles qui roulent sur un rail. » | BR-3, B4 |
| 4 | `THEORY[Élingage et angle des élingues].p.0` | « Mesurez l'angle entre chaque élingue et le dessus de la charge. Sous **30°**, prenez des élingues plus longues ou un palonnier. » | « Visez **60°** ou plus entre chaque élingue et le dessus de la charge. Sous **30°**, prenez des élingues plus longues ou un palonnier. » | B5, suivi n° 8 |
| 5 | `index.html:157`, `index.html:525` | « Opérateur » ; « Vue de face : du sud, comme l'opérateur. » | « Pontier » ; « Vue de face : du sud, comme le pontier. » | B4 (décision « pontier partout ») |

### P1 — critères sous 9, surtout B6 (32)

| # | id | Phrase actuelle | Réécriture proposée | Vise |
|---|---|---|---|---|
| 6 | `THEORY[Charge nominale].p.1` | « Le poids à lever comprend la charge **et** les accessoires : les élingues, les manilles et le palonnier. » | « Le poids à lever comprend la charge **et** les accessoires : les élingues, les manilles et le palonnier, une poutre de levage. » | B6 |
| 7 | `THEORY[Centre de gravité et crochet].p.0` | « Repérez le **centre** de la charge, puis placez le crochet juste au-dessus. » | « Repérez le **centre de gravité** de la charge, le point où son poids s'équilibre. Placez le crochet juste au-dessus. » | B6 |
| 8 | `THEORY[Centre de gravité et crochet].d` | « Si le crochet est à côté du **centre** de la charge, … » | « Si le crochet est à côté du **centre de gravité**, la charge **penche** en quittant le sol. » | B6, B4 (même terme) |
| 9 | `THEORY[Centre de gravité et crochet].p.1` | « Montez la charge de **10 cm**, puis arrêtez. Vérifiez qu'elle reste droite et que les élingues tiennent. » | « Montez la charge de **10 cm**, puis arrêtez : c'est la **levée d'essai**. Vérifiez qu'elle reste droite et que les élingues tiennent. » | B6 (terme nommé une fois) |
| 10 | `THEORY[Balancement de la charge].p.2` | « Pour une charge longue, l'élingueur la guide de loin avec un **câble guide**. » | « Pour une charge longue, l'élingueur, la personne qui attache la charge, la guide de loin avec un **câble guide**. » | B6 |
| 11 | `THEORY[Énergie et cadenassage].d` | « Les **barres collectrices** du pont sont aussi sous tension. » | « Les **barres collectrices**, qui amènent le courant au pont, restent sous tension. » | B6, B2 |
| 12 | `THEORY[Énergie et cadenassage].p.3` | « Faites ensuite dégager la zone sous la charge, et restez près d'elle. » | « Faites ensuite dégager la zone sous la charge, et restez à votre poste pour la surveiller. » | B5 (contradiction), B6 |
| 13 | `QUIZ.20.e` | « Restez près de la charge et faites dégager la zone en dessous jusqu'à la dépose. » | « Restez à votre poste et faites dégager la zone sous la charge jusqu'à la dépose. » | B5 |
| 14 | `QUIZ.20.a.0` | « Je relâche les boutons et je reste là » | « Je relâche les boutons et je reste à mon poste » | B3, B5 |
| 15 | `THEORY[Élingage et angle des élingues].p.2` | « Elle est plus basse en nœud coulant : lisez l'étiquette. » | « En nœud coulant, cette charge nominale est plus basse : lisez l'étiquette. » | B6 |
| 16 | `THEORY[Élingage et angle des élingues].d` | « Plus les élingues sont **à plat**, plus elles forcent. » | « Plus les élingues sont **à plat**, plus la force dans chaque élingue augmente. » | B5 (grandeur), B4 |
| 17 | `THEORY[Élingage et angle des élingues].img` | « La même charge est levée avec 2 élingues : plus les élingues sont à plat, plus elles forcent. » | « La même charge pend à 2 élingues, à 60°, à 45° et à 30° : l'angle baisse, la force monte. » | B2 (doublon), A3 |
| 18 | `QUIZ.22.e` | « Le câble guide le garde à distance. » | « Avec le câble guide, l'élingueur reste à distance. » | B6 |
| 19 | `SIGNALS[lentement].d` | « Le signaleur donne le signal du mouvement d'une main. Il garde l'autre main immobile devant la première. » | « Le signaleur fait le signal du mouvement avec une main. Il tient l'autre main immobile devant la première. » | B6 |
| 20 | `PARTS[sectionneur].r` | « Pour l'entretien, ouvrez-le et cadenassez-le. » | « Pour l'entretien, ouvrez-le pour couper le courant, puis cadenassez-le. » | B6 |
| 21 | `PARTS[galets].r` | « Le pont a besoin d'une certaine distance pour s'arrêter. Anticipez l'arrêt, surtout avec une charge lourde. » | « Le pont glisse sur une certaine distance avant de s'arrêter. Ralentissez tôt, surtout avec une charge lourde. » | B4 (n° 17) |
| 22 | `QUIZ.13.q` | « … pour atteindre une lumière au plafond. » | « … pour atteindre un luminaire au plafond. » | B4 (n° 30) |
| 23 | `QUIZ.18.a.0` | « Je l'étiquette hors service et j'avise » | « Je l'étiquette hors service et j'avise mon superviseur » | B4 |
| 24 | `QUIZ.11.e` | « …, même haute, lente ou annoncée par le klaxon. » | « Une charge suspendue peut tomber à tout moment, même haute, en vitesse lente ou après le klaxon. » | B1, B4 |
| 25 | `QUIZ.27.q` | « Crochet au plus bas, combien de tours de câble restent sur le tambour ? » | « Quand le crochet est au plus bas, combien de tours de câble doivent rester sur le tambour ? » | B1 |
| 26 | `THEORY[Charge nominale].p.2` | « … mettez l'élingue de côté. » | « … retirez l'élingue du service. » | B5 (un geste pour un défaut) |
| 27 | `QUIZ.23.e` | « S'il est cassé, absent ou bloqué ouvert, n'utilisez pas le crochet. » | « S'il est cassé, absent ou bloqué ouvert, retirez le crochet du service. » | B5, A5 |
| 28 | `THEORY[Inspection et fin de course].p.3` | « Si vous trouvez un problème, mettez une **étiquette** sur la boîte de commande et avertissez votre superviseur. » | « Si vous trouvez un défaut, mettez une **étiquette** « Hors service » sur la boîte de commande et avisez votre superviseur. » | B5, B4 (même verbe partout : « avisez ») |
| 29 | `THEORY[Inspection et fin de course].p.0` | « L'inspection du début de quart comprend aussi les **élingues**, les manilles et le palonnier. » | « Au début du quart, inspectez aussi les accessoires : les **élingues**, les manilles et le palonnier. » | B2, B5 (geste à l'impératif) |
| 30 | `THEORY[Inspection et fin de course].p.1` | « Essayez à vide et lentement l'**arrêt d'urgence**, le **frein**, le **klaxon** et la **fin de course haute**. » | « À vide, essayez l'**arrêt d'urgence**, le **frein** et le **klaxon**. Essayez ensuite la **fin de course haute** en vitesse lente. » | B1, B6 |
| 31 | `THEORY[Balancement de la charge].p.4` | « Avec la boîte de commande, **marchez à côté** de la charge, face au trajet. » | « Quand vous déplacez la charge avec la boîte de commande, **marchez à côté** d'elle, face au trajet. » | B6 |
| 32 | `THEORY[Balancement de la charge].p.1` | « Pour arrêter le balancement, faites un **petit mouvement** dans le **même sens** que la charge. » | « Pour arrêter le balancement, faites un **petit mouvement** dans le **même sens** que la charge, quand elle arrive au bout de sa course. » (même consigne que l'exercice « Arrêter le balancement ») | B5 (public d'expérience) |
| 33 | `THEORY[Zone de levage et personnes].p.4` | « Le pont roulant lève **des charges seulement**. Restez au sol : seules les charges montent avec le crochet. » | « Le crochet transporte **des charges seulement** : restez au sol pendant le levage. » | B2 |
| 34 | `THEORY[Communication et signaux].p.0` | « Si vous voyez mal la charge, un **signaleur** vous guide. Le signaleur est la personne désignée pour donner les signaux. » | « Si vous voyez mal la charge, faites-vous guider par un **signaleur**, la personne désignée pour donner les signaux. » | B5 (geste), B2 |
| 35 | `THEORY[Communication et signaux].p.1` + `READY.3` | « signaux à bras officiels » / « signaux à bras normalisés » | Un seul adjectif : « signaux à bras normalisés » (les deux endroits). | B4 |
| 36 | `THEORY[Communication et signaux].p.3`, `GOLDEN_RULES.8`, `QUIZ.16.e`, `QUIZ.16.a.0` | « demandez de le refaire » / « faites-le répéter » / « faites refaire le signal » / « je demande de refaire le signal » | Un seul verbe partout : « faites répéter le signal » (« Si un signal est flou, arrêtez et faites-le répéter. ») | B2, B4 |
| 37 | `THEORY[Balancement…].h` (titre), `THEORY[Balancement…].img` | « Partir et arrêter en douceur » ; « Le chariot part d'un coup : … » | « Démarrer et arrêter en douceur » ; « Le chariot démarre d'un coup : la charge reste en arrière, puis elle se balance. » (même verbe que la règle d'or 7 et `THEORY.d`) | B4, B2 |

### P1-bis — points de vigilance terrain sans nouvelle règle (3)

Le suivi refuse d'en écrire sans source ; or les faits suivants **sont déjà dans la formation** (quiz, films). Les ajouter au corps
des fiches ne crée aucune règle (aucune barrière 1) et répond à la consigne SST n° 3 et 4 (B5).

| # | id | Ajout proposé (fait déjà présent dans…) | Vise |
|---|---|---|---|
| 38 | `THEORY[Charge nominale].p.4` | Remplacer « Avec ou sans limiteur, trouvez le poids avant de lever. » (redit p.3) par « Une élingue peut casser avant que le limiteur bloque la levée. » (`QUIZ.4.e`) | B5, B2 |
| 39 | `THEORY[Zone de levage et personnes].p.0` | « **Klaxonnez** avant de déplacer le pont : le klaxon avertit, mais seul le trajet protège. Faites passer la charge **à côté des personnes**. » (`DEMOS[personne].quiz.e`) | B5 |
| 40 | `THEORY[Inspection et fin de course].p.2` | « … C'est une sécurité de secours, pas une commande : arrêtez vous-même la montée avant d'y arriver. » (`QUIZ.17.e`) | B5 |

### P2 — tournures (A3), ton (A4), forme (A5) (22)

| # | id | Phrase actuelle | Réécriture proposée | Vise |
|---|---|---|---|---|
| 41 | `EXERCISES[caisse].text` | « Une caisse de 800 kg est élinguée avec 4 sangles. » (et l'étape 0 demande de **faire élinguer** : contradiction) | « L'élingueur attend pour accrocher une caisse de 800 kg avec 4 sangles. » | A3, B5 |
| 42 | `EXERCISES[poutre].text` | « Une poutre de 6 m et de 1 200 kg est élinguée avec 2 sangles. » (même contradiction) | « Une poutre de 6 m et de 1 200 kg attend, avec 2 sangles. » | A3, B5 |
| 43 | `THEORY[Charge nominale].p.0` | « Elle est inscrite sur la **plaque** du pont : restez sous cette valeur. » | « La **plaque** du pont l'indique : restez sous cette valeur. » | A3 |
| 44 | `THEORY[Charge nominale].img` | « Pont de 5 t : une charge de 4,2 t avec 0,1 t d'accessoires est permise. Une charge de 6 t est trop lourde. » | « Pont de 5 t : 4,2 t de charge et 0,1 t d'accessoires restent sous la limite. Une charge de 6 t la dépasse. » | A3 |
| 45 | `exercises.js:40` | « L'essai de la fin de course se fait en vitesse 1. » | « Faites l'essai de la fin de course en vitesse 1. » | A3, B1 |
| 46 | `PARTS[plaque].d` | « Elle est lisible du sol. » | « Elle se lit du sol. » (comme `QUIZ.25.e`) | A3, B4 |
| 47 | `PARTS[guide].d` | « Le câble guide est attaché à la charge. » | « Le câble guide part de la charge. » | A3 |
| 48 | `PARTS[sommier].d` | « Les sommiers sont fixés aux 2 extrémités des poutres principales. » | « Les sommiers soutiennent les 2 extrémités des poutres principales. » | A3 |
| 49 | `PARTS[chemin].d` | « Les 2 poutres fixées aux colonnes du bâtiment portent les rails. » | « Le chemin de roulement compte 2 poutres fixées aux colonnes du bâtiment. Elles portent les rails sur toute la longueur de la travée. » (gabarit « pièce + verbe ») | B1, B6 |
| 50 | `QUIZ.8.e` | « … la charge est encore près du sol. » | « … la charge reste près du sol. » | A4 |
| 51 | `main.js:895`, `main.js:900`, `main.js:1772` | « règles essentielles » ; « Si une règle essentielle n'est pas respectée, l'exercice s'arrête … » | « règles d'arrêt » (proposition du suivi) ; « Une faute à une règle d'arrêt termine l'exercice, comme lors d'une vraie évaluation. » — **à faire trancher par le propriétaire** | A4, B3 |
| 52 | `QUIZ.5.e` | « Visez 60° ou plus ; sous 30°, ne levez pas. » | « Visez 60° ou plus ; sous 30°, changez d'élingues avant de lever. » | A5, B5 |
| 53 | `DEMOS[biais].quiz.e` | « Si le crochet n'est pas au-dessus du centre, … » | « Si le crochet est à côté du centre de gravité, la charge part en balancier au décollage. » | A5, B4 |
| 54 | `RULES.oblique.why` | « Le crochet n'était pas à la verticale de la charge au décollage. » | « Au décollage, le crochet était décalé par rapport au centre de la charge. » | A5 |
| 55 | `pilote.js:missionPhases.8`, `rules.js:106` | « Attendez que la charge ne balance plus. » | « Attendez que la charge soit immobile. » | A5 |
| 56 | `PARTS[elingue].d` | « Elle ne raye pas les surfaces. » | « Elle laisse les surfaces intactes. » | A5 |
| 57 | `INSPECTION[boite].bad` | « Un bouton reste enfoncé quand le doigt le relâche. » | « Un bouton relâché reste enfoncé. » | B1 |
| 58 | `INSPECTION[crochet].bad` | « Le crochet est ouvert : son ouverture est déformée. » | « Le crochet est déformé : son ouverture est plus large que la normale. » | B2 (ouvert / ouverture) |
| 59 | `QUIZ.6.e` | « À 30°, le facteur est 2 : 1 000 kg × 2 = 2 000 kg. » | « À 30°, le facteur est 2 : 1 000 kg multipliés par 2 donnent 2 000 kg. » (comme `QUIZ.3.e`) | A5 |
| 60 | `QUIZ.29.e` | « Le sectionneur se cadenasse, alors qu'une autre personne peut réarmer l'arrêt d'urgence. » | « Une autre personne peut réarmer l'arrêt d'urgence, mais votre cadenas reste en place sur le sectionneur. Pour l'entretien, cadenassez le sectionneur. » | B6 |
| 61 | `RULES.bumper.why` | « Ralentissez en vitesse lente près des extrémités du pont et du chariot. » | « Passez en vitesse lente près des extrémités du pont et du chariot. » (pléonasme) | B4 |
| 62 | `rules.js:115` | « Balancement : X°. Ralentissez doucement. » | « Balancement : X°. Ralentissez progressivement. » (pléonasme) | B4 |

### P3 — finitions (13)

| # | id | Phrase actuelle | Réécriture proposée | Vise |
|---|---|---|---|---|
| 63 | `WELCOME_VOICE`, `index.html:p@166` | « Il demande une attention constante et un élingage bien fait. » | « Chaque levage demande une attention constante et un élingage bien fait. » (sujet concret) | B1 |
| 64 | `STEPS[synth].voice` | « Vous saurez ainsi si vous êtes prêt pour la suite : … » | « Vous saurez ainsi ce qu'il reste à revoir avant la suite : … » | B3 (épicène) |
| 65 | `index.html:p@199` | « Réfléchissez d'abord seul, puis discutez en groupe. » | « Réfléchissez d'abord chacun de votre côté, puis discutez en groupe. » | B3 (épicène) |
| 66 | `STEPS[theory].voice` | « Chaque vignette présente une situation à risque avec une image. » (2e « situation à risque » en deux phrases) | « Chaque vignette présente un cas, avec son image. » | B2 |
| 67 | `explore.js:EXPLORE_INTRO.2` (21 mots, parenthèses lues) | « Le pont fait **3 mouvements** : le pont (nord et sud), le chariot (est et ouest) et le levage (monter et descendre). » | « Le pont roulant fait **3 mouvements** : le pont roule vers le nord ou le sud, le chariot vers l'est ou l'ouest, et le palan monte ou descend la charge. » | B6, A2 |
| 68 | `tour.js:tourSteps[2].segs.2` (clavier) | « Ces boutons montent le crochet, touche R, et le descendent, touche F. » | « Le bouton Monter, touche R, monte le crochet. Le bouton Descendre, touche F, le descend. » | B6 |
| 69 | `THEORY[Zone de levage et personnes].d` | « Une charge suspendue peut **tomber** à tout moment, sur la zone qui se trouve dessous. » | « Une charge suspendue peut **tomber** à tout moment sur la zone qui se trouve dessous. » (virgule de trop) | B4 |
| 70 | `THEORY[Élingage…].p.3` | « … les coins coupants de la charge. » | « … les arêtes vives de la charge. » (terme du métier, comme `PARTS[chaine].d` « arêtes ») | B4 |
| 71 | `EXERCISES[poutre].goals.0`, `EXERCISES[arret].goals.2`, `EXERCISES[personnes].goals.3`, `EXERCISES[libre].goals.1` | « Mouvements lents et progressifs » ; « Balancement sous 1,5° » ; « Klaxonner, vitesse lente près des personnes » ; « Inspection, levée d'essai, trajet, dépose » | « Bouger lentement et progressivement » ; « Garder le balancement sous 1,5° » ; « Klaxonner et ralentir près des personnes » ; « Faire l'inspection, la levée d'essai, le trajet et la dépose » | B1 (même forme que les autres objectifs) |
| 72 | `PARTS[urgence].d` | « Tournez-le pour le réarmer. » | « Tournez-le pour le déverrouiller, puis appuyez sur Marche. » (comme le simulateur : `main.js:1548`) — à faire confirmer par le formateur | B5 |
| 73 | `RULES.inspection_false.why` | « … un faux signalement arrête la production sans raison. » | « … un pont conforme reste en service. » (ton) | B3 |
| 74 | `index.html:td@273`, `CAM_NAMES` | « Caméraman » | Vérifier au GDT ; terme privilégié probable : « cadreur ». | B4 |
| 75 | `main.js:1209` | « Cette page n'a pas de narration. » | « Cette page est sans narration. » | A5 |

**Total : 75 corrections — P0 : 5 ; P1 : 32 (+ 3 points de vigilance) ; P2 : 22 ; P3 : 13.**

## 5. Vérification du suivi (lu après la notation)

- **Décision n° 8 de la critique initiale** : le suivi dit « bien droites » remplacé par « Gardez un angle d'au moins 60° entre
  chaque élingue et le dessus de la charge. » Ce texte n'est plus dans `src/data.js` : la repasse « titre–corps » l'a remplacé par
  « Mesurez l'angle … ». La règle « aucune redondance titre–corps » vise l'**ouverture** de la fiche (`d`), pas un point de la liste ;
  la décision ne tient pas. Correction n° 4.
- **« écrasement » gardé** (terme de mise au rebut du câble) : décision juste ; le signalement A4 est accepté.
- **Attributs d'état comptés comme passifs** (« La plaque est absente ») : juste pour l'inspection ; ne vaut pas pour
  « est élinguée », « est inscrite », « est permise », « est levée », qui sont de vrais passifs (corrections 41 à 48).
- **Nominalisations = termes du métier** : juste pour balancement, mouvement, inspection ; A3 doit quand même baisser par les passifs.
- **Repasse « fiches de 4 ou 5 points » (Zone de levage)** : la fusion klaxon + trajet est bonne, mais elle a décalé les repères
  du dessin (BR-1). Même chose pour Balancement (BR-2) : toute réécriture d'un point de fiche doit relire les `H([…])` du dessin.
- **Points de vigilance « sans source »** : prudence juste pour des faits nouveaux ; les corrections 38 à 40 n'utilisent que des faits
  déjà présents dans la formation.
- **« Opérateur » → « pontier »** : fait dans le texte et `CAM_NAMES`, oublié dans `index.html` (157, 525) : correction n° 5.
