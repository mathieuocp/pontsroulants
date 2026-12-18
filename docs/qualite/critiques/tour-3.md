# Critique du tour 3 — formation pont roulant (angle : deux lecteurs simulés)

Critique indépendant (jury), 12 décembre 2026. Branche `claude/qualite-textes` (24d97b4), comparée à `origin/main`.
Lus d'abord : `grille.md` (y compris « Consignes de rédaction pédagogique en SST » et « Ton de la CNESST, adressé au
participant »), `decisions.md` (D1 à D20), `processus.md`, `suivi.md`, `critiques/tour-1.md` et `critiques/tour-2.md`.
Sources officielles consultées : `chariotelevateur/docs/sources/` (`RSST-S-2.1-r13.txt`, `LSST-S-2.1.txt`,
`guide-greage-levage.txt`, `a4_carrefoursst_mcq.txt`, `a5-appareils_levage_2024_0.txt`).

**Méthode : deux lectures de chaque texte.**
- **Lecteur 1** : un pontier de 50 ans, d'expérience, qui lit difficilement et entend la narration une seule fois.
  Question : chaque phrase se comprend-elle du premier coup ? Quelque chose est-il évident ou condescendant ?
- **Lecteur 2** : un inspecteur ou un formateur de la CNESST. Question : chaque valeur, référence et terme du métier
  est-il exact et sourcé ? Chaque consigne porte-t-elle sa raison technique ? Le ton est-il neutre et factuel, avec
  « vous » et l'impératif ?

Les 831 textes extraits ont été lus en entier ; les textes dits ont aussi été relus tels que la voix les produit
(`forVoice(clean(...))`, liste de `tools/narration-texts.mjs`).

## 1. Mesure automatique (partie A)

```
node tools/qualite/extraire.mjs > pont-t3.json
python3 chariotelevateur/tools/qualite/analyse.py pont-t3.json --details
```

Textes : 831 ; phrases : 1 140 ; moyenne 9,2 mots ; écart-type 3,9 ; plus de 20 mots : 0 %.

| A1 | A2 | A3 | A4 | A5 | **A /40** |
|---|---|---|---|---|---|
| 8,0 | 8,0 | 6,2 | 7,8 | 6,9 | **36,8** |

Signalements restants :
- **A3** (77 passifs, 185 nominalisations) : presque tous des attributs d'état qui décrivent l'image (« Le linguet est cassé
  et reste ouvert. ») ou des termes du métier (balancement, mouvement, inspection, élingage). Ils sont justifiés au suivi (D15).
- **A4** : deux signalements de « écrasement » (défaut du câble, terme de mise au rebut).
- **A5** : symboles des tableaux d'aide (`=`, flèches) et « N » des marques. Ce sont des libellés, pas des phrases dites.

**Balayage** (`balayage.py`) : il reste 2 textes hors de l'extraction, les deux exclusions déjà justifiées au suivi
(`main.js:1470`, une ligne d'état construite dans le code ; `voice-text.js:17`, une expression de prononciation).
**Aucun texte visible réel n'échappe à l'extraction.**

## 2. Notes du jury (partie B)

| B1 | B2 | B3 | B4 | B5 | B6 | **B /60** |
|---|---|---|---|---|---|---|
| 9 | 9 | 9 | 9 | 8,5 | 9 | **53,5** |

### B1 Phrase complète et bien construite : 9
Toutes les phrases ont un sujet, un verbe et un complément. Le sujet est presque toujours l'objet visible : le crochet,
la charge, le signaleur, la sangle. Les deux lecteurs suivent sans effort.
- + `data.js:THEORY[Centre de gravité et crochet].p.3` « Accrochez l'élingue au fond du crochet : sur la pointe, le crochet porte beaucoup moins. »
- + `data.js:INSPECTION[frein].bad` « Le crochet descend un peu quand le bouton est relâché. »
- + `demos.js:DEMOS[fdc].bad.caps.2` « Le bloc-crochet frappe le tambour : le câble se rompt. »
- − `exercises.js:EXERCISES[poutre].goals.0` « Bouger lentement et progressivement » : ce verbe n'a pas de complément, et son registre est familier.
- − `data.js:QUIZ.19.a` : les réponses sont à l'infinitif (« Ouvrir le sectionneur principal et le cadenasser »), alors que les
  autres questions « Que faites-vous ? » ont des réponses en « Je… ».

### B2 Cohésion et fluidité : 9
Les fiches se lisent d'un trait. Les mots de liaison disent le vrai lien (« alors », « ainsi », « ensuite »).
- + `data.js:THEORY[Énergie et cadenassage].p.3` « … relâchez tous les boutons. Ainsi, le pont reste immobile au retour du courant. »
- + `data.js:THEORY[Charge nominale].p.4` « Il protège le pont, mais une élingue peut casser avant qu'il bloque la levée. Trouvez le poids avant de lever, même avec un limiteur. »
- − `data.js:THEORY[Balancement de la charge].p.4` « Quand vous déplacez la charge avec la boîte de commande, marchez à côté de la charge » : « la charge » revient deux fois dans la même phrase.
- − `exercises.js:EXERCISES[libre].text` et `.steps.0.text` disent presque la même chose (« le simulateur vérifie toutes les règles » / « Le simulateur surveille toutes les règles »).

### B3 Ton de manuel (ton de la CNESST) : 9
Le ton est sobre et factuel, au « vous » et à l'impératif. Le risque est nommé par son mot exact : électrisation,
coincement, chute de la charge, rupture. On ne trouve ni emphase, ni morale, ni formule d'animateur. Le Lecteur 1 n'est
pas traité en débutant : les points de vigilance parlent à l'expérience (le limiteur ne pèse pas ; la fin de course
n'est pas une commande ; le klaxon ne protège pas).
- + `data.js:THEORY[Énergie et cadenassage].d` « Elles sont sous tension : les toucher cause une électrisation. »
- + `data.js:THEORY[Inspection et fin de course].p.2` « C'est une sécurité de secours, pas une commande : arrêtez vous-même la montée avant d'y arriver. »
- − `data.js:THEORY[Zone de levage et personnes].p.4` et `GOLDEN_RULES.5` « Restez au sol » : pour un pontier qui travaille toujours au sol, ce rappel paraît évident.
  La vraie règle n'est pas dite (voir R1).
- − `main.js:1773` « Félicitations : vos manœuvres sont sécuritaires. » : le mot est proche du ton d'animateur (léger).

### B4 Langue et norme (OQLF) : 9
On ne trouve aucune faute ni aucun calque. La typographie est québécoise, les touches sont nommées en français, et les
termes sont constants (« pontier », « avisez », « retirez du service », « charge nominale »).
- + `data.js:PARTS[butoirs].d` « Les butoirs amortissent le choc au bout des rails. Les arrêts de fin de voie empêchent le pont et le chariot de sortir des rails. »
- − Deux systèmes de « niveau » : `main.js:895` « Commencez au niveau Initiation … passez au niveau Normal » et
  `index.html:td@225` « … du niveau Débutant au niveau Avancé ». Le même mot désigne la difficulté des exercices et le réglage du simulateur.
- − « Restez au poste » (`THEORY[Zone].p.3`) et « Restez à votre poste » (`THEORY[Énergie].p.3`, `QUIZ.20.e`) : la même consigne a deux formes.
- − `THEORY[Cadre légal (Québec)].d` « La loi exige une formation » : c'est le RSST, un règlement, qui l'exige (art. 254.1).

### B5 Pédagogie de sécurité : 8,5
La règle « consigne + raison » de la demande 157 est maintenant appliquée dans les fiches, les pièces et les règles
notées. Le Lecteur 2 retrouve les raisons dans les sources : pointe du crochet, nœud, arête vive, manillon, cadenas
personnel, électrisation. Les titres nomment le bon geste, et la structure geste – risque – geste est tenue. Les chiffres
restent attachés à leur grandeur. Trois défauts de fond restent :
- + `data.js:PARTS[manille].r` « Vissez l'axe à fond : un axe mal vissé peut se dévisser quand la charge bouge. Utilisez seulement l'axe d'origine : il est fait pour la charge nominale de la manille. » (*Gréage et levage*, p. 92)
- + `data.js:THEORY[Élingage et angle des élingues].p.0` « … Sous 45°, prenez des élingues plus longues ou une poutre d'écartement : elle empêche les angles trop aigus. » (D1, *Gréage et levage*, « Poutres d'écartement et palonniers »)
- − `THEORY[Zone].p.4` et `GOLDEN_RULES.5` : la consigne « restez au sol » ne dit pas le geste interdit (monter sur le crochet,
  sur la charge ou sur une élingue). Elle ne donne pas non plus la raison, ni la règle (RSST, art. 255, 7°). Le dessin de la
  règle d'or 6 montre une personne debout **sur la charge**, mais le texte parle seulement du crochet (R1).
- − `demos.js:DEMOS[mains].lesson.1` « Tenez-vous à côté de la charge, loin des obstacles. » Cette phrase contredit la leçon
  suivante (« Guidez la charge avec un câble guide, à distance »), `PARTS[guide].r` (« Tenez-vous loin de la charge ») et le
  film, où le travailleur est à 4 m. Pour le Lecteur 2, « à côté de la charge » est justement la place où l'on se fait coincer (R2).
- − `PARTS[feston].r` : la raison « ce câble électrique alimente la boîte » décrit le câble, mais ne dit pas pourquoi il ne faut
  pas tirer dessus (écart partiel n° 22, voir section 4).
- − `main.js:847` « … car la charge se répartit **toujours** de façon inégale » : la source parle d'une charge **rigide**
  (*Gréage et levage*, l. 544 et 2393 : « il est possible que la charge ne soit pas uniformément répartie »).

### B6 Écoute et lecture difficile : 9
Les phrases dites sont courtes, et les termes du métier sont expliqués une fois (linguet, palonnier, poutre d'écartement,
élingueur, signaleur, centre de gravité, levée d'essai, mouflage). La voix dit les unités en entier et ne lit pas les
références entre parenthèses. Les pronoms ambigus du tour 2 sont corrigés. Il reste quatre phrases qui demandent une
deuxième écoute :
- + `data.js:THEORY[Élingage et angle des élingues].p.1` « À 60°, la force dans chaque élingue est multipliée par 1,15. À 45°, elle est multipliée par 1,41. À 30°, elle double. »
- + `tour.js:tourSteps[4].segs.2` « Ces boutons règlent la caméra, le son et la pause. La touche C change la caméra, et la touche Échap ouvre la pause. »
- − `THEORY[Zone].p.0` (dit) « le klaxon avertit, mais seul le trajet protège » : la formule est abstraite pour le Lecteur 1, car le trajet ne « protège » rien de visible (R3).
- − `PARTS[guide].r` (dit) « … guidez-la avec le câble guide, sans y mettre les mains » : à l'oreille, « y » peut renvoyer au câble guide (R4).
- − `THEORY[Élingage].p.0` (dit) « elle empêche les angles trop aigus » : le vocabulaire de géométrie est moins clair que le mot
  de la formation, « à plat » (R5).
- − `PARTS[chemin].d` (dit) « d'un bout à l'autre de la **travée** » : le mot n'est expliqué nulle part. Le pontier le connaît,
  mais le débutant non (grille, « deux publics »).

## 3. Barrières

| Barrière | Contrôle | Constat |
|---|---|---|
| 1. Valeur ou référence changée sans source | `git diff origin/main...HEAD -- src index.html`, comparaison des nombres et des références | Les valeurs n'ont pas changé (5 t ; 4,9 + 0,3 = 5,2 t ; 4,2 + 0,1 t ; 1,15 / 1,41 / 2 / 3,2 ; 18°, 30°, 45°, 60° ; 10 cm, 30 cm, 50 cm, 2 m, 2,3 m, 2,4 m, 4 m, 5 m ; 1,5°, 4°, 6° ; 2 tours ; 800 à 2 500 kg ; 80 %). La seule nouvelle valeur, « 2 t » (légende Élingage), est celle du dessin (`illustrations.js:138`). Les références changées sont sourcées : RSST, art. 195 à 207 (D18) ; RSST, art. 254 « ACNOR B167-1964 » (`RSST-S-2.1-r13.txt`, l. 1468). Les autres sont vérifiées : LSST, art. 186 (l. 1222) ; RSST, art. 254.1 (l. 1470). La mention « registre (CSA B167) » n'a pas changé depuis `main`. **Aucune barrière.** |
| 2. Terme du métier remplacé | lecture complète | Aucun terme n'est perdu : élingue, manille, palonnier, poutre d'écartement, linguet, tambour, mouflage, feston, sommier, butoir, barres collectrices, sectionneur, fin de course. **Aucune barrière.** |
| 3. Texte ≠ image | légendes, repères `H([…])` des fiches touchées, dessins des règles d'or | Les légendes concordent (Élingage : 2 t, ×1,15 / ×1,41 / ×2 ; Charge nominale : 4,2 + 0,1 t). La règle d'or 6 parle du crochet et le dessin montre une personne sur la charge : ce n'est pas une contradiction, mais un écart à corriger (R1). **Aucune barrière.** |
| 4. Consigne du propriétaire | `CLAUDE.md`, D1 à D20 | « participant » partout (`phone-ui.js:194`, `main.js:995`) ; pontier (D11) ; « Vue cinéma » (D12) ; « règles d'arrêt » (D16) ; « pièces clés » (D8) ; « écart » dans le bilan (D20) ; D1 appliqué partout (fiche, quiz 5 et 6, film, calculateur, palonnier redéfini). **Aucune barrière.** |
| Clés de narration | `node tools/narration-texts.mjs` (sortie 0) ; recherche des nouvelles phrases | Les phrases dites nouvelles (« jusqu'à ce qu'il touche la caisse », « poutre d'écartement », « Ainsi, le pont reste immobile », « Sous ce panneau », « La touche C change la caméra », « sur la pointe, le crochet porte ») sont dans la liste (D14). Les clés changées seront enregistrées par `narration.yml` après la fusion. Aucune clé n'est cassée. |
| Compilation | `npm run build` | Réussie (`app/pont-roulant.js`, 976,6 ko) ; aucun fichier modifié. **Note** : ce dépôt n'a pas de script `npm run narration-texts`. La commande demandée échoue (« Missing script »), et la chaîne de test appelle directement `node tools/narration-texts.mjs`, qui réussit. |

## 4. Vérification du tour 2 (61 points + D1 précisé) et des quatre écarts partiels

Vérifiés sur le texte actuel de `src/` et d'`index.html` : **44 points**.

| Point | Constat |
|---|---|
| EXT | fait : 831 textes, balayage à 2 exclusions justifiées |
| 1 (BR-A) | fait : `phone-ui.js:194` « Le participant ouvre les sections dans l'ordre. » ; aucun « élève » dans `src/` ni `index.html` |
| 2, 3 (BR-B) | faits : `THEORY[Énergie].p.0`, `QUIZ.19.e`, `CLAUDE.md:115` « RSST art. … 195 à 207 » |
| 4 | fait : « (RSST, art. 254 : norme ACNOR B167-1964) », conforme à la l. 1468 du RSST |
| 5 | fait : aucun « opérateur » ni « Caméraman » dans `tests/orientation.js` ni `index.html` |
| 6, 7 | faits, sourcés (*Gréage et levage* : arêtes vives, nœuds) |
| 8 | fait : « Levez à la verticale … Une levée en biais fait balancer la charge au décollage. » (RSST, art. 255, 2°) |
| 9 | **écart partiel**, voir plus bas |
| 10 à 19 | faits (Balancement p.3, Zone p.1 à p.3, Charge nominale p.4, Énergie d et p.1 à p.4, Inspection p.1) |
| 20 | **écart partiel** (même raison que n° 9) |
| 21 | fait (manillon, *Gréage et levage*, p. 92) |
| 22 | **écart partiel**, voir plus bas |
| 23 | fait : « Ces tours soulagent la fixation du câble. » |
| 24 | **écart partiel**, voir plus bas |
| 25 | fait : « Suivez ces règles : elles tiennent compte de votre atelier. » |
| 26 à 28 | faits : pronoms remplacés par « la charge » ; panne de courant en quatre phrases |
| 29 | fait : `pilote.js:missionPhases.2` et `main.js:1568` « jusqu'à ce qu'il touche… » |
| 30, 31, 32 | faits (butoirs, facteurs d'angle en trois phrases, légende Élingage) |
| 33 à 37 | faits (visite : touches C et Échap, arrêt d'urgence, « Sous ce panneau », plan, « où vous en êtes ») |
| 38, 39 | faits (marques, trois mouvements) |
| 40 à 45 | faits |
| 46, 47, 48 | faits (« vitesse lente », « 5 m du sol », « chevalet B, au nord ») |
| 49 | **écart partiel**, voir plus bas |
| 50, 51, 52 | faits (tache bleue, LSST et CNESST au long, facteur d'angle) |
| 53 | fait : « Marche » / « Arrêt » sur le sectionneur (`illustrations.js:214`) |
| 54 à 60 | faits |
| 61 | fait : `partName()` retire la parenthèse (`explore.js:69`) |
| D1 précisé | fait : poutre d'écartement sous 45° (fiche, `QUIZ.5.e`, film « angle », calculateur) ; palonnier = répartit la charge (`PARTS[palonnier].d`, `QUIZ.30`), conforme à *Gréage et levage*, l. 4357-4363 |

**Les quatre écarts partiels du suivi**

| Point | Ce qui est fait | Jugement |
|---|---|---|
| 9 / 20 (pointe du crochet) | Le tour 2 proposait « le crochet peut s'ouvrir ». Le texte dit « sur la pointe, le crochet porte beaucoup moins. » | **Accepté et sourcé.** *Gréage et levage*, l. 3800 : « à la pointe du crochet, la charge pratique de sécurité en sera réduite considérablement » ; l. 4404, 4813. Le texte est plus exact que la proposition du tour 2, et le Lecteur 1 le comprend. |
| 22 (feston) | « … sans tirer sur son câble : ce câble électrique alimente la boîte. » | **Accepté sans source directe, mais faible.** Refuser « tirer abîme les fils », qui n'a pas de source, était juste. Pourtant, la raison donnée décrit le câble sans dire l'effet. La source dit d'inspecter ce câble (« Vérifier si le câble du boîtier de commande suspendu présente des entailles ou des signes de tortillement ou d'usure », l. 4970). Proposition sourcée : voir M1. |
| 24 (règles notées) | « à au » retiré ; fast_near : « le pont s'arrête plus court et la charge balance moins » ; bumper : raison de `PARTS[butoirs].r` ; hard_set : « une charge qui balance peut frapper une personne ou un objet » | **Accepté et sourcé** par des faits de la formation (fiche Balancement, `PARTS[galets].r`) et par *Gréage et levage*, l. 4991 (« Éviter les démarrages, les arrêts et les changements de direction brusques »). Refuser « glisser hors des élingues » pour la dépose, faute de source, est juste. |
| 49 (« admissible ») | Le texte de l'exercice est corrigé. L'objectif et l'étape gardent « Choisir la charge admissible » et « Choisissez la charge admissible, puis faites-la élinguer ». | **Acceptable.** L'objectif est un libellé court, et le texte de l'exercice explique le mot. Pourtant, l'étape s'affiche seule pendant l'exercice, et le Lecteur 1 la lit sans le texte d'introduction. Proposition : voir M2 (finition). |

**Bilan** : tous les points marqués « fait » le sont réellement. Aucune correction du tour 2 n'a créé de défaut nouveau.
Les écarts partiels sont acceptables : les points 9/20 et 24 sont sourcés ; les points 22 et 49 peuvent encore être améliorés (finition).

## 5. Problèmes restants

### Bloquants (empêchent 90 ou un B sous 8)

**Aucun.** Avec A = 36,8 et B = 53,5, le total est de 90,3, et aucun critère B n'est sous 8. La marge est mince (0,3 point).
Les deux points R1 et R2 touchent le contenu de sécurité, et un inspecteur les relèverait. **Il est recommandé de les corriger
avant la publication.** Ils ne demandent pas de nouveau tour de critique : la correction est locale et ses sources sont données.

### Prioritaires (contenu de sécurité, à corriger avant la publication)

| id | Où | Texte actuel | Problème (règle) | Réécriture proposée |
|---|---|---|---|---|
| R1 | `data.js:THEORY[Zone de levage et personnes].p.4` (dit) ; `data.js:GOLDEN_RULES.5` (dit, dessin « Ne montez jamais sur la charge ou sur le crochet ») | « Le crochet transporte **des charges seulement** : restez au sol pendant le levage. » ; « Restez au sol : le crochet transporte des charges seulement » | Le geste interdit n'est pas nommé, et la raison n'est pas dite (B5, demande 157). Pour un pontier, « restez au sol » est une évidence (B3). Le dessin montre la charge, mais le texte parle seulement du crochet (contrôle « terme = image »). La règle existe : RSST, art. 255, 7°. C'est une interdiction absolue, donc « Ne… jamais » est permis. | p.4 : « Le crochet transporte **des charges seulement**. Ne montez jamais sur le crochet, la charge ou une élingue : au moindre mouvement, vous pouvez chuter (RSST, art. 255). » Règle d'or : « Ne montez jamais sur le crochet ni sur la charge » |
| R2 | `demos.js:DEMOS[mains].lesson.1` (dit) | « Tenez-vous à côté de la charge, loin des obstacles. » | La phrase contredit `lesson.2` (« à distance »), `PARTS[guide].r` (« Tenez-vous loin de la charge ») et le film (4 m). « À côté de la charge » est la place où l'on se fait coincer (B5, cohérence des consignes). | « Tenez-vous loin de la charge, jamais entre la charge et un obstacle. » |

### Finitions (n'empêchent pas la cible)

| id | Où | Texte actuel | Problème (règle) | Réécriture proposée |
|---|---|---|---|---|
| R3 | `data.js:THEORY[Zone].p.0` (dit) ; `demos.js:DEMOS[personne].quiz.e` | « … : le klaxon avertit, mais seul le trajet protège. » | La formule est abstraite pour une première écoute (B6, « le sujet est l'objet visible »). | « Klaxonnez avant de déplacer le pont. Le klaxon avertit les personnes, mais il ne les protège pas d'une chute de la charge. Faites passer la charge **à côté des personnes**. » (vérifier que le dessin s'allume aux mêmes points) |
| R4 | `data.js:PARTS[guide].r` (dit) | « Tenez-vous loin de la charge et guidez-la avec le câble guide, sans y mettre les mains. » | À l'oreille, le pronom « y » peut renvoyer au câble guide (B6). | « Tenez-vous loin de la charge et guidez-la avec le câble guide. Gardez vos mains hors de la charge : elle peut les coincer. » |
| R5 | `data.js:THEORY[Élingage].p.0` (dit) | « … une **poutre d'écartement** : elle empêche les angles trop aigus. » | « Angles trop aigus » est un mot de géométrie ; la formation dit partout « à plat » (B6, un terme pour une chose). | « … une **poutre d'écartement** : elle empêche les élingues d'être trop à plat. » (*Gréage et levage*, l. 4359) |
| R6 | `main.js:847` (calculateur) | « Avec 3 ou 4 brins, comptez seulement 2 brins, car la charge se répartit toujours de façon inégale. » | « Toujours » généralise : la source parle d'une charge rigide (exactitude, Lecteur 2). | « Avec 3 ou 4 brins sur une charge rigide, comptez seulement 2 brins : la charge peut se répartir de façon inégale. » (*Gréage et levage*, l. 544, 2393) |
| M1 | `data.js:PARTS[feston].r` (dit) | « Tenez la boîte de commande par son boîtier, sans tirer sur son câble : ce câble électrique alimente la boîte. » | La raison décrit le câble sans dire l'effet (écart n° 22, B5). | « Tenez la boîte de commande par son boîtier, sans tirer sur son câble. Au début du quart, vérifiez que ce câble n'a ni entaille ni usure. » (*Gréage et levage*, l. 4970) |
| M2 | `exercises.js:EXERCISES[capacite].steps.0.text` | « Choisissez la charge admissible, puis faites-la élinguer. » | Le mot est rare, et l'étape s'affiche seule (B6, écart n° 49). | « Choisissez la charge que le pont peut lever, puis faites-la élinguer. » |
| M3 | `data.js:THEORY[Cadre légal (Québec)].d` (dit) | « La loi exige une **formation** avant d'utiliser un pont roulant. » | C'est le règlement (RSST, art. 254.1) qui l'exige (exactitude, Lecteur 2). | « Le règlement exige une **formation** avant d'utiliser un pont roulant. » |
| M4 | `data.js:THEORY[Zone].p.3` | « Restez au poste tant que la charge est **suspendue** … » | La même consigne a deux formes (« à votre poste » ailleurs ; B4). | « Restez à votre poste tant que la charge est **suspendue** … » |
| M5 | `demos.js:DEMOS[mains]` / `exercises.js:EXERCISES[poutre].goals` | « Bouger lentement et progressivement » ; « Faire passer la poutre à côté de l'élingueur » | Le premier verbe est sans complément et familier (B1). Le second objectif ne reprend pas la consigne du texte (« à côté de l'allée »). | « Déplacer la poutre lentement » ; « Faire passer la poutre à côté de l'allée et de l'élingueur » (vérifier la règle notée correspondante) |
| M6 | `main.js:895` / `index.html:td@225` | « niveau Initiation … niveau Normal » / « du niveau Débutant au niveau Avancé » | Le même mot désigne deux choses (B4, B6). | Guide de séance : « … puis faire les exercices, des plus simples (Débutant) aux plus difficiles (Avancé). » ; ou « réglage Initiation / Normal » dans `main.js:895` |
| M7 | `data.js:PARTS[chemin].d` (dit) | « … d'un bout à l'autre de la **travée**. » | Le mot n'est jamais expliqué (deux publics, B6). | « … d'un bout à l'autre de la travée, l'espace que le pont couvre. » |
| M8 | `data.js:QUIZ.19.a.0-3` | « Ouvrir le sectionneur principal et le cadenasser », … | Les réponses sont à l'infinitif, alors que les autres questions « Que faites-vous ? » ont des réponses en « Je… » (B1, cohérence). | « Je fais ouvrir le sectionneur principal et cadenasser » … ou reformuler la question : « Quel geste faut-il faire avant qu'il monte ? » |
| M9 | `data.js:THEORY[Balancement].p.4` | « Quand vous déplacez la charge avec la boîte de commande, marchez à côté de la charge, face au trajet. » | « La charge » revient deux fois dans la phrase (B2). | « Avec la boîte de commande, **marchez à côté** de la charge, face au trajet. » |
| M10 | `main.js:1773` | « Félicitations : vos manœuvres sont sécuritaires. » | Le mot est proche du ton d'animateur (gabarit « bilan »). | « Vos manœuvres respectent toutes les règles. » |
| M11 | `data.js:THEORY[Inspection et fin de course].p.2` / `PARTS[fdc].d` | « … arrête le crochet avant qu'il atteigne le haut du pont. » / « … avant que le bloc-crochet touche le tambour. » | Le même fait est décrit de deux façons (cohérence). | « La **fin de course haute** arrête la montée avant que le bloc-crochet touche le tambour. » |

Point de crédibilité à soumettre au formateur (pas une correction) : le RSST, art. 254.1, dernier alinéa, exige aussi une
formation du **signaleur** et de l'**élingueur**. La mention renforcerait la fiche Cadre légal pour le Lecteur 2.

## 6. Note finale

| A /40 | B1 | B2 | B3 | B4 | B5 | B6 | B /60 | **Total** |
|---|---|---|---|---|---|---|---|---|
| 36,8 | 9 | 9 | 9 | 9 | 8,5 | 9 | 53,5 | **90,3 / 100** |

**Verdict : cible atteinte au tour 3.** Le total est de 90,3 (au moins 90), aucun critère B n'est sous 8, et aucune
barrière n'est trouvée. La marge est mince : R1 et R2, qui touchent le contenu de sécurité, devraient être corrigés avant
la publication. Ils porteraient B5 à 9 (total 90,8) sans risque pour les autres critères. Les finitions R3 à R6 et M1 à M11
peuvent suivre dans la même publication ou plus tard.
