// Règles surveillées pendant la conduite et barème (sur 100).
// critical : faute grave, l'exercice s'arrête (comme lors d'une vraie évaluation).
// advice : faute mineure = conseil seulement (aucun point), affiché une fois par parcours, puis compté (× n).
// Les autres fautes (pts) retirent des points.
// th : fiche de la section Sécurité à revoir (bilan → remédiation).
export const RULES = {
  over_person: { label: "Charge au-dessus d'une personne", critical: true, th: 'Zone de levage et personnes', why: "Une charge suspendue peut tomber à tout moment. Contournez les personnes ou attendez qu'elles s'éloignent." },
  hit_person: { label: 'Personne heurtée', critical: true, th: 'Zone de levage et personnes', why: "La charge ou le bloc-crochet a frappé une personne. Gardez la zone de levage libre et déplacez la charge lentement." },
  overload: { label: 'Charge au-dessus de la charge nominale', critical: true, th: 'Charge nominale', why: "Le limiteur a bloqué la levée. Lisez la plaque et l'étiquette de la charge avant de lever." },
  drop: { label: 'Chute de la charge', critical: true, th: 'Élingage et angle des élingues', why: "La charge est tombée. Vérifiez l'élingage, l'angle des élingues et la levée d'essai." },
  collide: { label: 'Charge qui heurte un obstacle', pts: 10, th: 'Balancement de la charge', why: "La charge a frappé un obstacle. Montez la charge assez haut et ralentissez près des obstacles." },
  swing: { advice: true, label: 'Balancement excessif', pts: 5, th: 'Balancement de la charge', why: "La charge a balancé de plus de 6°. Démarrez et arrêtez doucement, en vitesse lente d'abord." },
  oblique: { label: 'Levée en biais', pts: 10, th: 'Centre de gravité et crochet', why: "Le crochet n'était pas à la verticale de la charge au décollage. Centrez le crochet avant de lever." },
  no_trial: { label: "Pas de levée d'essai", pts: 10, th: 'Centre de gravité et crochet', why: "Arrêtez la charge à environ 10 cm du sol pour vérifier l'équilibre, les élingues et le frein." },
  low: { advice: true, label: 'Charge traînée ou trop basse', pts: 5, th: 'Zone de levage et personnes', why: "Pendant le déplacement, gardez la charge à au moins 30 cm au-dessus du sol ou de l'obstacle qu'elle survole." },
  high: { advice: true, label: 'Charge transportée trop haut', pts: 5, th: 'Zone de levage et personnes', why: "Déplacez la charge le plus bas possible : environ 50 cm au-dessus de l'obstacle le plus haut du trajet. Sans obstacle, restez à moins de 2 m du sol." },
  no_horn: { advice: true, label: 'Pas de klaxon avant le déplacement', pts: 5, th: 'Zone de levage et personnes', why: "Klaxonnez avant de déplacer le pont quand des personnes travaillent dans la travée." },
  fast_near: { advice: true, label: 'Vitesse rapide près d\'un obstacle ou d\'une personne', pts: 5, th: 'Balancement de la charge', why: "Utilisez la vitesse lente à moins de 3 m d'un obstacle, d'une personne ou de la zone de dépose." },
  reversal: { advice: true, label: 'Inversion du mouvement sans arrêt', pts: 5, th: 'Balancement de la charge', why: "Arrêtez complètement avant d'inverser le sens : l'inversion brusque fait balancer la charge." },
  fdc: { label: 'Fin de course utilisée comme arrêt', pts: 10, th: 'Inspection et fin de course', why: "La fin de course haute est un dispositif de sécurité. Arrêtez la montée avant." },
  hard_set: { advice: true, label: 'Dépose brusque', pts: 5, th: 'Balancement de la charge', why: "Déposez la charge en vitesse lente, sans balancement." },
  bumper: { advice: true, label: 'Butoir heurté', pts: 5, th: 'Inspection et fin de course', why: "Ralentissez en vitesse lente près des extrémités du pont et du chariot." },
  forbidden: { label: 'Charge au-dessus d\'une zone interdite ou d\'une allée piétonne', pts: 10, th: 'Zone de levage et personnes', why: "Ne passez jamais une charge au-dessus d'une zone hachurée ni d'une allée piétonne. Contournez-les." },
  inspection: { label: 'Défectuosité non détectée', pts: 25, th: 'Inspection et fin de course', why: "Un point de l'inspection était défectueux. Un pont défectueux ne doit pas être utilisé." },
  inspection_false: { advice: true, label: 'Point conforme signalé défectueux', pts: 5, th: 'Inspection et fin de course', why: "Regardez chaque point avec attention : un faux signalement arrête la production sans raison." },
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
        else this.warn = clear < 0.3 && s.swingDeg >= 2 ? "Levée d'essai : attendez que la charge ne balance plus." : "Levée d'essai : arrêtez la charge à environ 10 cm du sol.";
      }
      // hauteur pendant le transport
      const moving = horiz && this.trialDone;
      this.episode('low', moving && clear < 0.25, dt);
      // trop haut : plus de 2,2 m au-dessus de l'appui ET plus de 1,2 m au-dessus de l'obstacle le plus haut à proximité
      this.episode('high', moving && clear > 2.2 && ld.g.position.y > this.obstacleTop(ld.x, ld.z, 8) + 1.2, dt);
      // balancement : compte une fois par épisode ; l'épisode finit quand l'angle redescend sous 3°
      this.episode('swing', s.swingDeg > 6 || (this.on.swing && s.swingDeg > 3), dt, 1);
      if (s.swingDeg > 4 && s.swingDeg <= 6) this.warn = `Balancement : ${s.swingDeg.toFixed(1).replace('.', ',')}°. Ralentissez doucement.`;
      // au-dessus d'une personne
      for (const wk of w.workers) {
        if (wk.fallen || wk.tagHolder) continue;
        const dx = Math.max(0, Math.abs(ld.x - wk.x) - ld.size[0] / 2), dz = Math.max(0, Math.abs(ld.z - wk.z) - ld.size[2] / 2);
        const d = Math.hypot(dx, dz);
        if (d < 0.2) this.penalty('over_person');
        else if (d < 2) this.warn = 'Personne près du trajet de la charge : contournez-la.';
      }
      // zone interdite ou allée piétonne sous la charge
      const fz = w.forbidAt ? w.forbidAt(ld) : null;
      this.episode('forbidden', !!fz && horiz, dt);
      if (!fz && w.forbids && w.forbids.some((f) => Math.abs(ld.x - f.x) < f.w / 2 + ld.size[0] / 2 + 1.2 && Math.abs(ld.z - f.z) < f.d / 2 + ld.size[2] / 2 + 1.2)) this.warn = this.warn || (w.forbids.length ? 'Zone interdite ou allée piétonne proche : contournez-la.' : '');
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
