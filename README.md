# Utilisation sécuritaire du pont roulant

Formation interactive en 3D pour le Pavillon de l'Avenir (CSS de Kamouraska–Rivière-du-Loup).
Elle reprend la structure, le style et les principes du **simulateur de chariot élévateur**
([mathieuocp/chariotelevateur](https://github.com/mathieuocp/chariotelevateur)).

Ouvrez `index.html` dans un navigateur récent (Chrome, Edge, Firefox ou Safari). La formation exige WebGL.
Aucune installation n'est requise : la page fonctionne aussi hors ligne, depuis le disque.

> Cet outil est complémentaire. Il ne remplace pas la formation théorique et pratique exigée par
> l'article 254.1 du RSST. Validez le contenu avec la politique de l'établissement et les textes
> officiels. Le contenu a été élaboré avec l'aide de l'intelligence artificielle.

## Contenu

| Étape | Section | Durée | Contenu |
|---|---|---|---|
| 1 | **Sécurité** | 45–60 min | 9 vignettes illustrées : cadre légal, charge nominale (limiteur de charge), élingage et angle des élingues (types d'élingage, lien vers le calculateur), centre de gravité, balancement (position de l'opérateur), zone de levage (personne ne monte sur la charge), signaux (7 signaux à bras), inspection et fin de course (inspection périodique, registre), cadenassage et panne de courant. Quiz de l'étape : 8 questions de sécurité et 2 signaux à bras. |
| 2 | **Le pont roulant** | 20–30 min | Catalogue 3D de 28 pièces (19 essentielles) : pont, chemin de roulement, chariot, palan, câble, crochet, linguet, fin de course, boîte de commande, sectionneur, plaque, accessoires de levage. Quiz « nommer la pièce » et Quiz 3D « trouver la pièce » (toucher la pièce sur le pont). |
| 3 | **Prévention** | 15–20 min | 3 films tirés de cas réels (rapports de la CNESST) : la situation dangereuse, une courte reprise des moments clés avec arrêts sur image, puis la méthode de travail sécuritaire. Question « Que va-t-il se passer ? » avant chaque film. Quiz de prévention : « Quel geste prévient… ? ». |
| 4 | **Révision** | 25–35 min | Quiz de révision (10 questions mêlées), « Remettre les étapes en ordre » (élingage et levage, inspection avant utilisation, cadenassage avant l'entretien, avec pièges), 10 règles d'or, liste « Suis-je prêt ? ». |
| Pratique | **Conduite** | 45–60 min | 7 exercices notés sur 100 au simulateur, précédés d'une inspection avant utilisation (une défectuosité est parfois cachée). |

Durée totale en classe : environ 2 h à 2 h 35 de théorie, puis 45 à 60 min de conduite. Le participant seul voit à l'accueil une durée estimée par section et le total (environ 2 h ; `DUREES` dans `src/data.js`, calcul : `node tools/durees.mjs`).

À l'accueil, le pont roulant tourne en 3D. Le participant choisit **son expérience** (Je découvre, J'utilise déjà) :
le contenu reste le même, le chemin change (sections dans l'ordre, ou un test sur toute la matière, puis seulement les
notions à revoir). Le formateur ouvre toutes les sections depuis les réglages (mode En classe).
La barre du haut, comme celle du chariot, donne le mode (En classe ou Individuel), la **taille du texte** (A−, %, A+),
la narration, le **texte de la narration** (à lire à son rythme), le plein écran et les outils.

Les **Outils** (roue dentée) contiennent le choix du mode (en classe ou individuel), la narration,
le guide de l'animateur, le **calculateur d'élingage** et les commandes.

### Le simulateur

- Pont bipoutre de 5 t, portée 18 m, chemin de roulement de 42 m, crochet à 7,45 m au plus haut.
- Trois mouvements à 2 vitesses (démarrage et arrêt progressifs) : pont (nord-sud), chariot (est-ouest), levage.
- Physique du balancement (pendule 2D), levée en biais, limiteur de charge, fin de course haute,
  rupture d'élingue, chute de charge, collisions avec les obstacles, les colonnes et les personnes.
- Le simulateur note : charge au-dessus d'une personne, personne heurtée, surcharge, chute (fautes graves, fin de
  l'exercice) ; levée d'essai, levée en biais, charge qui heurte un obstacle, fin de course, inspection (points
  retirés). Hauteur de transport, balancement, klaxon, vitesse près des obstacles, inversion brusque, dépose
  brusque, butoirs : **conseils sans points**, affichés une fois par exercice et comptés dans le bilan.
- Deux niveaux de conduite : **Initiation** (au départ : vitesse 2 bloquée, balancement amorti, zone de dépose plus
  large, ligne d'aplomb) et **Normal**.
- Chaque faute du bilan renvoie à la vignette de sécurité correspondante.

### Commandes

Manette : le nom français vient d'abord ; le marquage imprimé sur la manette (Xbox · PlayStation) est entre parenthèses.

| Action | Clavier | Manette | Boîte à l'écran |
|---|---|---|---|
| Pont vers le nord ou le sud | ↑ ↓ (ou W S) | manche gauche ↕ (proportionnel), pavé directionnel | N (en haut), S (en bas) |
| Chariot vers l'ouest ou l'est | ← → (ou A D) | manche gauche ↔ (proportionnel), pavé directionnel | O (à gauche), E (à droite) |
| Monter, descendre | R, F | manche droit ↕ | ▲, ▼ |
| Vitesse 2 (niveau Normal) | Maj (maintenir) | gâchette droite (RT · R2) | Vitesse 2 ; au doigt : glisser le pouce vers l'extérieur |
| Klaxon | H | bouton du bas (A · croix) | Klaxon |
| Élinguer, retirer les élingues | Entrée | bouton de gauche (X · carré) | Élinguer |
| Arrêt d'urgence, réarmer | Espace, E | bouton de droite (B · rond), bouton Affichage ⧉ (Partager) | ARRÊT, MARCHE |
| Caméra (opérateur, vue d'ensemble, dessus) | C | bouton du haut (Y · triangle) | 🎥 |
| Pause | Échap | bouton Menu ☰ (Options) | ⏸ |
| Bouton principal d'une fenêtre (Commencer, Reprendre…) | Entrée (bouton actif) | bouton du bas (A · croix) | toucher |

Sur écran tactile, la boîte de commande se sépare en deux : la croix au pouce gauche (une seule zone de toucher :
glisser d'une flèche à l'autre, diagonales), Monter et Descendre au pouce droit, ARRÊT et MARCHE à côté. Le bouton
Élinguer apparaît au centre, en bas, quand l'action est possible.

La caméra de l'opérateur est au sol, au sud de la charge : elle regarde vers le nord. La flèche → déplace donc
le chariot vers la droite de l'écran (l'est), la flèche ↑ éloigne le pont (le nord). La vue de dessus et le plan
ont la même orientation (nord en haut, est à droite), et la boîte de commande à l'écran place ses boutons en croix
dans le même sens. La vue d'ensemble part de derrière l'opérateur (du sud, un peu à l'est) : le nord au fond, l'est à
droite. Les marques N, S, E, O sont peintes sur le pont et au plancher ; elles se lisent depuis le poste de
l'opérateur. Dans la vue 3D des pièces : **Face** = vue du sud, comme l'opérateur ; **Côté** = vue de l'est (nord à
droite) ; **Isométrique** = du coin sud-est. `npm run test:orientation` vérifie ces sens (environ 220 assertions :
vues, caméras, textes 3D, flèches des marques, clavier, manette, boîte de commande, plan, accueil) et enregistre des
captures.

**Vue des pièces** : elle s'ouvre sur la vue d'ensemble du pont (du sud-est, un peu en hauteur). Chaque pièce est
montrée comme une personne la verrait : la boîte de commande à la hauteur des yeux de l'opérateur debout qui la tient,
les pièces du crochet et les accessoires de levage du plancher, les petites pièces en hauteur (palan, tambour, fin de
course, klaxon, gyrophare) depuis une passerelle. La caméra se déplace en douceur (saut direct si le mouvement réduit
est demandé). La pièce est au centre de la partie de la vue 3D qui n'est pas couverte par un panneau ; elle est le
centre de rotation et de zoom (molette, pincement à 2 doigts). Le bouton **Vue d'ensemble** revient au pont entier.
Le cadrage est calculé à partir de la boîte englobante de la pièce (`src/cadrage.js`) ; un lancer de rayon choisit un
angle voisin si une autre pièce la cache. `npm run test:vues` le vérifie pour chaque pièce (ordinateur et iPhone).

## Le style vient du simulateur de chariot

Les deux formations partagent la même apparence. La feuille de style du chariot (`app/style.css` de l'autre dépôt)
est copiée **telle quelle** dans `app/style-chariot.css`. Les ajouts propres au pont roulant sont dans
`app/style.css`, chargé après. **Ne modifiez pas `app/style-chariot.css`** : chaque synchronisation l'écrase.

### Vérification automatique

Le flux GitHub Actions `.github/workflows/style-chariot.yml` vérifie **chaque jour** (et sur demande) si le style
du chariot a changé :

1. `npm run style:check` compare `app/style-chariot.css`, les logos et la police avec la dernière version du chariot.
2. S'il y a un changement, `npm run style:sync` copie les fichiers et écrit le rapport `docs/synchro-style.md`
   (variables et sélecteurs ajoutés ou retirés, classes disparues du chariot mais encore utilisées ici).
3. Le test de l'interface (`npm test`) vérifie que la formation fonctionne toujours.
4. Si le test réussit, la nouvelle version est publiée sur `main`. Sinon, les changements sont poussés sur une branche
   `style-chariot/<date>` et un ticket (issue) décrit ce qu'il faut adapter.

Le style d'origine est noté dans `style-source.json` (dépôt, commit, empreinte des fichiers).

**Dépôt du chariot privé ?** Le jeton par défaut de GitHub Actions ne lit que ce dépôt-ci. Créez un jeton
d'accès personnel (lecture seule du contenu de `chariotelevateur`) et enregistrez-le dans les secrets
de ce dépôt sous le nom `CHARIOT_TOKEN`.

### Vérification à la main

```bash
npm install
npm run style:check          # le style du chariot a-t-il changé ?
npm run style:sync           # copier le nouveau style et écrire docs/synchro-style.md
node tools/sync-style.mjs --from ../chariotelevateur   # depuis une copie locale
```

Après une synchronisation, lisez `docs/synchro-style.md`. Les nouvelles classes du chariot (par exemple `visited`
sur les étapes vues, `#flash`, l'encadré « À observer » des démonstrations) se reprennent dans `index.html` et
`src/main.js` pour garder les deux formations identiques.

## Développement

```bash
npm install
npm run build                # src/*.js → app/pont-roulant.js (esbuild)
npm run watch                # reconstruit à chaque modification
npm run serve                # serveur local sur http://localhost:8000
npm i --no-save playwright && npm test     # compilation + interface + orientation + audit mobile (captures dans tests/captures/)
npm run test:vues            # chaque pièce : centrée dans la zone visible, assez grande, pas cachée
npm run test:orientation     # sens des vues, des caméras, de la boîte de commande et du plan (tests/captures/orientation/)
node tools/cartes.js         # régénère les images des cartes (assets/cartes/) et l'image d'accueil
npm run version:bump         # numéro de version (?v= dans index.html et src/version.js)
```

| Fichier | Rôle |
|---|---|
| `src/data.js` | Textes de la formation : étapes, vignettes, signaux, pièces, quiz, règles d'or, inspection. |
| `src/illustrations.js` | Illustrations SVG (style dessin technique) des vignettes et des signaux. |
| `src/crane.js` | Modèle 3D du pont roulant (pièces nommées pour le catalogue). |
| `src/world.js` | Atelier, travailleurs, charges, élingues, obstacles, zones de dépose. |
| `src/sim.js` | Physique : mouvements, balancement, élingage, limiteur, fin de course, chutes, collisions. |
| `src/rules.js` | Règles de sécurité notées et leurs explications. |
| `src/exercises.js`, `src/demos.js` | Exercices notés et démonstrations scénarisées. |
| `src/explore.js` | Catalogue 3D des pièces et quiz des pièces. |
| `src/main.js` | Application : menus, étapes, quiz, conduite, affichage, démonstrations. |
| `src/home3d.js` | Accueil : le pont roulant seul, en 3D, qui tourne lentement, avec un petit mouvement de temps en temps. |
| `src/narrator.js`, `src/voice-text.js` | Narration (enregistrements fr-CA ou voix de l'ordinateur). |

### Narration

Les phrases dites par la voix sont listées par `tools/narration-texts.mjs`. À chaque changement de `src/` sur `main`,
le flux `.github/workflows/narration.yml` génère les enregistrements MP3 (voix fr-CA) dans `assets/voix/`.
Sans enregistrement, la voix de l'ordinateur lit le texte.

### Rédaction

Les textes suivent le français du Québec et les règles de rédaction simplifiée de la compétence
`.claude/skills/ste100-writer` : phrases courtes, impératif, une idée par phrase, la raison avant l'action.

## Versions

- **0.9.71** : Mode participant : sur téléphone ou iPad à la verticale, la Sécurité montre un point par écran, comme le chariot élévateur. Le dessin d'abord, puis le titre de la fiche et le point en cours, en grand, avec de l'air autour ; glisser passe au point suivant. Le format formateur, à l'horizontale, ne change pas.
- **0.9.70** : Menu : le titre de la formation reste visible sur un portable (1366 × 768) ; le menu se resserre (marges, hauteur des lignes) sans réduire le texte, et les durées se retirent du menu s'il manque de place.
- **0.9.68** : Personnage commun : il peut tomber depuis un sol surélevé (plateau du camion-grue) ; copie identique dans les quatre formations.
- **0.9.67** : Films en 1/3 – 2/3 : les plans sont recadrés pour la scène plus étroite (champ élargi, gros plans moins serrés). Téléphone et tablette : aucun clavier ni nom de touche ; on voit les commandes à l'écran et la manette.
- **0.9.66** : Films en 1/3 – 2/3 (choix du propriétaire, les quatre formations) : à l'horizontale, l'étiquette, le titre, la phrase dite en gros caractères et le lecteur sont dans le tiers de gauche ; la scène occupe les deux tiers de droite, sans texte par-dessus. Mise en page plus aérée.
- **0.9.65** : Prévention, caméra de spectateur (demande du propriétaire) : sept plans des films 1 et 3 ne sont plus pris de derrière le pontier ou le travailleur ; klaxon montré de plus loin, dans son contexte. Côtés (est, ouest) vérifiés du point de vue du pontier.
- **0.9.64** : Durées affichées pour des participants qui lisent en langue seconde : lecture, écoute et quiz comptés une fois et demie plus lents ; le simulateur garde sa durée. Total : environ 2 h 40.
- **0.9.63** : Références : le cadenassage est cité aux art. 195 à 207 du RSST (les art. 188.1 à 188.13 ont été remplacés par le décret 1112-2023).
- **0.9.62** : Sécurité en quatre groupes, comme les trois autres formations (plan du 19 déc. 2026) : Vos droits et obligations (Loi), Avant de commencer (Inspection, Capacité, Élingage, Équilibre), Pendant le travail (Personnes, Balancement), À la fin du travail (Énergie). Chaque groupe a son titre et son court quiz (4 questions au plus) ; la fiche Personnes passe après les fiches de préparation. Texte des fiches inchangé. Durée de la section : 20 min.
- **0.9.61** : Prévention, film 1 : l'élingue glisse à la descente, comme dans le cas réel (Coffrages Synergy). Lisibilité au téléphone : textes des vignettes à 7,5 au moins, lettres rapprochées, étiquettes longues sur deux lignes ; style du chariot recopié (capitales moins espacées).
- **0.9.60** : Prévention, films tirés de cas réels (demande 298) : « Vérifier l'élingage et contourner les personnes » (élingue mal posée qui glisse, cas Coffrages Synergy, 2021) ; « Centrer le crochet avant de lever » (travailleur coincé contre une machine, cas Pronex Excavation) ; nouveau film « Cadenasser et bloquer les ponts avant l'entretien » (rapport d'enquête ED004089, Castech, Thetford Mines, 2015). Retirés : fin de course, angle des élingues, balancement, câble guide. Chaque film affiche sa source.
- **0.9.59** : Films vraisemblables (demande 295, choix du propriétaire) : « Contourner les personnes avec la charge » se passe à un poste de montage (établi, pièce, panneau) ; la bonne version contourne le poste et pose la caisse dans la zone de dépose. « Guider la charge avec un câble guide » : la poutre va sur le support à poutres près d'une colonne, du côté ouest, hors de l'allée piétonne. Cartes des deux films refaites.
- **0.9.58** : Films vraisemblables (demande 295) : film « Ralentir tôt avant la dépose », la zone de dépose est dessinée au sol devant la pile ; le bloc a une destination visible. Carte du film refaite.
- **0.9.57** : Films de prévention : les parties s'appellent « Situation dangereuse » (en rouge) et « Méthode sécuritaire » (en vert) ; les descriptions disent « une situation dangereuse, puis la méthode de travail sécuritaire » (section Prévention, guide du formateur, narration).
- **0.9.56** : Remettre les étapes en ordre : deux raisons sans source retirées ou remplacées par la raison du RSST (art. 195 et 196) ; Quiz 3D « trouver la pièce » : sur écran tactile, la consigne dit de glisser un doigt et de pincer pour zoomer (plus de molette).
- **0.9.55** : Édition 1.0 bêta, harmonisation des quatre formations (demande 290) : bouton Précédent du navigateur et geste de retour (la section est dans l'adresse ; le retour ferme d'abord la fenêtre ouverte, met la conduite en pause) ; lecture guidée (le point lu reste net, les autres pâlissent ; Réglages) ; « Remettre les étapes en ordre » dans la Révision (3 procédures tirées du guide Gréage et levage de la CNESST et du RSST) ; Quiz 3D « trouver la pièce » et remise à zéro des pièces vues ; durée en minutes sur les cartes des défis ; durée estimée de chaque section et total à l'accueil.
- **0.9.53** : Icône de l'application cadrée de plus près : le chariot, le crochet et la charge sont plus gros ; les bouts de la poutre sortent du carré (option --largeur de tools/icones-app.js).
- **0.9.51** : Textes et narration : révision « de-AI » (demande 285, les quatre) : retrait des formules creuses, des débuts de phrase de remplissage (« Ainsi, », « De plus, ») et des fins qui redisent la phrase ; tournures négatives centrées sur la personne réécrites au positif (le bon geste, puis sa raison). Faits, valeurs et vocabulaire du métier inchangés.
- **0.9.50** : Plein écran (demande 284, les quatre) : ordinateur, Android et iPad passent en plein écran ; sur iPhone, une aide en trois dessins montre comment ajouter la formation à l'écran d'accueil, d'où elle s'ouvre sans barres du navigateur (manifeste d'application, icône). Téléphone : ligne « Plein écran » dans la feuille Options.
- **0.9.49** : Narration toujours complète (demande 282) : aucune fin de démonstration, étape ni bilan ne coupe une phrase ; seule une action du participant l'arrête. Démonstration : la phrase dite s'écrit dans le panneau « À faire maintenant » (titre « Démonstration », petits boutons Continuer et Arrêter) ; aucune carte ne couvre la scène. Films de Prévention (demandes 267 et 283) : mises en situation crédibles ; gros plan sur chaque élément manqué et sur chaque bon geste ; reprises courtes (5 s au plus). Le pontier klaxonne à l'image (bouton vert, ondes) et sa tête suit la charge.
- **0.9.48** : Prochaine destination (demande 281) : la caméra ne bouge plus ; le plan « Objectif » se joue seulement au départ du défi. À chaque nouvelle destination : message « Prochaine destination » avec une cible dessinée, cible qui pulse plus fort sur le plan pendant 3 s, consigne « À faire maintenant » mise en évidence (fixe si les animations sont figées).
- **0.9.47** : Étoiles des défis (mode Individuel, demande 280) : 2 étoiles à 75 points et plus (au lieu de 85), 3 à 95 et plus. Plan : la prochaine destination pulse, comme au chariot et au camion-grue.
- **0.9.46** : Signaux : le personnage du simulateur (gilet et casque de signaleur) remplace les bonshommes en bâtons, dans les vignettes, la fiche, la planche du signaleur et les quiz ; des flèches montrent le mouvement.
- **0.9.45** : Section **Signaux** rétablie (demande 279) : entre Prévention et Révision, une vignette par signal à bras, le rôle du signaleur et un quiz ; la Sécurité n'a plus de fiche de signaux. Évaluation formative (demande 275) : plus de seuil de réussite ; le bilan dit « Défi terminé », puis « À améliorer » ; les quiz disent « Quiz terminé ». Étoiles et notes seulement en mode Individuel (demande 276). Plan « Objectif » (demande 277) : au départ et à chaque nouvelle destination, la caméra montre la charge et la zone de dépose, puis revient derrière le crochet ; l'image évite les menus, y compris la carte de la visite guidée. Cartes d'inspection plus petites, 3 + 3 au besoin (demande 278).
- **0.9.44** : Inspection avant utilisation en images, comme au chariot : quatre étapes, cartes dessinées à retourner (conforme ou défectueux), sans points retirés. Fiche de départ d'un défi : image, consigne courte, À retenir et commandes dessinées. Un pontier tient la boîte de commande et suit la charge à distance, dans le simulateur et les films. Score retiré de la conduite : le bilan dit réussi ou à reprendre, avec les écarts. Démonstrations : l'étape suivante attend la fin de la phrase dite. Caméra : la prochaine destination reste dans l'image ; flèches vers la destination, comme au chariot. Corriger les textes (formateur) : dans les Réglages, toucher un texte pour le corriger, puis exporter les corrections en un fichier (formation, version, avant, après).
- **0.9.43** : Page Simulateur : la carte Découvrir montre une manette, un clavier et une souris (les deux façons de piloter). Accueil : le bouton « Écouter la narration » est retiré ; « Débuter la section 1 » devient « Débuter ». Défis : une colonne par niveau, cartes de la taille de celles du chariot. Dessins : le crochet a la forme d'un crochet de pont roulant et les élingues passent dans son creux (dessins et simulateur).
- **0.9.42** : Page d'entrée du Simulateur (demande 266) : la même que dans les quatre formations. Titre « Simulateur » et objectif ; quatre cartes (Regarder d'abord, Découvrir, Apprendre, Pratiquer) ; défis regroupés par niveau, avec étoiles. Les longs textes sont retirés de la page ; les consignes se lisent dans la fiche de départ de chaque défi. Les cartes passent sur deux colonnes quand le texte est grand (texte coupé à 150 % sur 1366 × 768).
- **0.9.41** : Ordre d'importance (demandes 264 et 265) : dans la Sécurité, la loi, puis les personnes et l'inspection, puis la charge ; dans chaque fiche, le geste qui protège la vie d'abord. Phrase clé de chaque fiche dans la barre du bas, comme au chariot. Pièces et films de Prévention dans le même ordre. Règles d'or dans l'ordre de la journée de travail (cadenassage ajouté). Environ 20 phrases corrigées ; textes de loi inchangés.
- **0.9.40** : Parité de l'expérience (demande 263) : l'objectif de chaque section sous son titre, avec un verbe d'action ; titres au même endroit sur toutes les pages. Mode En classe par défaut, sans les cartes « Je découvre / J'utilise déjà » (elles reviennent en mode Individuel) ; accueil centré en hauteur. Menu rentré : narration, taille du texte, plein écran, réglages. Sécurité : barre du bas pour passer d'un point à l'autre et tuile Quiz. Prévention : en-tête et tuile Quiz. Révision : quiz en tête, règles d'or et « Suis-je prêt ? » ouverts, en images. Page « Le pont roulant » : en-tête « 02 » avec l'objectif.
- **0.9.39** : Style synchronisé avec le simulateur de chariot (publication automatique).
- **0.9.38** : Sceau de l'accueil : « En attente de révision par un formateur » (horloge) au lieu de « Révisé et approuvé ». Avertissement : le contenu doit d'abord être vu en classe, sous la supervision d'un formateur ; en cas d'écart, les consignes du formateur ont priorité (demande 261, les quatre formations).
- **0.9.37** : Style synchronisé avec le simulateur de chariot (publication automatique).
- **0.9.36** : Voix du narrateur : homme par défaut, vitesse 1× (demande 259, les quatre formations) ; un choix fait dans les Réglages est gardé. Voix au choix : homme, femme, neutre ou voix de l'ordinateur.
- **0.9.35** : Accueil : le parcours choisi n'est plus répété sous les cartes « Je découvre » et « J'utilise déjà ».
- **0.9.34** : Accueil : bouton « Écouter la narration » à côté de « Débuter la section 1 » ; une touche active la voix, sans obligation. Téléphone : « Tout décocher » devient une petite icône ronde en haut à droite de l'en-tête de la Sécurité, au lieu d'une grosse ligne sous l'objectif. Test : la voix nomme les vignettes dans l'ordre de la bande.
- **0.9.33** : Messages des règles notées à l'impératif (« Contournez les personnes », « Faites la levée d'essai près du sol ») : le message dit le bon geste, comme dans les fiches ; la raison suit. Voix du narrateur au choix, comme au chariot : femme, homme, neutre ou voix de l'ordinateur (les voix homme et neutre s'enregistrent à la publication). Style du chariot resynchronisé.
- **0.9.32** : Conduite : plus de chronomètre dans le panneau Évaluation, seulement le score, comme au chariot (demande 244) ; le temps reste dans le bilan.
- **0.9.31** : Narration pareille à celle du chariot (demande 243) : à la Sécurité, la vignette que la voix nomme s'éclaire pendant la présentation ; à la Révision, la règle d'or lue s'éclaire ; choix de la voix dans les Réglages (voix enregistrée ou voix de l'appareil) ; la voix attend un premier geste de la personne avant de parler ; coin de la narration (`#narr-dock`) dans la page, comme au chariot.
- **0.9.30** : Écran de conduite sans doublon (demande 237) : la vitesse 1 ou 2 n'est plus répétée dans « Mouvement » (elle reste dans État du pont), le « N ▲ » du titre du plan est retiré (le plan affiche déjà N, S, E, O), l'aide de l'essai de fin de course ne répète plus la consigne. Les messages et l'alerte ne couvrent plus le plan : sous le plan s'il reste de la place, sinon en haut, entre les colonnes.
- **0.9.29** : Tests automatiques portés du chariot (demande 237) : débordements des pages et des fenêtres (`npm run test:debordements`) et place de la commande de la narration (`npm run test:narration`), ajoutés à `npm test` et au flux « Tests ». Le bouton Son de la conduite existait déjà.
- **0.9.28** : Accueil, mode classe (demande 238) : les choix « Je découvre » et « J'utilise déjà » sont désactivés, avec la mention « Mode classe activé » et le lien « Passer au mode individuel » ; la narration de l'accueil suit le mode. En mode individuel : « Je découvre » commence par la section 1, « J'utilise déjà » par le test de classement (cartes texte, sans dessin : demande 239). Mention de l'auteur : en collaboration avec Gilbert Michaud, formateur (demande 241).
- **0.9.27** : Accueil : quand la narration lit la présentation, chaque section nommée par la voix s'éclaire dans le menu de gauche au moment où elle est nommée (Sécurité, Le pont, Prévention, Révision, Simulateur), comme au chariot élévateur (demande 234) ; aussi dans le menu rentré. Narration : CNESST se dit lettre par lettre, le E se dit « e », jamais « é » (demande 235).
- **0.9.26** : Bas de l'accueil : la mention de l'auteur et de la licence est seulement dans les Réglages ; le texte sur l'outil prend toute la largeur, avec les liens Code source et Sources et licence (demande 233).
- **0.9.25** : Manette dessinée, comme au chariot élévateur (demande 224) : chaque bouton porte le dessin de sa fonction (pont nord-sud, chariot est-ouest, monter-descendre, klaxon en cornet, arrêt d'urgence, marche, élinguer, caméra, pause). Dessin et pastilles dans les consignes de l'exercice, l'aide-mémoire et les Réglages ; noms français, marquage entre parenthèses.
- **0.9.24** : Personnages : les travailleurs, les piétons et le pontier à la télécommande reprennent le personnage commun des quatre formations (`src/personnage.js`, copie du chariot, demande 214) : formes arrondies au lieu de boîtes, corps articulé (la marche plie les genoux et balance les bras), visage, veste haute visibilité à bandes réfléchissantes, casque de sécurité de type casquette (CSA Z94.1) avec visière courte au-dessus des yeux, bandeau et serre-nuque. Le pontier tient sa télécommande des deux mains. La chute dans le sens de la poussée est inchangée.
- **0.9.23** : Bas de l'accueil plus compact : plus de ligne vide sous la licence, une seule taille de texte, pictogrammes plus discrets (demande 218 du chariot).
- **0.9.22** : Prévention : plus de ralenti sur toute la scène (demande 213 du chariot). Quatre films n'ont plus de reprise : la scène à risque, avec ses légendes dites, montre déjà tout. « Ralentir tôt avant la dépose » et « Centrer le crochet avant de lever » reprennent seulement les moments clés, à vitesse réelle (environ 3 s), avec deux arrêts sur image commentés. Ligne du temps, durée, voix et description suivent. Environ 2 min 55 s de moins pour les 6 films (verdict de chaque film : `docs/qualite/ralenti-films.md` du chariot).
- **0.9.21** : Films de Prévention plus crédibles : une personne heurtée tombe dans le sens où va la charge, et une charge qui se détache garde sa lancée (demande 212 du chariot).
- **0.9.20** : Consignes : ton des guides de la CNESST, chaque consigne suivie de sa raison technique (demande 157 du chariot) ; site inchangé.
- **0.9.19** : Homogénéité avec le chariot (1.99.54). Inspection avant utilisation en **8 points** au lieu de 12 (boîte de commande et directions ; arrêt d'urgence et klaxon ; crochet et linguet ; frein et fin de course haute), d'après *Gréage et levage*, p. 108 (demande 186). Ligne de licence au bas de l'accueil et section « Sources et licence » des Réglages, avec la note de l'auteur (demandes 174, 176, 202). Zoom à deux doigts sur les pages, pas en conduite ; vue 3D nommée pour les lecteurs d'écran (demande 196). Règle 200 au CLAUDE.md. Aucune distance chiffrée après un contact électrique : rien à changer ici (demande 172).
- **0.9.18** : Homogénéité avec le chariot. Levée d'essai « à quelques centimètres du sol » (source : Gréage et levage) au lieu de « 10 cm » ; films de Prévention : gros plans sur le point critique au moment clé, et le bon geste du balancement s'arrête vraiment loin de la pile ; règles 187 et 198/199 au CLAUDE.md.
- **0.9.17** : Prévention : comme au chariot, chaque film montre d'abord la situation à risque, puis la même scène au
  ralenti, puis le bon geste. Ligne du temps dans le même ordre (barre rouge « Ce qui peut arriver », points rouges des
  moments clés, barre verte « Le bon geste ») ; la description et la voix suivent cet ordre.
- **0.9.16** : Sécurité : chaque illustration suit le point lu. Le dessin reste immobile 3 s à l'ouverture de la fiche
  (0,8 s à un nouveau point), puis la scène du point joue une fois et s'arrête ; toucher l'image la rejoue. Scènes
  propres à chaque point (charge de 6 t qui décolle et retombe, multiplicateurs des élingues, levée d'essai de 10 cm,
  démarrage brusque ou lent, petit mouvement dans le sens de la charge, trajet qui contourne le poste, cônes, crochet qui
  monte sous la fin de course, étiquette « Hors service », sectionneur à Arrêt puis cadenas). Réglage « Figer les
  animations des illustrations de Sécurité ». Prévention : une seule ligne du temps (le bon geste en vert, ce qui peut
  arriver en rouge, les moments clés en points rouges), le curseur glisse sur la même ligne. Accueil : « Révisé et
  approuvé par un formateur ». Style du chariot synchronisé.
- **0.8.6** : Quiz de la section 1 : quel organisme fait respecter la LSST et ses règlements (CNESST).
- **0.8.5** : Sécurité : la CNESST a le mandat de faire respecter la LSST et ses règlements ; ses inspecteurs peuvent arrêter les travaux dangereux.
- **0.8.4** : Invitation au quiz : quand l'image est trop petite (téléphone), la carte s'affiche entière au centre de l'écran.
- **0.8.3** : Balisage québécois : cônes à bout arrondi avec deux bandes réfléchissantes, balises tubulaires orange (environ 1,2 m) autour des zones.
- **0.8.2** : Menu : logos sans déformation ; numéro de version toujours visible sous les logos.
- **0.8.1** — **Exercices et décor** : nouvel exercice « Bobine : de chevalet à chevalet » (prise sur un chevalet,
  dépose sur un autre, en contournant une zone interdite hachurée et sans passer au-dessus de l'allée piétonne où marche
  un piéton). Poutre longue : dépose sur le support à poutres, allée piétonne avec piéton. Conduite libre : chevalets,
  zone interdite et allée. Nouvelle règle notée : charge au-dessus d'une zone interdite ou d'une allée piétonne (10 points).
  Les 2 prochaines destinations sont marquées au sol (anneaux cyan) et sur le plan (chemin pâle vers la suivante) ; le
  plan montre les zones interdites et les allées. **Démonstrations** : filmées par le Caméraman (il suit la charge et
  cadre le point important de la scène).
- **0.8.0** — **Conduite** : 5 caméras (touche C) : **Caméraman** au départ (suit le crochet ou la charge en
  douceur, du côté sud pour garder l'est à droite, et cadre aussi la cible de l'étape et le travailleur proche ; plus
  près et plus bas pour la prise et la dépose), Opérateur, **Crochet** (du crochet jusqu'à l'appui : élingues,
  charge, cales), Vue d'ensemble, Dessus ; fondu de 0,9 s entre les vues ; glisser et molette, retour au plan après
  4 s. L'**opérateur au sol** avec sa télécommande est visible dans les autres vues. **Anneau rouge** au plancher
  sous la charge suspendue (zone interdite). **Atelier** plus riche, hors de la course du crochet : postes de
  travail A, B et C, perceuse, armoires, écran de soudage, chevalets avec bobines, moule, support à poutres,
  remorque de livraison, zones interdites hachurées, allée piétonne verte avec un passant, panneaux de sécurité ;
  tout ce qui a du volume arrête une charge. Éclairage comme le chariot (plancher et murs plus foncés, plus de
  contraste). Cartes d'inspection : seule la pastille tourne (style du chariot 1.97.4).
- **0.7.1** — **Accueil** : le plan d'ensemble est cadré sur les pièces réelles du pont et de la charge (projection),
  centré, à 88 % de la largeur ou de la hauteur du cadre : le pont est bien plus gros. Plans rapprochés : chariot et
  palan (logo du SAE), crochet avec l'élingue, la charge entière et la boîte de commande avec son câble, logos de la
  poutre vus presque de face. Le plan de la boîte de commande seule est retiré. **Logos** de la poutre : petit espace
  entre le Pavillon et le Centre de services scolaire, même centre.
- **0.7.0** — **Accueil** : visite guidée lente du pont en 3D (« écran de veille »), cycle d'environ 85 s. Plan
  d'ensemble de trois quarts, un peu sous le pont (vue d'une personne au sol), avec une charge suspendue qui donne
  l'échelle ; la caméra fait le tour en 50 s. Plans rapprochés de 8 à 9 s : chariot et palan, crochet et linguet, boîte
  de commande ; transitions de 5 s en douceur. Glisser, molette ou pincement : la visite attend, puis reprend après
  15 s ; double-clic : taille normale. Mouvement réduit : orbite très lente seulement. Le cadre 3D prend un peu plus
  de la moitié de la largeur. **Modèle** : arêtes légèrement adoucies (poutres, sommiers, chariot, bloc-crochet,
  boîte de commande, palonnier, caisse), comme le chariot élévateur. **Logos** sur l'équipement : Pavillon de
  l'Avenir et, juste en dessous, Centre de services scolaire sur les 2 faces de la poutre ; SAE sur les tôles des 2 côtés du
  cadre du chariot (images nettes, à plat).
- **0.6.1** — **Conduite** comme le chariot : pleine largeur, présentation en haut, puis les 8 exercices en cartes de
  la taille du chariot, 4 par ligne ; le texte garde sa taille (la page peut défiler). **Révision** : les règles d'or 5, 6,
  8 et 10 ont chacune leur dessin (charge au-dessus d'une personne, personne sur la charge ou le crochet, klaxon avant
  de déplacer le pont, charge déposée plutôt que laissée suspendue). **iPad en paysage** : liste des situations
  4 par ligne ; la page Prévention en deux colonnes dès que la largeur sans le menu atteint 1,1 fois la hauteur.
- **0.6.0** — Interface sur le modèle du simulateur de chariot (1.96.30).
  **Menu de gauche** avec les outils en bas (mode, voix, plein écran, taille du texte, texte lu, paramètres) et la
  commande de la narration ; « sections » au lieu d'« étapes » ; bouton **✕ Retour** dans Outils ; quiz réussi :
  bouton **Section suivante**. **Accueil** à deux colonnes. **Sécurité** : vignettes en rangée, texte des fiches ajusté
  pour tenir sans ascenseur. **Le pont** : catégories en tuiles illustrées en haut, fiche, pont encadré, sécurité en bas.
  **Prévention** : une page, comme le chariot — cartes des situations en haut, description à gauche (tout ce que la
  situation a montré reste écrit : pratique à risque, ralenti, bonne pratique, à retenir), film à droite, lecteur
  dessous, bouton **Lancer la situation** ; le menu reste affiché et garde sa taille. **Conduite** : les 8 exercices en
  cartes de même gabarit, 4 par ligne, avec le niveau en étiquette ; la page tient dans l'écran.
  Physique : une charge qui touche un obstacle **s'arrête** (le pont et le chariot ne la poussent plus au travers) et
  un message dit quoi faire ; les sons se taisent en pause, en attente de la situation, à l'écran de fin et quand
  l'onglet est caché.
- **0.5.0** — Vues 3D des pièces et accueil : même orientation que les autres formations.
  La vue des pièces part du **pont entier**, grand et centré. Chaque pièce est vue **à hauteur d'humain** : boîte de
  commande comme l'opérateur debout qui la tient, crochet, linguet et accessoires vus du plancher, pièces hautes vues
  d'une passerelle, assez près pour bien les voir ; la distance dépend de la taille de la pièce. La pièce est au
  **centre de la zone 3D visible** (plus cachée sous le panneau sur téléphone) et devient le **centre de rotation et de
  zoom** (molette ou pincement). Bouton **Vue d'ensemble**. Les **accessoires de levage** (élingue en sangle, élingue en
  chaîne, manilles, palonnier, câble guide) sont maintenant en 3D sous le crochet, avec une caisse. Galets visibles
  sous les sommiers. **Accueil** : le pont est plus grand, cadré d'après sa boîte englobante, aussi sur iPhone à
  l'horizontale. Nouveau test `npm run test:vues`.

- **0.4.0** — Conduite moins fâchante, contenu révisé, chargement plus rapide.
  **Niveaux de conduite** : **Initiation** au départ (vitesse 2 bloquée, balancement amorti, zone de dépose plus
  large, ligne d'aplomb pointillée sous la charge), puis **Normal** (proposé après 2 exercices sans faute grave) ; choix
  sur la fiche de l'exercice et dans la pause, pastille dans le panneau Évaluation. **Fautes mineures = conseils sans
  points** (balancement, klaxon, hauteur, vitesse près d'un obstacle, inversion, dépose brusque, butoir, faux
  signalement) : chaque conseil s'affiche une fois, puis il est compté en silence (× n dans le bilan). Les situations qui
  durent (balancement, vitesse, hauteur) comptent une fois par épisode, plus toutes les 4 s. **Un seul message à la
  fois**, court ; l'avertissement prend la même place. Nouvelle mission **Arrêter le balancement** (la charge part avec
  6° ; moins de 1,5° pendant 2 s, puis dépose). Meilleur résultat gardé pour chaque exercice ; message « Charge déposée
  à n cm du centre ». Corrections : une charge ne traverse plus une autre charge (elle se pose dessus) et ne descend
  plus dans un obstacle ; un contact = une seule faute ; le crochet vide se pose sur les machines et les piles ; le
  klaxon couvre toute la série de mouvements (nouveau klaxon après 15 s d'arrêt ; seuls les départs du pont comptent) ;
  « Trop haut » tient compte de l'obstacle le plus haut à proximité (la poutre passe 50 cm au-dessus des piles sans
  faute) ; Élinguer s'allume seulement crochet centré (0,35 m, comme la règle de la levée en biais) et le message
  indique de quel côté déplacer le crochet ; levée d'essai validée seulement sans balancement ; message quand la
  charge est déposée hors de la zone verte ; plus d'invitation à réélinguer la charge qu'on vient de déposer ;
  Échap sur la carte « Que va-t-il se passer ? » lance le film (au lieu de le jouer derrière la carte) ; étape 1 de
  « Plaque et charge nominale » validée seulement avec la charge admissible ; Prise en main : essai de la fin de course
  à partir de 6 m (20 s au lieu de 49 s) et en vitesse 1 pendant la montée ; inspection incomplète : un avis, puis on
  peut continuer, et les réponses sont verrouillées après la validation ; quiz : liste « À revoir » avec
  l'explication ; Conduite plus marquée « terminée » d'office en mode individuel ; la narration s'arrête à l'ouverture
  d'un quiz ou d'un exercice ; flèches ← → dans le catalogue des pièces. **Tactile** : croix de la boîte de commande
  au pouce gauche (une seule zone : glisser d'une flèche à l'autre, diagonales ; pouce glissé vers l'extérieur =
  vitesse 2), Monter et Descendre au pouce droit, ARRÊT et MARCHE à droite, Élinguer au centre seulement quand
  l'action est possible, boutons d'au moins 52 px (téléphone) et 66 px (iPad), zones sûres de l'iPhone, aucun nom de
  touche à l'écran. **Manette** : manches proportionnels (poussez peu = lent, zone morte ronde), pavé directionnel,
  message « Manette connectée / débranchée », bouton du bas (A) = bouton principal des fenêtres (Commencer,
  Reprendre…), aide de l'appareil utilisé sur la fiche de l'exercice (clavier, manette ou boîte tactile). **Chargement** :
  polices Barlow hébergées sur le site (plus de Google Fonts), logos et image d'accueil en WebP, la 3D se prépare
  juste après l'affichage de l'accueil.
  Contenu révisé (exactitude et sécurité). Vignettes : « Ne montez jamais sur la charge ou sur le
  crochet : le pont roulant ne lève pas de personnes » (aussi dans les règles d'or et le quiz) ; limiteur de charge (il ne
  sert pas à peser) ; types d'élingage (vertical, nœud coulant, panier) ; position de l'opérateur avec la boîte de commande
  (à côté de la charge, jamais dessous ni à reculons) ; inspection périodique et registre ; cadenassage avant un
  entretien, une réparation ou un déblocage ; conduite à tenir en cas de panne de courant. Termes unifiés : sectionneur
  principal, barres collectrices, câble guide, signaleur, poutres principales (pont bipoutre). Le palonnier a sa propre
  plaque de charge nominale. Calculateur d'élingage : valeur pour un levage vertical (nœud coulant plus bas). Règles d'or :
  « Centrez le crochet et faites une levée d'essai » réunies en une règle, nouvelle règle « Ne montez jamais sur la charge ».
  Quiz réécrits : questions de mise en situation, choix plausibles de longueur semblable, explication de la bonne réponse ;
  quiz de prévention « Quel geste prévient… ? » ; le quiz des signaux est intégré au quiz de l'étape Sécurité. Durées
  ajoutées au tableau du contenu ; conduite : 45 à 60 min. Tableau des commandes : noms français d'abord (loi 101).
- **0.3.0** — Style et navigation du simulateur de chariot 1.86.0. Téléphone (iPhone et Android, portrait et paysage) : barre du
  haut mince (titre de la section, « Étape n sur N », fine barre de progression, bouton du narrateur en un toucher,
  bouton ⋯), barre d'onglets en bas (Accueil, Cours, Le pont, Pratique, Plus), feuille « Parcours de formation » et
  feuille d'options (narration, texte de la narration, taille du texte, mode En classe / Individuel, réglages et aide)
  qui se ferment en les glissant vers le bas. Plus de défilement de côté : les zones de la page ne défilent plus qu'à
  la verticale. Fiches : glisser du doigt pour passer à la suivante. Commande de la narration à une seule place, en
  haut à droite ; la barre flottante du bas est retirée. Icônes au trait uniques (lecture, pause, précédente,
  suivante, coche…) au lieu des symboles ◀ ▶ ⏸ 🎥. Allure plus légère : cartes blanches, filets fins, boutons d'au
  moins 44 px, texte à 100 % sur téléphone. Ordinateur, téléviseur et iPad : menu de gauche et barre d'outils
  inchangés (libellés du menu à la taille du menu).
- **0.2.1** — Style du chariot 1.85 repris (thème allégé) : menu clair, boutons blancs à contour bleu, filets bleus
  SAE aux points d'accent au lieu des grands aplats marine. Panneau « État du pont » de nouveau visible en conduite
  (le nouveau style du chariot le cachait) ; messages placés sous le panneau Évaluation (ils cachaient ses boutons).
  Orientation revérifiée : marques « E → » et « ← O » du pont élargies (les lettres étaient coupées au bord) ; lettres
  N et S des sommiers placées au-dessus des butoirs (le butoir cachait la lettre) ; boîte de commande 3D avec ses
  inscriptions (▲ ▼, N S, O E, marche, klaxon ; E à droite de O, vu par l'opérateur) ; vue d'ensemble placée derrière
  l'opérateur, au sud (avant : du sud-ouest, le nord partait vers la gauche de l'écran). `npm run test:orientation`
  fait maintenant de vraies vérifications (échec = code 1) : clavier, manette, textes 3D et accueil compris.
- **0.2.0** — Accueil : pont roulant en 3D qui tourne (image fixe si la 3D est absente ou si le mouvement est réduit)
  et choix « Votre expérience » (4 niveaux, test de positionnement). Barre du haut comme le chariot : taille du texte
  (A−, %, A+) et texte de la narration. Vérification de l'orientation : vue **Face** = du sud, comme l'opérateur
  (avant : de l'est) ; **Côté** = de l'est ; vue de dessus et plan avec le nord en haut et l'est à droite (avant : nord
  à droite) ; lettres au sol, étiquettes des charges et des zones lisibles depuis l'opérateur (avant : à l'envers ou de
  côté) ; boutons de la boîte de commande 3D tournés vers l'opérateur ; sectionneur sur la colonne nord-ouest (il était
  au sud-ouest), face visible. Boîte de commande à l'écran en croix (N en haut, E à droite). Vues des pièces centrées
  sur la silhouette (gros plan de la boîte de commande et des marques de direction corrigés). Barre de narration
  cachée pendant les films (elle cachait les commandes). Téléphone : conduite seulement à l'horizontale. Titre de
  l'accueil sous la barre d'outils (iPad). Audit mobile (iPhone, iPad) ajouté à `npm test`.

## Sources

- RSST, art. 254.1 (formation des opérateurs de pont roulant) et art. 195 à 207 (cadenassage).
- CSA B167 (édition en vigueur), *Ponts roulants, portiques, ponts et monorails : inspection, essais, entretien et utilisation*.
- CNESST et IRSST : publications sur la sécurité des appareils de levage et l'élingage.
- CCHST : *Ponts roulants — signaux à bras* et fiches sur l'élingage.
