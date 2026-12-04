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
export const THEORY_STEPS = 4;
export const stepOf = (tab) => STEPS.find((s) => s.tab === tab);

export const WELCOME_VOICE = "Bienvenue dans la formation sur l'utilisation sécuritaire du pont roulant. Une charge suspendue est une énergie en attente : si elle tombe ou si elle balance, elle blesse. La formation présente les règles de sécurité, les pièces du pont roulant, des situations réelles reconstituées et une révision. Ensuite, le simulateur permet de pratiquer sans danger.";

// ------------------------------------------------------------------ Étape 1 : fiches de sécurité
// t : titre ; w : mot de la vignette ; d : le risque ; p : les règles ; img : légende de l'image.
export const THEORY = [
  {
    t: 'Cadre légal (Québec)', w: 'Loi',
    d: "Un opérateur non formé ne reconnaît pas les **situations à risque**. Pour cette raison, la loi exige une **formation** avant l'utilisation d'un pont roulant.",
    p: [
      "Avant d'utiliser un pont roulant, suivez une **formation théorique et pratique** donnée par un instructeur (RSST, art. 254.1).",
      "La formation porte sur l'**inspection** du pont et des accessoires de levage, et sur les **règles de sécurité**.",
      "La norme **CSA B167** encadre la conception, l'inspection, l'entretien et l'utilisation des ponts roulants.",
      "Votre employeur fixe les règles de votre milieu de travail : zones de levage, signaleurs, accessoires permis. **Apprenez ces règles** et respectez-les.",
    ],
    img: "Les 3 images montrent les exigences. La carte prouve la formation reçue. Le pont est inspecté. La norme CSA B167 encadre l'utilisation.",
  },
  {
    t: 'Charge nominale', w: 'Capacité',
    d: "Une charge trop lourde peut **rompre un câble**, une élingue ou la structure du pont. La charge tombe sans avertissement.",
    p: [
      "Lisez la **plaque de charge nominale** sur la poutre et sur le palan. Ne dépassez jamais cette valeur.",
      "Le poids à lever comprend la charge **et les accessoires** : élingues, manilles, palonnier.",
      "Chaque élingue a sa propre **étiquette de charge nominale**. Si l'étiquette est absente ou illisible, n'utilisez pas l'élingue.",
      "Si vous ne connaissez pas le poids de la charge, **ne levez pas**. Trouvez le poids sur le bon de livraison, le plan ou la plaque de la pièce.",
    ],
    img: "Pont de 5 t : la charge de 4,2 t et ses accessoires de 0,1 t sont sous la limite. Une charge de 6 t dépasse la charge nominale.",
  },
  {
    t: 'Élingage et angle des élingues', w: 'Élingage',
    d: "Quand l'**angle des élingues** diminue, la force dans chaque élingue augmente. À 30°, chaque élingue porte la **totalité de la charge**.",
    p: [
      "Gardez un angle d'au moins **60°** entre l'élingue et l'horizontale. Sous **30°**, ne levez pas.",
      "À 60°, la force dans chaque élingue est multipliée par **1,15**. À 45°, par **1,41**. À 30°, par **2**.",
      "**Protégez les élingues** contre les arêtes vives avec des coins de protection.",
      "Ne faites **jamais de nœud** dans une élingue. Ne réparez pas une élingue vous-même.",
    ],
    img: "Même charge de 2 t, 2 élingues. Plus l'angle est petit, plus la force dans chaque élingue est grande.",
  },
  {
    t: 'Centre de gravité et crochet', w: 'Équilibre',
    d: "Si le crochet n'est pas à la verticale du **centre de gravité**, la charge **bascule** au décollage. Elle peut glisser hors des élingues.",
    p: [
      "Placez le **crochet à la verticale** du centre de gravité de la charge.",
      "Faites une **levée d'essai** à environ **10 cm** du sol. Arrêtez. Vérifiez l'équilibre, les élingues et le frein du palan.",
      "Ne tirez **jamais une charge en biais** et ne la traînez pas au sol. Le câble peut sortir du tambour.",
      "Placez la charge **au fond du crochet**, jamais sur la pointe. Le **linguet** doit être fermé.",
    ],
    img: "Crochet à la verticale du centre de gravité (jaune) : la charge reste horizontale. Crochet décalé : la charge bascule.",
  },
  {
    t: 'Balancement de la charge', w: 'Balancement',
    d: "Un **démarrage** ou un **arrêt brusque** fait balancer la charge. Une charge qui balance peut frapper une personne, une colonne ou une autre charge.",
    p: [
      "Démarrez et arrêtez **doucement**. Utilisez la **vitesse lente** près des obstacles et pour la dépose.",
      "Pour arrêter le balancement, faites un **petit mouvement** du pont ou du chariot **dans le sens du balancement**.",
      "Pour une charge longue, demandez à l'élingueur d'utiliser un **câble guide**. Ne guidez jamais une charge avec les mains.",
      "N'inversez pas le sens du mouvement **avant l'arrêt complet**.",
    ],
    img: "Le chariot démarre brusquement : la charge reste en arrière, puis elle balance. Plus le câble est long, plus le balancement est ample.",
  },
  {
    t: 'Zone de levage et personnes', w: 'Personnes',
    d: "Une charge suspendue peut **tomber** à tout moment. Une personne sous la charge n'a **aucune chance**.",
    p: [
      "Ne déplacez **jamais une charge au-dessus d'une personne**. Contournez les postes de travail.",
      "**Balisez la zone de levage**. Personne ne passe sous une charge suspendue, même pour un instant.",
      "**Klaxonnez** avant de déplacer le pont près des travailleurs.",
      "Déplacez la charge **assez haut** pour franchir les obstacles, mais **le plus bas possible**.",
      "Ne laissez **jamais une charge suspendue** sans surveillance.",
    ],
    img: "Le trajet de la charge (pointillé) contourne le poste de travail. Personne ne se trouve sous la charge.",
  },
  {
    t: 'Communication et signaux', w: 'Signaux',
    d: "Un signal **mal compris** provoque un mouvement imprévu. La charge peut frapper l'élingueur.",
    p: [
      "Quand l'opérateur ne voit pas bien la charge, un **signaleur désigné** guide le levage.",
      "Utilisez les **signaux à bras normalisés**. Un seul signaleur donne les signaux à la fois.",
      "Toute personne peut donner le signal d'**arrêt d'urgence**. Obéissez immédiatement.",
      "Si un signal n'est **pas clair**, arrêtez le mouvement et demandez une confirmation.",
    ],
    img: "Les signaux à bras normalisés : monter, descendre, déplacer le pont, déplacer le chariot, arrêt, arrêt d'urgence.",
  },
  {
    t: 'Inspection et fin de course', w: 'Inspection',
    d: "Un câble usé, un crochet ouvert ou un frein faible **ne préviennent pas** avant de céder.",
    p: [
      "**Inspectez** le pont roulant et les accessoires **avant chaque quart de travail**.",
      "Faites l'essai de l'**arrêt d'urgence**, du **frein**, du **klaxon** et de la **fin de course haute**, à vide et en vitesse lente.",
      "La fin de course haute est un **dispositif de sécurité**. Ne l'utilisez pas comme arrêt normal.",
      "Si vous trouvez une défectuosité, **n'utilisez pas** le pont. Étiquetez-le et avisez votre superviseur.",
    ],
    img: "Les points d'inspection : câble, crochet et linguet, élingues, boîte de commande, arrêt d'urgence, fin de course.",
  },
  {
    t: "Énergie et cadenassage", w: 'Énergie',
    d: "Pendant l'entretien, un pont qui **démarre** de façon imprévue peut écraser un mécanicien. Les **barres collectrices** sont sous tension.",
    p: [
      "Avant l'entretien du pont, faites appliquer la **procédure de cadenassage** (RSST, art. 188.1 à 188.13).",
      "Ouvrez le **sectionneur principal** et posez votre **cadenas personnel**.",
      "Ne montez jamais sur le pont sans autorisation. Restez **loin des barres collectrices**.",
      "À la fin du quart, **déposez la charge**, montez le crochet au-dessus de la hauteur des têtes et coupez l'alimentation.",
    ],
    img: "Sectionneur principal ouvert et cadenassé : le pont ne peut pas démarrer pendant l'entretien.",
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
