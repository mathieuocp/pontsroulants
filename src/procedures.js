// ---------------------------------------------------------------------------
// Remettre les étapes en ordre (section Révision, comme src/procedures.js du chariot) :
// le participant choisit les étapes dans le bon ordre et écarte les gestes à risque (pièges).
// Chaque étape a un rang : les étapes de même rang peuvent être faites dans n'importe quel ordre.
// Rédaction : les étapes et les pièges sont des libellés de boutons mélangés ; ils gardent la même
// forme (infinitif, verbe en tête), comme au chariot. La raison (why) s'adresse au participant.
// Chaque étape et chaque piège vient d'une source (commentaire en fin de ligne) :
//   [G p. N] = CNESST, Gréage et levage : guide de sécurité (2026), page imprimée N
//              (docs/sources/guide-greage-levage.txt du dépôt du chariot) ;
//   [RSST N] = Règlement sur la santé et la sécurité du travail (S-2.1, r. 13), article N
//              (docs/sources/RSST-S-2.1-r13.txt du dépôt du chariot).
// cam : prise de vue de la scène 3D derrière le panneau (et image de la carte : tools/cartes.js).
// ---------------------------------------------------------------------------

export const PROCEDURES = [
  {
    // Sources : guide Gréage et levage, p. 6, 7, 14, 15, 93, 108 ; RSST, art. 255.
    id: 'levage',
    title: 'Élingage et levage',
    icon: 'load',
    duration: '5 min',
    scene: 'caisse',
    cam: { pos: [-11.5, 3.4, 5.8], look: [-5.2, 1.3, 1.2] },
    intro: "Une caisse doit passer de l'aire de réception au poste de montage, de l'autre côté de l'atelier. Les élingues et le pont sont prêts. Faites le levage dans l'ordre, du calcul du poids jusqu'à la dépose.",
    steps: [
      { r: 1, t: "Trouver le poids de la caisse et de ses accessoires, puis le comparer à la charge nominale du pont et des élingues", why: "Le poids de la charge se détermine avant tout levage. Une charge trop lourde peut casser le câble ou une élingue." },   // [G p. 6] [G p. 108]
      { r: 2, t: "Inspecter les élingues et les manilles : étiquette, coupures, usure et déformation", why: "Un accessoire défectueux peut céder sous la charge. Retirez-le du service et signalez-le." },   // [G p. 6]
      { r: 3, t: "Placer le crochet directement au-dessus du centre de gravité de la caisse", why: "La levée se fait à la verticale. Si le crochet est décalé, la charge penche ou glisse au décollage." },   // [G p. 7] [G p. 108] [RSST 255, 2°]
      { r: 4, t: "Accrocher les élingues au fond du crochet, à 45° ou plus de l'horizontale, et vérifier que le linguet est fermé", why: "Sur la pointe, le crochet porte beaucoup moins. Sous 45°, la force dans chaque élingue augmente trop." },   // [G p. 11] [G p. 93] [RSST 255, 8°]
      { r: 5, t: "Vérifier que le trajet est libre et que des cales attendent la caisse au poste de montage", why: "Personne ne doit se trouver sous le trajet. Les cales évitent d'écraser les élingues à la dépose." },   // [G p. 15] [G p. 108]
      { r: 6, t: "Éloigner les mains, puis tendre les élingues lentement jusqu'à ce qu'elles n'aient plus de mou", why: "Une tension brusque secoue la charge. Les mains peuvent être coincées quand les élingues se tendent." },   // [G p. 14] [G p. 15]
      { r: 7, t: "Monter la caisse de quelques centimètres, puis arrêter pour vérifier l'équilibre et le frein", why: "Cette levée d'essai montre un défaut d'élingage ou un frein qui glisse, avec la charge près du sol." },   // [G p. 15] [G p. 105]
      { r: 8, t: "Transporter la caisse juste assez haut pour passer les obstacles, à côté des personnes, en démarrant et en arrêtant en douceur", why: "Une charge basse balance moins. Un démarrage ou un arrêt brusque fait balancer la charge." },   // [G p. 108] [RSST 255, 6°]
      { r: 9, t: "Déposer la caisse sur les cales et vérifier qu'elle est stable avant de retirer les élingues", why: "La charge se dépose et se cale avant le décrochage. Une charge instable peut basculer quand les élingues se détendent." },   // [G p. 14]
    ],
    traps: [
      { t: "Enrouler le câble de levage autour de la caisse pour gagner du temps", why: "Utilisez des élingues. Enroulé autour de la charge, le câble de levage s'abîme et peut casser." },   // [G p. 14] [G p. 93] [G p. 108]
      { t: "Accrocher l'élingue sur la pointe du crochet, car elle tient déjà", why: "Une charge sur la pointe peut réduire de plus de la moitié la capacité du crochet." },   // [G p. 93]
      { t: "Tirer la caisse en biais avec le pont pour la rapprocher avant de la lever", why: "La levée se fait à la verticale. Une levée en biais fait balancer la charge et ajoute une force de côté au pont." },   // [G p. 7] [RSST 255, 2° et 3°]
      { t: "Faire passer la caisse au-dessus d'un collègue qui travaille à son poste", why: "La charge suspendue peut tomber sur la zone qui se trouve dessous. Attendez que le trajet soit libre." },   // [G p. 108] [RSST 255, 6°]
      { t: "Laisser la caisse suspendue pendant la pause, le pont arrêté", why: "Une charge suspendue reste sous surveillance. Déposez-la avant de quitter le poste." },   // [G p. 108] [RSST 255, 5°]
    ],
  },
  {
    // Sources : guide Gréage et levage, p. 6, 108 et 109 ; RSST, art. 254.1, 5° et 255, 8°.
    id: 'inspection',
    title: 'Inspection avant utilisation',
    icon: 'search',
    duration: '5 min',
    scene: 'crochet',
    cam: { pos: [2.7, 2.9, 2.5], look: [0, 2.4, 0] },
    intro: "Votre quart commence. Avant le premier levage, inspectez le pont roulant et essayez ses commandes à vide. Le pont reste hors service tant qu'un défaut n'est pas corrigé.",
    steps: [
      { r: 1, t: "Lire la plaque de charge nominale et les avertissements affichés sur le pont", why: "Vous devez connaître la charge nominale du pont pour rester sous cette valeur." },   // [G p. 108]
      { r: 2, t: "Inspecter le câble de la boîte de commande : entailles, torsion et usure", why: "Un câble abîmé peut couper une commande ou causer une électrisation." },   // [G p. 108]
      { r: 2, t: "Inspecter le câble de levage : brins cassés, coques et écrasement, puis son enroulement sur le tambour", why: "Un câble usé peut casser sans avertir. Un câble mal enroulé s'écrase sur le tambour." },   // [G p. 108]
      { r: 2, t: "Inspecter le crochet : fissure, déformation et linguet qui se ferme bien", why: "Un crochet ouvert ou sans linguet peut laisser échapper l'élingue." },   // [G p. 108] [RSST 255, 8°]
      { r: 3, t: "Essayer chaque commande à vide : chaque mouvement répond sans jeu, sans délai et sans effort", why: "Une commande qui répond mal fait bouger le pont au mauvais moment." },   // [G p. 108]
      { r: 4, t: "Essayer le frein : à l'arrêt, le crochet ne descend pas", why: "Un frein qui glisse laisse descendre la charge suspendue." },   // [G p. 108]
      { r: 4, t: "Essayer la fin de course haute en vitesse lente", why: "La fin de course arrête la montée avant que le bloc-crochet touche le tambour. Elle se vérifie chaque jour." },   // [G p. 109]
      { r: 5, t: "Signaler tout défaut au superviseur et attendre son autorisation avant d'utiliser le pont", why: "Un pont qui a un défaut ne sert plus. Une personne en autorité confirme qu'il est sécuritaire avant la reprise du travail." },   // [G p. 6] [RSST 254.1, 5°]
    ],
    traps: [
      { t: "Réparer soi-même un câble effiloché avec un serre-câble pour finir le quart", why: "Un câble de levage ne se répare pas et ne s'allonge pas. Le pont reste hors service jusqu'au remplacement du câble." },   // [G p. 108]
      { t: "Mettre de côté un crochet ouvert sans le signaler", why: "Un accessoire défectueux mis de côté peut être utilisé par une personne qui ne connaît pas son état. Signalez-le." },   // [G p. 6]
      { t: "Arrêter chaque montée sur la fin de course haute, car elle coupe le moteur", why: "La fin de course est une sécurité de secours, pas une commande. Arrêtez vous-même la montée avant d'y arriver." },   // [G p. 108]
      { t: "Utiliser le pont avant l'inspection, car il a bien fonctionné au quart précédent", why: "L'inspection avant utilisation fait partie de la formation exigée. Un défaut peut apparaître d'un quart à l'autre." },   // [RSST 254.1, 5°] [G p. 109]
    ],
  },
  {
    // Sources : RSST, art. 195 à 207 (cadenassage), surtout 196, 197, 199, 201 et 205 ; art. 255, 5°.
    id: 'cadenassage',
    title: "Cadenassage avant l'entretien",
    icon: 'lock',
    duration: '5 min',
    scene: 'sectionneur',
    cam: { pos: [17.6, 2.2, -6.6], look: [20.6, 1.5, -9.4] },
    intro: "Le mécanicien doit remplacer une pièce du palan, sur le pont. Le pont doit rester arrêté pendant tout le travail. Faites le cadenassage dans l'ordre.",
    steps: [
      { r: 1, t: "Déposer la charge au sol et retirer les élingues", why: "Une charge suspendue garde une énergie : elle peut descendre par gravité pendant le travail." },   // [RSST 195] [RSST 201, 2°] [RSST 255, 5°]
      { r: 2, t: "Lire la procédure de cadenassage du pont roulant", why: "Elle nomme chaque source d'énergie, chaque point de coupure et le matériel à utiliser." },   // [RSST 199] [RSST 200]
      { r: 3, t: "Arrêter le pont avec la boîte de commande", why: "Le pont est désactivé et complètement arrêté avant la coupure du courant." },   // [RSST 201, 1°]
      { r: 4, t: "Mettre le sectionneur principal du pont à Arrêt", why: "Le sectionneur est le point de coupure de l'énergie électrique du pont." },   // [RSST 200, 4°] [RSST 201, 3°]
      { r: 5, t: "Poser son cadenas personnel, à son nom, sur le sectionneur", why: "Chaque personne qui travaille dans la zone pose son propre cadenas. Vous seul pouvez alors remettre le courant." },   // [RSST 197] [RSST 205]
      { r: 6, t: "Essayer la boîte de commande : le pont ne doit pas bouger", why: "Cet essai vérifie que le cadenassage coupe vraiment le courant avant le début du travail." },   // [RSST 201, 4°]
      { r: 7, t: "À la fin du travail, vérifier que la zone est libre, retirer son cadenas, puis remettre le pont en marche", why: "Le décadenassage et la remise en marche se font en sécurité, une fois chaque personne sortie de la zone." },   // [RSST 201, 5°]
    ],
    traps: [
      { t: "Poser un seul cadenas pour toute l'équipe d'entretien", why: "Chaque personne qui travaille sur le pont pose son propre cadenas." },   // [RSST 197]
      { t: "Appuyer sur l'arrêt d'urgence de la boîte de commande au lieu de cadenasser", why: "Une autre personne peut réarmer le pont. Le travail d'entretien exige le cadenassage." },   // [RSST 196]
      { t: "Prêter sa clé de cadenas à un collègue pour qu'il le retire à sa place", why: "Le cadenas s'ouvre avec une seule clé, celle de la personne qui l'a posé. Un retrait sans elle suit une démarche de l'employeur." },   // [RSST 195] [RSST 206]
      { t: "Laisser la charge suspendue au crochet pendant le remplacement de la pièce", why: "La charge peut descendre par gravité. Déposez-la avant le cadenassage." },   // [RSST 195] [RSST 201, 2°]
    ],
  },
];
