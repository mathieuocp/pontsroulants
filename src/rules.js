// Règles surveillées pendant la conduite et barème (sur 100).
// critical : faute grave, l'exercice s'arrête (comme lors d'une vraie évaluation).
// advice : faute mineure = conseil seulement (aucun point), affiché une fois par parcours, puis compté (× n).
// Les autres fautes (pts) retirent des points.
// th : fiche de la section Sécurité à revoir (bilan → remédiation).
export const RULES = {
  over_person: { label: 'Contournez les personnes', critical: true, th: 'Zone de levage et personnes', why: "Une charge suspendue peut tomber à tout moment. Faites passer la charge à côté des personnes, ou attendez qu'elles s'éloignent." },
  hit_person: { label: 'Gardez la zone de levage libre', critical: true, th: 'Zone de levage et personnes', why: "La charge ou le bloc-crochet a frappé une personne. Faites sortir les personnes de la zone, puis déplacez la charge lentement." },
  overload: { label: 'Respectez la charge nominale', critical: true, th: 'Charge nominale', why: "Le limiteur a bloqué la levée. Avant de lever, lisez la plaque du pont et l'étiquette de la charge." },
  drop: { label: 'Gardez la charge dans ses élingues', critical: true, th: 'Élingage et angle des élingues', why: "La charge est tombée. Vérifiez l'élingage et l'angle des élingues, puis faites la levée d'essai." },
  collide: { label: 'Passez loin des obstacles', pts: 10, th: 'Balancement de la charge', why: "La charge a frappé un obstacle. Montez la charge assez haut et ralentissez près des obstacles." },
  swing: { advice: true, label: 'Gardez la charge stable', pts: 5, th: 'Balancement de la charge', why: "La charge a balancé de plus de 6°. Démarrez et arrêtez doucement, en vitesse lente d'abord." },
  oblique: { label: 'Levez à la verticale', pts: 10, th: 'Centre de gravité et crochet', why: "Au décollage, le crochet était décalé par rapport au centre de gravité de la charge. Centrez le crochet avant de lever." },
  no_trial: { label: "Faites la levée d'essai près du sol", pts: 10, th: 'Centre de gravité et crochet', why: "Arrêtez la charge à quelques centimètres du sol pour vérifier l'équilibre, les élingues et le frein." },
  low: { advice: true, label: 'Gardez la charge au-dessus des obstacles', pts: 5, th: 'Zone de levage et personnes', why: "Gardez au moins 30 cm entre la charge et le sol ou l'obstacle : elle passe sans les accrocher." },
  high: { advice: true, label: 'Transportez la charge bas', pts: 5, th: 'Zone de levage et personnes', why: "Déplacez la charge le plus bas possible : environ 50 cm au-dessus de l'obstacle le plus haut du trajet. Sans obstacle, restez à moins de 2 m du sol." },
  no_horn: { advice: true, label: 'Klaxonnez avant de déplacer le pont', pts: 5, th: 'Zone de levage et personnes', why: "Le klaxon prévient les personnes qui travaillent dans la travée : elles s'éloignent du trajet de la charge." },
  fast_near: { advice: true, label: 'Passez en vitesse lente près des obstacles et des personnes', pts: 5, th: 'Balancement de la charge', why: "Utilisez la vitesse lente à moins de 3 m d'un obstacle, d'une personne ou de la zone de dépose. En vitesse lente, le pont s'arrête plus court et la charge balance moins." },
  reversal: { advice: true, label: 'Arrêtez avant d\'inverser le mouvement', pts: 5, th: 'Balancement de la charge', why: "Un changement de sens brusque fait balancer la charge. Attendez l'arrêt complet, puis repartez dans l'autre sens." },
  fdc: { label: 'Arrêtez la montée avant la fin de course', pts: 10, th: 'Inspection et fin de course', why: "La fin de course haute sert seulement de sécurité de secours." },
  hard_set: { advice: true, label: 'Déposez en douceur', pts: 5, th: 'Balancement de la charge', why: "Déposez la charge en vitesse lente, sans balancement : une charge qui balance peut frapper une personne ou un objet." },
  bumper: { advice: true, label: 'Ralentissez près des butoirs', pts: 5, th: 'Inspection et fin de course', why: "Passez en vitesse lente près des extrémités du pont et du chariot : les butoirs servent seulement en dernier recours." },
  forbidden: { label: 'Contournez les zones interdites et les allées', pts: 10, th: 'Zone de levage et personnes', why: "La zone hachurée et l'allée piétonne restent libres. Faites passer la charge autour." },
  inspection: { label: 'Repérez chaque défectuosité', pts: 25, th: 'Inspection et fin de course', why: "Un point de l'inspection était défectueux. Signalez chaque défaut et retirez le pont du service." },
  inspection_false: { advice: true, label: 'Signalez seulement les vraies défectuosités', pts: 5, th: 'Inspection et fin de course', why: "Regardez chaque point avec attention : un pont conforme reste en service." },
};

// Surveille la conduite : appelée à chaque image (check) et à chaque événement du simulateur (onEvent).
// Un même conseil s'affiche une seule fois par parcours ; ensuite il est compté en silence (× n dans le bilan).
// Les situations qui durent (balancement, vitesse, hauteur) comptent une fois par épisode.
export class Safety {
  constructor(sim, world, notify) {
    this.sim = sim; this.world = world; this.notify = notify;
    this.reset();
  }
  reset() {
    this.score = 100; this.faults = []; this.failed = null; this.cool = {}; this.counts = {};
    this.trialDone = false; this.wasBridge = false; this.warn = null;
    this.on = {}; this.offT = {};
    this.needHorn = true; this.idleT = 0; this.hornCheckAt = null;
    this.enabled = true;
  }
  penalty(id, extra = '') {
    const r = RULES[id];
    if (!r || this.failed || !this.enabled) return;
    const now = this.sim.time;
    if (this.cool[id] && now - this.cool[id] < 1) return;
    this.cool[id] = now;
    const first = !this.counts[id];
    this.counts[id] = (this.counts[id] || 0) + 1;
    if (r.critical) { this.failed = id; this.faults.push({ id, t: now }); this.notify(r.label, 'bad', r.why); return; }
    if (r.advice) {
      // conseil : aucun point ; un seul message par parcours
      this.faults.push({ id, t: now, pts: 0 });
      if (first) this.notify(`Conseil : ${r.label.charAt(0).toLowerCase() + r.label.slice(1)}${extra}`, 'info', r.why);
      return;
    }
    this.score = Math.max(0, this.score - r.pts);
    this.faults.push({ id, t: now, pts: r.pts });
    this.notify(`${r.label} (−${r.pts})${extra}`, 'warn', r.why);
  }
  // situation qui dure : compte une fois quand elle commence, puis de nouveau seulement après
  // « rearm » secondes sans la situation
  episode(id, active, dt, rearm = 2) {
    if (active) {
      if (!this.on[id]) this.penalty(id);
      this.on[id] = true; this.offT[id] = 0;
    } else if (this.on[id]) {
      this.offT[id] = (this.offT[id] || 0) + dt;
      if (this.offT[id] > rearm) this.on[id] = false;
    }
  }

  onEvent(type, d) {
    if (type === 'liftoff') {
      if (d.offset > 0.35) this.penalty('oblique');
      this.trialDone = false; this.trialT = 0;
    }
    if (type === 'overload') this.penalty('overload');
    if (type === 'collide') this.penalty(d.what === 'personne' ? 'hit_person' : 'collide');
    if (type === 'hit_person') this.penalty('hit_person');
    if (type === 'drop') this.penalty('drop');
    if (type === 'reversal') this.penalty('reversal');
    if (type === 'bumper') this.penalty('bumper');
    if (type === 'fdc' && !this.fdcAllowed) this.penalty('fdc');
    if (type === 'setdown' && (d.vy > 0.12 || d.vh > 0.35)) this.penalty('hard_set');
    if (type === 'horn') this.needHorn = false;
  }

  check(dt) {
    const s = this.sim, ld = s.load, w = this.world;
    this.warn = null;
    if (!this.enabled || this.failed) return;
    const horiz = Math.abs(s.vx) > 0.03 || Math.abs(s.vz) > 0.03;
    // charge élinguée au sol : le crochet doit rester au-dessus d'elle
    if (ld && !ld.lifted && !ld.dropped) {
      const h = s.hookPos, off = Math.hypot(h.x - ld.x, h.z - ld.z);
      if (off > 0.35) this.warn = `Crochet décentré de ${String(off.toFixed(1)).replace('.', ',')} m : centrez-le au-dessus de la charge avant de lever.`;
    }
    if (ld && ld.lifted) {
      const clear = ld.g.position.y - w.supportY(ld.x, ld.z, 0.3);
      // levée d'essai : la charge reste entre 3 et 30 cm du sol, à l'arrêt et sans balancement, au moins 1 s
      if (!this.trialDone) {
        if (clear > 0.03 && clear < 0.3 && Math.abs(s.vy) < 0.01 && !horiz && s.swingDeg < 2) { this.trialT += dt; if (this.trialT > 1) { this.trialDone = true; this.notify("✔ Levée d'essai faite : équilibre et frein vérifiés.", 'good'); } }
        else if (clear > 0.5 || (horiz && clear > 0.03)) { this.trialDone = true; this.penalty('no_trial'); }
        else this.warn = clear < 0.3 && s.swingDeg >= 2 ? "Levée d'essai : attendez que la charge soit immobile." : "Levée d'essai : arrêtez la charge à quelques centimètres du sol.";
      }
      // hauteur pendant le transport
      const moving = horiz && this.trialDone;
      this.episode('low', moving && clear < 0.25, dt);
      // trop haut : plus de 2,2 m au-dessus de l'appui ET plus de 1,2 m au-dessus de l'obstacle le plus haut à proximité
      this.episode('high', moving && clear > 2.2 && ld.g.position.y > this.obstacleTop(ld.x, ld.z, 8) + 1.2, dt);
      // balancement : compte une fois par épisode ; l'épisode finit quand l'angle redescend sous 3°
      this.episode('swing', s.swingDeg > 6 || (this.on.swing && s.swingDeg > 3), dt, 1);
      if (s.swingDeg > 4 && s.swingDeg <= 6) this.warn = `Balancement : ${s.swingDeg.toFixed(1).replace('.', ',')}°. Ralentissez progressivement.`;
      // au-dessus d'une personne
      for (const wk of w.workers) {
        if (wk.fallen || wk.tagHolder) continue;
        const dx = Math.max(0, Math.abs(ld.x - wk.x) - ld.size[0] / 2), dz = Math.max(0, Math.abs(ld.z - wk.z) - ld.size[2] / 2);
        const d = Math.hypot(dx, dz);
        if (d < 0.2) this.penalty('over_person');
        else if (d < 2) this.warn = 'Une personne est près du trajet de la charge : contournez-la.';
      }
      // zone interdite ou allée piétonne sous la charge
      const fz = w.forbidAt ? w.forbidAt(ld) : null;
      this.episode('forbidden', !!fz && horiz, dt);
      if (!fz && w.forbids && w.forbids.some((f) => Math.abs(ld.x - f.x) < f.w / 2 + ld.size[0] / 2 + 1.2 && Math.abs(ld.z - f.z) < f.d / 2 + ld.size[2] / 2 + 1.2)) this.warn = this.warn || (w.forbids.length ? 'Une zone interdite ou une allée piétonne est proche : contournez-la.' : '');
      // vitesse rapide près d'un obstacle ou d'une personne
      this.episode('fast_near', !!s.cmd.fast && horiz && (this.nearObstacle(ld.x, ld.z, 3) || w.workers.some((k) => !k.tagHolder && Math.hypot(k.x - ld.x, k.z - ld.z) < 3 + ld.radius)), dt);
    } else {
      this.on.swing = false; this.on.low = false; this.on.high = false;
    }
    // klaxon : un coup de klaxon couvre toute la série de mouvements ; il en faut un nouveau
    // après 15 s sans aucun mouvement. Seuls les départs du pont (nord-sud) sont vérifiés.
    if (s.moving) this.idleT = 0; else { this.idleT += dt; if (this.idleT > 15) this.needHorn = true; }
    const bridge = Math.abs(s.vx) > 0.03;
    const people = w.workers.some((k) => !k.fallen);
    if (bridge && !this.wasBridge && people && this.needHorn && this.hornCheckAt === null) this.hornCheckAt = s.time + 1.5;
    if (this.hornCheckAt !== null && s.time >= this.hornCheckAt) {
      if (this.needHorn) this.penalty('no_horn');
      this.needHorn = false; this.hornCheckAt = null;
    }
    this.wasBridge = bridge;
  }

  nearObstacle(x, z, r) {
    return [...this.world.obstacles].some((o) => x > o.minX - r && x < o.maxX + r && z > o.minZ - r && z < o.maxZ + r);
  }
  // dessus de l'obstacle (ou de la charge posée) le plus haut à moins de r mètres
  obstacleTop(x, z, r) {
    let y = 0;
    for (const o of this.world.obstacles) if (x > o.minX - r && x < o.maxX + r && z > o.minZ - r && z < o.maxZ + r) y = Math.max(y, o.h);
    for (const l of this.world.loads) if (!l.lifted && Math.hypot(l.x - x, l.z - z) < r) y = Math.max(y, l.g.position.y + l.h);
    return y;
  }
}
