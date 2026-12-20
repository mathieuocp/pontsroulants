// Démonstrations scénarisées (section Prévention). Règle du propriétaire : chaque film reproduit un accident réel,
// documenté dans un rapport d'enquête de la CNESST, comme il a été vécu, adapté au pont roulant ; source : le texte
// affiché « Cas réel : … » (champ source). Aucun fait inventé n'est présenté comme un fait du rapport.
// Chaque film montre la situation dangereuse à vitesse réelle, puis, au besoin, une courte reprise des moments clés,
// puis la méthode sécuritaire.
// Script : { t, do(app) } au temps t (s), ou { when(app), do(app) } dès que la condition est vraie (une fois).
// Le pontier (src/pontier.js) suit la charge avec la boîte de commande pendante ; opAway : il regarde ailleurs (erreur du film) ;
// noPontier : pas de pontier (pont cadenassé, boîte pendante sous le chariot).
// Reprise (demande 213 du chariot : pas de scène entière rejouée au ralenti) :
//   reprise: false                      = pas de reprise : la scène à risque, avec ses légendes dites, suffit ;
//   reprise: { de, a, arrets, vitesse } = reprise de la fenêtre de « de » à « a » (secondes de la scène à risque),
//     0,4 s de contexte avant « de » ; arrets : [{ t, say }] = arrêts sur image commentés (comme le chariot) ;
//     vitesse : 1 par défaut (vitesse réelle) ; 0.4 = ralenti ciblé sur la fenêtre (aucun film n'en a besoin).
// Gros plans (demande 190 du chariot ; demande 283, les quatre formations) : la caméra montre chaque élément nommé.
//   shots: [[t, plan], [t, null]] d'une phase : gros plan fixe à partir de t (secondes de scène), null = retour à la vue
//     cinéma ; fondu de 0,9 s. Version à risque : chaque élément manqué, au moment où il est manqué ; bonne version :
//     chaque bon geste, au moment où il se fait. Chaque légende (caps) a son plan, qui commence dans sa fenêtre.
//   plan = { el, pos, look, fov } : el = l'élément montré (texte court, pour le test et la relecture) ; pos et look =
//     [x, y, z] ou (app, phase) => [x, y, z] (suit le pontier, un travailleur, la charge) ; fov : 50 par défaut.
//   reprise.arrets[i].shot : gros plan pendant l'arrêt sur image (1 s après la phrase, sinon 0,6 s).
//   Test : tests/demo-plans.js (chaque légende et chaque arrêt a son plan, plan en place, reprise courte).
const HEAD_Y = 1.62;
const fwdOf = (w) => [Math.sin(w.g.rotation.y), Math.cos(w.g.rotation.y)];
const pontierOf = (a) => (a.pontier && a.pontier.w.g.visible ? a.pontier.w : null);
const wkOf = (a, ph) => ph.wk || null;
// visage d'un personnage, vu de face (d : distance devant lui ; s : décalage de côté ; dy : hauteur de la caméra)
function face(get, el, d = 1.25, s = 0.45, dy = 0.06, fov = 40) {
  return {
    el, fov,
    pos: (a, ph) => { const w = get(a, ph); if (!w) return null; const p = w.g.position, [fx, fz] = fwdOf(w); return [p.x + fx * d - fz * s, HEAD_Y + dy, p.z + fz * d + fx * s]; },
    look: (a, ph) => { const w = get(a, ph); if (!w) return null; const p = w.g.position, [fx, fz] = fwdOf(w); return [p.x + fx * 0.05, HEAD_Y - 0.12, p.z + fz * 0.05]; },
  };
}
// mains et boîte de commande pendante du pontier (ou mains d'un travailleur), vues de face, un peu de côté
function mains(get, el, d = 1.7, s = 0.5, y = 1.6, fov = 38, ly = 1.38) {
  return {
    el, fov,
    pos: (a, ph) => { const w = get(a, ph); if (!w) return null; const p = w.g.position, [fx, fz] = fwdOf(w); return [p.x + fx * d - fz * s, y, p.z + fz * d + fx * s]; },
    look: (a, ph) => { const w = get(a, ph); if (!w) return null; const p = w.g.position, [fx, fz] = fwdOf(w); return [p.x + fx * 0.2, ly, p.z + fz * 0.2]; },
  };
}
// plan qui suit la charge : caméra à off de la charge, regard sur la charge (+ ly en hauteur)
function onLoad(el, off, ly = 0.5, fov = 45) {
  const L = (ph) => (ph.ld ? ph.ld.g.position : null);
  return {
    el, fov,
    pos: (a, ph) => { const p = L(ph); return p && [p.x + off[0], p.y + off[1], p.z + off[2]]; },
    look: (a, ph) => { const p = L(ph); return p && [p.x, p.y + ly, p.z]; },
  };
}
const fixe = (el, pos, look, fov) => ({ el, pos, look, fov });
// pose de travail : mains sur l'établi ou sur la charge, tête penchée (repère du personnage : +z = devant)
function hands(w, l, r, tilt = 0) {
  const v = (q) => w.g.position.clone().set(...q);
  w.fig.atteindre(0, v(l)); w.fig.atteindre(1, v(r));
  w.fig.head.rotation.x = tilt;
}

// geste du pontier qui arrête le balancement (fiche Balancement de la Sécurité) : quand la charge est au bout de sa course,
// petit mouvement en vitesse lente dans son sens, jusqu'à ce que le crochet la rejoigne
function calmer(a, ph) {
  const s = a.sim, l = s.load;
  if (!l || !l.lifted) return;
  if (ph.nudge) {
    const [ax, k] = ph.nudge, d = ax === 'bridge' ? l.g.position.x - s.x : l.g.position.z - s.z;
    if (d * k < 0.08) { cmd(a, {}); ph.nudge = null; }
    return;
  }
  if (s.moving) return;
  for (const [ax, th, w] of [['bridge', s.thx, s.wx], ['trolley', s.thz, s.wz]]) {
    if (Math.abs(th) > 0.01 && Math.abs(w) < 0.03) { ph.nudge = [ax, Math.sign(th)]; cmd(a, { [ax]: Math.sign(th) }); return; }
  }
}
const cmd = (a, c) => Object.assign(a.sim.cmd, { bridge: 0, trolley: 0, hoist: 0, fast: false }, c);
// charge élinguée et déjà suspendue (début de scène)
function hang(a, load, clear) {
  const s = a.sim;
  s.x = load.x; s.z = load.z;
  s.hookY = load.g.position.y + load.h + load.sling + 0.01;
  s.attach(load); s.step(0.001);
  s.hookY = load.g.position.y + load.h + load.sling + clear; s.step(0.001);
  a.safety.trialDone = true;
}

// Voix du film, au début de chaque partie (comme le chariot) : la situation dangereuse, la reprise des moments clés, puis la méthode sécuritaire
const lowerFirst = (t) => (/^[A-ZÀ-Ý][a-zà-ÿ'’ ]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t);
export const DEMO_VOICE = {
  bad: (d) => `Situation ${DEMOS.indexOf(d) + 1} : ${d.title}. ${d.predict}`,
  replay: (d) => `Les moments clés. ${d.focus}`,
  good: (d) => `La scène reprend, cette fois avec la méthode sécuritaire : ${lowerFirst(d.title)}.`,
};

// quiz : question « Quel geste prévient… ? » du quiz de prévention (la bonne réponse est la première).
// Ordre (demande 264) : celui des fiches de la Sécurité, le cas le plus grave d'abord ; une scène en reprend une autre par son id.
const demoById = (id) => DEMOS.find((d) => d.id === id);
export const DEMOS = [
  {
    // Rapport d'enquête de la CNESST, Coffrages Synergy (8 juillet 2021) : huit panneaux de coffrage attachés avec deux
    // élingues synthétiques ; à la descente, une élingue glisse et la charge tombe. Causes retenues : méthode d'élingage
    // inappropriée et approximative, rotation de la charge. Adapté au pont roulant : la pile mal élinguée tourne
    // pendant le trajet ; le pontier commence la descente en roulant, au-dessus d'un poste de montage occupé ;
    // à la descente, l'élingue glisse et la pile tombe.
    id: 'personne', title: 'Vérifier l\'élingage et contourner les personnes', risk: 'chute de la charge sur un travailleur', icon: '⚠',
    source: 'Cas réel : Coffrages Synergy, 2021 (CNESST), adapté au pont roulant',
    summary: "Une pile de panneaux mal élinguée tourne pendant le trajet. À la descente, au-dessus d'un poste de montage occupé, une élingue glisse.",
    predict: "Le pontier déplace une pile de huit panneaux de coffrage, attachée avec deux élingues. Un travailleur monte une pièce à son établi, sur le trajet de la charge.",
    focus: 'Observez la position des élingues sur la pile, puis le trajet de la charge.',
    reprise: false,   // la pile qui tourne et l'élingue qui glisse se voient à vitesse réelle, en gros plan
    quiz: { q: "Quel geste prévient la chute d'une charge sur un travailleur ?", a: ["Vérifier l'élingage par une levée d'essai, puis contourner les personnes", "Klaxonner, puis passer au-dessus du travailleur en vitesse lente", "Monter la charge plus haut avant de passer au-dessus du poste", "Passer vite pour réduire le temps au-dessus du travailleur"], e: "Une élingue mal posée peut glisser pendant le trajet ou à la descente, et la charge tombe. La levée d'essai montre si la charge reste droite et si les élingues tiennent. Ensuite, faites passer la charge à côté des personnes." },
    lesson: ["Posez les élingues de chaque côté du centre, loin des bouts : une élingue près d'un bout peut glisser.", "Faites une levée d'essai à quelques centimètres du sol : la charge doit rester droite et les élingues doivent tenir.", "Faites passer la charge à côté des personnes : le klaxon ne les protège pas d'une chute de la charge."],
    cam: { pos: [-6, 4.4, -8.5], look: [-2.4, 1.3, 0] },
    bad: {
      dur: 11,
      // ok : élingage correct (bonne version) ; sinon une élingue presque au bout de la pile
      setup(a, ok = false) {
        const w = a.world;
        this.ld = w.load({ kind: 'panneaux', size: [2.6, 0.64, 1.2], mass: 900, x: -8.5, z: -1.8, label: '900 kg', sling: 1.6,
          attach: ok ? [[-0.75, 0], [0.75, 0]] : [[-1.18, 0], [0.42, 0]] });
        w.zone(2, 2.2, 3.0, 1.8);   // destination : la zone de dépose, en diagonale au-delà du poste de montage (demande 295)
        // poste de montage : le travailleur fait face à l'établi (à l'ouest), les mains sur la pièce ; il tourne le dos au trajet
        w.workbench(-3.9, -1.5, { side: 1 });
        this.wk = w.worker(-3.9, -0.6, { ry: Math.PI });
        hands(this.wk, [-0.18, 0.99, 0.62], [0.18, 0.99, 0.62], 0.45);
        this.yaw = 0; this.downT = 0;
        if (!ok) hang(a, this.ld, 2.3);
      },
      // trajet le plus court, en diagonale (pont et chariot en même temps), droit au-dessus du poste de montage ;
      // le pontier commence la descente en roulant (cas réel : l'élingue glisse à la descente)
      script: [
        { t: 0.6, do: (a) => cmd(a, { bridge: 1, fast: true }) },
        { t: 3.6, do: (a) => cmd(a, { bridge: 1, trolley: 1, fast: true }) },
        { when(a) { const l = a.sim.load; return l && l.x > -6.2; }, do(a) { cmd(a, { bridge: 1, trolley: 1, hoist: -1, fast: true }); this.downT = a.demoT; } },
        { when(a) { const l = a.sim.load; return l && this.downT && Math.hypot(l.x - (-3.9), l.z - (-0.6)) < 0.35; }, do(a) { a.sim.breakSling(1); cmd(a, {}); } },
      ],
      // la pile tourne sous le crochet ; à la descente, l'élingue du bout glisse vers le bout de la pile, puis hors de la pile
      tick(a) {
        const t = a.demoT, l = this.ld;
        if (a.sim.load !== l) return;
        this.yaw = Math.min(0.55, Math.max(0, t - 1.2) * 0.11);
        l.g.rotation.y = this.yaw;
        if (this.downT) l.attach[0][0] = -1.18 - Math.min(0.24, (t - this.downT) * 0.16);
      },
      caps: [[0, "Les deux élingues sont mal posées : l'une est presque au bout de la pile de panneaux."], [2.4, "Le pont part en diagonale, droit vers le poste de montage. La pile tourne sous le crochet."], [4.2, "Le pontier commence la descente en roulant. À la descente, l'élingue du bout glisse vers le bord de la pile."], [6.3, "L'élingue glisse hors de la pile : la charge tombe sur le poste de montage."]],
      shots: [
        [0, onLoad('l\'élingue posée presque au bout de la pile', [-2.0, 0.9, -2.6], 0.3, 40)],
        [2.4, fixe('le travailleur regarde sa pièce, sous le trajet de la pile', [-2.6, 2.4, -4.6], [-5.8, 1.7, -0.9], 50)],
        [4.0, onLoad('à la descente, l\'élingue glisse vers le bord de la pile', [-2.6, 1.5, -3.2], 0.6, 45)],
        [6.3, fixe('la charge tombe sur le poste de montage', [-7.6, 2.4, -4.4], [-3.6, 1.0, -0.9])],
      ],
    },
    good: {
      dur: 41.5,
      // élingues de chaque côté du centre ; la pile est au sol : l'élingueur vérifie, puis s'éloigne ; levée d'essai
      setup(a) {
        demoById('personne').bad.setup.call(this, a, true);
        const s = a.sim;
        s.x = this.ld.x; s.z = this.ld.z; s.hookY = this.ld.hookYWhenTaut() - 0.02;
        s.attach(this.ld); s.step(0.001);
        // l'élingueur, du côté est de la pile, vérifie l'élingue nord : une main sur la pile, l'autre sur l'élingue
        this.el = a.world.worker(-7.75, -0.95, { ry: Math.PI, helmet: 0xffffff });
        hands(this.el, [-0.1, 0.72, 0.42], [0.14, 0.98, 0.6], 0.45);
        this.back = false; this.down = false; this.nudge = null; this.calm = false; this.up = false;
      },
      script: [
        { t: 3.0, do() { this.el.fig.repos(); this.el.walkTo(-6.5, -0.9); } },
        { t: 4.1, do() { this.el.walkTo(-6.0, -4.4); } },   // l'élingueur s'éloigne de la charge
        { t: 5.0, do: (a) => cmd(a, { hoist: 1 }) },
        { when(a) { return a.sim.load && a.sim.load.lifted && a.sim.load.g.position.y > 0.06; }, do(a) { cmd(a, {}); this.trialT = a.demoT; } },
        { when(a) { return this.trialT && a.demoT > this.trialT + 2.5; }, do(a) { this.up = true; cmd(a, { hoist: 1, fast: true }); } },
        { when(a) { return this.up && a.sim.load && a.sim.load.g.position.y > 0.5; }, do(a) { cmd(a, {}); a.sim.horn(); this.hornT = a.demoT; } },
        { when(a) { return this.hornT && a.demoT > this.hornT + 0.6; }, do() { this.wk.fig.head.rotation.set(0.1, 1.2, 0); } },   // le travailleur entend le klaxon et regarde la charge
        // contournement par l'est : le chariot d'abord, loin du poste, puis le pont
        { when(a) { return this.hornT && a.demoT > this.hornT + 0.8; }, do: (a) => cmd(a, { trolley: 1 }) },
        { when(a) { return this.hornT && a.demoT > this.hornT + 1.8; }, do: (a) => cmd(a, { trolley: 1, fast: true }) },
        { when(a) { return this.hornT && a.sim.z > 1.6; }, do: (a) => cmd(a, { trolley: 1 }) },
        { when(a) { return this.hornT && a.sim.z > 2.15; }, do(a) { cmd(a, {}); this.calm = true; } },
        { when(a) { return this.calm && a.sim.z > 2.15 && !a.sim.moving && a.sim.swingDeg < 1.2; }, do(a) { this.calm = false; cmd(a, { bridge: 1 }); } },
        { when(a) { return this.hornT && a.sim.x > -8.2; }, do: (a) => cmd(a, { bridge: 1, fast: true }) },
        { when(a) { return this.hornT && a.sim.x > 1.0; }, do: (a) => cmd(a, { bridge: 1 }) },
        { when(a) { return this.hornT && a.sim.x > 1.88; }, do(a) { cmd(a, {}); this.back = true; this.calm = true; } },
        { when(a) { return this.back && !a.sim.moving && a.sim.swingDeg < 1.0; }, do(a) { this.calm = false; this.down = true; cmd(a, { hoist: -1, fast: true }); } },
        { when(a) { return this.down && a.sim.load && a.sim.load.g.position.y < 0.32; }, do: (a) => cmd(a, { hoist: -1 }) },
        { when(a) { return this.down && a.sim.load && !a.sim.load.lifted; }, do: (a) => cmd(a, {}) },
      ],
      tick(a) { if (this.calm) calmer(a, this); },
      caps: [[0, "L'élingueur pose les deux élingues de chaque côté du centre de la pile, loin des bouts, puis il les vérifie."], [5.3, "Levée d'essai à quelques centimètres du sol : la pile reste droite, et les élingues tiennent."], [10.6, "Le pontier klaxonne, puis le chariot part vers l'est, loin du poste de montage."], [22, "La charge contourne le poste de montage par l'est."], [36.3, 'La charge descend dans la zone de dépose, loin du travailleur.']],
      shots: [
        [0, fixe('l\'élingueur vérifie les élingues, de chaque côté du centre de la pile', [-9.2, 2.3, -5.4], [-8.2, 0.7, -1.4], 45)],
        [5.3, onLoad('la levée d\'essai : la pile reste droite, les élingues tiennent', [-0.6, 0.9, 3.4], 0.4, 40)],
        [10.6, fixe('le pontier klaxonne avant de partir', [-8.6, 2.3, 2.6], [-10.2, 1.0, -0.6], 50)],
        [12.6, fixe('le travailleur entend le klaxon et regarde la charge', [-4.2, 2.0, -4.6], [-5.8, 1.1, -1.0], 50)],
        [15.5, fixe('le chariot part vers l\'est, loin du poste de montage', [-1.0, 3.4, 1.4], [-9.0, 0.8, 0.6], 55)],
        [22, fixe('la charge passe à l\'est du poste de montage', [7.5, 5.0, 4.0], [-3.5, 0.8, -0.2], 50)],
        [36.3, fixe('la charge descend dans la zone de dépose', [-3, 2.4, 0.6], [2, 0.5, 2.2])],
      ],
    },
  },
  {
    // Rapport d'enquête de la CNESST, Pronex Excavation : le moufle n'est pas à la verticale du centre de gravité ;
    // au levage, la charge part en balancier et coince le travailleur contre la structure de la machine.
    // Adapté au pont roulant : l'élingueur se tient entre la caisse et une machine fixe.
    id: 'biais', title: 'Centrer le crochet avant de lever', risk: 'coincement entre la charge et une machine', icon: '↗',
    source: 'Cas réel : Pronex Excavation (CNESST), adapté au pont roulant',
    summary: "Le pontier lève la caisse sans centrer le crochet. L'élingueur se tient entre la caisse et une machine fixe.",
    predict: "Le crochet est décalé par rapport à la caisse. L'élingueur se tient entre la caisse et une machine fixe, du côté du crochet.",
    focus: 'Observez la position du crochet par rapport au centre de la caisse, puis la place de l\'élingueur.',
    reprise: { de: 2.5, a: 4.8, arrets: [   // le décollage en biais, puis le balancier
      { t: 2.5, say: 'Le crochet n\'est pas au-dessus du centre : la caisse bascule et glisse vers lui.',
        shot: fixe('le crochet décalé : la caisse bascule vers lui', [0, 1.8, 5.2], [0, 1.4, 0]) },
      { t: 4.2, say: 'La caisse part en balancier et coince l\'élingueur contre la machine.',
        shot: fixe('la caisse coince l\'élingueur contre la machine', [-1.0, 1.6, 4.4], [-2.9, 0.9, 0.4], 45) },
    ] },
    quiz: { q: "Quel geste empêche la charge de partir en balancier quand elle décolle ?", a: ["Centrer le crochet au-dessus de la charge", "Lever vite pour décoller la charge d'un coup", "Faire retenir la charge par l'élingueur", "Tirer la charge vers le crochet avec le palan"], e: "Si le crochet est à côté du centre de gravité, la charge part en balancier au décollage. Elle peut coincer une personne contre une machine. Centrez le crochet, faites une levée d'essai et tenez-vous loin de la charge." },
    lesson: ['Placez le crochet à la verticale du centre de gravité : la charge décolle alors sans balancer.', "Faites une levée d'essai à quelques centimètres du sol : si la charge penche, reposez-la et centrez le crochet.", 'Ne restez jamais entre la charge et une machine, une colonne ou un mur : la charge peut vous coincer.'],
    cam: { pos: [-1, 2.4, 7], look: [-1, 1.2, 0] },
    bad: {
      dur: 9,
      setup(a) {
        const w = a.world;
        this.ld = w.load({ kind: 'caisse', size: [1.2, 1, 1.2], mass: 1000, x: 1.2, z: 0, label: '1 000 kg', sling: 1.8 });
        w.obstacle(-3.65, 0.5, 1.0, 1.5, 2.6, { kind: 'machine', label: 'machine' });   // machine fixe, derrière l'élingueur
        this.wk = w.worker(-2.85, 0.5, { ry: Math.PI / 2 });
        // le corps de l'élingueur arrête la caisse (contact scénarisé) : elle le coince contre la machine
        this.wk.ghost = true;
        w.obstacles.push({ minX: -2.98, maxX: -2.7, minZ: 0.25, maxZ: 0.75, h: 1.75, label: 'élingueur' });
        this.pin = 0;
        const s = a.sim;
        s.x = -1.2; s.z = 0; s.hookY = this.ld.hookYWhenTaut() - 0.3;
        s.attach(this.ld);
      },
      script: [
        { t: 0.8, do: (a) => cmd(a, { hoist: 1, fast: true }) },
        { t: 4.2, do: (a) => cmd(a, {}) },
        { when(a) { return this.ld.g.position.x - 0.6 < -2.6; }, do(a) { this.pin = a.demoT; } },
        // la caisse repart : l'élingueur, coincé, s'effondre vers l'avant
        { when(a) { return this.pin && a.demoT > this.pin + 0.6; }, do() { this.wk.fall({ x: 1, z: 0 }); } },
      ],
      caps: [[0, 'Le crochet est à 2,4 m de la caisse, et le pontier monte en vitesse rapide.'], [3, 'Au décollage, la caisse part en balancier vers l\'élingueur.'], [4.3, "La caisse coince l'élingueur contre la machine."]],
      shots: [
        [0, fixe('le crochet à 2,4 m du centre de la caisse ; l\'élingueur entre la caisse et la machine', [0, 2.0, 6.2], [-0.8, 1.3, 0])],
        [2.4, fixe('la caisse part en balancier vers l\'élingueur', [-0.8, 2.0, 7.2], [-1.2, 1.2, 0])],
        [4.2, fixe('la caisse coince l\'élingueur contre la machine', [-1.0, 1.6, 4.4], [-2.9, 0.9, 0.4], 45)],
      ],
    },
    good: {
      dur: 16.5,
      setup(a) {
        demoById('biais').bad.setup.call(this, a);
        a.world.obstacles = a.world.obstacles.filter((o) => o.label !== 'élingueur');
        this.wk.g.position.set(-2.4, 0, 3.4);   // l'élingueur se tient loin de la caisse, hors de l'espace devant la machine
        this.wk.g.rotation.y = Math.PI * 0.75;
      },
      script: [
        { t: 0.5, do: (a) => cmd(a, { bridge: 1 }) },
        { when(a) { return a.sim.x > 1.1; }, do: (a) => cmd(a, {}) },
        { when(a) { return a.sim.x > 1.1 && !a.sim.moving; }, do: (a) => cmd(a, { hoist: 1 }) },
        { when(a) { return a.sim.load && a.sim.load.lifted && a.sim.load.g.position.y > 0.1; }, do: (a) => cmd(a, {}) },
      ],
      caps: [[0, 'Le pont avance lentement : le crochet se place au-dessus du centre de la caisse.'], [9.2, "L'élingueur se tient loin de la caisse et de la machine. Le pontier fait une levée d'essai à quelques centimètres du sol."], [13.6, 'La caisse décolle à la verticale, sans balancement.']],
      shots: [
        [0, fixe('le crochet se place au-dessus du centre de la caisse', [0.4, 2.0, 6.2], [0.4, 1.6, 0])],
        [9.2, fixe('l\'élingueur loin de la caisse et de la machine ; la levée d\'essai', [2.4, 2.1, 7.6], [-0.8, 1.0, 1.4])],
        [13.6, fixe('la caisse décolle à la verticale', [2.0, 0.5, 3.6], [1.2, 0.3, 0], 45)],
      ],
    },
  },
  {
    // Rapport d'enquête ED004089 de la CNESST (Métallurgie Castech, Thetford Mines, 19 mai 2015) : un électricien fait
    // l'entretien d'un pont roulant ; un second pont, en marche sur le même chemin de roulement, frappe ce pont et le
    // pousse d'environ 4,6 m ; la tête de l'électricien est écrasée contre une poutre du toit (9 cm de dégagement
    // au-dessus du chariot). Le pont en entretien : copie du pont (crane.secondBridge) ; l'autre pont : le pont du
    // simulateur, avec son pontier. La passerelle, la place de l'électricien et le reste du décor sont adaptés.
    id: 'entretien', title: 'Cadenasser et bloquer les ponts avant l\'entretien', risk: 'écrasement contre une poutre du toit', icon: '🔒',
    source: 'Cas réel : rapport d\'enquête ED004089, CNESST',
    summary: "Un électricien fait l'entretien d'un pont roulant. Un autre pont roule sur le même chemin de roulement.",
    predict: "Un électricien fait l'entretien d'un pont roulant, sur la passerelle. Un autre pont roulant est en marche sur le même chemin de roulement.",
    focus: "Observez l'autre pont, puis l'espace entre la tête de l'électricien et les poutres du toit.",
    reprise: { de: 6.9, a: 11.5, arrets: [   // le choc, puis la poutre du toit
      { t: 7.0, say: "Rien n'arrête l'autre pont : aucun cadenas, et aucune butée sur le chemin de roulement.",
        shot: fixe('le choc entre les deux ponts, sur le chemin de roulement', [-4.3, 9.3, 5.4], [-4.3, 8.5, 9.0], 45) },
      { t: 11.2, say: "Au-dessus du chariot, la poutre du toit laisse seulement 9 cm. La tête de l'électricien est plus haute que le chariot.",
        shot: fixe('la poutre du toit, 9 cm au-dessus du chariot', [0.0, 10.0, 4.5], [2.9, 10.45, 2.0], 40) },
    ] },
    quiz: { q: "Quel geste protège un travailleur sur un pont en entretien, quand un autre pont roule sur le même chemin de roulement ?", a: ["Cadenasser les ponts et bloquer le chemin de roulement entre eux", "Demander à l'autre pontier de rouler en vitesse lente", "Allumer le gyrophare du pont en entretien", "Rester accroupi sur la passerelle pendant le travail"], e: "Un autre pont en marche peut frapper le pont en entretien et le pousser. Le cadenas empêche le démarrage, et les butées arrêtent un pont sur le chemin de roulement. Le pontier prévenu garde son pont loin." },
    lesson: ["Avant l'entretien, mettez le sectionneur du pont à Arrêt et posez votre cadenas personnel.", "Cadenassez aussi l'autre pont du même chemin de roulement : en marche, il peut frapper le pont en entretien.", "Bloquez le chemin de roulement entre les deux ponts, puis prévenez l'autre pontier : son pont reste loin."],
    cam: { pos: [-13, 7.2, 7.2], look: [-3, 8.6, 0] },
    bad: {
      dur: 15,
      setup(a) { demoById('entretien').build.call(this, a); },
      script: [
        { t: 1.2, do: (a) => cmd(a, { bridge: 1, fast: true }) },
        { when(a) { return this.push > 3.8; }, do: (a) => cmd(a, {}) },   // l'autre pont s'arrête : environ 4,6 m de poussée
      ],
      // le pont en entretien est poussé par l'autre pont ; l'électricien heurte la poutre du toit
      tick(a) { demoById('entretien').follow.call(this, a, true); },
      caps: [[0, "L'électricien travaille à côté du chariot. Aucun pont n'est cadenassé, et le chemin de roulement reste ouvert."], [1.6, "L'autre pont roule vers le pont en entretien."], [6.8, "L'autre pont frappe le pont en entretien et le pousse d'environ 4,6 m."], [11.3, "Le chariot passe sous une poutre du toit. La tête de l'électricien est écrasée contre cette poutre."]],
      shots: [
        [0, fixe('l\'électricien travaille sur la passerelle, à côté du chariot', [-5.2, 10.8, 5.0], [-1.3, 10.0, 2.0], 45)],
        [1.6, fixe('l\'autre pont roule vers le pont en entretien', [-6.2, 5.2, 10.8], [-6.2, 8.6, -2], 62)],
        [6.6, fixe('le choc entre les deux ponts, sur le chemin de roulement', [-4.3, 9.3, 5.4], [-4.3, 8.5, 9.0], 45)],
        [8.0, { el: 'le pont en entretien, poussé vers la poutre du toit', fov: 50,
          pos: (a, ph) => ph.A && [ph.A.position.x - 3.4, 10.9, 6.2], look: (a, ph) => ph.A && [ph.A.position.x + 1.6, 10.0, 1.6] }],
        [11.0, fixe('la tête de l\'électricien contre la poutre du toit', [2.3, 9.4, 6.5], [2.6, 10.4, 2.0], 40)],
      ],
    },
    good: {
      dur: 19,
      noPontier: true,   // l'autre pont est cadenassé : son pontier ne le commande pas
      setup(a) {
        const w = a.world;
        demoById('entretien').build.call(this, a);
        // sectionneurs des deux ponts, à Arrêt et cadenassés, sur la colonne ouest (x = −3), face au sud
        w.sectionneur(-3.33, -9.55 + 0.3, { locked: true });
        w.sectionneur(-3.33, -9.55 - 0.3, { locked: true });
        // butées de condamnation sur les deux rails, entre les deux ponts, et panneau au sol sous les butées
        w.railStops(-5.6);
        w.postSign(-5.6, -3.2, ['ENTRETIEN', 'PONT BLOQUÉ']);
        // le pontier de l'autre pont, prévenu, regarde le pont en entretien de loin
        this.op = w.worker(-12.2, -2.6, { ry: Math.PI / 2 - 0.25, helmet: 0xffffff });
      },
      script: [],
      tick(a) { demoById('entretien').follow.call(this, a, false); },
      caps: [[0, "Les sectionneurs des deux ponts sont à Arrêt, avec le cadenas de l'électricien : aucun pont ne peut démarrer."], [5, 'Des butées bloquent le chemin de roulement entre les deux ponts. Un panneau signale l\'entretien.'], [10, "Le pontier de l'autre pont est prévenu : son pont reste loin du pont en entretien."], [14.5, "L'électricien travaille sur la passerelle, sans risque d'être frappé par l'autre pont."]],
      shots: [
        [0, fixe('les deux sectionneurs à Arrêt, cadenassés', [-4.9, 1.75, -8.0], [-3.33, 1.4, -9.55], 38)],
        [5, fixe('les butées sur le rail, entre les deux ponts', [-7.6, 9.3, 6.2], [-5.6, 8.3, 9.0], 45)],
        [7.6, fixe('le panneau « Entretien » sous les butées', [-8.2, 1.8, -1.6], [-5.6, 1.5, -3.2], 40)],
        [10, fixe('le pontier de l\'autre pont, prévenu, loin du pont en entretien', [-7.2, 1.9, -8.4], [-9.7, 3.3, -1.4], 66)],
        [14.5, fixe('l\'électricien travaille sur la passerelle du pont en entretien', [-5.2, 10.8, 5.0], [-1.3, 10.0, 2.0], 45)],
      ],
    },
    // décor commun aux deux versions : le pont en entretien (A) et son électricien, la poutre du toit, l'autre pont (B)
    build(a) {
      const w = a.world, s = a.sim;
      this.A = w.addDyn(a.crane.secondBridge({ trolleyZ: 2, hookY: 7 }));
      this.A.position.x = this.xA0 = -2.42;
      // poutre du toit sur la ligne de colonnes x = 3 : son dessous passe 9 cm au-dessus du chariot (rapport ED004089)
      w.roofBeam(3, this.A.userData.trolleyTop + 0.09);
      // l'électricien, debout sur la passerelle, face au chariot (vers le sud), les mains sur le chariot
      this.wk = w.rider(this.A, 1.15, this.A.userData.deckY, 2.0, { ry: -Math.PI / 2, helmet: 0xffffff });
      this.wk.fig.head.rotation.x = 0.25;
      this.push = 0; this.hit = 0;
      // l'autre pont : le pont du simulateur, au sud, crochet à mi-hauteur
      s.x = -10.5; s.z = 0; s.hookY = 5;
    },
    // à chaque pas : contact des butoirs (3,8 m entre les centres des ponts), poussée, choc de la tête contre la poutre
    follow(a, bad) {
      const s = a.sim, A = this.A, f = this.wk.fig, t = a.demoT;
      if (bad && s.x + 3.8 > A.position.x) { A.position.x = s.x + 3.8; this.push = A.position.x - this.xA0; }
      // tête de l'électricien (devant du casque, côté nord) contre la face sud de la poutre (x = 3 − 0,15)
      if (bad && !this.hit && A.position.x + 1.15 + 0.12 >= 2.85) this.hit = t;
      const k = this.hit ? Math.min(1, (t - this.hit) / 0.35) : 0;
      this.wk.pivot.rotation.x = 0.5 * k;
      f.head.rotation.x = 0.25 + 0.4 * k;
      if (!this.hit) {   // il travaille sur le chariot : petits gestes des mains
        const u = Math.sin(t * 2.6) * 0.03, V = (x, y, z) => this.wk.g.position.clone().set(x, y, z);
        f.atteindre(0, V(-0.13, 1.06 + u, 0.36)); f.atteindre(1, V(0.13, 1.02 - u, 0.38));
      }
    },
  },
];
