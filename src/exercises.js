// Exercices notés (section Conduite). Chaque exercice : setup(app) place les objets, steps : étapes
// dans l'ordre, chacune avec check(app) (vraie quand l'étape est réussie) et target (destination au plan).
const near = (a, b, r) => Math.hypot(a.x - b.x, a.z - b.z) < r;
const stopped = (s) => !s.moving;
// TOL.extra : marge de plus au niveau Initiation (zone de dépose plus tolérante)
export const TOL = { extra: 0 };
export const inZone = (l, zn, tol = 0.35) => Math.abs(l.x - zn.x) < zn.w / 2 - tol + 0.3 + TOL.extra && Math.abs(l.z - zn.z) < zn.d / 2 - tol + 0.3 + TOL.extra;
// charge élinguée et suspendue dès le départ (mission « Arrêter le balancement »)
function hang(a, load, clear) {
  const s = a.sim;
  s.x = load.x; s.z = load.z;
  s.hookY = load.g.position.y + load.h + load.sling + 0.01;
  s.attach(load); s.step(0.001);
  s.hookY = load.g.position.y + load.h + load.sling + clear; s.step(0.001);
  a.safety.trialDone = true;
}

export const EXERCISES = [
  {
    id: 'prise', duration: '4–6 min', level: 'Débutant', title: 'Prise en main', img: 0,
    text: "Le crochet est vide. Déplacez le pont et le chariot en vitesse lente jusqu'aux 3 cibles bleues. Arrêtez le crochet au-dessus de chaque cible. Un travailleur se trouve dans la travée : klaxonnez avant de déplacer le pont.",
    goals: ['Relier chaque bouton au bon sens (N, S, E, O)', 'Démarrer et arrêter doucement', 'Klaxonner avant de déplacer le pont', 'Faire l\'essai de la fin de course haute, à vide et lentement'],
    pose: { x: -12, z: 0, hookY: 6 },
    setup(app) {
      const w = app.world;
      this.t = [w.target(-4, 4, 1), w.target(6, -5, 2), w.target(14, 3, 3)];
      w.worker(2, 8.3, { ry: Math.PI });
      w.obstacle(0, -2, 2.4, 1.4, 1.6, { label: 'machine' });
    },
    steps: [
      { text: "Faites l'essai de la fin de course haute : montez le crochet à vide, en vitesse lente, jusqu'à l'arrêt automatique.", hint: 'Gardez le bouton Monter enfoncé.', fdc: true, check(a) { return a.sim.fdcHit && !this.fastClimb; }, target: null },
      { text: 'Descendez le crochet à environ 5 m du sol.', check: (a) => a.sim.hookY < 5.5 && a.sim.hookY > 2, target: null },
      { text: 'Klaxonnez, puis arrêtez le crochet au-dessus de la cible 1.', check(a) { return near(a.sim.hookPos, a.ex.t[0], 0.6) && stopped(a.sim) && a.sim.swingDeg < 3; }, target: (a) => a.ex.t[0] },
      { text: 'Contournez la machine et arrêtez le crochet au-dessus de la cible 2.', check(a) { return near(a.sim.hookPos, a.ex.t[1], 0.6) && stopped(a.sim) && a.sim.swingDeg < 3; }, target: (a) => a.ex.t[1] },
      { text: 'Arrêtez le crochet au-dessus de la cible 3, sans balancement.', check(a) { return near(a.sim.hookPos, a.ex.t[2], 0.6) && stopped(a.sim) && a.sim.swingDeg < 2; }, target: (a) => a.ex.t[2] },
    ],
    // l'essai de la fin de course se fait en vitesse lente : une montée en vitesse 2 est à refaire
    tick(app) {
      const c = app.sim.cmd;
      if (app.stepIdx === 0 && c.hoist > 0 && c.fast && !app.sim.assist && !this.fastClimb) { this.fastClimb = true; app.toast("Faites l'essai de la fin de course en vitesse lente. Descendez un peu le crochet, puis refaites l'essai.", 'warn'); }
      if (c.hoist < 0) this.fastClimb = false;
    },
  },
  {
    id: 'caisse', duration: '5–8 min', level: 'Débutant', title: "Levage d'une caisse", img: 1,
    text: "L'élingueur attend pour accrocher une caisse de 800 kg avec 4 sangles. Centrez le crochet au-dessus de la caisse et faites une levée d'essai à quelques centimètres du sol. Passez ensuite par-dessus le muret de caisses et déposez la caisse sur les cales de la zone verte.",
    goals: ['Centrer le crochet avant de lever', "Faire la levée d'essai près du sol", 'Transporter la charge entre 30 cm et 2 m du sol', 'Déposer doucement sur les cales'],
    pose: { x: -10, z: -3, hookY: 5 },
    setup(app) {
      const w = app.world;
      this.load = w.load({ kind: 'caisse', size: [1.2, 1, 1.2], mass: 800, x: -6, z: 2, label: '800 kg' });
      this.zone = w.zone(8, -2, 2.4, 2.4);
      w.obstacle(1, 0, 1.2, 1.2, 7, { kind: 'pile', label: 'pile de caisses' });
      w.worker(-2, 8.3, { ry: Math.PI });
    },
    steps: [
      { text: "Klaxonnez, puis amenez le crochet au-dessus de la caisse. Descendez-le jusqu'à ce qu'il touche le dessus de la caisse, puis faites élinguer la charge.", hint: 'Quand le bouton Élinguer devient jaune, appuyez dessus : l\'élingueur accroche les élingues au crochet.', check: (a) => a.sim.load === a.ex.load, target: (a) => a.ex.load },
      { text: "Montez lentement et arrêtez la caisse à quelques centimètres du sol : c'est la levée d'essai.", check: (a) => a.safety.trialDone, target: null },
      { text: 'Montez la caisse au-dessus du muret, puis transportez-la vers la zone verte.', check: (a) => a.ex.load.lifted && near(a.ex.load, a.ex.zone, 1.6), target: (a) => a.ex.zone },
      { text: 'Déposez la caisse sur les cales, en vitesse lente.', check: (a) => !a.ex.load.lifted && inZone(a.ex.load, a.ex.zone), target: (a) => a.ex.zone },
      { text: 'Faites retirer les élingues, puis montez le crochet au-dessus de la hauteur des têtes.', check: (a) => !a.sim.load && a.sim.hookY > 2.5, target: null },
    ],
  },
  {
    id: 'balance', duration: '6–10 min', level: 'Intermédiaire', title: 'Contrôle du balancement', img: 2,
    text: "Un bloc d'acier de 2 000 kg traverse un couloir étroit entre 2 machines. Gardez le balancement sous 4° : démarrez en vitesse lente, accélérez, puis ralentissez tôt. Pour arrêter un balancement, faites un petit mouvement dans le sens de la charge.",
    goals: ['Démarrer et arrêter sans à-coup', 'Garder le balancement sous 4°', 'Passer sans toucher les machines', 'Déposer dans la zone verte'],
    pose: { x: -14, z: 0, hookY: 4.5 },
    setup(app) {
      const w = app.world;
      this.load = w.load({ kind: 'bloc', size: [1, 0.8, 1], mass: 2000, x: -14, z: 0, label: '2 000 kg', sling: 1.4, slingColor: 0x6b6f75 });
      w.obstacle(-2, -2.6, 8, 2.2, 2, { label: 'machine', color: 0x4d6a86 });
      w.obstacle(-2, 2.6, 8, 2.2, 2, { label: 'machine', color: 0x4d6a86 });
      this.zone = w.zone(12, 0, 2.2, 2.2);
      this.maxSwing = 0;
    },
    steps: [
      { text: 'Faites élinguer le bloc, puis faites la levée d\'essai près du sol.', hint: 'Descendez le crochet sur le dessus de la charge. Quand le bouton Élinguer devient jaune, appuyez dessus.', check: (a) => a.sim.load === a.ex.load && a.safety.trialDone, target: (a) => a.ex.load },
      { text: 'Montez le bloc à environ 1 m du sol, puis traversez le couloir sans toucher les machines.', check: (a) => a.ex.load.lifted && a.ex.load.x > 4, target: (a) => ({ x: 4, z: 0 }) },
      { text: 'Arrêtez le bloc sans balancement au-dessus de la zone verte, puis déposez-le.', check: (a) => !a.ex.load.lifted && inZone(a.ex.load, a.ex.zone), target: (a) => a.ex.zone },
    ],
    tick(app) { this.maxSwing = Math.max(this.maxSwing, app.sim.swingDeg); },
  },
  {
    id: 'personnes', duration: '6–10 min', level: 'Intermédiaire', title: 'Bobine : de chevalet à chevalet', img: 3,
    text: "Une bobine d'acier de 2 500 kg repose sur un chevalet : déposez-la sur le chevalet B, au nord. Un électricien travaille dans une zone interdite, sur le trajet direct. Un piéton marche aussi dans l'allée de l'est. Contournez la zone interdite par l'est, entre la zone et l'allée.",
    goals: ['Prendre et déposer sur un chevalet', 'Contourner la zone interdite', "Contourner l'allée piétonne", 'Klaxonner et ralentir près des personnes'],
    pose: { x: -16, z: -3, hookY: 4.5 },
    setup(app) {
      const w = app.world;
      this.from = w.cradle(-13, -3, { label: 'Chevalet A' });
      this.zone = w.cradle(13, -3, { label: 'Chevalet B' });
      this.load = w.load({ kind: 'rouleau', size: [1.2, 1.2, 1.0], mass: 2500, x: -13, z: -3, y: 0.35, label: '2 500 kg', sling: 1.3, slingColor: 0x6b6f75 });
      w.forbid(0, -3.4, 5, 6, 'INTERDIT');
      w.worker(0.8, -4.6, { ry: -0.5 });
      w.aisle(5.6, 1.5, -18, 18);
    },
    steps: [
      { text: "Faites élinguer la bobine, puis faites la levée d'essai.", hint: 'Descendez le crochet sur le dessus de la charge. Quand le bouton Élinguer devient jaune, appuyez dessus.', check: (a) => a.sim.load === a.ex.load && a.ex.load.lifted && a.safety.trialDone, target: (a) => a.ex.load },
      { text: "Klaxonnez, puis amenez la bobine à l'est de la zone interdite, entre la zone et l'allée piétonne.", check: (a) => a.ex.load.lifted && a.ex.load.x > -3 && a.ex.load.z > 0.4, target: () => ({ x: -3, z: 2 }) },
      { text: "Longez la zone interdite par l'est, jusqu'au nord de la zone.", check: (a) => a.ex.load.lifted && a.ex.load.x > 4, target: () => ({ x: 5, z: 2 }) },
      { text: 'Amenez la bobine au-dessus du chevalet B, puis déposez-la en vitesse lente.', check: (a) => !a.ex.load.lifted && inZone(a.ex.load, a.ex.zone), target: (a) => a.ex.zone },
    ],
  },
  {
    id: 'poutre', duration: '8–12 min', level: 'Avancé', title: 'Poutre longue et câble guide', img: 4, zoneTol: 0.6,
    text: "L'élingueur attend pour accrocher une poutre de 6 m et de 1 200 kg avec 2 sangles. Il la contrôle ensuite à distance avec un câble guide. Déplacez la poutre lentement entre les piles, jusqu'au support à poutres. Un piéton marche dans l'allée de l'est : faites passer la charge à côté de l'allée.",
    goals: ['Déplacer la poutre lentement', 'Garder la poutre loin des colonnes', "Faire passer la poutre à côté de l'allée et de l'élingueur", 'Déposer sur les cales'],
    pose: { x: -12, z: -5, hookY: 5 },
    setup(app) {
      const w = app.world;
      this.load = w.load({ kind: 'poutre', size: [6, 0.4, 0.3], mass: 1200, x: -12, z: -5, label: '1 200 kg', sling: 2.4, tag: true });
      const holder = w.worker(-12, -8.2, { ry: 0, helmet: 0xffffff });
      holder.tagHolder = true; this.load.tagHolder = holder; this.holder = holder;
      w.obstacle(-2, -6, 1.2, 1.8, 3, { kind: 'pile', label: 'pile de caisses' });
      w.obstacle(-2, 4, 1.2, 1.8, 3, { kind: 'pile', label: 'pile de caisses' });
      this.zone = w.zone(10, -1, 6.6, 1.6, { label: 'Support à poutres' });
      w.aisle(6.4, 1.4, -18, 18);
    },
    steps: [
      { text: "Faites élinguer la poutre, puis faites la levée d'essai.", hint: 'Descendez le crochet sur le dessus de la charge. Quand le bouton Élinguer devient jaune, appuyez dessus.', check: (a) => a.sim.load === a.ex.load && a.safety.trialDone, target: (a) => a.ex.load },
      { text: 'Montez la poutre à 2,3 m du sol, soit environ 50 cm au-dessus des piles. Transportez-la ensuite vers la zone verte.', check: (a) => a.ex.load.lifted && near(a.ex.load, a.ex.zone, 2), target: (a) => a.ex.zone },
      { text: 'Déposez la poutre sur les cales.', check: (a) => !a.ex.load.lifted && inZone(a.ex.load, a.ex.zone, 0.6), target: (a) => a.ex.zone },
    ],
    // l'élingueur suit la poutre à 3 m de distance, du côté ouest
    tick(app) {
      const l = this.load, h = this.holder;
      if (l.attached && !h.fallen) {
        const tx = l.x + 3.4, tz = Math.max(-8.4, l.z - 3.2);
        if (Math.hypot(tx - h.x, tz - h.z) > 0.4) h.walkTo(tx, tz, 1.2);
      }
    },
  },
  {
    id: 'capacite', duration: '6–10 min', level: 'Avancé', title: 'Plaque et charge nominale', img: 5,
    text: "Trois charges attendent, et la plaque du pont indique 5 t. Lisez l'étiquette de chaque charge et ajoutez le poids des accessoires, comme le palonnier. Déposez ensuite dans la zone verte la seule charge que le pont peut lever. Si vous levez une charge trop lourde, l'exercice s'arrête.",
    goals: ['Lire la plaque de charge nominale', 'Compter le poids des accessoires', 'Choisir la charge que le pont peut lever', 'La déposer dans la zone verte'],
    pose: { x: -8, z: 0, hookY: 5 },
    setup(app) {
      const w = app.world;
      w.load({ kind: 'lourde', size: [1.4, 1.1, 1.4], mass: 6000, x: -12, z: -4, label: '6 000 kg', sling: 1.4, slingColor: 0x6b6f75 });
      w.load({ kind: 'moule', size: [1.6, 0.9, 1.2], mass: 4800, accessory: 400, x: -12, z: 0.5, label: '4 800 kg + palonnier 400 kg', sling: 1.4, slingColor: 0x6b6f75 });
      this.load = w.load({ kind: 'moule', size: [1.3, 0.9, 1.1], mass: 3200, accessory: 50, x: -12, z: 5, label: '3 200 kg + manilles 50 kg', sling: 1.4, slingColor: 0x6b6f75 });
      this.zone = w.zone(10, 2, 2.4, 2.4);
    },
    steps: [
      { text: 'Choisissez la charge que le pont peut lever, puis faites-la élinguer.', hint: 'Descendez le crochet sur le dessus de la charge. Quand le bouton Élinguer devient jaune, appuyez dessus.', check: (a) => a.sim.load === a.ex.load, target: null },
      { text: "Faites la levée d'essai, puis transportez la charge vers la zone verte.", check: (a) => a.sim.load === a.ex.load && a.ex.load.lifted && near(a.ex.load, a.ex.zone, 1.6), target: (a) => a.ex.zone },
      { text: 'Déposez la charge sur les cales.', check: (a) => !a.ex.load.lifted && inZone(a.ex.load, a.ex.zone), target: (a) => a.ex.zone },
    ],
  },
  {
    id: 'libre', duration: 'Libre', level: 'Libre', title: 'Conduite libre', img: 6, free: true,
    text: "Déplacez librement les charges de l'atelier : le simulateur vérifie toutes les règles. Pour voir le bilan, ouvrez la pause, puis choisissez Voir le bilan.",
    goals: ['Appliquer toutes les règles', "Faire l'inspection, la levée d'essai, le trajet et la dépose"],
    pose: { x: 0, z: 0, hookY: 5 },
    setup(app) {
      const w = app.world;
      w.load({ kind: 'caisse', size: [1.2, 1, 1.2], mass: 800, x: -10, z: 4, label: '800 kg' });
      w.load({ kind: 'rouleau', size: [1.2, 1.2, 1.0], mass: 2500, x: -12, z: -4, label: '2 500 kg', sling: 1.3, slingColor: 0x6b6f75 });
      w.load({ kind: 'poutre', size: [6, 0.4, 0.3], mass: 1200, x: 8, z: -5, label: '1 200 kg', sling: 2.4 });
      w.load({ kind: 'lourde', size: [1.4, 1.1, 1.4], mass: 6000, x: 14, z: 5, label: '6 000 kg', sling: 1.4, slingColor: 0x6b6f75 });
      w.obstacle(0, 0, 2.4, 1.4, 2, { label: 'machine' });
      w.obstacle(-4, -6, 1.2, 1.8, 3, { kind: 'pile', label: 'pile de caisses' });
      w.zone(6, 4, 2.4, 2.4); w.cradle(-16, 0, { label: 'Chevalet' }); w.cradle(16, -2, { label: 'Chevalet' });
      w.forbid(10, -5.5, 3, 3); w.aisle(6.6, 1.3, -18, 18);
      w.worker(4, -3, { ry: 1 }); w.worker(-6, 8.3, { ry: Math.PI });
    },
    steps: [{ text: 'Le simulateur surveille toutes les règles. Pour le bilan, ouvrez la pause et choisissez Voir le bilan.', check: () => false, target: null }],
  },
  {
    id: 'arret', duration: '4–6 min', level: 'Débutant', title: 'Arrêter le balancement', img: 2,
    text: "Le bloc de 1 000 kg est suspendu à 1 m du sol et il balance. Arrêtez le balancement : quand la charge arrive au bout de sa course, faites un petit mouvement dans le même sens. Ensuite, déposez le bloc dans la zone verte.",
    goals: ['Lire le balancement sur le cadran', 'Suivre la charge par de petits mouvements en vitesse lente', 'Garder le balancement sous 1,5°', 'Déposer dans la zone verte'],
    pose: { x: -6, z: 0, hookY: 5 },
    setup(app) {
      const w = app.world;
      this.load = w.load({ kind: 'bloc', size: [1, 0.8, 1], mass: 1000, x: -6, z: 0, label: '1 000 kg', sling: 1.4, slingColor: 0x6b6f75 });
      this.zone = w.zone(-2, 0, 2.4, 2.4);
      this.calmT = 0; this.kicked = false;
      hang(app, this.load, 1);
    },
    steps: [
      { text: 'Arrêtez le balancement par de petits mouvements vers le nord ou le sud, en vitesse lente.', hint: 'Regardez le cadran Balancement. Quand la charge est au bout de sa course, avancez un peu dans le même sens.', check(a) { return this.calmT > 2; }, target: null },
      { text: 'Amenez le bloc au-dessus de la zone verte, puis déposez-le en vitesse lente.', check: (a) => !a.ex.load.lifted && inZone(a.ex.load, a.ex.zone), target: (a) => a.ex.zone },
    ],
    tick(app, dt) {
      const s = app.sim;
      // la charge part avec 6° de balancement (nord-sud), comme après un arrêt brusque
      if (!this.kicked && this.load.lifted) { this.kicked = true; s.thx = 6 * Math.PI / 180; s.wx = 0; app.safety.trialDone = true; app.safety.on.swing = true; }
      this.calmT = s.swingDeg < 1.5 && !s.moving ? this.calmT + (dt || 1 / 60) : 0;
    },
  },
];
