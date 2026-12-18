# Formation pont roulant — consignes pour les agents

Formation interactive (Pavillon de l'Avenir) sur l'utilisation sécuritaire du pont roulant : vignettes de
sécurité, signaux à bras, catalogue 3D des pièces, démonstrations filmées, quiz, conduite notée au simulateur.
Site statique (ouvrir `index.html`). Elle copie la structure et le style du **simulateur de chariot élévateur**
(`mathieuocp/chariotelevateur`) : en cas de doute sur une interface, faire comme le chariot.
Le propriétaire dicte souvent ses retours à la voix (fautes de transcription possibles) : interpréter le sens.

## Structure

- `index.html` : toute la structure de la page (mêmes ID et classes que le chariot).
- `app/style-chariot.css` : **copie exacte** du style du chariot. Ne jamais la modifier à la main :
  `npm run style:sync` l'écrase. Les ajouts propres au pont vont dans `app/style.css` (chargé après).
- `app/pont-roulant.js` : paquet **généré** par `npm run build` à partir de `src/*.js` (ne jamais le modifier
  à la main, mais le valider).
- `src/data.js` (textes), `src/illustrations.js` (SVG), `src/crane.js` (modèle 3D, pièces nommées),
  `src/world.js` (atelier, charges, travailleurs), `src/sim.js` (physique), `src/rules.js` (règles notées),
  `src/exercises.js`, `src/demos.js`, `src/explore.js` (catalogue 3D), `src/main.js` (application).
- **Personnages** (demande 214) : `src/personnage.js` = copie exacte de celui du chariot (personnage commun, casque CSA Z94.1 avec visière, bandeau et serre-nuque). Ne pas le modifier ici : le changer au chariot, puis le recopier. Galerie : https://mathieuocp.github.io/chariotelevateur/partage/galerie.html
- Axes : x = pont (nord = +x), z = chariot (est = +z), y = hauteur. La caméra du pontier regarde vers le
  nord : → = est = droite de l'écran. Le plan (minimap) et la vue de dessus ont la même orientation : **nord en haut,
  est à droite**. Vue 3D des pièces : Face = du sud (comme le pontier), Côté = de l'est, Isométrique = du sud-est.
  Vue d'ensemble (conduite) : du sud, un peu à l'est, derrière le pontier.
  Tout texte 3D (lettres au sol, étiquettes) doit se lire depuis le sud. Après un changement de caméra, de modèle
  ou de commande : `npm run test:orientation` (assertions, code 1 en cas d'échec ; rapport et captures dans
  `tests/captures/orientation/` : regarder les captures `marque-*` et `piece-boite-boutons`). Tout nouveau texte 3D :
  le créer avec `textTexture` (le test le retrouve et vérifie qu'il se lit de face, non inversé).
- Illustrations de la Sécurité (comme le chariot, demandes 162 et 168) : chaque point qui se dessine a sa petite scène
  (`.th-fig[data-pt="N"]`, classes `pr-*` en fin de `app/style.css`), jouée une fois par `runIllus()` (`src/main.js`) après
  3 s d'arrêt à l'ouverture (0,8 s à un nouveau point) ; aucune boucle sans fin ; toucher l'image rejoue. Au repos, le dessin
  est complet et immobile (réglage « Figer les animations », `body.still-illus`).
- Signaux à bras (section Signaux, quiz) : images du personnage du simulateur (variante signaleur) posé dans chaque signal, `assets/signaux/*.webp`, faites par `npm run signaux` (`tools/signaux.js`, scène `tools/signaux-scene.js` réutilisable au camion-grue, poses `tools/signaux-poses.js`) ; repli sur le dessin SVG si une image manque.
- Accueil : `src/home3d.js` (pont seul en 3D, calque 7, copié dans `#home-3d`). Catalogue des pièces : cadrage
  sur la silhouette (`centerInFrame` dans `src/explore.js`, comme le chariot).
- Démos : pas fixe 1/120 s (`demoTick`) ; le retour en arrière refait la simulation depuis le début de la phase.
  Prises de vue (demande 190 du chariot) : vue cinéma par défaut ; `shots: [[t, { pos, look }], [t, null]]` d'une phase
  donne un gros plan fixe sur le point critique au moment clé (`null` = retour à la vue cinéma), en fondu de 0,9 s.
- Démarrage en deux temps (comme le chariot) : l'accueil s'affiche, puis la 3D se prépare (`step3D`). Toute fonction
  appelée par programme qui touche `app.world`, `app.sim`, `app.crane` ou `app.renderer` appelle d'abord
  `ensure3D()` ; les tests attendent `app.ready3D`.
- Règles (`src/rules.js`) : `advice: true` = conseil sans points, affiché une fois par parcours ; les situations qui
  durent passent par `episode()`. Niveau de conduite `settings.drive` (`initiation` : `sim.assist`, `TOL.extra`).
- Visite guidée de l'écran du simulateur : `src/tour.js` (6 étapes au plus, au premier exercice, revue depuis la Pause ;
  les tests posent `pont-tourSeen`). Aide-mémoire dessiné des commandes : `src/cheatsheet.js` (Réglages, Pause, Simulateur). Démonstration d'une mission
  (pilote automatique, voix) : `src/pilote.js` ; tester en appelant `app.updatePlay(1 / 60)` en boucle (le rendu sans écran est lent).
- **Démonstrations et voix** (demande 282, les quatre) : la narration se termine toujours. La suite (phase, passage, écran de fin,
  bilan) attend la fin de la phrase (`narrator.busy`, garde-fou si l'audio échoue) ; les phrases de démonstration passent par
  `narrator.sayNext()` ; seul un geste du participant (Suivant, Arrêter, Pause, changement de page) appelle `narrator.stop()`.
  La pause fige scène et voix, la reprise repart du même instant. Mission : la phrase dite s'écrit dans « À faire maintenant »
  (petit bouton Arrêter), aucune carte sur la scène. Test : `npm run test:demo-voix` (voix lente simulée, captures iPhone, iPad, 1366).
- **Prévention : plans sur chaque geste** (demande 283, les quatre) : chaque légende d'un film (version à risque : l'élément
  manqué ; bonne version : le bon geste) a son gros plan (`shots`, `el` = élément montré ; pos/look fixes ou fonctions qui suivent
  le pontier, un travailleur ou la charge : `face()`, `mains()`, `onLoad()` de `src/demos.js`) ; chaque arrêt de reprise a son
  `shot` (1 s après la phrase, sinon 0,6 s). Le pontier regarde la charge (tête), son klaxon se voit (bouton allumé, ondes).
  Mises en situation crédibles (tâche normale). Test : `npm run test:demo-plans` ; images des cartes : `node tools/cartes.js`.
- Guidage vers la destination (demandes 277 et 281, les quatre) : le plan « Objectif » de la caméra (`src/sim-camera.js`,
  `objectiveShot()`) se joue **au départ du défi seulement** (après la visite guidée si elle s'ouvre). À chaque nouvelle
  destination, la caméra ne bouge pas : `cueDest()` (`src/main.js`) affiche « Prochaine destination : … » (pictogramme
  `target`), fait pulser plus fort la cible du plan 3 s (`destCue`, `drawMap()`) et allume une fois la consigne
  (`#step-text.dest-new`, fixe avec « Figer les animations »). La flèche 3D et les chevrons au sol restent.
- Plein écran et application web (demande 284, les quatre) : `app/plein-ecran.js` = **module commun**, copie exacte dans les
  quatre (le modifier dans une formation, puis le recopier dans les quatre ; il ne lit que le document : titre, icône, variables des thèmes).
  Ordinateur, Android, iPad : API plein écran ; iPhone : le bouton plein écran (`.fs-btn`) ouvre l'aide en images « Sur l'écran
  d'accueil » (téléphone : aussi la ligne « Plein écran » de la feuille Options, `.pe-row`, ajoutée par le module) ; lancée depuis l'icône (`app.webmanifest`, `display: fullscreen`), le bouton est caché. Icônes `assets/app/`
  (`npm run icones`, `tools/icones-app.js`, rendu de l'accueil 3D). Test : `npm run test:plein-ecran` (`tests/plein-ecran.js`).
- **Édition 1.0 bêta** (demande 290 du chariot, les quatre) : historique du navigateur comme le chariot (`initHistory()`,
  `histState()`, `histSync()`, `histPop()` : section dans l'adresse `#theory`, le retour ferme la fenêtre ouverte, met la conduite
  en pause) ; lecture guidée (`settings.readFocus`, `#opt-focus`, classe `reading` sur `.sec-text`, `pt-on` sur le point lu) ;
  « Remettre les étapes en ordre » (`src/procedures.js`, source de chaque étape en commentaire ; écran `#proc`, `startProcedure()`,
  cartes `assets/cartes/proc-*.jpg` par `tools/cartes.js`) ; Quiz 3D « trouver la pièce » (`startQuiz(true)`, `touchAnswer()`) et
  remise à zéro des pièces vues (`xp-reset`, `resetSeen()`) ; durées : `duration` des défis, `DUREES` (`src/data.js`, calcul
  `node tools/durees.mjs`) affichées à l'accueil (`.nav-dur`, `#home-total`).
- Un seul emplacement de message (`toast()` remplace le message affiché). **Aucun nom de touche dans un texte
  affiché** : `toast(texte, niveau, why, ico)` dessine le bouton à presser (pictogramme `ico` de `src/cheatsheet.js`).
  Seule la voix nomme la touche, selon l'appareil (visite guidée : `tourSteps(dev)` dans `src/tour.js`).

## Style partagé avec le chariot

Guide à suivre : `docs/signature-formation.md` du dépôt du chariot (liste à cocher en 7 parties ; documents à lire avant).
- Apparences : **Nuit** par défaut, Classique et Claire (réglages, `settings.lookChosen`) ; `app/theme-clair.css` et
  `app/theme-nuit.css` sont des copies exactes du chariot. Toute modification de style se vérifie dans les trois.
- Menu escamotable en rail étroit (`#nav-fold`, `setNavRail`, choix mémorisé `navRail`).
- Conduite sur ordinateur (`layoutDesk()`, `src/main.js`, modèle du chariot) : deux colonnes de même largeur (342 px au plus,
  27 %). Gauche : « À faire maintenant » (`#hud-steps`) en haut, état du pont (`#hud-tl`) dessous, boîte de commande en bas ;
  droite : évaluation, puis le plan s'il a la place. Tableau du crochet entre les colonnes. Hauteur insuffisante : la consigne
  rapetisse et défile (la consigne en cours reste entière), la boîte défile (texte jamais réduit), puis État du pont et la boîte se
  replient d'eux-mêmes (bouton − / +) ; le panneau déplié par la personne reste ouvert, l'autre se replie. La visite guidée
  déplie le panneau qu'elle présente. Test : `tests/interface.js` (aucun panneau superposé ni hors écran).
- Menu : même largeur et même taille de texte sur toutes les pages, y compris Prévention (`body.demo.with-nav #side-nav`
  prend `--nav-scale`, comme le chariot) ; vérifié par `tests/interface.js` à 150 %.

Le chariot change souvent de style. À chaque session :

1. `npm run style:check` (code 1 si le style du chariot a changé ; `--from <dossier>` pour une copie locale).
2. Si le style a changé : `npm run style:sync`, puis lire `docs/synchro-style.md`.
3. Reprendre dans `index.html` et `src/main.js` les nouvelles classes ou structures du chariot (exemples déjà
   repris : `visited` sur les étapes vues, `#flash`, `.dp-focus` « À observer »), corriger ce qui utilise des
   classes retirées, puis vérifier les captures de `npm test`.
4. Le HUD de conduite (`#hud-tl`, `#pendant`, `#crane-dash`, `#map-panel`) a ses positions fixées dans
   `app/style.css` : le chariot déplace souvent ses propres panneaux. Le chariot cache son `#hud-tl` sur grand écran
   (1.83.4) : `app/style.css` le réaffiche, et `npm run test:interface` signale tout panneau du pont masqué.

Le flux `.github/workflows/style-chariot.yml` fait cette vérification chaque jour (publication sur `main` si les
tests réussissent, sinon branche `style-chariot/<date>` et ticket).

## Après chaque modification

1. `npm run build`.
2. `npm test` (compilation + test de l'interface + orientation + audit mobile iPhone/iPad ; Playwright : `npm i --no-save playwright`
   ou `NODE_PATH=$(npm root -g)`). Regarder les
   captures `tests/captures/*.png` des pages touchées.
3. Si une scène 3D d'une carte a changé : `node tools/cartes.js` (images `assets/cartes/`).

## Publier : une fois par série, rien d'oublié (consigne du propriétaire)

Publier **une fois à la fin de chaque série** (la demande du propriétaire terminée), pas après chaque petite
correction. Utiliser `/publier` (`.claude/skills/publier/SKILL.md`) : version (`npm run version:bump`), tests,
commit, push, pull request vers `main`, fusion, puis vérification du déploiement GitHub Pages. Le site n'est à
jour qu'après la fusion.

- Garde-fou : le crochet « Stop » (`.claude/settings.json` → `tools/a-publier.sh`) bloque une fois la fin du tour
  s'il reste des fichiers non validés ou des commits absents de `origin/main`.
- Une série qui reste ouverte (le propriétaire doit répondre) : noter la demande « prête, pas en ligne » dans
  `messagerie/demandes.md` et le dire au propriétaire. Une demande « prête » est publiée avec la série suivante.

**Homogénéité des quatre formations** (demandes 198 et 199 du chariot) : regrouper les petites corrections et publier une seule fois par série. À la fin de chaque série, faire le tour des demandes marquées « les quatre » ou « toutes » dans le registre du chariot (mathieuocp/chariotelevateur, messagerie/demandes.md ; copie locale /home/user/chariotelevateur) et appliquer ici celles qui ne le sont pas encore.

## Textes (guide de la signature, partie F)

`npm run textes` écrit `docs/textes-formation.md` (tous les textes, règles d'écriture en tête, mots à surveiller).
Relancer après tout changement de texte. Fiches : `t` = clé (illustrations, quiz, règles d'or), `h` = titre affiché
(le bon geste). Films : `title` = le bon geste, `risk` = le risque (« Risque : … »). Règles notées : `label` = le bon geste, à l'impératif (« Contournez les personnes »).

## Narration

Enregistrements MP3 dans `assets/voix/`, générés par `narration.yml` après chaque fusion dans `main`.
`tools/narration-texts.mjs` doit lister toutes les phrases passées à `speakPage()` et `narrator.say()`.
`forVoice` ne lit pas les références entre parenthèses (RSST, CSA…).
La voix est synthétique : le texte narré est en **français correct, registre écrit courant**, sans langage
parlé (pas d'interjections, d'expressions familières ni de tournures de conversation). Ton chaleureux par
le choix des mots, sobre à l'oral (« Bonne réponse. », « Félicitations. »).

## Compétences communes aux quatre formations (compte claude.ai)

Les règles d'écriture et de création communes au chariot élévateur, au pont roulant, au chargeur sur roues
et au camion-grue sont dans un seul module, `redaction-formation-fr`, enregistré dans les compétences du
compte claude.ai (une seule source, mise à jour une fois pour les quatre dépôts) :
- **`/redaction-formation-fr`** : à appeler pour tout texte de formation (fiche, narration, quiz, bilan,
  consigne, légende, accueil), qu'on le crée ou qu'on le révise ;
- **`/formation-ecran`** (du même module) : pour concevoir ou mettre en page une section, une démonstration,
  un modèle 3D ou une nouvelle formation.

Ce dépôt garde seulement ce qui lui est propre : la terminologie de la machine (`/ste100-writer`,
`references/francais-quebec.md`), `/publier`, `docs/qualite/suivi.md` et `tools/qualite/extraire.mjs`.
En cas de différence, ce CLAUDE.md l'emporte.

## Ton et rédaction (français du Québec)

Terminologie de la machine : `/ste100-writer` (`.claude/skills/ste100-writer/`, `references/francais-quebec.md`).
- **Priorité : la qualité des textes, égale dans les quatre formations** (demande 200). Le propriétaire est satisfait du ton actuel : on le garde, sans changer le vocabulaire pour rien. Le but : un texte facile à comprendre, qui a du sens, cohérent avec les images et la narration, et branché sur le marché du travail. L'**intention** est bienveillante, pas le ton : les consignes restent directes. La conversation « Qualité rédactionnelle » veille à cette qualité dans les quatre formations. On ne passe plus par Copilot ni par les fichiers Excel de textes.
- **Ton de la CNESST, adressé au participant** (demande 157 du chariot) : le ton des guides de la CNESST (`docs/sources/`), neutre, factuel,
  précis, mais avec « vous » et l'impératif (« Vérifiez l'angle… »), jamais l'infinitif. **Chaque consigne est suivie de sa raison
  technique** : « Gardez l'élingue loin des coins vifs. Un coin vif coupe les fibres. » Le risque se nomme avec le mot exact
  (renversement, coincement, rupture, chute de la charge, électrisation), comme un fait, sans dramatiser ; pas de « mort », « décès »,
  « accident mortel », ni de récit à sensation.
- **Formulation positive d'abord** (demandes 96, 157) : dire quoi faire. « Ne… jamais » est permis pour une **interdiction
  absolue** (« Ne passez jamais sous une charge suspendue. »), comme dans les guides de la CNESST ; pas de double négation.
  Une phrase peut réunir la cause et l'effet (jusqu'à 20 mots pour une consigne, 25 pour une description).
- **Intention bienveillante, ton neutre** (demande 200, comme les trois autres formations) : respectueux,
  au vouvoiement, **jamais familier**, jamais autoritaire ni accusateur. Les consignes restent directes, à
  l'impératif, avec leur raison (« Klaxonnez avant de déplacer le pont : les personnes proches sont prévenues. »).
- Après une erreur : expliquer calmement, puis montrer le bon geste. Après une réussite : « Bonne réponse. »
  et la raison, sans exclamation. Fin de section : dire ce que le participant sait faire.
- Le ton ne change jamais une donnée de sécurité ni ne rend un danger moins clair.
- **Chaque fait vient d'une source consultée** (demande 187 du chariot, les quatre formations) : une exigence, une valeur, une fréquence ou un article se vérifie dans docs/sources/ (titre et page) ou dans le texte officiel. Sans source, on ne l'écrit pas comme une exigence : on dit qui décide (l'employeur, le fabricant) ou on le retire. Les textes suivent aussi les consignes du formateur, transmises par le propriétaire.
  Détails et exemples : `.claude/skills/ste100-writer/references/francais-quebec.md`.
- Le **pourquoi**, puis l'**action**. Mots clés en gras (`**…**`) dans les vignettes.
- **Personnes : « formateur » et « participant »**, partout (textes, voix, commentaires, consignes). Jamais
  « apprenant », « élève », « étudiant », « instructeur » ni « enseignant » (l'identifiant interne `enseignant`
  du niveau reste, pour garder les choix déjà enregistrés).
- **Touches : seulement dans la voix.** Un texte affiché ne nomme pas de touche : il montre le dessin du bouton.
  Permis à l'écran : les tableaux et les dessins des commandes (aide-mémoire, Réglages) et les infobulles.
- **Loi 101** : noms de touches en français (Maj, Échap, Entrée, Espace) ; manette : nom français, puis le
  marquage entre parenthèses.
- **Termes** : un terme pour une chose ; la liste du pont roulant est en tête de `src/data.js` et dans le guide
  (`francais-quebec.md`). « Chariot » = le chariot porte-palan.
- Références réglementaires : RSST art. 254.1 (formation), 195 à 207 (cadenassage, D18), 254 (pont roulant : norme ACNOR B167-1964, citée par le RSST), CSA B167.

## Contraintes de l'environnement cloud

- GitHub : seulement `gh api` (REST). Pas de `gh pr`, pas de GraphQL.
- Si un heredoc est bloqué par le vérificateur, écrire le script dans un fichier (outil Write) puis l'exécuter.

## Taille du texte (A− / A+) : le menu ne grossit pas avec le contenu (consigne du propriétaire)

Les boutons A− / A+ agrandissent le **contenu** des pages, pas le menu de gauche.

- **Menu de gauche, deux paliers seulement** : taille normale (100 %) jusqu'au palier suivant inclus (115 %) ;
  plus petit seulement si l'écran l'exige (taille automatique sous 100 %). À 130 % et à 150 %, le menu a
  **une seule et même taille**, un peu plus grande (115 %). Il ne suit jamais le pourcentage au-delà.
- **Le contenu grossit à chaque palier** (titres, paragraphes, fiches, cartes, images).
- **Le texte du contenu n'est jamais plus petit que celui du menu.** Une page qui se réduit pour tenir dans
  l'écran (accueil, fiches) s'arrête à la taille du menu ; s'il manque de place, la page défile.
- Vérifier à 100 % et à 150 %, sur un grand écran (1920 × 1080) et un petit portable (1366 × 768) :
  mesurer la taille réelle du texte (taille de police × zoom) du menu et des pages.
- Style du menu : simple, carré, clair, sans effet à la mode (le formateur le veut ainsi).
- Ici : `applyLook()` (`src/main.js`) fixe `--ui-scale` (contenu) et `--nav-scale` (menu, `NAV_BIG` = 1,15) ;
  `#side-nav` prend `--ui-scale: var(--nav-scale)` (`app/style.css`) ; `navTextPx()` et `slideZMin()` donnent le plancher
  de `fitHome()` et de l'ajustement des fiches.

## Images d'abord (consigne du propriétaire, prioritaire)

Une image claire vaut mille mots, et c'est un langage universel. Les participants ne lisent pas tous bien
le français ; certains ont des difficultés en lecture. La formation est utilisée dans une école : elle
enseigne (enseignement explicite), ce n'est pas un simple mode d'emploi.

- **L'image remplace le texte** partout où elle peut le faire : interface, fiches, consignes, commandes,
  bilans. Le texte reste pour ce qui ne se dessine pas (articles de loi, normes, définitions).
- **Une image qui démontre** quelque chose : la situation, le geste, la pièce, le bon et le mauvais
  exemple. Jamais un logo générique ni une icône décorative.
- **Commandes** : montrer le dessin de la commande (manette, clavier, pupitre) avec la fonction dessinée
  sur chaque bouton. Pas de noms de touches dans une phrase.
- **À l'écran, seulement l'essentiel** : pas de remplissage, pas de mots superflus (« Aide du
  simulateur », « Voici… »), pas de notes de programmeur ni de reprise des consignes du propriétaire.
  Le titre d'une fiche = le titre de ce qu'elle montre.
- Avant de publier, relire chaque texte affiché : peut-il devenir une image ? peut-il perdre la moitié
  de ses mots ?

## Corrections de texte des formateurs (demande 274, les quatre formations)

`app/correcteur.js` : **copie exacte** du module du chariot (le modifier au chariot, puis le recopier dans les quatre). Réglages › Avancé
(camion : Réglages) › « Corriger les textes » : le formateur touche un texte, le corrige, puis exporte un fichier
`corrections-<dépôt>-<version>-<date>.md` (formation, version, endroit, Avant, Après ; mêmes données en JSON à la fin).
Pour appliquer un fichier reçu : chercher chaque texte « Avant » dans `src/` (ou `index.html`) ; s'il a changé depuis la version
indiquée, ajuster la correction au texte actuel (garder l'intention du formateur) ; respecter les règles de rédaction ; puis
`npm run build`, tests, textes et narration, et publier. Signaler au propriétaire toute correction non appliquée et pourquoi.
