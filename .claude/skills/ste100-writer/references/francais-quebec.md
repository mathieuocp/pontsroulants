# Application à la formation (français du Québec)

Les textes de ce projet sont en français. ASD-STE100 est défini pour l'anglais : on applique ici ses
**règles d'écriture** (rules.md, checklist.md) au français. Le dictionnaire et `word-choices.md` sont
anglais ; ils servent seulement d'indication sur l'esprit (mot simple et concret, un seul sens).

## Règles STE transposées au français

- **Phrases courtes.** Consigne (procédure) : 20 mots au plus. Description : 25 mots au plus.
- **Une consigne par phrase**, à l'impératif, verbe en tête : « Abaissez les fourches au sol. »
- **Voix active.** Passif seulement dans une description, quand l'agent est inconnu.
- **Un terme pour une chose, dans tout le cours.** Pas de synonymes. Termes retenus pour le pont roulant
  (liste complète en tête de `src/data.js`) : *pont roulant* (pas « grue », « palan » pour l'appareil entier),
  *opérateur*, *poutre*, *sommier*, *chemin de roulement*, *chariot* (toujours le chariot porte-palan, qui roule
  sur la poutre ; jamais un chariot élévateur), *palan*, *tambour*, *câble de levage*, *bloc-crochet*, *crochet*,
  *linguet*, *élingue*, *élingueur*, *manille*, *palonnier*, *câble guide*, *boîte de commande*,
  *arrêt d'urgence*, *sectionneur principal*, *fin de course*, *charge nominale*, *plaque de charge nominale*,
  *levée d'essai*, *balancement*, *signaleur*, *zone de levage*, *charge*.
- **Les personnes** : *formateur* et *participant*. Jamais « apprenant », « élève », « étudiant »,
  « instructeur » ni « enseignant » dans un texte, un commentaire ou une consigne.
- **Un mot, un sens.** Exemple : « charge » = l'objet levé, jamais l'action de charger ; « chariot » = le chariot porte-palan.
- **Mots simples et concrets** : *faire*, *vérifier*, *utiliser*, *arrêter*, *commencer*, *avant*,
  *après*, *si*, *environ* ; éviter *effectuer*, *procéder à*, *s'assurer de bien*, *afin de*,
  *préalablement*, *subséquemment*, *dans l'éventualité où*.
- **Pas de participe présent ni de gérondif** comme nom ou adjectif quand une proposition est
  possible : « Avant de démarrer, vérifiez… » plutôt que « En démarrant… ».
- **Groupes de noms courts** : trois noms au plus ; sinon, des prépositions.
- **Condition avant l'action** : « Si la charge balance, arrêtez le pont. »
- **Mise en garde avant la consigne** qu'elle concerne, commencée par une condition ou un ordre, avec
  la conséquence si elle n'est pas évidente. Danger pour une personne : *Avertissement*. Risque de
  dommage : *Attention*.
- **Ponctuation** : pas de barre oblique (sauf « et/ou »), pas de tiret long (—). Pas de parenthèses
  pour ajouter une seconde idée : écrire une autre phrase.
- **Paragraphe descriptif** : six phrases au plus, un seul sujet, la phrase-sujet en premier. Plus de
  trois éléments liés : une liste ou un tableau.
- **Ne pas retrancher les articles ni les mots utiles** pour raccourcir.
- **Chiffres en chiffres** pour les quantités et les mesures : « 3 m », « 5 000 kg », « 6° ».
- **Ne jamais modifier une valeur technique, une référence réglementaire ni une donnée de sécurité**
  pour obéir à une règle. En cas de conflit, garder l'exactitude et le signaler.

## Contraintes propres au cours (toujours en vigueur)

- **Ton** : bienveillant, encourageant et respectueux, comme un formateur professionnel qui accompagne
  le participant. **Vouvoiement** toujours. **Jamais familier** : pas d'expressions populaires ni de
  complicité forcée (« bien joué », « allez », « on y va », « super »).
  Les phrases restent courtes et claires, mais elles invitent plutôt que d'ordonner. Orienté
  prévention (*prévention*, *bonne pratique*, *pratique à risque*, plutôt que *accident*, *faute*).
  - **Consignes** : donner la raison d'abord, puis l'action, avec un verbe d'invitation quand la
    sécurité le permet (« Pensez à klaxonner : les personnes proches sont prévenues. »). Les gestes
    qui protègent une vie restent à l'impératif simple, sans dureté (« Arrêtez le pont : une
    personne est sous la charge. »). Jamais de ton de reproche ni de menace.
  - **Après une erreur** (quiz, exercice, bilan) : reconnaître l'effort, expliquer calmement, puis
    montrer le bon geste (« Ce n'est pas la bonne réponse. Ce geste est plus sûr pour cette raison. »). Le mot
    *erreur* est permis ; *faute* est évité devant le participant.
  - **Après une réussite** : féliciter en une phrase courte, sincère et correcte (« Bonne réponse. »,
    « Félicitations : vous avez repéré le risque. »). À la fin d'une section : souligner ce que
    le participant sait faire maintenant.
  - **Accueil et transitions** : un mot d'accueil simple est permis (« Bienvenue »,
    « Passez à la section suivante lorsque vous êtes prêt. »). Pas de ton d'animateur exagéré : pas de blagues, pas de points
    d'exclamation en série.
  - **Narration (voix synthétique)** : français **correct et soigné**, registre écrit courant. Pas de
    langage parlé : pas d'interjections (« ah », « hein », « bon »), pas d'expressions familières, pas de
    contractions orales, pas de phrases qui imitent la conversation. La voix ne doit pas jouer
    l'humain. Le ton chaleureux passe par le choix des mots (« Pensez à… », « Vous savez maintenant… »),
    jamais par l'oralité. Les exclamations et les félicitations enthousiastes restent à l'écran
    (écrit) ; la voix dit une version sobre (« Bonne réponse. »).
  - **Mises en garde** : la gravité du risque reste claire et factuelle. La chaleur du ton ne doit
    jamais atténuer un danger ni changer une donnée de sécurité.
- **Le pourquoi, puis l'action** : une phrase descriptive (la cause), puis la consigne.
- **Français du Québec** : *quart de travail*, *klaxon*, *atelier*, *courriel*.
  Typographie française : « » avec espaces, espace avant « : » et « ; », espace insécable dans
  « 1 200 kg », virgule décimale.
- **Touches : seulement dans la voix.** Un texte affiché ne nomme jamais une touche ni un bouton de
  manette : l'écran montre le dessin du bouton (pictogramme, boîte de commande, aide-mémoire). La voix peut
  nommer la touche, selon l'appareil (« Monter, touche R »). Exceptions : les tableaux et les dessins des
  commandes (aide-mémoire, Réglages) et les infobulles.
- **Loi 101** : noms de touches et de commandes en français (Maj, Échap, Entrée ; manche, gâchette,
  bouton du bas). Le marquage imprimé (A, B, RT…) seulement entre parenthèses, après.
- **Mots clés en gras** (`**…**`) dans les fiches de sécurité : deux ou trois par paragraphe.
- **Narration** : la voix lit les mêmes phrases. Écrire pour l'oreille sans tournure orale ; références
  légales entre parenthèses (la voix ne les lit pas). Toute correction de prononciation va dans
  `forVoice` (`src/voice-text.js`). Changer un texte crée un nouvel enregistrement à la fusion.
- **Libellés d'interface** (boutons, étiquettes, titres de l'affichage de conduite) : courts, sans
  phrase ; leur longueur ne doit pas augmenter.

## Exemples

| Texte initial | Texte STE (français) |
| --- | --- |
| « Vous allez observer des situations réelles, rejouées. » | « Chaque film reconstitue une situation de travail réelle. » |
| « Avant de procéder au levage, assurez-vous de bien centrer le crochet. » | « Centrez le crochet au-dessus de la charge. Ensuite, faites la levée d'essai. » |
| « Une charge levée de biais, combinée à un départ rapide, peut entraîner un balancement dangereux. » | « Un crochet décentré fait balancer la charge au décollage. Centrez le crochet avant de lever. » |
| « Réponse incorrecte. Klaxonnez avant de déplacer le pont. » | « Ce n'est pas la bonne réponse. Le klaxon prévient les personnes autour : pensez à klaxonner avant de déplacer le pont. » |
| « Section terminée. » | « Félicitations, vous avez terminé la section Sécurité. Vous savez maintenant repérer les risques de levage. » |

## Où sont les textes

`src/data.js` (sections, fiches, signaux, pièces, quiz, règles d'or, inspection), `src/demos.js` (films),
`src/exercises.js` (exercices), `src/rules.js` (règles notées), `src/tour.js` (visite guidée, dite par la voix),
`src/pilote.js` (démonstration d'une mission, dite par la voix), chaînes affichées de `src/main.js`, contenu
visible de `index.html`. `npm run textes` les rassemble dans `docs/textes-formation.md`.
