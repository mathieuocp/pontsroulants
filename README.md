# Utilisation sécuritaire du pont roulant

Formation interactive en 3D pour le Pavillon de l'Avenir (CSS de Kamouraska–Rivière-du-Loup).
Elle reprend la structure, le style et les principes du **simulateur de chariot élévateur**
([mathieuocp/simulateur-chariot-elevateur](https://github.com/mathieuocp/simulateur-chariot-elevateur)).

Ouvrez `index.html` dans un navigateur récent (Chrome, Edge, Firefox ou Safari). La formation exige WebGL.
Aucune installation n'est requise : la page fonctionne aussi hors ligne, depuis le disque.

> Cet outil est complémentaire. Il ne remplace pas la formation théorique et pratique exigée par
> l'article 254.1 du RSST. Validez le contenu avec la politique de l'établissement et les textes
> officiels. Le contenu a été élaboré avec l'aide de l'intelligence artificielle.

## Contenu

| Étape | Section | Contenu |
|---|---|---|
| 1 | **Sécurité** | 9 vignettes illustrées : cadre légal, charge nominale, élingage et angle des élingues, centre de gravité, balancement, zone de levage, signaux (7 signaux à bras), inspection et fin de course, cadenassage. Quiz de sécurité et quiz des signaux. |
| 2 | **Le pont roulant** | Catalogue 3D de 28 pièces (19 essentielles) : pont, chemin de roulement, chariot, palan, câble, crochet, linguet, fin de course, boîte de commande, sectionneur, plaque, accessoires de levage. Quiz « nommer la pièce ». |
| 3 | **Prévention** | 6 démonstrations : la pratique à risque, une reprise au ralenti, puis la bonne pratique. Question « Que va-t-il se passer ? » avant chaque film. Quiz de prévention. |
| 4 | **Révision** | Quiz de révision (10 questions mêlées), 10 règles d'or, liste « Suis-je prêt ? ». |
| Pratique | **Conduite** | 7 exercices notés sur 100 au simulateur, précédés d'une inspection avant utilisation (une défectuosité est parfois cachée). |

Les **Outils** (roue dentée) contiennent le choix du mode (en classe ou individuel), la narration,
le guide de l'animateur, le **calculateur d'élingage** et les commandes.

### Le simulateur

- Pont bipoutre de 5 t, portée 18 m, chemin de roulement de 42 m, crochet à 7,45 m au plus haut.
- Trois mouvements à 2 vitesses (démarrage et arrêt progressifs) : pont (nord-sud), chariot (est-ouest), levage.
- Physique du balancement (pendule 2D), levée en biais, limiteur de charge, fin de course haute,
  rupture d'élingue, chute de charge, collisions avec les obstacles, les colonnes et les personnes.
- Le simulateur note : charge au-dessus d'une personne, personne heurtée, surcharge, chute (fautes graves) ;
  levée d'essai, hauteur de transport, balancement, levée en biais, klaxon, vitesse près des obstacles,
  inversion brusque, fin de course, dépose brutale, butoirs, inspection.
- Chaque faute du bilan renvoie à la vignette de sécurité correspondante.

### Commandes

| Action | Clavier | Manette | Boîte à l'écran |
|---|---|---|---|
| Pont vers le nord ou le sud | ↑ ↓ (ou W S) | bâton gauche | N, S |
| Chariot vers l'ouest ou l'est | ← → (ou A D) | bâton gauche | O, E |
| Monter, descendre | R, F | bâton droit | ▲, ▼ |
| Vitesse 2 | Maj (maintenir) | gâchette droite (RT) | Vitesse 2 |
| Klaxon | H | A | Klaxon |
| Élinguer, retirer les élingues | Entrée | X | Élinguer |
| Arrêt d'urgence, réarmer | Espace, E | B, Affichage | ARRÊT, MARCHE |
| Caméra (opérateur, vue d'ensemble, dessus) | C | Y | 🎥 |
| Pause | Échap | Menu | ⏸ |

La caméra de l'opérateur est au sol, au sud de la charge : elle regarde vers le nord. La flèche → déplace donc
le chariot vers la droite de l'écran (l'est). Les marques N, S, E, O sont peintes sur le pont et au plancher.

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
d'accès personnel (lecture seule du contenu de `simulateur-chariot-elevateur`) et enregistrez-le dans les secrets
de ce dépôt sous le nom `CHARIOT_TOKEN`.

### Vérification à la main

```bash
npm install
npm run style:check          # le style du chariot a-t-il changé ?
npm run style:sync           # copier le nouveau style et écrire docs/synchro-style.md
node tools/sync-style.mjs --from ../simulateur-chariot-elevateur   # depuis une copie locale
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
npm i --no-save playwright && npm test     # compilation + test de l'interface (captures dans tests/captures/)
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
| `src/narrator.js`, `src/voice-text.js` | Narration (enregistrements fr-CA ou voix de l'ordinateur). |

### Narration

Les phrases dites par la voix sont listées par `tools/narration-texts.mjs`. À chaque changement de `src/` sur `main`,
le flux `.github/workflows/narration.yml` génère les enregistrements MP3 (voix fr-CA) dans `assets/voix/`.
Sans enregistrement, la voix de l'ordinateur lit le texte.

### Rédaction

Les textes suivent le français du Québec et les règles de rédaction simplifiée de la compétence
`.claude/skills/ste100-writer` : phrases courtes, impératif, une idée par phrase, la raison avant l'action.

## Sources

- RSST, art. 254.1 (formation des opérateurs de pont roulant) et art. 188.1 à 188.13 (cadenassage).
- CSA B167, *Ponts roulants, portiques, ponts et monorails : inspection, essais, entretien et utilisation*.
- CNESST et IRSST : publications sur la sécurité des appareils de levage et l'élingage.
- CCHST : *Ponts roulants — signaux à bras* et fiches sur l'élingage.
