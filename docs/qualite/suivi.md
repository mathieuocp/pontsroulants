# Suivi de la qualité des textes — formation pont roulant

**Pour reprendre : lire ce fichier, puis le lot marqué ▶.** Lire avant : `CLAUDE.md`, `docs/qualite/processus.md`,
`docs/qualite/grille.md`. Ne pas refaire un lot coché.

Branche : `claude/qualite-textes`. Demande 152 du propriétaire (12 décembre 2026).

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
| 1 | Accueil, présentation des sections, révision | `data.js` : `WELCOME_VOICE`, `STEPS` (lead, voice), `LEVELS`, `QUIZ_INVITE`, `GOLDEN_RULES`, `READY`, `NEXT_PATH` ; `index.html` : accueil, révision, guide de séance, narration | ▶ en cours |
| 2 | Section 1 : fiches de sécurité et signaux | `data.js` : `THEORY` (d, p, img), `SIGNALS` ; `main.js` : calculateur d'élingage | à faire |
| 3 | Section 2 : pièces du pont roulant | `data.js` : `PARTS` (d, r) ; `explore.js` : `EXPLORE_INTRO`, consignes du catalogue | à faire |
| 4 | Quiz | `data.js` : `QUIZ` (q, a, e) | à faire |
| 5 | Section 3 : prévention (films) | `demos.js` : `DEMOS` (summary, predict, focus, quiz, lesson, caps) | à faire |
| 6 | Simulateur : exercices, inspection, règles notées | `exercises.js` : `EXERCISES` ; `data.js` : `INSPECTION` ; `rules.js` : `RULES.why`, avertissements | à faire |
| 7 | Simulateur : visite guidée, démonstration d'une mission, messages | `tour.js`, `pilote.js`, `main.js` (toast, bilan, accueil des exercices), `index.html` (aide-mémoire, inspection) | à faire |

États : `à faire` → `▶ en cours` → `réécrit` → `critiqué (note)` → `corrigé` → `validé`.

## Notes

| Tour | Date | Textes | Phrases | Moyenne (mots) | A1 | A2 | A3 | A4 | A5 | **A /40** | B1 | B2 | B3 | B4 | B5 | B6 | B /60 | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Départ | 2026-12-12 | 679 | 983 | 8,7 | 7,2 | 7,6 | 5,1 | 7,1 | 6,5 | **33,4** | | | | | | | | |

## Décisions

- Extracteur : seuil de 3 mots pour écarter les libellés ; tableaux des commandes de `index.html` écartés (listes de libellés).

## Points ouverts pour le propriétaire

- (aucun pour l'instant)
