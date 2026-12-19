// Démonstrations scénarisées (section Prévention). Chaque film montre la situation dangereuse à vitesse
// réelle, puis, au besoin, une courte reprise des moments clés, puis la méthode sécuritaire. Les scènes s'inspirent
// de situations décrites dans des rapports d'enquête de la CNESST (charge qui tombe, levée en biais,
// balancement, rupture d'élingue).
// Script : { t, do(app) } au temps t (s), ou { when(app), do(app) } dès que la condition est vraie (une fois).
// Le pontier (src/pontier.js) suit la charge avec la boîte de commande pendante ; opAway : il regarde ailleurs (erreur du film).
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
    id: 'personne', title: 'Contourner les personnes avec la charge', risk: 'chute de la charge sur un travailleur', icon: '⚠',
    summary: "Le pontier déplace la charge en ligne droite au-dessus d'un travailleur.",
    predict: "Le pontier déplace une caisse vers sa zone de dépose. Un travailleur est à son établi, sur le trajet de la charge.",
    focus: 'Observez le trajet de la charge et la position du travailleur.',
    reprise: false,   // le trajet au-dessus du travailleur se voit à vitesse réelle
    quiz: { q: "Quel geste prévient la chute d'une charge sur un travailleur ?", a: ["Contourner le poste, ou attendre que la personne parte", "Klaxonner, puis passer au-dessus en vitesse lente", "Monter la charge plus haut avant de passer au-dessus", "Passer vite pour réduire le temps au-dessus de lui"], e: "Une sangle peut céder à tout moment. Le klaxon avertit les personnes, mais il ne les protège pas d'une chute de la charge. Faites passer la charge à côté d'elles." },
    lesson: ['Klaxonnez avant de déplacer le pont.', "Faites passer la charge à côté des personnes.", 'Contournez les postes de travail, ou attendez que les personnes s\'éloignent.'],
    cam: { pos: [-5, 4.4, -8.5], look: [-3, 1.6, 1] },
    bad: {
      dur: 13.5,
      setup(a) {
        const w = a.world;
        this.ld = w.load({ kind: 'caisse', size: [1.2, 1, 1.2], mass: 900, x: -10, z: 0, label: '900 kg' });
        // le travailleur fait face à son établi (à l'est), les mains sur la pièce : il ne voit pas la charge arriver
        this.wk = w.worker(-1.5, 0.3, { ry: 0 }); w.obstacle(-1.5, 1.3, 1.6, 0.9, 0.7, { label: 'établi', color: 0x6a7a8a });
        hands(this.wk, [-0.18, 0.98, 0.5], [0.18, 0.98, 0.5], 0.45);
        hang(a, this.ld, 2.4);
      },
      script: [
        { t: 0.6, do: (a) => cmd(a, { bridge: 1, fast: true }) },
        { when(a) { return a.sim.load && Math.abs(a.sim.load.x - (-1.5)) < 0.35; }, do(a) { a.sim.breakSling(1); cmd(a, {}); } },
      ],
      caps: [[0, "Le pont part en vitesse rapide sans avertissement sonore, en ligne droite."], [8.2, "La charge passe au-dessus du poste de travail."], [10.6, "Une sangle cède : la charge tombe sur le poste de travail."]],
      shots: [
        [0, mains(pontierOf, 'le pontier part en vitesse rapide, sans klaxonner')],
        [3.2, face(wkOf, 'le travailleur regarde son travail : il ne voit pas la charge', 0.55, 1.0, -0.02, 30)],
        [8.2, fixe('la charge arrive au-dessus du travailleur', [-4.2, 1.7, -5.6], [-2, 2.4, 0.4])],
        [10.6, fixe('la charge tombe sur le poste de travail', [-5.5, 2.4, -5.2], [-1.6, 1.4, 0.6])],
      ],
    },
    good: {
      dur: 22,
      setup(a) { demoById('personne').bad.setup.call(this, a); },
      script: [
        { t: 0.3, do: (a) => a.sim.horn() },
        { t: 0.9, do() { this.wk.fig.head.rotation.set(0.1, -1.1, 0); } },   // le travailleur entend le klaxon et regarde la charge
        { t: 1.0, do: (a) => cmd(a, { trolley: 1 }) },
        { t: 2.0, do: (a) => cmd(a, { trolley: 1, fast: true }) },
        { when(a) { return a.sim.z > 2.9; }, do: (a) => cmd(a, { trolley: 1 }) },
        { when(a) { return a.sim.z > 3.3; }, do: (a) => cmd(a, {}) },
        { when(a) { return a.sim.z > 3.3 && !a.sim.moving && a.sim.swingDeg < 2.5; }, do: (a) => cmd(a, { bridge: 1 }) },
        { when(a) { return a.sim.x > -9.75; }, do: (a) => cmd(a, { bridge: 1, fast: true }) },
        { when(a) { return a.sim.x > 0; }, do: (a) => cmd(a, { bridge: 1 }) },
        { when(a) { return a.sim.x > 0.8; }, do: (a) => cmd(a, {}) },
      ],
      caps: [[0, 'Le pontier klaxonne. Le chariot part en vitesse lente, puis accélère.'], [9, 'La charge contourne le poste de travail par l\'est.'], [17.5, 'La zone sous la charge reste libre.']],
      shots: [
        [0, mains(pontierOf, 'le pontier klaxonne avant de partir')],
        [2.6, face(wkOf, 'le travailleur entend le klaxon et regarde la charge', 0.55, 1.0, -0.02, 30)],
        [9, fixe('la charge passe à l\'est de l\'établi', [-13.5, 7, -2.5], [-4.5, 0.6, 2.4])],
        [17.5, fixe('la zone sous la charge reste libre', [-2, 2.2, -4.6], [-1.2, 1.4, 3.2])],
      ],
    },
  },
  {
    id: 'mains', title: 'Guider la charge avec un câble guide', risk: 'main coincée entre la charge et une colonne', icon: '✋',
    summary: "Un travailleur guide une poutre avec les mains, entre la charge et une colonne.",
    predict: "Un travailleur tient la poutre avec les mains, près d'une colonne.",
    focus: 'Observez l\'espace entre la poutre, le travailleur et la colonne.',
    reprise: false,   // le coincement se voit à vitesse réelle ; une reprise ne montre rien de plus
    quiz: { q: "Quel geste garde le travailleur loin de la charge près d'une colonne ?", a: ["Guider la charge avec un câble guide, à distance", "Guider la charge avec des gants, à deux mains", "Se placer entre la charge et la colonne pour la freiner", "Pousser la charge avec le pied quand elle approche"], e: "La charge balance et peut coincer une personne contre un obstacle. Le câble guide garde la personne loin de la charge." },
    lesson: ['Gardez vos mains loin de la charge.', 'Tenez-vous loin de la charge, jamais entre la charge et un obstacle : elle peut vous coincer.', 'Guidez la charge avec un câble guide, à distance.'],
    cam: { pos: [5, 3, 0.5], look: [-3, 1.3, 8] },
    bad: {
      dur: 12,
      setup(a) {
        this.ld = a.world.load({ kind: 'poutre', size: [6, 0.4, 0.3], mass: 1200, x: -3, z: 6.4, label: '1 200 kg', sling: 2.4 });
        this.wk = a.world.worker(-3, 6.9, { ry: Math.PI });
        this.wk.ghost = true;
        hands(this.wk, [-0.3, 1.0, 0.36], [0.3, 1.0, 0.36], 0.15);   // les deux mains sur la poutre
        hang(a, this.ld, 0.8);
      },
      script: [
        { t: 0.5, do: (a) => cmd(a, { trolley: 1, fast: true }) },
        { t: 3.2, do: (a) => cmd(a, {}) },
        { when(a) { return a.sim.load && a.sim.load.z > 8.1; }, do(a) { demoById('mains').bad.wk.fall({ x: 1, z: 0 }); } },
      ],
      tick(a) {
        // le travailleur reste collé à la poutre, du côté de la colonne
        const l = this.ld, w = this.wk;
        if (!w.fallen && l) w.g.position.z = Math.min(9.0, l.z + 0.5);
      },
      caps: [[0, 'Le travailleur tient la poutre avec les mains.'], [3, 'Le chariot avance vers la colonne.'], [5, 'La poutre balance : la main du travailleur est coincée contre la colonne.']],
      shots: [
        [0, mains(wkOf, 'les mains du travailleur sur la poutre', -0.6, 1.1, 2.1, 45, 0.95)],
        [2.6, fixe('l\'espace entre la poutre, le travailleur et la colonne', [-3.2, 3.4, 2.6], [-3, 0.9, 8.6])],
        [4.4, fixe('la main coincée contre la colonne', [-5.2, 1.6, 6.6], [-3, 1.0, 8.8], 40)],
      ],
    },
    good: {
      dur: 11,
      setup(a) {
        this.ld = a.world.load({ kind: 'poutre', size: [6, 0.4, 0.3], mass: 1200, x: -3, z: 5.4, label: '1 200 kg', sling: 2.4, tag: true });
        this.wk = a.world.worker(3.2, 7.8, { ry: -2, helmet: 0xffffff });
        this.wk.tagHolder = true; this.ld.tagHolder = this.wk;
        hang(a, this.ld, 0.8);
      },
      script: [
        { t: 0.5, do: (a) => cmd(a, { trolley: 1 }) },
        { t: 5, do: (a) => cmd(a, {}) },
      ],
      shots: [
        [0, fixe('le travailleur tient le câble guide, loin de la poutre', [4.6, 1.9, 9.8], [1.2, 1.0, 6.6], 45)],
        [4, onLoad('la poutre avance en vitesse lente et balance très peu', [1.2, 1.3, -4.6], 0.3, 50)],
        [8, fixe('l\'espace entre la poutre et la colonne reste libre', [-3.2, 3.4, 2.6], [-3, 0.9, 8.6])],
      ],
      caps: [[0, 'Le travailleur tient un câble guide, à 4 m de la poutre.'], [4, 'En vitesse lente, la poutre balance très peu.'], [8, "L'espace entre la charge et la colonne reste libre."]],
    },
  },
  {
    id: 'fdc', title: 'Essayer la fin de course au début du quart', risk: 'choc du bloc-crochet contre le tambour', icon: '⤒',
    summary: "Le pontier monte la charge sans la regarder, et la fin de course est défectueuse.",
    predict: "La fin de course haute est défectueuse. Le pontier monte la charge et parle à un collègue.",
    focus: 'Observez la distance entre le bloc-crochet et le tambour.',
    reprise: false,   // la montée est lente, et le gros plan montre le choc
    quiz: { q: "Quel geste prévient le choc du bloc-crochet contre le tambour ?", a: ["Essayer la fin de course à vide, au début du quart", "Monter jusqu'à la fin de course à chaque levage", "Monter en vitesse rapide pour finir la levée plus tôt", "Regarder la charge seulement au début de la montée"], e: "Avec l'essai à vide, vous trouvez une fin de course défectueuse avant le levage. Ensuite, regardez le crochet et arrêtez toujours la montée vous-même." },
    lesson: ['Faites l\'essai de la fin de course au début du quart, à vide et lentement.', 'Si la fin de course reste sans effet, retirez le pont du service.', 'Arrêtez la montée vous-même, avant la fin de course.'],
    cam: { pos: [5, 3, 7], look: [0, 4.5, 0] },
    bad: {
      dur: 12,
      opAway: true,   // le pontier (src/pontier.js) regarde ailleurs pendant la montée
      setup(a) {
        this.ld = a.world.load({ kind: 'caisse', size: [1.2, 1, 1.2], mass: 700, x: 0, z: 0, label: '700 kg', sling: 1.4 });
        hang(a, this.ld, 3.8);
        a.sim.fdcWorking = false;
        // un collègue vient parler au pontier (src/pontier.js le place au sud-ouest de la charge) : le pontier se tourne vers lui
        this.wk = a.world.worker(-3.3, -3.3, { ry: 0.47 });
      },
      script: [{ t: 0.5, do: (a) => cmd(a, { hoist: 1, fast: true }) }],
      caps: [[0, 'Le pontier parle à un collègue et regarde ailleurs. La montée continue en vitesse rapide.'], [5.5, "La fin de course laisse la montée continuer."], [8.6, 'Le bloc-crochet frappe le tambour : le câble se rompt.']],
      shots: [
        [0, fixe('le pontier regarde son collègue, pas la charge', [0.6, 1.8, -5.6], [-1.3, 2.5, -1.4], 60)],
        [5.2, fixe('le bloc-crochet monte vers le tambour', [0.3, 7.0, 5.6], [0, 8.6, 0])],
        [8.4, fixe('le câble se rompt, la charge tombe', [4, 4.4, 9], [0, 4.6, 0])],
      ],
    },
    good: {
      dur: 14,
      setup(a) {
        const s = a.sim; s.x = 0; s.z = 0; s.hookY = 7.0;   // près du haut : la fin de course arrête la montée pendant le film
        a.safety.fdcAllowed = true;
      },
      script: [
        { t: 0.5, do: (a) => cmd(a, { hoist: 1 }) },
        { when(a) { return a.sim.fdcHit; }, do: (a) => cmd(a, {}) },
        { t: 9, do: (a) => cmd(a, { hoist: -1 }) },
        { t: 12, do: (a) => cmd(a, {}) },
      ],
      caps: [[0, "Au début du quart, le pontier essaie la fin de course à vide, en vitesse lente."], [7, "La montée s'arrête seule : la fin de course fonctionne."], [10, "Pendant le travail, le pontier arrête toujours la montée avant la fin de course."]],
      shots: [
        [0, face(pontierOf, 'le pontier regarde le crochet pendant l\'essai', 1.5, -0.7, -0.15)],
        [6.4, fixe('la montée s\'arrête sous le tambour', [0.3, 7.0, 5.6], [0, 8.6, 0])],
        [10, mains(pontierOf, 'le pontier regarde le crochet et arrête la montée lui-même')],
      ],
    },
  },
  {
    id: 'angle', title: 'Garder les élingues à 45° ou plus', risk: 'rupture d\'une élingue trop à plat', icon: '∠',
    summary: "Le pontier lève une poutre longue avec des élingues trop courtes, à un angle de 18°.",
    predict: "Les élingues sont courtes : elles font un angle de 18° avec la poutre.",
    focus: 'Observez l\'angle entre les élingues et la poutre.',
    reprise: false,   // l'angle se voit dès la première image ; la force dans l'élingue ne se voit pas
    quiz: { q: "Quel geste prévient la rupture d'une élingue trop à plat ?", a: ["Prendre des élingues plus longues ou une poutre d'écartement", "Prendre des élingues plus courtes pour lever plus haut", "Lever plus lentement pour réduire la force", "Protéger les coins de la poutre avec des cales"], e: "À 18°, la force dans chaque élingue est multipliée par 3,2. Des élingues plus longues ou une poutre d'écartement donnent un angle de 60° ou plus. La vitesse ne change pas cette force." },
    lesson: ["Gardez un angle d'au moins 45° entre l'élingue et l'horizontale, et visez 60°.", 'À 30°, chaque élingue porte toute la charge.', "Sous 45°, prenez des élingues plus longues ou une poutre d'écartement."],
    cam: { pos: [3, 2.8, 8], look: [0, 2, 0] },
    bad: {
      dur: 9.5,
      setup(a) {
        this.ld = a.world.load({ kind: 'poutre', size: [6, 0.4, 0.3], mass: 1500, x: 0, z: 0, label: '1 500 kg', sling: 0.6 });
        hang(a, this.ld, 0.05);
      },
      script: [
        { t: 0.5, do: (a) => cmd(a, { hoist: 1 }) },
        { t: 3, do: (a) => cmd(a, { hoist: 1, fast: true }) },
        { when(a) { return a.sim.load && a.sim.load.g.position.y > 0.9; }, do(a) { cmd(a, {}); a.sim.breakSling(1); } },
      ],
      caps: [[0, 'Les élingues font un angle de 18° : la force dans chaque élingue est multipliée par 3,2.'], [3, "La force dans la sangle dépasse sa charge nominale."], [6, 'La sangle cède, et la poutre tombe.']],
      shots: [
        [0, onLoad('l\'angle de 18° entre l\'élingue et la poutre', [1.6, 0.6, 2.6], 0.4, 45)],
        [3, onLoad('la sangle tendue au crochet', [0.9, 0.9, 2.0], 0.8, 40)],
        [5.8, fixe('la sangle cède, la poutre tombe', [3, 1.8, 6.5], [0, 0.7, 0])],
      ],
    },
    good: {
      dur: 11,
      setup(a) {
        this.ld = a.world.load({ kind: 'poutre', size: [6, 0.4, 0.3], mass: 1500, x: 0, z: 0, label: '1 500 kg', sling: 3.1 });
        hang(a, this.ld, 0.05);
      },
      script: [
        { t: 0.5, do: (a) => cmd(a, { hoist: 1 }) },
        { when(a) { return a.sim.load && a.sim.load.g.position.y > 1.2; }, do: (a) => cmd(a, {}) },
      ],
      caps: [[0, "Avec des élingues longues, l'angle est de 60°."], [4, 'La force dans chaque élingue est multipliée par 1,15 seulement.'], [8, 'La poutre monte, bien droite.']],
      shots: [
        [0, onLoad('l\'angle de 60° entre l\'élingue et la poutre', [1.8, 1.8, 5.6], 1.6, 45)],
        [4, onLoad('les élingues longues, peu tendues, au crochet', [1.0, 2.6, 2.6], 2.8, 40)],
        [8, fixe('la poutre monte, bien droite', [3, 2.8, 8], [0, 1.6, 0])],
      ],
    },
  },
  {
    id: 'biais', title: 'Centrer le crochet avant de lever', risk: 'départ en balancier au décollage', icon: '↗',
    summary: "Le pontier lève la charge sans centrer le crochet au-dessus d'elle.",
    predict: "Le crochet est décalé par rapport à la caisse. L'élingueur se tient du même côté que le crochet.",
    focus: 'Observez la position du crochet par rapport au centre de la caisse.',
    reprise: { de: 2.5, a: 4.8, arrets: [   // le décollage en biais, puis le balancier
      { t: 2.5, say: 'Le crochet n\'est pas au-dessus du centre : la caisse bascule et glisse vers lui.',
        shot: fixe('le crochet décalé : la caisse bascule vers lui', [0, 1.8, 5.2], [0, 1.4, 0]) },
      { t: 4.0, say: 'La caisse part en balancier et frappe l\'élingueur.',
        shot: fixe('la caisse frappe l\'élingueur', [-1.2, 1.5, 4.4], [-2.4, 0.8, 0.4], 45) },
    ] },
    quiz: { q: "Quel geste empêche la charge de partir en balancier quand elle décolle ?", a: ["Centrer le crochet au-dessus de la charge", "Lever vite pour décoller la charge d'un coup", "Faire retenir la charge par l'élingueur", "Tirer la charge vers le crochet avec le palan"], e: "Si le crochet est à côté du centre de gravité, la charge part en balancier au décollage. Centrez le crochet, faites une levée d'essai près du sol et tenez-vous loin de la charge." },
    lesson: ['Placez le crochet à la verticale du centre de gravité.', "Faites une levée d'essai à quelques centimètres du sol.", 'Tenez-vous loin de la charge au décollage.'],
    cam: { pos: [-1, 2.4, 7], look: [-1, 1.2, 0] },
    bad: {
      dur: 9,
      setup(a) {
        const w = a.world;
        this.ld = w.load({ kind: 'caisse', size: [1.2, 1, 1.2], mass: 1000, x: 1.2, z: 0, label: '1 000 kg', sling: 1.8 });
        this.wk = w.worker(-2.7, 0.5, { ry: Math.PI / 2 });
        const s = a.sim;
        s.x = -1.2; s.z = 0; s.hookY = this.ld.hookYWhenTaut() - 0.3;
        s.attach(this.ld);
      },
      script: [
        { t: 0.8, do: (a) => cmd(a, { hoist: 1, fast: true }) },
        { t: 4.2, do: (a) => cmd(a, {}) },
      ],
      caps: [[0, 'Le crochet est à 2,4 m de la caisse, et le pontier monte en vitesse rapide.'], [3, 'Au décollage, la caisse part en balancier.'], [5, "La caisse frappe l'élingueur."]],
      shots: [
        [0, fixe('le crochet à 2,4 m du centre de la caisse ; l\'élingueur du côté du crochet', [0, 2.0, 6.2], [0, 1.4, 0])],
        [2.4, fixe('la caisse part en balancier vers l\'élingueur', [-0.8, 2.0, 7.2], [-0.8, 1.2, 0])],
        [4.2, fixe('la caisse frappe l\'élingueur', [-1.2, 1.5, 4.4], [-2.4, 0.8, 0.4], 45)],
      ],
    },
    good: {
      dur: 16.5,
      setup(a) {
        demoById('biais').bad.setup.call(this, a);
        this.wk.g.position.set(-2.7, 0, 3.4);
      },
      script: [
        { t: 0.5, do: (a) => cmd(a, { bridge: 1 }) },
        { when(a) { return a.sim.x > 1.1; }, do: (a) => cmd(a, {}) },
        { when(a) { return a.sim.x > 1.1 && !a.sim.moving; }, do: (a) => cmd(a, { hoist: 1 }) },
        { when(a) { return a.sim.load && a.sim.load.lifted && a.sim.load.g.position.y > 0.1; }, do: (a) => cmd(a, {}) },
      ],
      caps: [[0, 'Le pont avance lentement : le crochet se place au-dessus du centre de la caisse.'], [9.2, "L'élingueur se tient loin, et le pontier fait une levée d'essai à quelques centimètres du sol."], [13.6, 'La caisse décolle à la verticale, sans balancement.']],
      shots: [
        [0, fixe('le crochet se place au-dessus du centre de la caisse', [0.4, 2.0, 6.2], [0.4, 1.6, 0])],
        [9.2, fixe('l\'élingueur loin de la caisse ; la levée d\'essai', [2.4, 2.1, 7.6], [-0.4, 1.2, 1.4])],
        [13.6, fixe('la caisse décolle à la verticale', [2.0, 0.5, 3.6], [1.2, 0.3, 0], 45)],
      ],
    },
  },
  {
    id: 'balancement', title: 'Ralentir tôt avant la dépose', risk: 'balancement de la charge à l\'arrêt', icon: '↔',
    summary: "Le pontier démarre en vitesse rapide et arrête la charge d'un coup, près d'une pile de caisses.",
    predict: "Le bloc d'acier va à la zone de dépose, devant une pile de caisses.",
    focus: 'Observez la vitesse du pont, puis la charge à l\'arrêt.',
    reprise: { de: 8.5, a: 11.2, arrets: [   // le pont s'arrête, la charge continue
      { t: 9.3, say: 'Le pont est arrêté, mais la charge continue sur sa lancée.',
        shot: onLoad('le crochet arrêté, la charge qui continue', [0.2, 1.0, 5.0], 1.2, 45) },
      { t: 10.8, say: 'La charge part loin devant le crochet, vers la pile.',
        shot: fixe('la charge devant le crochet, près de la pile', [-5.0, 1.6, 4.6], [-4.8, 1.2, 0], 45) },
    ] },
    quiz: { q: "Quel geste prévient le balancement de la charge à l'arrêt ?", a: ["Ralentir tôt, avant la zone de dépose", "Arrêter d'un coup, juste devant la pile", "Garder la vitesse rapide jusqu'à la pile", "Inverser le mouvement pour freiner la charge"], e: "Après un arrêt brusque, la charge continue sur sa lancée. Démarrez en vitesse lente et ralentissez tôt : la charge reste sous le crochet." },
    lesson: ['Démarrez en vitesse lente, puis accélérez.', 'Ralentissez tôt, avant la zone de dépose.', 'Pour arrêter le balancement, faites un petit mouvement dans le sens de la charge.'],
    cam: { pos: [-7.5, 3.2, 8], look: [-6, 1.5, 0] },
    bad: {
      dur: 13,
      setup(a) {
        const w = a.world;
        this.ld = w.load({ kind: 'bloc', size: [1, 0.8, 1], mass: 2000, x: -13, z: 0, label: '2 000 kg', sling: 1.4, slingColor: 0x6b6f75 });
        w.zone(-7.0, 0, 1.8, 1.8);   // destination visible : la zone de dépose, devant la pile (demande 295)
        w.obstacle(-3.6, 0, 1.2, 2.4, 2.4, { kind: 'pile', label: 'pile de caisses' });
        this.wk = w.worker(-3, 3.2, { ry: -1.8 });
        hang(a, this.ld, 0.6);
      },
      script: [
        { t: 0.5, do: (a) => cmd(a, { bridge: 1, fast: true }) },
        { when(a) { return a.sim.x > -6.6; }, do(a) { cmd(a, {}); a.sim.setEstop(true); } },
      ],
      caps: [[0, 'Le pont démarre tout de suite en vitesse rapide.'], [8.4, "Le pont s'arrête d'un coup, près de la pile."], [9.8, 'La charge continue sur sa lancée et frappe la pile.']],
      shots: [
        [0, onLoad('le départ en vitesse rapide : la charge reste en arrière du crochet', [0.6, 1.0, 5.2], 1.3, 45)],
        [8.2, fixe('le pont s\'arrête d\'un coup, près de la pile', [-5.6, 1.9, 6.8], [-5.4, 1.1, 0])],
        [9.8, fixe('la charge continue et frappe la pile', [-5.0, 1.6, 4.6], [-4.8, 1.0, 0], 45)],
      ],
    },
    good: {
      dur: 19,
      setup(a) { demoById('balancement').bad.setup.call(this, a); this.nudge = false; },
      script: [
        { t: 0.5, do: (a) => cmd(a, { bridge: 1 }) },
        { t: 3, do: (a) => cmd(a, { bridge: 1, fast: true }) },
        { when(a) { return a.sim.x > -9.4; }, do: (a) => cmd(a, { bridge: 1 }) },
        { when(a) { return a.sim.x > -7.4; }, do: (a) => cmd(a, {}) },
        // petit mouvement dans le sens du balancement
        // la charge est au bout de sa course, en avant du crochet : le crochet la rejoint, puis s'arrête
        { when(a) { return !a.sim.moving && a.sim.thx > 0.03 && Math.abs(a.sim.wx) < 0.03; }, do(a) { this.nudge = true; cmd(a, { bridge: 1 }); } },
        { when(a) { return this.nudge && a.sim.load && a.sim.x >= a.sim.load.g.position.x - 0.15; }, do: (a) => cmd(a, {}) },
      ],
      caps: [[0, 'Le pont démarre en vitesse lente, puis accélère.'], [8, 'Le pontier ralentit tôt, avant la pile.'], [13.6, 'Un petit mouvement dans le sens de la charge arrête le balancement.']],
      shots: [
        [0, onLoad('le départ en vitesse lente : la charge reste sous le crochet', [0.6, 1.0, 5.2], 1.3, 45)],
        [7.6, fixe('le pontier ralentit tôt, loin de la pile', [-8.4, 2.5, 9.6], [-6, 1.2, 0])],
        [13.6, onLoad('un petit mouvement dans le sens de la charge', [0.4, 1.2, 4.6], 1.3, 42)],
      ],
    },
  },
];
