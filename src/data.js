// Contenu de la formation : étapes, fiches de sécurité, pièces, questionnaires, règles d'or,
// signaux, inspection avant utilisation et règles surveillées en conduite.
// Rédaction : français du Québec, règles STE (voir .claude/skills/ste100-writer).
// Termes retenus (un terme pour une chose) : pont roulant, opérateur, poutre, sommier, chemin de
// roulement, chariot (le chariot porte-palan), palan, tambour, câble de levage, bloc-crochet, crochet,
// linguet, élingue, manille, palonnier, câble guide, boîte de commande, arrêt d'urgence, sectionneur
// principal, fin de course, charge nominale, plaque de charge nominale, signaleur, zone de levage.

export const COURSE_TITLE = 'Utilisation sécuritaire du pont roulant';

// ------------------------------------------------------------------ Étapes de la formation
export const STEPS = [
  { tab: 'home', n: 0, title: 'Accueil', icon: 'accueil', goal: 'Situer la formation', lead: '' },
  { tab: 'theory', n: 1, title: 'Sécurité', icon: 'securite', goal: 'Reconnaître les risques',
    lead: 'Objectif : reconnaître les situations à risque du levage et appliquer les règles de prévention.',
    voice: "Étape 1 : la sécurité. Objectif : reconnaître les situations à risque du levage, et appliquer les règles de prévention. Chaque vignette présente un risque, avec une image. Regardez l'image : elle montre ce qui se passe." },
  { tab: 'discover', n: 2, title: 'Le pont roulant', icon: 'pont', goal: 'Connaître ses pièces',
    lead: 'Objectif : nommer les pièces essentielles du pont roulant et savoir à quoi elles servent.',
    voice: "Étape 2 : le pont roulant. Objectif : nommer les pièces du pont roulant, et savoir à quoi elles servent. Choisissez une pièce dans la liste : elle s'allume sur le pont. Pour chaque pièce marquée d'une étoile, retenez son rôle et la règle de sécurité qui va avec." },
  { tab: 'demo', n: 3, title: 'Prévention', icon: 'demos', goal: 'Retenir les bons gestes',
    lead: 'Objectif : reconnaître une situation à risque dans des scènes réelles et retenir le geste sécuritaire.',
    voice: "Étape 3 : la prévention. Chaque film reconstitue une situation de travail réelle. Le film montre d'abord la pratique à risque, puis la même scène au ralenti, puis la bonne pratique. Avant chaque film, demandez-vous : quel est le risque ?" },
  { tab: 'synth', n: 4, title: 'Révision', icon: 'synthese', goal: 'Réviser et se préparer',
    lead: "Objectif : réviser toute la matière et retenir les règles d'or avant la pratique. Seuil de réussite : 80 %.",
    voice: "Étape 4 : la révision. Faites le quiz de révision. Ensuite, relisez les dix règles d'or. Vérifiez si vous êtes prêt, et voyez la suite : la pratique sur un vrai pont roulant, avec votre instructeur." },
  { tab: 'ex', n: 5, title: 'Conduite', icon: 'conduite', practice: true, goal: 'Appliquer les règles',
    lead: "Objectif : manœuvrer le pont roulant selon les règles, de l'inspection à la dépose de la charge.",
    voice: "La conduite. Chaque exercice commence par l'inspection avant utilisation. Pendant l'exercice, le simulateur surveille les règles de sécurité. Un bilan s'affiche à la fin." },
];
// ------------------------------------------------------------------ Niveaux d'expérience (accueil)
// Même contenu pour tous ; le niveau change le chemin (ordre, déverrouillage, quiz d'abord).
export const LEVELS = [
  { id: 'decouvre', t: 'Je découvre', d: "Je n'ai jamais utilisé de pont roulant.",
    path: "Faites les étapes dans l'ordre. Chaque étape s'ouvre quand la précédente est terminée.",
    start: "Commencer l'étape 1" },
  { id: 'connais', t: 'Je connais déjà', d: "J'ai déjà utilisé un pont roulant.",
    path: "Chaque étape commence par son quiz. Si vous réussissez le quiz (80 %), l'étape est terminée. Sinon, lisez l'étape, puis refaites le quiz.",
    start: "Faire le quiz de l'étape 1" },
  { id: 'experimente', t: 'Je suis expérimenté', d: "J'utilise un pont roulant depuis plusieurs années.",
    path: "Faites d'abord le test de positionnement sur toute la matière (15 questions). Si vous le réussissez (80 %), toutes les étapes et la conduite s'ouvrent.",
    start: 'Faire le test de positionnement' },
  { id: 'enseignant', t: 'Je suis enseignant', d: "J'anime la formation en classe.",
    path: "Toutes les étapes sont ouvertes. Les outils de l'animateur sont dans le menu ⚙.",
    start: "Ouvrir l'étape 1" },
];
export const levelOf = (id) => LEVELS.find((l) => l.id === id) || null;

export const THEORY_STEPS = 4;
export const stepOf = (tab) => STEPS.find((s) => s.tab === tab);

export const WELCOME_VOICE = "Bienvenue dans la formation sur l'utilisation sécuritaire du pont roulant. Une charge suspendue est une énergie en attente : si elle tombe ou si elle balance, elle blesse. La formation présente les règles de sécurité, les pièces du pont roulant, des situations réelles reconstituées et une révision. Ensuite, le simulateur permet de pratiquer sans danger.";

// ------------------------------------------------------------------ Étape 1 : fiches de sécurité
// t : titre ; w : mot de la vignette ; d : le risque ; p : les règles ; img : légende de l'image.
export const THEORY = [
  {
    t: 'Cadre légal (Québec)', w: 'Loi',
    d: "Si vous n'êtes pas formé, vous ne voyez pas les **dangers**. C'est pourquoi la loi vous oblige à suivre une **formation** avant d'utiliser un pont roulant.",
    p: [
      "Un instructeur doit vous former **en classe et sur le pont** (RSST, art. 254.1).",
      "Vous apprenez à **vérifier le pont** et les élingues, et à suivre les **règles de sécurité**.",
      "La norme **CSA B167** donne les règles pour construire, vérifier, réparer et utiliser un pont roulant.",
      "Votre employeur a aussi ses **propres règles** : où lever, qui fait les signaux, quelles élingues utiliser. Suivez-les.",
    ],
    img: "Trois exigences : être formé, vérifier le pont à chaque quart, suivre la norme CSA B167.",
  },
  {
    t: 'Charge nominale', w: 'Capacité',
    d: "Une charge trop lourde peut **casser le câble** ou une élingue. La charge tombe d'un coup.",
    p: [
      "La **charge nominale** est le poids maximal que le pont peut lever. Elle est écrite sur la **plaque** de la poutre. Ne la dépassez jamais.",
      "Additionnez le poids de la charge **et** le poids des élingues, des manilles et du palonnier.",
      "Chaque élingue a une **étiquette** avec son poids maximal. Pas d'étiquette ou étiquette illisible : n'utilisez pas l'élingue.",
      "Vous ne connaissez pas le poids ? **Ne levez pas.** Cherchez le poids sur le bon de livraison ou sur la pièce.",
    ],
    img: "Pont de 5 t : 4,2 t + 0,1 t d'accessoires, c'est permis. 6 t, c'est trop lourd.",
  },
  {
    t: 'Élingage et angle des élingues', w: 'Élingage',
    d: "Plus les élingues sont **à plat**, plus elles forcent. À 30°, chaque élingue porte **tout le poids** de la charge.",
    p: [
      "Gardez les élingues **bien droites** : au moins **60°** avec le dessus de la charge. Sous **30°**, ne levez pas.",
      "À 60°, chaque élingue force un peu plus (× **1,15**). À 45°, × **1,41**. À 30°, × **2**.",
      "Mettez des **protections** sur les coins coupants de la charge.",
      "Ne faites **jamais de nœud** dans une élingue. Ne la réparez pas vous-même.",
    ],
    img: "Même charge, 2 élingues. Plus les élingues sont à plat, plus elles forcent.",
  },
  {
    t: 'Centre de gravité et crochet', w: 'Équilibre',
    d: "Si le crochet n'est pas **juste au-dessus du centre** de la charge, la charge **penche** quand elle quitte le sol. Elle peut glisser des élingues.",
    p: [
      "Placez le **crochet juste au-dessus du centre** de la charge.",
      "Montez la charge de **10 cm** seulement, puis arrêtez. Vérifiez qu'elle reste droite et que les élingues tiennent.",
      "Ne tirez **jamais** une charge de côté. Ne la traînez pas sur le plancher.",
      "Accrochez l'élingue **au fond du crochet**, pas sur la pointe. Le **linguet** (la petite barrière) doit être fermé.",
    ],
    img: "Crochet au-dessus du centre (point jaune) : la charge reste droite. Crochet à côté : la charge penche.",
  },
  {
    t: 'Balancement de la charge', w: 'Balancement',
    d: "Si vous partez ou arrêtez **trop vite**, la charge **se balance**. Elle peut frapper une personne ou un objet.",
    p: [
      "Partez et arrêtez **doucement**. Allez **lentement** près des obstacles et pour déposer la charge.",
      "Pour arrêter le balancement, faites un **petit mouvement** dans le **même sens** que la charge.",
      "Pour une charge longue, l'élingueur la guide avec une **corde**, de loin. Ne guidez jamais une charge avec vos mains.",
      "Attendez que le pont soit **arrêté** avant de changer de direction.",
    ],
    img: "Le chariot part d'un coup : la charge reste en arrière, puis elle se balance.",
  },
  {
    t: 'Zone de levage et personnes', w: 'Personnes',
    d: "Une charge suspendue peut **tomber** à tout moment. Si quelqu'un est dessous, il peut **mourir**.",
    p: [
      "Ne passez **jamais une charge au-dessus d'une personne**. Faites le tour.",
      "Mettez des **cônes ou un ruban** autour de la zone. Personne ne passe sous la charge.",
      "**Klaxonnez** avant de déplacer le pont près des travailleurs.",
      "Transportez la charge **le plus bas possible**, juste assez haut pour passer au-dessus des obstacles.",
      "Ne laissez **jamais** une charge suspendue sans surveillance.",
    ],
    img: "La charge (pointillé) fait le tour du poste de travail. Personne n'est sous la charge.",
  },
  {
    t: 'Communication et signaux', w: 'Signaux',
    d: "Si vous comprenez mal un signal, vous faites le **mauvais mouvement**. La charge peut frapper l'élingueur.",
    p: [
      "Si vous ne voyez pas bien la charge, **une personne désignée** vous guide avec des signes.",
      "Utilisez les **signaux à bras officiels**. Une seule personne donne les signaux.",
      "**Tout le monde** peut donner le signal d'**arrêt d'urgence**. Arrêtez tout de suite.",
      "Un signal n'est **pas clair** ? Arrêtez et demandez de le refaire.",
    ],
    img: "Les signaux à bras : monter, descendre, déplacer le pont, déplacer le chariot, arrêt, arrêt d'urgence.",
  },
  {
    t: 'Inspection et fin de course', w: 'Inspection',
    d: "Un câble usé, un crochet ouvert ou un frein faible **cassent sans avertir**.",
    p: [
      "**Vérifiez** le pont et les élingues **au début de chaque quart**.",
      "Essayez à vide et lentement : l'**arrêt d'urgence**, le **frein**, le **klaxon** et la **fin de course haute**.",
      "La **fin de course haute** arrête le crochet avant qu'il frappe le haut du pont. C'est une sécurité : ne vous en servez pas pour arrêter.",
      "Un problème ? **N'utilisez pas** le pont. Mettez une étiquette et avertissez votre superviseur.",
    ],
    img: "À vérifier : câble, crochet et linguet, élingues, boîte de commande, arrêt d'urgence, fin de course.",
  },
  {
    t: "Énergie et cadenassage", w: 'Énergie',
    d: "Pendant une réparation, si le pont **démarre**, il peut écraser le mécanicien. Les **rails électriques** du pont sont sous tension.",
    p: [
      "Avant une réparation, on doit **cadenasser** le pont (RSST, art. 188.1 à 188.13).",
      "Coupez le courant avec l'**interrupteur principal** et mettez votre **cadenas personnel**.",
      "Ne montez jamais sur le pont sans permission. Restez **loin des rails électriques**.",
      "À la fin du quart, **déposez la charge**, montez le crochet plus haut que les têtes et coupez le courant.",
    ],
    img: "Interrupteur principal coupé et cadenassé : le pont ne peut pas démarrer pendant la réparation.",
  },
];

// ------------------------------------------------------------------ Signaux à bras normalisés
export const SIGNALS = [
  { id: 'monter', t: 'Monter', d: "L'avant-bras est vertical, l'index pointe vers le haut. La main fait de petits cercles." },
  { id: 'descendre', t: 'Descendre', d: "Le bras est tendu vers le bas, l'index pointe vers le sol. La main fait de petits cercles." },
  { id: 'pont', t: 'Déplacer le pont', d: "Le bras est tendu vers l'avant, la main ouverte et un peu levée. La main pousse dans le sens du déplacement." },
  { id: 'chariot', t: 'Déplacer le chariot', d: "La paume est vers le haut, les doigts sont fermés. Le pouce indique le sens du déplacement." },
  { id: 'arret', t: 'Arrêt', d: "Le bras est tendu, la paume vers le bas. Le bras bouge de gauche à droite." },
  { id: 'urgence', t: "Arrêt d'urgence", d: "Les 2 bras sont tendus, les paumes vers le bas. Les bras bougent vite de gauche à droite." },
  { id: 'lentement', t: 'Lentement', d: "Une main donne le signal du mouvement. L'autre main reste immobile devant la première." },
];

// ------------------------------------------------------------------ Étape 2 : pièces du pont roulant
// id : nom de l'objet 3D (src/crane.js) ; g : groupe ; s : pièce essentielle (★) ;
// d : à quoi elle sert ; r : règle de sécurité ; view : angle de caméra.
export const PART_GROUPS = ['Vue d\'ensemble', 'Structure', 'Chariot et palan', 'Commandes et sécurité', 'Accessoires de levage'];
export const PARTS = [
  { id: 'pont', g: 0, s: true, n: 'Pont roulant (vue d\'ensemble)', d: "Le pont roulant lève et déplace des charges dans un bâtiment. Il se déplace sur 2 rails fixés en hauteur. Il fait 3 mouvements : le pont, le chariot et le levage.", r: "Le pont roulant couvre toute la zone de travail : la charge peut passer au-dessus de n'importe quel poste. Planifiez le trajet avant de lever." },
  { id: 'chemin', g: 0, s: false, n: 'Chemin de roulement', d: "Les 2 poutres fixées aux colonnes du bâtiment portent les rails. Le pont roule sur ces rails, sur toute la longueur de la travée.", r: "Ne rangez rien sur le chemin de roulement. Un objet peut tomber quand le pont passe." },
  { id: 'poutre', g: 1, s: true, n: 'Poutre principale', d: "La poutre principale traverse la travée. Elle porte le chariot et la charge. Sa plaque indique la charge nominale.", r: "Ne dépassez jamais la charge nominale de la poutre. Une surcharge peut déformer la structure." },
  { id: 'sommier', g: 1, s: true, n: 'Sommiers', d: "Les sommiers sont aux 2 extrémités de la poutre. Ils portent les galets qui roulent sur les rails.", r: "Un bruit anormal ou un pont qui se met en travers indique un problème de galet. Arrêtez et avisez." },
  { id: 'galets', g: 1, s: false, n: 'Galets de roulement', d: "Les galets roulent sur les rails du chemin de roulement. Un moteur et un frein entraînent le pont.", r: "Le pont prend une distance pour s'arrêter. Anticipez l'arrêt, surtout avec une charge lourde." },
  { id: 'butoirs', g: 1, s: true, n: 'Butoirs et arrêts de fin de voie', d: "Les butoirs amortissent le choc en fin de course. Les arrêts empêchent le pont et le chariot de sortir des rails.", r: "Ne frappez pas les butoirs volontairement. Ralentissez en vitesse lente près des extrémités." },
  { id: 'marques', g: 1, s: true, n: 'Marques de direction', d: "Les lettres N, S, E et O sur le pont et au sol indiquent le sens des mouvements. Elles correspondent aux boutons de la boîte de commande.", r: "Avant de bouger, vérifiez la marque de direction. Un bouton mal choisi envoie la charge dans le mauvais sens." },
  { id: 'chariot', g: 2, s: true, n: 'Chariot', d: "Le chariot porte le palan. Il roule sur la poutre principale, d'un côté à l'autre de la travée.", r: "Le mouvement du chariot fait balancer la charge comme le mouvement du pont. Démarrez doucement." },
  { id: 'palan', g: 2, s: true, n: 'Palan', d: "Le palan monte et descend la charge. Il comprend le moteur de levage, le réducteur, le tambour et le frein.", r: "Faites une levée d'essai à 10 cm : le frein du palan doit retenir la charge sans glisser." },
  { id: 'tambour', g: 2, s: true, n: 'Tambour', d: "Le tambour enroule le câble de levage dans des rainures. Il tourne dans un sens pour monter, dans l'autre pour descendre.", r: "Gardez au moins 2 tours de câble sur le tambour quand le crochet est au plus bas." },
  { id: 'cable', g: 2, s: true, n: 'Câble de levage', d: "Le câble d'acier relie le tambour au bloc-crochet. Il passe dans les poulies plusieurs fois : c'est le mouflage.", r: "Si le câble a des fils cassés, un écrasement, une boucle ou de la rouille, n'utilisez pas le pont." },
  { id: 'bloc', g: 2, s: true, n: 'Bloc-crochet', d: "Le bloc-crochet porte les poulies et le crochet. Son poids garde le câble tendu à vide.", r: "Ne laissez pas le bloc-crochet frapper une personne. À vide, il balance aussi." },
  { id: 'crochet', g: 2, s: true, n: 'Crochet', d: "Le crochet reçoit les élingues. Il pivote pour orienter la charge.", r: "Un crochet ouvert ou tordu est retiré du service. Placez la charge au fond du crochet, jamais sur la pointe." },
  { id: 'linguet', g: 2, s: true, n: 'Linguet de sécurité', d: "Le linguet ferme l'ouverture du crochet. Il empêche les élingues de sortir du crochet.", r: "Si le linguet est absent, bloqué ouvert ou cassé, n'utilisez pas le crochet." },
  { id: 'fdc', g: 2, s: true, n: 'Fin de course haute', d: "L'interrupteur de fin de course arrête la montée avant que le bloc-crochet touche le tambour.", r: "Faites l'essai au début du quart, à vide et lentement. Ne l'utilisez jamais comme arrêt normal." },
  { id: 'boite', g: 3, s: true, n: 'Boîte de commande', d: "La boîte de commande suspendue porte les boutons des mouvements, le klaxon et l'arrêt d'urgence. Un premier cran donne la vitesse lente, un deuxième la vitesse rapide.", r: "Si vous relâchez un bouton, le mouvement s'arrête. Ne bloquez jamais un bouton." },
  { id: 'urgence', g: 3, s: true, n: "Bouton d'arrêt d'urgence", d: "Le bouton rouge en forme de champignon coupe tous les mouvements. Tournez-le pour le réarmer.", r: "Faites l'essai au début du quart. En cas de doute, appuyez." },
  { id: 'sectionneur', g: 3, s: true, n: 'Sectionneur principal', d: "Le sectionneur, au mur, coupe l'alimentation électrique du pont roulant.", r: "Pour l'entretien, ouvrez-le et cadenassez-le. Chaque travailleur pose son propre cadenas." },
  { id: 'plaque', g: 3, s: true, n: 'Plaque de charge nominale', d: "La plaque indique la charge maximale que le pont peut lever. Elle est lisible du sol.", r: "Le poids de la charge et des accessoires ne dépasse jamais cette valeur." },
  { id: 'klaxon', g: 3, s: false, n: 'Klaxon', d: "Le klaxon avertit les personnes avant et pendant un mouvement.", r: "Klaxonnez avant de déplacer le pont près des travailleurs." },
  { id: 'gyrophare', g: 3, s: false, n: 'Gyrophare et point lumineux', d: "Le gyrophare tourne pendant les mouvements. Le point lumineux au sol montre où se trouve la charge.", r: "Le point lumineux n'enlève pas l'obligation de regarder la charge pendant tout le trajet." },
  { id: 'feston', g: 3, s: false, n: 'Feston', d: "Les câbles électriques souples suspendus à des chariots alimentent le palan et la boîte de commande.", r: "Ne tirez pas sur le câble de la boîte de commande. Tenez la boîte, pas son câble." },
  { id: 'collecteur', g: 3, s: false, n: 'Barres collectrices', d: "Les barres le long du chemin de roulement amènent le courant au pont.", r: "Les barres sont sous tension. Ne vous en approchez pas sans cadenassage." },
  { id: 'elingue', g: 4, s: true, n: 'Élingue en sangle', d: "La sangle en polyester entoure la charge. Elle ne raye pas les surfaces. Une étiquette indique sa charge nominale.", r: "Si la sangle a une coupure, une brûlure ou une étiquette illisible, retirez-la du service." },
  { id: 'chaine', g: 4, s: false, n: 'Élingue en chaîne', d: "L'élingue en chaîne d'alliage résiste aux arêtes et à la chaleur. Une plaque indique sa charge nominale.", r: "Si un maillon est allongé, tordu ou usé, retirez l'élingue du service." },
  { id: 'manille', g: 4, s: false, n: 'Manille', d: "La manille relie une élingue à un point de levage. Son axe se visse.", r: "Vissez l'axe à fond. Ne remplacez jamais l'axe par un boulon." },
  { id: 'palonnier', g: 4, s: false, n: 'Palonnier', d: "Le palonnier est une poutre de levage. Il répartit la charge et garde les élingues presque verticales.", r: "Le poids du palonnier compte dans le poids à lever." },
  { id: 'guide', g: 4, s: true, n: 'Câble guide', d: "Le câble guide est attaché à la charge. L'élingueur le tient pour contrôler la rotation et le balancement.", r: "Tenez-vous loin de la charge. Ne guidez jamais une charge avec les mains." },
];

// ------------------------------------------------------------------ Questionnaires
// s : étape (theory = Sécurité, discover = Le pont roulant) ; c : index de la bonne réponse.
export const QUIZ = [
  { s: 'theory', q: "Qui peut utiliser un pont roulant ?", a: ["Un opérateur qui a reçu une formation théorique et pratique", "Toute personne qui connaît les boutons", "Seulement le superviseur", "Tout employé de plus de 18 ans"], c: 0, e: "Le RSST (art. 254.1) exige une formation théorique et pratique, donnée par un instructeur." },
  { s: 'theory', q: "Le pont a une charge nominale de 5 t. La charge pèse 4,9 t et le palonnier 0,3 t. Que faites-vous ?", a: ["Je ne lève pas : le total est de 5,2 t", "Je lève lentement", "Je lève : la charge pèse moins de 5 t", "Je lève avec 2 élingues de plus"], c: 0, e: "Le poids des accessoires compte. 4,9 t + 0,3 t = 5,2 t, au-dessus de la charge nominale." },
  { s: 'theory', q: "Deux élingues font un angle de 30° avec l'horizontale. Quelle force porte chaque élingue ?", a: ["La totalité de la charge", "La moitié de la charge", "Le quart de la charge", "Aucune différence avec 60°"], c: 0, e: "À 30°, le facteur est 2 : chaque élingue porte 2 × la moitié de la charge, donc toute la charge. Gardez au moins 60°." },
  { s: 'theory', q: "Quel angle minimal faut-il garder entre l'élingue et l'horizontale ?", a: ["60°, et jamais moins de 30°", "15°", "Aucun : l'angle ne change rien", "90° obligatoire"], c: 0, e: "Plus l'angle est petit, plus la force augmente. Visez 60° ou plus ; sous 30°, ne levez pas." },
  { s: 'theory', q: "Pourquoi faire une levée d'essai à 10 cm du sol ?", a: ["Pour vérifier l'équilibre, les élingues et le frein", "Pour gagner du temps", "Pour tester la vitesse rapide", "Pour mesurer le poids exact"], c: 0, e: "À 10 cm, un problème d'équilibre ou de frein est visible sans danger. Si la charge bascule, déposez-la et corrigez l'élingage." },
  { s: 'theory', q: "Le crochet n'est pas à la verticale de la charge. Que faites-vous ?", a: ["Je déplace le pont ou le chariot pour centrer le crochet", "Je lève : la charge va se centrer seule", "Je tire la charge avec le palan", "Je pousse la charge avec les mains"], c: 0, e: "Une levée en biais fait balancer la charge au décollage et peut faire sortir le câble du tambour." },
  { s: 'theory', q: "Comment arrêter le balancement d'une charge ?", a: ["Faire un petit mouvement dans le sens du balancement", "Retenir la charge avec les mains", "Inverser le mouvement à vitesse rapide", "Appuyer plusieurs fois sur l'arrêt d'urgence"], c: 0, e: "Un petit mouvement du pont ou du chariot dans le sens du balancement replace le crochet au-dessus de la charge." },
  { s: 'theory', q: "Un travailleur est dans le trajet de la charge. Que faites-vous ?", a: ["Je m'arrête, je klaxonne et je contourne ou j'attends qu'il s'éloigne", "Je passe vite au-dessus de lui", "Je monte la charge plus haut et je passe", "Je klaxonne et je passe"], c: 0, e: "Ne déplacez jamais une charge au-dessus d'une personne, même haute, même rapidement." },
  { s: 'theory', q: "À quelle hauteur déplacer la charge ?", a: ["Assez haut pour franchir les obstacles, mais le plus bas possible", "Le plus haut possible", "Au ras du sol, en la traînant", "À la hauteur des yeux de l'opérateur"], c: 0, e: "Une charge basse tombe de moins haut et balance moins. Elle doit quand même franchir les obstacles." },
  { s: 'theory', q: "Qui peut donner le signal d'arrêt d'urgence ?", a: ["Toute personne", "Seulement le signaleur désigné", "Seulement le superviseur", "Seulement l'opérateur"], c: 0, e: "Un seul signaleur donne les signaux de mouvement. Toute personne peut demander l'arrêt d'urgence : obéissez immédiatement." },
  { s: 'theory', q: "Le signal du signaleur n'est pas clair. Que faites-vous ?", a: ["J'arrête le mouvement et je demande une confirmation", "Je devine le mouvement voulu", "Je continue le mouvement en cours", "Je klaxonne et je continue"], c: 0, e: "Un mouvement imprévu peut frapper l'élingueur. En cas de doute, arrêtez." },
  { s: 'theory', q: "À quoi sert la fin de course haute ?", a: ["À arrêter la montée avant que le bloc-crochet touche le tambour", "À arrêter normalement la montée à chaque levage", "À régler la vitesse du pont", "À mesurer le poids de la charge"], c: 0, e: "C'est un dispositif de sécurité. Faites-en l'essai au début du quart, mais ne l'utilisez pas comme arrêt normal." },
  { s: 'theory', q: "Pendant l'inspection, vous trouvez des fils cassés sur le câble. Que faites-vous ?", a: ["Je n'utilise pas le pont, je l'étiquette et j'avise le superviseur", "J'utilise le pont seulement pour les charges légères", "Je coupe les fils qui dépassent", "Je graisse le câble"], c: 0, e: "Un câble endommagé peut céder sans avertissement. Le pont est retiré du service jusqu'à la réparation." },
  { s: 'theory', q: "Avant l'entretien du pont roulant, que faut-il faire ?", a: ["Ouvrir le sectionneur principal et cadenasser", "Appuyer sur l'arrêt d'urgence de la boîte de commande", "Monter le crochet au plus haut", "Prévenir l'opérateur de ne pas toucher aux boutons"], c: 0, e: "Seul le cadenassage du sectionneur empêche un démarrage imprévu (RSST, art. 188.1 à 188.13)." },
  { s: 'theory', q: "La charge est en l'air et vous devez quitter le poste. Que faites-vous ?", a: ["Je dépose la charge avant de partir", "Je laisse la charge haute, au-dessus des têtes", "Je demande à un collègue de surveiller sous la charge", "J'appuie sur l'arrêt d'urgence et je pars"], c: 0, e: "Ne laissez jamais une charge suspendue sans surveillance." },
  { s: 'theory', q: "Comment guider une charge longue ?", a: ["Avec un câble guide tenu à distance", "Avec les mains sur la charge", "En se tenant sous la charge", "En la poussant avec le pied"], c: 0, e: "Le câble guide garde l'élingueur loin de la charge et de ses points d'écrasement." },
  { s: 'discover', q: "Quelle pièce empêche les élingues de sortir du crochet ?", a: ["Le linguet de sécurité", "Le tambour", "Le sommier", "Le butoir"], c: 0, e: "Le linguet ferme l'ouverture du crochet. S'il est cassé ou absent, n'utilisez pas le crochet." },
  { s: 'discover', q: "Quelle pièce coupe tous les mouvements immédiatement ?", a: ["Le bouton d'arrêt d'urgence", "Le klaxon", "Le linguet", "Le feston"], c: 0, e: "Le bouton rouge en champignon coupe tous les mouvements. Faites-en l'essai au début du quart." },
  { s: 'discover', q: "Où trouver la charge maximale que le pont peut lever ?", a: ["Sur la plaque de charge nominale", "Sur le crochet", "Dans le manuel du chariot élévateur", "Sur le sectionneur"], c: 0, e: "La plaque, lisible du sol, est sur la poutre. Le palan a aussi sa plaque." },
  { s: 'discover', q: "À quoi servent les marques N, S, E, O ?", a: ["À relier chaque bouton au sens réel du mouvement", "À indiquer les sorties de secours", "À repérer les zones de levage", "À indiquer la charge nominale"], c: 0, e: "Vérifiez la marque avant de bouger : un mauvais bouton envoie la charge dans le mauvais sens." },
  { s: 'discover', q: "Combien de tours de câble faut-il garder sur le tambour, crochet au plus bas ?", a: ["Au moins 2 tours", "Aucun", "Un demi-tour", "Tout le câble peut sortir"], c: 0, e: "Les tours restants soulagent la fixation du câble sur le tambour." },
  { s: 'discover', q: "Quelle pièce porte les galets qui roulent sur les rails ?", a: ["Les sommiers", "Le bloc-crochet", "Le palonnier", "La manille"], c: 0, e: "Les sommiers sont aux 2 extrémités de la poutre principale." },
  { s: 'discover', q: "Quelle pièce coupe l'alimentation du pont pour l'entretien ?", a: ["Le sectionneur principal", "Le bouton d'arrêt d'urgence", "La fin de course haute", "Le klaxon"], c: 0, e: "Le sectionneur se cadenasse. L'arrêt d'urgence ne remplace pas le cadenassage." },
  { s: 'discover', q: "À quoi sert un palonnier ?", a: ["À répartir la charge et garder les élingues presque verticales", "À freiner le pont", "À enrouler le câble", "À alimenter le palan"], c: 0, e: "Le palonnier réduit l'angle des élingues. Son poids compte dans le poids à lever." },
];

export const QUIZ_INVITE = "Toutes les vignettes de l'étape sont vues. Faites le quiz de l'étape pour vérifier ce que vous avez retenu.";

// ------------------------------------------------------------------ Étape 4 : règles d'or
// art : illustration déjà vue (th = fiche de sécurité, sig = signal, img = carte de démonstration)
export const GOLDEN_RULES = [
  { r: 'Inspectez le pont et les accessoires avant chaque quart', art: { th: 'Inspection et fin de course' } },
  { r: 'Respectez la charge nominale, accessoires compris', art: { th: 'Charge nominale' } },
  { r: 'Gardez un angle des élingues de 60° ou plus', art: { th: 'Élingage et angle des élingues' } },
  { r: 'Placez le crochet à la verticale du centre de gravité', art: { th: 'Centre de gravité et crochet' } },
  { r: "Faites une levée d'essai à 10 cm du sol", art: { th: 'Centre de gravité et crochet' } },
  { r: "Ne passez jamais une charge au-dessus d'une personne", art: { th: 'Zone de levage et personnes' } },
  { r: 'Démarrez et arrêtez doucement', art: { th: 'Balancement de la charge' } },
  { r: 'Klaxonnez avant de déplacer le pont', art: { th: 'Zone de levage et personnes' } },
  { r: "Arrêtez si le signal n'est pas clair", art: { th: 'Communication et signaux' } },
  { r: 'Ne laissez jamais une charge suspendue sans surveillance', art: { th: 'Zone de levage et personnes' } },
].map((g, i) => ({ ...g, v: `Règle ${i + 1}. ${g.r}.` }));

export const READY = [
  { s: 'Je reconnais les situations à risque et les règles de prévention.', tab: 'theory' },
  { s: 'Je nomme les pièces essentielles du pont roulant et leur fonction.', tab: 'discover' },
  { s: "Je calcule l'effet de l'angle des élingues sur la force.", tab: 'theory' },
  { s: 'Je connais les signaux à bras normalisés.', tab: 'theory' },
  { s: 'Je sais quel geste prévient chaque situation de la section Prévention.', tab: 'demo' },
  { s: "Je fais l'inspection avant utilisation sans oublier de point.", tab: 'ex' },
];

export const NEXT_PATH = [
  { t: 'Pratique au simulateur', d: "Les exercices notés de la section Conduite." },
  { t: 'Pratique supervisée', d: "Sur un vrai pont roulant, avec votre instructeur, d'abord à vide." },
  { t: 'Évaluation', d: "L'instructeur évalue l'inspection, l'élingage et les manœuvres." },
  { t: "Autorisation de l'employeur", d: "L'employeur autorise l'opérateur pour les ponts de son milieu." },
  { t: 'Mise à jour', d: "Formation de rappel selon la politique de l'employeur et les changements d'équipement." },
];

// ------------------------------------------------------------------ Inspection avant utilisation
// ok : le point est conforme ; bad : la défectuosité qui peut être cachée à sa place.
export const INSPECTION = [
  { k: 'zone', t: 'Zone de travail', ok: 'Zone dégagée, aucun obstacle sur le trajet du pont.', bad: 'Une échelle est appuyée contre le chemin de roulement.' },
  { k: 'plaque', t: 'Plaque de charge nominale', ok: 'Plaque lisible du sol : 5 t.', bad: 'Plaque absente : charge nominale inconnue.' },
  { k: 'boite', t: 'Boîte de commande', ok: 'Boîtier intact, boutons identifiés et lisibles.', bad: 'Un bouton reste enfoncé quand on le relâche.' },
  { k: 'urgence', t: "Arrêt d'urgence", ok: "L'arrêt d'urgence coupe tous les mouvements.", bad: "Le pont continue de bouger après l'arrêt d'urgence." },
  { k: 'klaxon', t: 'Klaxon', ok: 'Le klaxon fonctionne.', bad: 'Le klaxon ne fonctionne pas.' },
  { k: 'cable', t: 'Câble de levage', ok: 'Câble propre, bien enroulé, aucun fil cassé.', bad: 'Plusieurs fils cassés et un écrasement sur le câble.' },
  { k: 'crochet', t: 'Crochet', ok: 'Crochet sans fissure, ouverture normale, il pivote librement.', bad: 'Le crochet est ouvert : son ouverture est déformée.' },
  { k: 'linguet', t: 'Linguet de sécurité', ok: 'Le linguet se ferme seul sur le crochet.', bad: 'Le linguet est cassé et reste ouvert.' },
  { k: 'fdc', t: 'Fin de course haute', ok: "À vide et lentement, la montée s'arrête avant le tambour.", bad: "La montée ne s'arrête pas : le bloc-crochet s'approche du tambour." },
  { k: 'frein', t: 'Frein du palan', ok: 'Le crochet reste immobile quand on relâche le bouton.', bad: 'Le crochet descend un peu après le relâchement du bouton.' },
  { k: 'marques', t: 'Marques de direction', ok: 'Les mouvements correspondent aux lettres N, S, E, O.', bad: 'Le bouton Nord fait avancer le pont vers le sud.' },
  { k: 'elingue', t: 'Élingues', ok: 'Sangles sans coupure, étiquettes lisibles.', bad: "Une sangle a une coupure et une étiquette illisible." },
];
