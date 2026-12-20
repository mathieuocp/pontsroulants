// Contenu de la formation : étapes, fiches de sécurité, pièces, questionnaires, règles d'or,
// signaux, inspection avant utilisation et règles surveillées en conduite.
// Rédaction : français du Québec, règles STE (voir .claude/skills/ste100-writer).
// Termes retenus (un terme pour une chose) : pont roulant, pontier, poutre, sommier, chemin de
// roulement, chariot (le chariot porte-palan), palan, tambour, câble de levage, bloc-crochet, crochet,
// linguet, élingue, manille, palonnier, câble guide, boîte de commande, arrêt d'urgence, sectionneur
// principal, fin de course, charge nominale, plaque de charge nominale, signaleur, zone de levage.

export const COURSE_TITLE = 'Utilisation sécuritaire du pont roulant';

// ------------------------------------------------------------------ Étapes de la formation
export const STEPS = [
  { tab: 'home', n: 0, title: 'Accueil', icon: 'accueil', goal: 'Situer la formation', lead: '' },
  { tab: 'theory', n: 1, title: 'Sécurité', icon: 'securite', goal: 'Reconnaître les risques',
    lead: 'Objectif : reconnaître les situations à risque et appliquer les règles de sécurité.',
    voice: "La section 1 porte sur la sécurité. Vous y apprendrez à reconnaître les situations à risque et à appliquer les règles de sécurité. Les premières vignettes du haut forment quatre groupes. Le premier, Loi, présente le cadre légal. Avant de commencer, il y a Inspection, Capacité, Élingage et Équilibre. Pendant le travail, il y a Personnes et Balancement. À la fin du travail, il y a Énergie. Un court quiz termine chaque groupe.",
    // demande 243 (comme le chariot) : mot écrit sous la vignette → titre de la fiche ; la vignette nommée par la voix s'éclaire
    cards: [['loi', 'Cadre légal (Québec)'], ['inspection', 'Inspection et fin de course'], ['capacité', 'Charge nominale'], ['élingage', 'Élingage et angle des élingues'],
      ['équilibre', 'Centre de gravité et crochet'], ['personnes', 'Zone de levage et personnes'], ['balancement', 'Balancement de la charge'], ['énergie', 'Énergie et cadenassage']] },
  { tab: 'discover', n: 2, title: 'Le pont roulant', icon: 'pont', goal: 'Connaître ses pièces',
    lead: 'Objectif : identifier les pièces du pont roulant et leur rôle dans la sécurité.',
    voice: "La section 2 présente le pont roulant. Vous y apprendrez à identifier ses pièces et leur rôle dans la sécurité. Choisissez une pièce dans la liste : elle s'allume sur le pont. Pour chaque pièce marquée d'une étoile, retenez son rôle et la règle de sécurité qui l'accompagne." },
  { tab: 'demo', n: 3, title: 'Prévention', icon: 'demos', goal: 'Retenir les méthodes sécuritaires',
    lead: 'Objectif : reconnaître une situation dangereuse, puis retenir la méthode de travail sécuritaire.',
    voice: "La section 3 porte sur la prévention. Chaque film reproduit un cas réel, décrit dans un rapport d'enquête de la CNESST, puis adapté au pont roulant. Son titre nomme la méthode sécuritaire. Le film montre d'abord la situation dangereuse, comme elle a été vécue. Certains films reprennent ensuite les moments clés, avec des arrêts sur image. Chaque film se termine par la méthode de travail sécuritaire." },
  // Signaux (demande 279) : section à part, comme au camion-grue ; les signaux à bras guident le pontier
  { tab: 'signals', n: 4, title: 'Signaux', icon: 'signaux', goal: 'Suivre le signaleur',
    lead: 'Objectif : reconnaître les signaux à bras normalisés et suivre le signaleur.',
    voice: "La section 4 porte sur les signaux à bras. Quand le pontier voit mal la charge, un signaleur le guide avec des signaux normalisés. Touchez un signal pour voir le geste et lire sa description. La dernière vignette présente le rôle du signaleur. Faites ensuite le quiz des signaux." },
  { tab: 'synth', n: 5, title: 'Révision', icon: 'synthese', goal: 'Réviser et se préparer',
    lead: 'Objectif : vérifier vos connaissances et vous préparer à la pratique supervisée.',
    voice: "La section 5 porte sur la révision. Faites d'abord le quiz de révision : il montre ce qu'il reste à revoir. Relisez ensuite les dix règles d'or. Après la révision, vous ferez la pratique sur un vrai pont roulant, avec votre formateur." },
  { tab: 'ex', n: 6, title: 'Simulateur', icon: 'conduite', practice: true, goal: 'Appliquer les règles',
    lead: 'Objectif : appliquer les règles de sécurité dans des situations de travail.',
    voice: "Simulateur. Objectif : appliquer les règles de sécurité dans des situations de travail. Regardez d'abord la démonstration d'une mission : le pilote automatique manœuvre le pont, et la voix explique chaque geste. Faites ensuite la Découverte du simulateur : elle présente l'écran et les commandes, puis elle vous mène au premier défi. Faites les défis dans l'ordre, du plus simple au plus difficile. Chaque défi commence par l'inspection avant utilisation. Vous pouvez aussi passer à la conduite libre : elle présente un bilan à la fin." },
];
// ------------------------------------------------------------------ Niveaux d'expérience (accueil)
// Même contenu pour tous ; le niveau change le chemin (ordre, déverrouillage, quiz d'abord).
export const LEVELS = [
  { id: 'decouvre', t: 'Je découvre', d: 'Commencez par la section 1.', badge: '1',
    path: "Vous suivez les sections dans l'ordre. Chaque section s'ouvre quand la précédente est terminée.",
    start: 'Débuter' },
  { id: 'experimente', t: "J'utilise déjà", d: 'Commencez par le test de classement.', badge: '✓',
    path: "Le test compte 25 questions sur toute la matière. Ensuite viennent les pièces du pont roulant, puis seulement les notions à revoir.",
    start: 'Débuter le test' },
  { id: 'connais', hidden: true, t: "J'utilise déjà", d: '', path: "Le test compte 25 questions sur toute la matière. Ensuite viennent les pièces du pont roulant, puis seulement les notions à revoir.", start: 'Débuter le test' },
  { id: 'enseignant', hidden: true, t: 'Je suis formateur', d: "J'anime la formation en classe.",
    path: "Toutes les sections sont ouvertes, et les outils du formateur se trouvent dans les réglages.",
    start: 'Débuter' },
];
export const levelOf = (id) => LEVELS.find((l) => l.id === id) || null;

export const THEORY_STEPS = 5;

// Durées estimées des sections pour le participant (demande 290, les quatre formations), en minutes, arrondies à 5 min.
// Calcul (node tools/durees.mjs) : mots narrés de la section ÷ 130 mots par minute, plus la durée des films,
// plus 30 s par question de quiz ; Révision : avec les trois procédures à remettre en ordre ;
// Simulateur : la somme des durées des défis (milieu de chaque fourchette, conduite libre exclue).
// Affichées à l'accueil sur la ligne de chaque section du menu (« ≈ 15 min »), avec le total (« Environ 2 h »).
// Sécurité (20 déc. 2026) : 1 333 mots + quiz de 10 questions = 15,3 min, plus 4 courts quiz par groupe, 13 questions
// (6,5 min) = 21,8 → 20 min.
// Participants qui lisent en langue seconde (demande du propriétaire, 20 déc. 2026, les quatre formations) : les valeurs
// ci-dessus valent pour une lecture dans sa langue ; lecture, écoute et quiz sont comptés une fois et demie plus lents.
// Le simulateur garde sa durée. Arrondi à 5 min.
const DUREES_BASE = { theory: 20, discover: 15, demo: 10, signals: 5, synth: 20, ex: 50 }, LENT = 1.5;
export const DUREES = Object.fromEntries(Object.entries(DUREES_BASE).map(([k, v]) => [k, k === 'ex' ? v : Math.round((v * LENT) / 5) * 5]));
// format commun aux quatre formations (comme dureeTxt du chariot) : « 25 min », « 1 h 50 », « 2 h »
export const dureeTxt = (m) => (m < 60 ? `${m}\u00a0min` : `${Math.floor(m / 60)}\u00a0h${m % 60 ? '\u00a0' + String(m % 60).padStart(2, '0') : ''}`);
export const durTxt = (m) => `≈\u00a0${dureeTxt(m)}`;
export const durTotal = (m) => `Environ ${dureeTxt(m)}`;
export const stepOf = (tab) => STEPS.find((s) => s.tab === tab);

const WELCOME_BASE = "Bienvenue dans la formation sur l'utilisation sécuritaire du pont roulant. Le pont roulant déplace des charges lourdes au-dessus de l'atelier. Chaque levage demande un élingage bien fait, c'est-à-dire une charge bien attachée. Vous verrez d'abord les règles de sécurité, puis les pièces du pont roulant. Des mises en situation vous montreront ensuite les bonnes pratiques. Vous apprendrez aussi les signaux à bras qui guident le pontier. Des quiz vous aideront à vérifier vos apprentissages. À la fin, vous mettrez le tout en pratique au simulateur.";
export const WELCOME_VOICE = WELCOME_BASE + " Choisissez votre parcours : Je découvre, ou J'utilise déjà.";
// mode classe (demande 238) : les deux choix sont désactivés ; la voix le dit
export const WELCOME_VOICE_CLASSE = WELCOME_BASE + " Le mode classe est activé : toutes les sections sont ouvertes. Le mode individuel suit la progression de chaque participant. Pour l'activer, touchez le bouton En classe, dans le menu.";
// Accueil (demande 234, comme le chariot) : pendant la présentation lue, chaque section nommée s'éclaire dans le menu
// (mot repère du texte → onglet), dans l'ordre du texte.
export const HOME_MARKS = [['règles de sécurité', 'theory'], ['pièces', 'discover'], ['mises en situation', 'demo'], ['signaux à bras', 'signals'], ['quiz', 'synth'], ['simulateur', 'ex']];

// ------------------------------------------------------------------ Étape 1 : fiches de sécurité
// t : titre ; w : mot de la vignette ; d : le risque ; p : les règles ; r : phrase clé (barre du bas, comme le chariot) ;
// img : légende de l'image. Ordre (demande 264) : la loi, puis la zone sous la charge, puis l'ordre d'un levage ;
// dans chaque fiche, le geste qui protège la vie d'abord.
// quatre groupes (plan du 19 déc. 2026, les quatre formations) : champ g ; dans chaque groupe, l'ordre d'importance reste
export const SAFETY_GROUPS = ['Vos droits et obligations', 'Avant de commencer', 'Pendant le travail', 'À la fin du travail'];
export const THEORY = [
  {
    t: 'Cadre légal (Québec)', h: 'Se former avant d\'utiliser le pont', g: 1, w: 'Loi',
    d: "Le règlement exige une **formation** avant d'utiliser un pont roulant (RSST, art. 254.1). Cette formation vous apprend à reconnaître les **situations à risque**.",
    p: [
      "Un formateur vous donne une formation **théorique et pratique** (RSST, art. 254.1).",
      "**Inspectez** le pont et les élingues au début de chaque quart : la fiche Inspection montre comment.",
      "Votre employeur a aussi ses **propres règles**. Elles précisent les endroits où lever, la personne qui fait les signaux et les élingues à utiliser. Suivez ces règles : elles tiennent compte de votre atelier.",
      "La norme **CSA B167** donne les règles pour construire, vérifier, réparer et utiliser un pont roulant (RSST, art. 254 : norme ACNOR B167-1964).",
      "Au Québec, la **CNESST** fait respecter la **Loi sur la santé et la sécurité du travail** (LSST) et ses règlements (RSST). La CNESST est la Commission des normes, de l'équité, de la santé et de la sécurité du travail. Ses inspecteurs peuvent **arrêter des travaux** à risque (LSST, art. 186).",
    ],
    r: "Suivez la formation, inspectez le pont à chaque quart et respectez les règles de l'employeur.",
    img: "Trois exigences : être formé, vérifier le pont à chaque quart et suivre la norme CSA B167.",
  },
  {
    t: 'Inspection et fin de course', h: 'Inspecter le pont à chaque quart', g: 2, w: 'Inspection',
    d: "Un câble usé, un crochet ouvert ou un frein faible peuvent **lâcher sans avertir**.",
    p: [
      "Au début du quart, inspectez le **câble**, le **crochet** et son linguet, puis les **élingues** et les autres accessoires.",
      "À vide, essayez l'**arrêt d'urgence**, le **frein** et le **klaxon** : un défaut se voit alors sans charge suspendue. Essayez ensuite la **fin de course haute** en vitesse lente.",
      "Si vous trouvez un défaut, mettez une **étiquette** « Hors service » sur la boîte de commande et avisez votre superviseur.",
      "La **fin de course haute** arrête la montée avant que le bloc-crochet touche le tambour. C'est une sécurité de secours, pas une commande : arrêtez vous-même la montée avant d'y arriver.",
      "Une personne qualifiée fait aussi l'**inspection périodique** du pont. Elle note les résultats dans le **registre** (CSA B167).",
    ],
    r: "Inspectez le pont au début du quart ; s'il a un défaut, mettez-le hors service.",
    img: "À vérifier : câble, crochet et linguet, élingues, boîte de commande, arrêt d'urgence, fin de course. Un défaut : étiquette « Hors service » sur la boîte.",
  },
  {
    t: 'Charge nominale', h: 'Respecter la charge nominale', g: 2, w: 'Capacité',
    d: "Une charge trop lourde peut **casser le câble** ou une élingue. La charge tombe alors d'un coup.",
    p: [
      "**Trouvez le poids** de la charge avant de lever. Il figure sur le bon de livraison, sur le plan ou sur une marque de la pièce.",
      "La **charge nominale** est le poids maximal que le pont peut lever. La **plaque** du pont l'indique : restez sous cette valeur.",
      "Le poids à lever comprend la charge **et** ses accessoires. Ce sont les élingues, les **manilles** qui les fixent à la charge et le **palonnier**, une poutre de levage.",
      "Certains ponts ont un **limiteur de charge**. Il protège le pont, pas les élingues : une élingue peut casser avant qu'il bloque la levée.",
      "Chaque élingue a une **étiquette** avec sa charge nominale. Si l'étiquette manque ou est illisible, retirez l'élingue du service.",
    ],
    r: "Trouvez le poids de la charge et des accessoires ; restez sous la charge nominale.",
    img: "Pont de 5 t : 4,2 t de charge et 0,1 t d'accessoires restent sous la limite. La charge de 6 t la dépasse : elle décolle, puis retombe.",
  },
  {
    t: 'Élingage et angle des élingues', h: 'Garder les élingues à 45° ou plus', g: 2, w: 'Élingage',
    d: "Plus les élingues sont **à plat**, plus la force dans chaque élingue augmente. À 30°, chaque élingue porte **tout le poids** de la charge.",
    p: [
      "Gardez au moins **45°** entre chaque élingue et l'horizontale, et visez **60°**. Sous 45°, prenez des élingues plus longues ou une **poutre d'écartement** : elle empêche les élingues d'être trop à plat.",
      "À 60°, la force dans chaque élingue est multipliée par **1,15**. À 45°, elle est multipliée par **1,41**. À 30°, elle **double**.",
      "Utilisez une élingue droite, **sans nœud ni torsion** : un nœud réduit beaucoup la résistance de l'élingue. Si elle est abîmée, retirez-la du service.",
      "Mettez des **protections** sur les arêtes vives de la charge : une arête vive peut couper ou user l'élingue.",
      "La charge nominale de l'élingue change selon le **type d'élingage** : **vertical**, **nœud coulant** ou **panier**. En nœud coulant, cette charge nominale est plus basse : lisez l'étiquette.",
    ],
    r: "Gardez les élingues à 45° ou plus, protégées des arêtes vives, sans nœud ni torsion.",
    img: "La même charge de 2 t pend à des élingues à 60°, à 45° et à 30°. Le chiffre du bas multiplie la force dans chaque élingue. Sous 45°, l'élingage ne convient pas.",
  },
  {
    t: 'Centre de gravité et crochet', h: 'Centrer le crochet sur la charge', g: 2, w: 'Équilibre',
    d: "Si le crochet est à côté du **centre de gravité**, la charge **penche** en quittant le sol. Elle peut alors glisser hors des élingues.",
    p: [
      "Repérez le **centre de gravité** de la charge, le point où son poids s'équilibre. Placez le crochet juste au-dessus pour lever **à la verticale**, sans tirer ni traîner la charge (RSST, art. 255, 2°). Une levée en biais fait balancer la charge au décollage.",
      "Accrochez l'élingue **au fond du crochet** : sur la pointe, le crochet porte beaucoup moins. Vérifiez ensuite que le **linguet**, la petite barrière du crochet, est fermé.",
      "Montez la charge de **quelques centimètres**, puis arrêtez : c'est la **levée d'essai**. Vérifiez que la charge reste droite, que les élingues tiennent et que le **frein** retient la charge.",
    ],
    r: "Centrez le crochet au-dessus du centre de gravité, puis faites une levée d'essai.",
    img: "Le crochet au-dessus du centre de gravité (point jaune) garde la charge droite pendant la levée d'essai, à quelques centimètres du sol. Le crochet à côté de ce point fait pencher la charge.",
  },
  {
    t: 'Zone de levage et personnes', h: 'Garder la zone sous la charge libre', g: 3, w: 'Personnes',
    d: "Une charge suspendue peut **tomber** à tout moment sur la zone qui se trouve dessous.",
    p: [
      "Faites passer la charge **à côté des personnes**, pas au-dessus d'elles (RSST, art. 255, 6°). **Klaxonnez** avant de déplacer le pont : le klaxon avertit les personnes, mais il ne les protège pas d'une chute de la charge.",
      "Le crochet transporte **des charges seulement**. Ne montez jamais sur le crochet, la charge ou une élingue : au moindre mouvement, vous pouvez chuter (RSST, art. 255, 7°).",
      "Restez à votre poste tant que la charge est **suspendue** : elle peut tomber ou être heurtée (RSST, art. 255, 5°). Déposez-la avant de partir. À la fin du quart, montez aussi le crochet plus haut que les têtes et coupez le courant : le crochet reste hors de portée.",
      "L'**élingueur**, la personne qui attache la charge, guide une charge longue à distance avec un **câble guide** (RSST, art. 255, 4°). Près de la charge, ses mains peuvent être coincées contre un obstacle.",
      "Si vous déplacez le pont avec la boîte de commande, **marchez à côté** de la charge, face au trajet. Gardez une voie libre pour vous retirer.",
      "Mettez des **cônes, des balises ou un ruban** autour de la zone de levage : les passants voient sa limite.",
    ],
    r: "Faites passer la charge à côté des personnes ; restez au poste tant qu'elle est suspendue.",
    img: "Le trajet de la charge (pointillé vert) fait le tour du poste de travail. Des cônes marquent la zone, et la zone sous la charge reste libre.",
  },
  {
    t: 'Balancement de la charge', h: 'Démarrer et arrêter en douceur', g: 3, w: 'Balancement',
    d: "Si le pont ou le chariot démarre ou s'arrête **trop vite**, la charge **se balance**. Elle peut alors frapper une personne ou un objet.",
    p: [
      "Démarrez en **vitesse lente**, puis ralentissez **tôt** près des obstacles et avant la dépose.",
      "Attendez que le pont soit **arrêté** avant de changer de direction : un changement de sens brusque fait balancer la charge.",
      "Pour arrêter le balancement, attendez que la charge arrive au bout de sa course. Faites alors un **petit mouvement** dans le **même sens** qu'elle.",
      "Transportez la charge **le plus bas possible**, juste au-dessus des obstacles : elle balance moins et tombe de moins haut.",
    ],
    r: "Démarrez en vitesse lente, ralentissez tôt et arrêtez avant de changer de direction.",
    img: "Démarrage brusque : la charge reste en arrière, puis elle se balance. Démarrage en vitesse lente : la charge reste presque immobile.",
  },
  {
    t: "Énergie et cadenassage", h: 'Cadenasser avant l\'entretien', g: 4, w: 'Énergie',
    d: "Pendant un entretien, un pont qui **démarre** peut coincer le travailleur. Les **barres collectrices** amènent le courant au pont. Elles sont sous tension : les toucher cause une **électrisation**.",
    p: [
      "Avant un **entretien**, une **réparation** ou un **déblocage**, **cadenassez** le pont (RSST, art. 195 à 207).",
      "Mettez le **sectionneur principal** à Arrêt, puis posez votre **cadenas personnel** : vous seul pouvez alors remettre le courant.",
      "Montez sur le pont seulement **avec l'autorisation de votre superviseur**. Restez **loin des barres collectrices** : elles sont sous tension.",
      "Si le **courant coupe** pendant que la charge est en l'air, relâchez tous les boutons. Le pont reste alors immobile au retour du courant. Faites dégager la zone sous la charge. Restez à votre poste et surveillez la charge.",
    ],
    r: "Avant l'entretien, mettez le sectionneur à Arrêt et posez votre cadenas personnel.",
    img: "Le sectionneur principal passe à Arrêt, puis le cadenas personnel le bloque : le pont reste arrêté pendant l'entretien.",
  },
];

// ------------------------------------------------------------------ Section 4 : signaux (demande 279)
// Rôle du signaleur : dernière vignette de la section Signaux (autrefois fiche de la Sécurité ; t garde l'illustration)
export const SIGNAL_ROLE = {
  t: 'Communication et signaux', h: 'Suivre les signaux du signaleur', w: 'Signaleur',
  d: "Un signal mal compris entraîne un **mauvais mouvement**, et la charge peut alors frapper l'élingueur.",
  p: [
    "Si vous voyez mal la charge, faites-vous guider par un **signaleur**, la personne désignée pour donner les signaux.",
    "Le signaleur utilise les **signaux à bras normalisés**. Lui seul donne les signaux de mouvement.",
    "**Toute personne** peut donner le signal d'**arrêt d'urgence**. Dès que vous le voyez, arrêtez tout de suite.",
    "Si un signal est **flou**, arrêtez et faites-le répéter.",
  ],
  r: "Suivez le signaleur ; au signal d'arrêt d'urgence ou devant un signal flou, arrêtez.",
  img: "Les signaux à bras : monter, descendre, déplacer le pont, déplacer le chariot, arrêt, arrêt d'urgence.",
};

// ------------------------------------------------------------------ Signaux à bras normalisés
export const SIGNALS = [
  { id: 'monter', t: 'Monter', d: "Le signaleur lève l'avant-bras à la verticale, l'index pointé vers le haut. Sa main fait de petits cercles." },
  { id: 'descendre', t: 'Descendre', d: "Le signaleur tend le bras vers le bas, l'index pointé vers le sol. Sa main fait de petits cercles." },
  { id: 'pont', t: 'Déplacer le pont', d: "Le signaleur tend le bras vers l'avant, la main ouverte et un peu levée. Sa main pousse dans le sens du déplacement." },
  { id: 'chariot', t: 'Déplacer le chariot', d: "Le signaleur tourne la paume vers le haut et ferme les doigts. Son pouce indique le sens du déplacement." },
  { id: 'arret', t: 'Arrêt', d: "Le signaleur tend un bras à l'horizontale, la paume vers le bas. Il le balance lentement de gauche à droite." },
  { id: 'urgence', t: "Arrêt d'urgence", d: "Le signaleur tend un bras à l'horizontale, la paume vers le bas. Il balance vite la main de gauche à droite." },
  { id: 'lentement', t: 'Lentement', d: "Le signaleur fait le signal du mouvement avec une main. Il tient l'autre main immobile devant la première." },
];

// ------------------------------------------------------------------ Étape 2 : pièces du pont roulant
// id : nom de l'objet 3D (src/crane.js) ; g : groupe ; s : pièce clé (★) ;
// d : à quoi elle sert ; r : règle de sécurité ; view : angle de caméra.
// Ordre (demande 264) : vue d'ensemble, puis les commandes et les pièces qui protègent, la structure à la fin.
export const PART_GROUPS = ['Vue d\'ensemble', 'Commandes et sécurité', 'Crochet et palan', 'Accessoires de levage', 'Structure'];
export const PARTS = [
  { id: 'pont', g: 0, s: true, n: 'Pont roulant (vue d\'ensemble)', d: "Le pont roulant lève et déplace des charges dans un bâtiment. Il roule sur 2 rails fixés en hauteur. Le pont roule, le chariot traverse et le palan lève : ce sont ses 3 mouvements.", r: "Le pont roulant couvre toute la zone de travail : la charge peut passer au-dessus de n'importe quel poste. Planifiez le trajet avant de lever." },
  { id: 'urgence', g: 1, s: true, n: "Bouton d'arrêt d'urgence", d: "Le bouton rouge en forme de champignon coupe tous les mouvements. Tournez-le pour le déverrouiller, puis appuyez sur Marche.", r: "Faites l'essai du bouton au début du quart. En cas de doute pendant le travail, appuyez dessus." },
  { id: 'boite', g: 1, s: true, n: 'Boîte de commande', d: "La boîte de commande suspendue porte les boutons des mouvements, le klaxon et l'arrêt d'urgence. Le premier cran d'un bouton donne la vitesse lente, et le deuxième cran, la vitesse rapide.", r: "Quand vous relâchez un bouton, le mouvement s'arrête. Laissez chaque bouton revenir seul à sa place." },
  { id: 'marques', g: 1, s: true, n: 'Marques de direction', d: "Sur le pont et au sol, des lettres marquent le nord, le sud, l'est et l'ouest. Elles correspondent aux boutons de la boîte de commande.", r: "Avant chaque mouvement, vérifiez la marque de direction : la charge part alors dans le sens voulu." },
  { id: 'plaque', g: 1, s: true, n: 'Plaque de charge nominale', d: "La plaque indique la charge nominale, le poids maximal que le pont peut lever. Elle se lit du sol.", r: "Gardez le poids de la charge et des accessoires sous cette valeur." },
  { id: 'klaxon', g: 1, s: false, n: 'Klaxon', d: "Le klaxon avertit les personnes avant et pendant un mouvement.", r: "Klaxonnez avant de déplacer le pont près des travailleurs." },
  { id: 'sectionneur', g: 1, s: true, n: 'Sectionneur principal', d: "Le sectionneur, au mur, coupe l'alimentation électrique du pont roulant.", r: "Pour l'entretien, mettez-le à Arrêt, puis cadenassez-le. Chaque travailleur pose son propre cadenas." },
  { id: 'collecteur', g: 1, s: false, n: 'Barres collectrices', d: "Les barres collectrices longent le chemin de roulement et amènent le courant au pont.", r: "Les barres sont sous tension : les toucher cause une électrisation. Approchez-vous des barres seulement après le cadenassage." },
  { id: 'gyrophare', g: 1, s: false, n: 'Gyrophare et point lumineux', d: "Le gyrophare tourne pendant les mouvements. Le point lumineux au sol montre où se trouve la charge.", r: "Même avec le point lumineux, regardez la charge pendant tout le trajet." },
  { id: 'feston', g: 1, s: false, n: 'Feston', d: "Le feston est formé de câbles électriques souples, suspendus à des porte-câbles qui roulent sur un rail. Ces câbles alimentent le palan et la boîte de commande.", r: "Tenez la boîte de commande par son boîtier, sans tirer sur son câble. Au début du quart, vérifiez que ce câble n'a ni entaille ni usure." },
  { id: 'crochet', g: 2, s: true, n: 'Crochet', d: "Le crochet reçoit les élingues. Il pivote pour orienter la charge.", r: "Retirez du service un crochet ouvert ou tordu. Placez l'élingue au fond du crochet : sur la pointe, le crochet porte beaucoup moins." },
  { id: 'linguet', g: 2, s: true, n: 'Linguet de sécurité', d: "Le linguet ferme l'ouverture du crochet. Il empêche les élingues de sortir du crochet.", r: "Si le linguet est absent, bloqué ouvert ou cassé, retirez le crochet du service." },
  { id: 'cable', g: 2, s: true, n: 'Câble de levage', d: "Le câble d'acier relie le tambour au bloc-crochet. Il passe plusieurs fois dans les poulies : ce montage s'appelle le mouflage.", r: "Si le câble a des fils cassés, un écrasement, une boucle ou de la rouille, retirez le pont du service. Avisez ensuite votre superviseur." },
  { id: 'fdc', g: 2, s: true, n: 'Fin de course haute', d: "L'interrupteur de fin de course arrête la montée avant que le bloc-crochet touche le tambour.", r: "Faites l'essai au début du quart, à vide et lentement. Pendant le travail, arrêtez vous-même la montée avant la fin de course." },
  { id: 'palan', g: 2, s: true, n: 'Palan', d: "Le palan monte et descend la charge. Il comprend le moteur de levage, le réducteur, le tambour et le frein.", r: "Faites une levée d'essai à quelques centimètres du sol et vérifiez que le frein du palan retient la charge sans glisser." },
  { id: 'tambour', g: 2, s: true, n: 'Tambour', d: "Le tambour enroule le câble de levage dans des rainures. Il tourne dans un sens pour monter, dans l'autre pour descendre.", r: "Gardez au moins 2 tours de câble sur le tambour quand le crochet est au plus bas. Ces tours soulagent la fixation du câble." },
  { id: 'bloc', g: 2, s: true, n: 'Bloc-crochet', d: "Le bloc-crochet porte les poulies et le crochet. Son poids garde le câble tendu à vide.", r: "À vide, le bloc-crochet balance aussi. Déplacez-le lentement, loin des personnes." },
  { id: 'chariot', g: 2, s: true, n: 'Chariot', d: "Le chariot porte le palan. Il roule sur les poutres principales, d'un côté à l'autre de la travée.", r: "Comme le pont, le chariot fait balancer la charge quand il démarre. Démarrez doucement." },
  { id: 'elingue', g: 3, s: true, n: 'Élingue en sangle', d: "La sangle en polyester entoure la charge. Elle laisse les surfaces intactes. Une étiquette indique sa charge nominale.", r: "Si la sangle a une coupure, une brûlure ou une étiquette illisible, retirez-la du service." },
  { id: 'chaine', g: 3, s: false, n: 'Élingue en chaîne', d: "L'élingue en chaîne d'alliage résiste aux arêtes et à la chaleur. Une plaque indique sa charge nominale.", r: "Si un maillon est allongé, tordu ou usé, retirez l'élingue du service." },
  { id: 'guide', g: 3, s: true, n: 'Câble guide', d: "Le câble guide part de la charge. L'élingueur le tient pour contrôler la rotation et le balancement.", r: "Guidez la charge avec le câble guide, à distance : près de la charge, vos mains peuvent être coincées contre un obstacle." },
  { id: 'manille', g: 3, s: false, n: 'Manille', d: "La manille relie une élingue à un point de levage, et son axe se visse.", r: "Vissez l'axe à fond : un axe mal vissé peut se dévisser quand la charge bouge. Utilisez seulement l'axe d'origine : il est fait pour la charge nominale de la manille." },
  { id: 'palonnier', g: 3, s: false, n: 'Palonnier', d: "Le palonnier est une poutre de levage. Il répartit la charge également entre les élingues.", r: "Le palonnier a sa propre plaque de charge nominale. Son poids compte dans le poids à lever." },
  { id: 'poutre', g: 4, s: true, n: 'Poutres principales', d: "Les 2 poutres principales traversent la travée. Elles portent le chariot et la charge. La plaque fixée sur une poutre indique la charge nominale.", r: "Une charge trop lourde peut déformer la structure. Restez sous la charge nominale du pont." },
  { id: 'butoirs', g: 4, s: true, n: 'Butoirs et arrêts de fin de voie', d: "Les butoirs amortissent le choc au bout des rails. Les arrêts de fin de voie empêchent le pont et le chariot de sortir des rails.", r: "Les butoirs servent seulement en dernier recours. Passez en vitesse lente près des extrémités." },
  { id: 'chemin', g: 4, s: false, n: 'Chemin de roulement', d: "Le chemin de roulement compte 2 poutres fixées aux colonnes du bâtiment. Elles portent les rails du pont d'un bout à l'autre de la travée, l'espace que le pont couvre.", r: "Un objet posé sur le chemin de roulement peut tomber au passage du pont. Gardez le chemin de roulement dégagé." },
  { id: 'sommier', g: 4, s: true, n: 'Sommiers', d: "Les sommiers soutiennent les 2 extrémités des poutres principales. Ils portent les galets qui roulent sur les rails.", r: "Un bruit anormal ou un pont qui se met en travers signale un problème de galet. Arrêtez le pont et avisez votre superviseur." },
  { id: 'galets', g: 4, s: false, n: 'Galets de roulement', d: "Les galets roulent sur les rails du chemin de roulement. Un moteur fait tourner les galets, et un frein arrête le pont.", r: "Le pont roule sur une certaine distance avant de s'arrêter. Ralentissez tôt, surtout avec une charge lourde." },
];

// ------------------------------------------------------------------ Questionnaires
// s : étape (theory = Sécurité, discover = Le pont roulant) ; c : index de la bonne réponse.
export const QUIZ = [
  { s: 'theory', r: 'Cadre légal (Québec)', q: "Au Québec, quel organisme a le mandat de faire respecter la Loi sur la santé et la sécurité du travail ?", a: ["La CNESST", "La Régie du bâtiment du Québec", "Le ministère des Transports du Québec", "L'association patronale du secteur"], c: 0, e: "La CNESST fait respecter la Loi sur la santé et la sécurité du travail et ses règlements (RSST). Ses inspecteurs visitent les lieux de travail. S'ils voient une situation à risque, ils peuvent arrêter les travaux (LSST, art. 186)." },
  { s: 'theory', r: 'Cadre légal (Québec)', q: "Une personne nouvellement embauchée connaît les boutons de la boîte de commande. Peut-elle utiliser le pont roulant ?", a: ["Non, pas avant une formation théorique et pratique", "Oui, si elle lit d'abord la plaque de charge nominale du pont", "Oui, si un collègue expérimenté la regarde faire", "Non, seul le superviseur peut utiliser le pont"], c: 0, e: "En plus des boutons, la personne apprend à vérifier le pont, à élinguer et à lire les signaux. Un formateur lui donne une formation théorique et pratique (RSST, art. 254.1)." },
  { s: 'theory', r: 'Cadre légal (Québec)', q: "Quelle norme donne les règles pour construire, vérifier et utiliser un pont roulant ?", a: ["CSA B167", "CSA B335", "CSA Z94.1", "CSA Z462"], c: 0, e: "La norme CSA B167 porte sur les ponts roulants, les portiques et les palans. La norme CSA B335 porte sur les chariots élévateurs." },
  { s: 'theory', r: 'Charge nominale', q: "Le pont a une charge nominale de 5 t. La charge pèse 4,9 t et le palonnier 0,3 t. Que faites-vous ?", a: ["Je ne lève pas : le total est de 5,2 t", "Je lève : la charge seule pèse moins de 5 t", "Je lève en vitesse lente pour réduire l'effort", "Je lève : le limiteur bloquera une surcharge"], c: 0, e: "Le poids des accessoires compte : 4,9 t plus 0,3 t donnent 5,2 t. Ce total dépasse la charge nominale de 5 t. La vitesse lente laisse le poids inchangé. Le limiteur protège le pont, mais il ne sert pas à peser la charge." },
  { s: 'theory', r: 'Charge nominale', q: "Le pont a un limiteur de charge. Vous ne connaissez pas le poids de la caisse. Que faites-vous ?", a: ["Je trouve le poids de la caisse avant de lever", "Je lève : le limiteur bloque si c'est trop lourd", "Je lève de quelques centimètres pour voir si le limiteur bloque", "Je lève en vitesse lente pour ménager le pont"], c: 0, e: "Le limiteur ne sert pas à peser. Une élingue peut casser avant que le limiteur bloque la levée. Cherchez le poids sur le bon de livraison ou sur la pièce." },
  { s: 'theory', r: 'Élingage et angle des élingues', q: "Les 2 élingues font un angle de 30° avec l'horizontale. Que faites-vous ?", a: ["Je prends des élingues plus longues", "Je lève : à 30°, chaque élingue porte la moitié", "Je lève lentement pour réduire la force des élingues", "Je protège les coins de la charge, puis je lève"], c: 0, e: "À 30°, la force dans chaque élingue double : chaque élingue porte alors tout le poids de la charge. Lever lentement laisse cette force inchangée. Gardez au moins 45°, et visez 60° : prenez des élingues plus longues ou une poutre d'écartement." },
  { s: 'theory', r: 'Élingage et angle des élingues', q: "La charge pèse 2 000 kg. Les 2 élingues font un angle de 30° avec l'horizontale. Quelle force porte chaque élingue ?", a: ["2 000 kg", "1 000 kg", "1 150 kg", "4 000 kg"], c: 0, e: "Avec des élingues verticales, chaque élingue porterait la moitié du poids, soit 1 000 kg. À 30°, cette force double : 1 000 kg multipliés par 2 donnent 2 000 kg. Cet angle est sous 45° : prenez des élingues plus longues." },
  { s: 'theory', r: 'Élingage et angle des élingues', q: "Une élingue a une charge nominale de 2 000 kg en levage vertical. Vous l'utilisez en nœud coulant. Que faites-vous ?", a: ["Je lis l'étiquette : en nœud coulant, la valeur est plus basse", "Je compte 2 000 kg : le type d'élingage ne change pas la valeur", "Je compte 4 000 kg : le nœud coulant serre mieux la charge", "Je compte 2 000 kg si l'angle reste de 60° ou plus"], c: 0, e: "En nœud coulant, l'élingue se plie autour de la charge : sa charge nominale baisse. L'étiquette donne la valeur pour chaque type d'élingage : vertical, nœud coulant et panier." },
  { s: 'theory', r: 'Centre de gravité et crochet', q: "Pourquoi arrêter la charge à quelques centimètres du sol après le décollage ?", a: ["Pour vérifier l'équilibre, les élingues et le frein", "Pour laisser le limiteur peser la charge", "Pour laisser le câble se placer dans les rainures du tambour", "Pour vérifier que la vitesse lente fonctionne"], c: 0, e: "Près du sol, un problème d'équilibre, d'élingage ou de frein se voit tôt : la charge reste près du sol. Si la charge penche, déposez-la et corrigez l'élingage." },
  { s: 'theory', r: 'Centre de gravité et crochet', q: "Le crochet est à 1 m du centre de la caisse. Que faites-vous avant de lever ?", a: ["Je centre le crochet avec le pont ou le chariot", "Je lève lentement : la caisse va se centrer seule sous le crochet", "Je demande à l'élingueur de retenir la caisse", "Je raccourcis une élingue pour compenser l'écart"], c: 0, e: "Une levée en biais fait balancer la charge au décollage. La charge peut frapper l'élingueur, et le câble peut sortir des rainures du tambour. Centrez le crochet avec le pont ou le chariot avant de lever." },
  { s: 'theory', r: 'Balancement de la charge', q: "Après un arrêt, la charge se balance vers le nord. Comment arrêter le balancement ?", a: ["Un petit mouvement vers le nord", "Un mouvement rapide vers le sud, contre la charge", "L'élingueur retient la charge avec les mains", "Je descends la charge au sol en vitesse rapide"], c: 0, e: "Un petit mouvement dans le sens du balancement replace le crochet au-dessus de la charge. Un mouvement rapide en sens contraire augmente le balancement." },
  { s: 'theory', r: 'Zone de levage et personnes', q: "Un travailleur est à son poste, sur le trajet de la charge. Que faites-vous ?", a: ["Je klaxonne, puis je contourne ou j'attends qu'il parte", "Je monte la charge plus haut que sa tête et je passe au-dessus", "Je klaxonne et je passe vite au-dessus de son poste", "Je passe en vitesse lente au-dessus de son poste"], c: 0, e: "Une charge suspendue peut tomber à tout moment, même haute, en vitesse lente ou après le klaxon. Faites passer la charge à côté des personnes." },
  { s: 'theory', r: 'Balancement de la charge', q: "À quelle hauteur transportez-vous la charge ?", a: ["Le plus bas possible, juste au-dessus des obstacles", "Le plus haut possible, au-dessus des têtes", "À la hauteur des yeux, pour bien la voir", "Au ras du sol, pour pouvoir la poser vite en cas de besoin"], c: 0, e: "Une charge basse tombe de moins haut et balance moins. Gardez-la juste assez haute pour passer au-dessus des obstacles sans les toucher." },
  { s: 'theory', r: 'Zone de levage et personnes', q: "Un collègue veut monter sur le crochet pour atteindre un luminaire au plafond. Que faites-vous ?", a: ["Je refuse : le pont roulant lève des charges seulement", "J'accepte s'il porte un harnais attaché au bloc-crochet", "J'accepte si je monte le crochet en vitesse lente", "J'accepte s'il se tient à la charge, pas au crochet"], c: 0, e: "Une personne sur le crochet peut chuter au moindre mouvement imprévu. Pour le travail en hauteur, utilisez un équipement conçu pour lever des personnes." },
  { s: 'theory', r: 'Zone de levage et personnes', q: "Vous déplacez une charge avec la boîte de commande. Où marchez-vous ?", a: ["À côté de la charge, face au trajet", "Devant la charge, à reculons, pour la voir", "Sous la charge, pour la garder droite", "Derrière la charge, près de l'élingue"], c: 0, e: "À côté de la charge, vous voyez à la fois la charge et le trajet. À reculons, vous pouvez trébucher, et sous la charge, vous êtes dans la zone de chute. Marchez à côté de la charge, face au trajet." },
  { s: 'signals', q: "Un travailleur qui n'est pas le signaleur fait le signal d'arrêt d'urgence. Que faites-vous ?", a: ["J'arrête tout de suite", "Je continue : seul le signaleur donne les signaux", "Je demande au signaleur de confirmer", "Je termine le mouvement, puis j'arrête"], c: 0, e: "Toute personne peut donner le signal d'arrêt d'urgence. Arrêtez tout de suite : cette personne voit peut-être une situation à risque hors de votre vue." },
  { s: 'signals', q: "Le signaleur fait un signal que vous ne comprenez pas. Que faites-vous ?", a: ["J'arrête et je fais répéter le signal", "Je fais le mouvement le plus probable, lentement", "Je continue le mouvement en cours", "Je klaxonne et je continue le mouvement"], c: 0, e: "Devant un signal flou, arrêtez et faites répéter le signal : vous faites alors le mouvement que le signaleur demande. Un signal mal compris peut amener la charge sur l'élingueur." },
  { s: 'theory', r: 'Inspection et fin de course', q: "À quoi sert la fin de course haute ?", a: ["À couper la montée si le bloc-crochet s'approche du tambour", "À arrêter la montée à la bonne hauteur pendant chaque levage", "À réduire la vitesse de montée près du plafond", "À bloquer la montée si la charge est trop lourde"], c: 0, e: "La fin de course haute est une sécurité, pas une commande. Faites-en l'essai au début du quart, à vide et lentement. Ensuite, arrêtez toujours la montée vous-même." },
  { s: 'theory', r: 'Inspection et fin de course', q: "Pendant l'inspection, vous trouvez des fils cassés sur le câble de levage. Que faites-vous ?", a: ["J'étiquette le pont hors service et j'avise mon superviseur", "J'utilise le pont seulement pour des charges légères", "Je coupe les fils qui dépassent et je continue", "Je note le défaut et je fais la levée prévue"], c: 0, e: "Un câble endommagé peut casser sans avertir, même avec une charge légère. Le pont reste hors service jusqu'à la réparation." },
  { s: 'theory', r: 'Énergie et cadenassage', q: "Une pièce est coincée dans le chariot. Le mécanicien doit monter pour la débloquer. Que faut-il faire avant qu'il monte ?", a: ["Mettre le sectionneur principal à Arrêt et le cadenasser", "Appuyer sur l'arrêt d'urgence de la boîte de commande", "Monter le crochet au plus haut, hors du passage", "Dire au pontier de ne pas toucher aux boutons"], c: 0, e: "Un déblocage demande un cadenassage, comme un entretien ou une réparation. Un arrêt d'urgence se réarme, et un avertissement s'oublie : seul le cadenas empêche un démarrage imprévu (RSST, art. 195 à 207)." },
  { s: 'theory', r: 'Énergie et cadenassage', q: "Le courant coupe pendant que la charge est en l'air. Que faites-vous ?", a: ["Je relâche les boutons et je reste à mon poste", "Je pars chercher le mécanicien, puis je reviens près de la charge", "J'appuie plusieurs fois sur Monter pour relancer", "Je demande à l'élingueur de soutenir la charge"], c: 0, e: "Relâchez les boutons : au retour du courant, le pont reste immobile. Restez à votre poste et faites dégager la zone sous la charge jusqu'à la dépose." },
  { s: 'theory', r: 'Zone de levage et personnes', q: "La charge est en l'air et vous devez quitter le poste. Que faites-vous ?", a: ["Je dépose la charge avant de partir", "Je monte la charge au-dessus des têtes et je pars", "Je coupe le courant au sectionneur et je pars", "J'appuie sur l'arrêt d'urgence et je pars"], c: 0, e: "Une charge suspendue peut tomber ou être heurtée. Déposez-la avant de quitter le poste." },
  { s: 'theory', r: 'Zone de levage et personnes', q: "Une poutre de 6 m tourne pendant le transport. Comment l'élingueur la contrôle-t-il ?", a: ["Avec un câble guide, loin de la charge", "Avec les mains, du côté opposé à la colonne", "Devant la poutre, pour la freiner", "Avec une barre, en poussant le bout"], c: 0, e: "Près de la charge, l'élingueur peut être coincé entre la charge et un obstacle. Avec le câble guide, il reste à distance." },
  { s: 'discover', q: "Quelle pièce empêche les élingues de sortir du crochet ?", a: ["Le linguet de sécurité", "Le bloc-crochet", "La goupille de la manille", "Le tambour"], c: 0, e: "Le linguet ferme l'ouverture du crochet. S'il est cassé, absent ou bloqué ouvert, retirez le crochet du service." },
  { s: 'discover', q: "Sur la boîte de commande, quel bouton coupe tous les mouvements ?", a: ["Le bouton d'arrêt d'urgence", "Le bouton Marche de la boîte", "Le bouton Vitesse 2", "Le bouton Descendre"], c: 0, e: "Le bouton rouge en forme de champignon coupe tous les mouvements. Faites-en l'essai au début du quart." },
  { s: 'discover', q: "Où lisez-vous la charge maximale que le pont peut lever ?", a: ["Sur la plaque de charge nominale", "Sur l'étiquette de chaque élingue", "Sur la boîte de commande", "Sur le sectionneur principal"], c: 0, e: "La plaque est fixée sur une poutre et se lit du sol. L'étiquette de l'élingue donne seulement la charge nominale de l'élingue." },
  { s: 'discover', q: "À quoi servent les marques N, S, E, O ?", a: ["À relier chaque bouton au sens du mouvement", "À indiquer le chemin vers les sorties de secours", "À délimiter la zone de levage au sol", "À indiquer où ranger la boîte de commande"], c: 0, e: "Vérifiez la marque avant chaque mouvement : la charge part alors dans le sens voulu." },
  { s: 'discover', q: "Quand le crochet est au plus bas, combien de tours de câble doivent rester sur le tambour ?", a: ["Au moins 2 tours", "Au moins un demi-tour", "Aucun, si le câble est neuf", "Au moins 10 tours"], c: 0, e: "Les tours qui restent sur le tambour soulagent la fixation du câble. Sans eux, la fixation porte toute la charge et peut céder. Gardez au moins 2 tours sur le tambour." },
  { s: 'discover', q: "Quel accessoire garde l'élingueur loin de la charge ?", a: ["Le câble guide", "Le palonnier", "La manille", "Le linguet de sécurité"], c: 0, e: "L'élingueur tient le câble guide à distance. Il contrôle la rotation de la charge sans se placer près d'elle." },
  { s: 'discover', q: "Quelle pièce coupe l'alimentation du pont pour l'entretien ?", a: ["Le sectionneur principal", "Le bouton d'arrêt d'urgence", "La fin de course haute", "Le bouton Marche"], c: 0, e: "Le sectionneur coupe le courant de tout le pont. Une autre personne peut réarmer l'arrêt d'urgence, mais pas retirer votre cadenas. Pour l'entretien, cadenassez le sectionneur." },
  { s: 'discover', q: "À quoi sert un palonnier ?", a: ["À répartir la charge également entre les élingues", "À augmenter la charge nominale du pont roulant", "À remplacer les élingues usées", "À amortir le balancement de la charge"], c: 0, e: "Il a sa propre plaque de charge nominale, et son poids compte dans le poids à lever." },
];

// Réglages : phrase dite pour essayer la voix choisie (comme le chariot)
export const VOICE_ESSAI = "Bienvenue dans cette formation sur l'utilisation sécuritaire du pont roulant.";

export const QUIZ_INVITE = "Vous avez vu toutes les vignettes de la section. Faites le quiz pour vérifier ce que vous avez retenu.";

// ------------------------------------------------------------------ Étape 4 : règles d'or
// art : illustration déjà vue (th = fiche de sécurité, sig = signal, img = carte de démonstration)
export const GOLDEN_RULES = [
  // ordre de la journée de travail (demande 264) : inspection, levage, déplacement, fin de quart, entretien
  { r: 'Inspectez le pont et les accessoires avant chaque quart', art: { th: 'Inspection et fin de course' } },
  { r: 'Respectez la charge nominale, accessoires compris', art: { th: 'Charge nominale' } },
  { r: 'Gardez les élingues à 45° ou plus, idéalement à 60°', art: { th: 'Élingage et angle des élingues' } },
  { r: "Centrez le crochet sur la charge et faites une levée d'essai près du sol", art: { th: 'Centre de gravité et crochet' } },
  { r: 'Klaxonnez, puis faites passer la charge à côté des personnes', art: { gold: 4 } },
  { r: 'Démarrez et arrêtez doucement', art: { th: 'Balancement de la charge' } },
  { r: 'Si un signal est flou, arrêtez et faites-le répéter', art: { th: 'Communication et signaux' } },
  { r: 'Ne montez jamais sur le crochet ni sur la charge', art: { gold: 5 } },
  { r: 'Déposez la charge avant de quitter le poste', art: { gold: 9 } },
  { r: "Cadenassez le sectionneur avant l'entretien", art: { th: 'Énergie et cadenassage' } },
].map((g, i) => ({ ...g, v: `Règle ${i + 1}. ${g.r}.` }));

export const READY = [
  { s: 'Je reconnais les situations à risque et les règles de prévention.', tab: 'theory' },
  { s: "Je calcule l'effet de l'angle des élingues sur la force.", tab: 'theory' },
  { s: 'Je connais les signaux à bras normalisés.', tab: 'signals' },
  { s: 'Je nomme les pièces clés du pont roulant et leur fonction.', tab: 'discover' },
  { s: 'Je sais quel geste prévient chaque situation de la section Prévention.', tab: 'demo' },
  { s: "Je vérifie chaque point de l'inspection avant utilisation.", tab: 'ex' },
];

export const NEXT_PATH = [
  { t: 'Pratique au simulateur', d: "Vous faites les exercices notés de la section Simulateur." },
  { t: 'Pratique supervisée', d: "Vous utilisez un vrai pont roulant avec votre formateur, d'abord à vide." },
  { t: 'Évaluation', d: "Le formateur évalue l'inspection, l'élingage et les manœuvres." },
  { t: "Autorisation de l'employeur", d: "L'employeur autorise le pontier à utiliser les ponts roulants de son milieu de travail." },
  { t: 'Mise à jour', d: "Une formation de rappel a lieu selon la politique de l'employeur et à chaque changement d'équipement." },
];

// ------------------------------------------------------------------ Inspection avant utilisation
// 8 points au lieu de 12 (demande 186 du chariot) : les vérifications faites au même endroit ou par le même essai
// sont regroupées, sans en perdre aucune. Source : CNESST, « Gréage et levage : guide de sécurité », p. 108
// (palans électriques et ponts roulants : commandes, câble, crochet et linguet, freins, fin de course chaque jour) ;
// RSST, art. 254.1, 5° (inspection avant l'utilisation).
// Ordre (demande 264) : celui de la fiche Inspection et de son image, le visuel d'abord, puis les essais à vide.
// cat : page de l'inspection (tour visuel, puis élingues et essais à vide, 4 cartes par page, comme le chariot).
// ok : le point est conforme ; bad : les défectuosités possibles (une par dessin, src/inspection-art.js), une seule est tirée au hasard.
export const INSPECTION = [
  { k: 'zone', cat: 'Tour visuel', t: 'Zone de travail', ok: 'La zone est dégagée, et le trajet du pont est libre.', bad: ['Une échelle est appuyée contre le chemin de roulement.'] },
  { k: 'plaque', cat: 'Tour visuel', t: 'Plaque de charge nominale', ok: 'La plaque se lit du sol : 5 t.', bad: ['La plaque est absente : la charge nominale est inconnue.'] },
  { k: 'cable', cat: 'Tour visuel', t: 'Câble de levage', ok: 'Le câble est propre et bien enroulé, sans fil cassé.', bad: ['Le câble a plusieurs fils cassés et un écrasement.'] },
  { k: 'crochet', cat: 'Tour visuel', t: 'Crochet et linguet', ok: 'Le crochet est sans fissure, son ouverture est normale, et il pivote librement. Le linguet se ferme seul sur le crochet.', bad: ['Le crochet est déformé : son ouverture est plus large que la normale.', 'Le linguet est cassé et reste ouvert.'] },
  { k: 'elingue', cat: 'Élingues et essais', t: 'Élingues', ok: 'Les sangles sont sans coupure, et leurs étiquettes sont lisibles.', bad: ['Une sangle a une coupure et une étiquette illisible.'] },
  { k: 'boite', cat: 'Élingues et essais', t: 'Boîte de commande et directions', ok: 'Le boîtier est intact, et chaque bouton porte une inscription lisible. Les mouvements correspondent aux lettres N, S, E, O.', bad: ['Un bouton relâché reste enfoncé.', 'Le bouton Nord fait avancer le pont vers le sud.'] },
  { k: 'urgence', cat: 'Élingues et essais', t: "Arrêt d'urgence et klaxon", ok: "L'arrêt d'urgence coupe tous les mouvements. Le klaxon fonctionne.", bad: ["Le pont continue de bouger après l'arrêt d'urgence.", 'Le klaxon ne fonctionne pas.'] },
  { k: 'frein', cat: 'Élingues et essais', t: 'Frein et fin de course haute', ok: "Le crochet reste immobile quand le bouton est relâché. À vide et lentement, la montée s'arrête avant le tambour.", bad: ['Le crochet descend un peu quand le bouton est relâché.', "La montée ne s'arrête pas : le bloc-crochet s'approche du tambour."] },
];
