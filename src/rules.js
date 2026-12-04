// Règles surveillées pendant la conduite et barème (sur 100).
// critical : faute grave, l'exercice s'arrête (comme lors d'une vraie évaluation).
// th : fiche de la section Sécurité à revoir (bilan → remédiation).
export const RULES = {
  over_person: { label: "Charge au-dessus d'une personne", critical: true, th: 'Zone de levage et personnes', why: "Une charge suspendue peut tomber à tout moment. Contournez les personnes ou attendez qu'elles s'éloignent." },
  hit_person: { label: 'Personne heurtée', critical: true, th: 'Zone de levage et personnes', why: "La charge ou le bloc-crochet a frappé une personne. Gardez la zone de levage libre et déplacez la charge lentement." },
  overload: { label: 'Charge au-dessus de la charge nominale', critical: true, th: 'Charge nominale', why: "Le limiteur a bloqué la levée. Lisez la plaque et l'étiquette de la charge avant de lever." },
  drop: { label: 'Chute de la charge', critical: true, th: 'Élingage et angle des élingues', why: "La charge est tombée. Vérifiez l'élingage, l'angle des élingues et la levée d'essai." },
  collide: { label: 'Charge qui heurte un obstacle', pts: 10, th: 'Balancement de la charge', why: "La charge a frappé un obstacle. Montez la charge assez haut et ralentissez près des obstacles." },
  swing: { label: 'Balancement excessif', pts: 5, th: 'Balancement de la charge', why: "La charge a balancé de plus de 6°. Démarrez et arrêtez doucement, en vitesse lente d'abord." },
  oblique: { label: 'Levée en biais', pts: 10, th: 'Centre de gravité et crochet', why: "Le crochet n'était pas à la verticale de la charge au décollage. Centrez le crochet avant de lever." },
  no_trial: { label: "Pas de levée d'essai", pts: 10, th: 'Centre de gravité et crochet', why: "Arrêtez la charge à environ 10 cm du sol pour vérifier l'équilibre, les élingues et le frein." },
  low: { label: 'Charge traînée ou trop basse', pts: 5, th: 'Zone de levage et personnes', why: "La charge doit être au moins à 30 cm au-dessus du sol pendant le déplacement." },
  high: { label: 'Charge transportée trop haut', pts: 5, th: 'Zone de levage et personnes', why: "Déplacez la charge le plus bas possible : à moins de 2 m au-dessus du sol si aucun obstacle ne l'exige." },
  no_horn: { label: 'Pas de klaxon avant le déplacement', pts: 5, th: 'Zone de levage et personnes', why: "Klaxonnez avant de déplacer le pont quand des personnes travaillent dans la travée." },
  fast_near: { label: 'Vitesse rapide près d\'un obstacle ou d\'une personne', pts: 5, th: 'Balancement de la charge', why: "Utilisez la vitesse lente à moins de 3 m d'un obstacle, d'une personne ou de la zone de dépose." },
  reversal: { label: 'Inversion du mouvement sans arrêt', pts: 5, th: 'Balancement de la charge', why: "Arrêtez complètement avant d'inverser le sens : l'inversion brusque fait balancer la charge." },
  fdc: { label: 'Fin de course utilisée comme arrêt', pts: 10, th: 'Inspection et fin de course', why: "La fin de course haute est un dispositif de sécurité. Arrêtez la montée avant." },
  hard_set: { label: 'Dépose brusque', pts: 5, th: 'Balancement de la charge', why: "Déposez la charge en vitesse lente, sans balancement." },
  bumper: { label: 'Butoir heurté', pts: 5, th: 'Inspection et fin de course', why: "Ralentissez en vitesse lente près des extrémités du pont et du chariot." },
  inspection: { label: 'Défectuosité non détectée', pts: 25, th: 'Inspection et fin de course', why: "Un point de l'inspection était défectueux. Un pont défectueux ne doit pas être utilisé." },
  inspection_false: { label: 'Point conforme signalé défectueux', pts: 5, th: 'Inspection et fin de course', why: "Regardez chaque point avec attention : un faux signalement arrête la production sans raison." },
};

// Surveille la conduite : appelée à chaque image (check) et à chaque événement du simulateur (onEvent).
export class Safety {
  constructor(sim, world, notify) {
    this.sim = sim; this.world = world; this.notify = notify;
    this.reset();
  }
  reset() {
    this.score = 100; this.faults = []; this.failed = null; this.cool = {}; this.counts = {};
    this.trialDone = false; this.lastMoveStart = -99; this.wasMoving = false; this.warn = null;
    this.enabled = true;
  }
  penalty(id, extra = '') {
    const r = RULES[id];
    if (!r || this.failed || !this.enabled) return;
    const now = this.sim.time;
    if (this.cool[id] && now - this.cool[id] < 4) return;
    this.cool[id] = now;
    this.counts[id] = (this.counts[id] || 0) + 1;
    if (r.critical) { this.failed = id; this.faults.push({ id, t: now }); this.notify(r.label, 'bad', r.why); return; }
    this.score = Math.max(0, this.score - r.pts);
    this.faults.push({ id, t: now, pts: r.pts });
    this.notify(`${r.label} (−${r.pts})${extra}`, 'warn', r.why);
  }

  onEvent(type, d) {
    const s = this.sim;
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
    void s;
  }

  check(dt) {
    const s = this.sim, ld = s.load, w = this.world;
    this.warn = null;
    if (!this.enabled || this.failed) return;
    const horiz = Math.abs(s.vx) > 0.03 || Math.abs(s.vz) > 0.03;
    // levée d'essai : la charge doit rester entre 3 et 30 cm du sol, à l'arrêt, au moins 1 s
    if (ld && ld.lifted) {
      const clear = ld.g.position.y - w.supportY(ld.x, ld.z, 0.3);
      if (!this.trialDone) {
        if (clear > 0.03 && clear < 0.3 && Math.abs(s.vy) < 0.01 && !horiz) { this.trialT += dt; if (this.trialT > 1) { this.trialDone = true; this.notify("Levée d'essai faite : équilibre et frein vérifiés.", 'good'); } }
        else if (clear > 0.5 || (horiz && clear > 0.03)) { this.trialDone = true; this.penalty('no_trial'); }
        else this.warn = "Levée d'essai : arrêtez la charge à environ 10 cm du sol.";
      }
      // hauteur pendant le transport
      if (horiz && this.trialDone) {
        if (clear < 0.25) this.penalty('low');
        // trop haut : seulement si aucun obstacle n'est proche
        if (clear > 2.2 && !this.nearObstacle(ld.x, ld.z, 3)) this.penalty('high');
      }
      // balancement
      if (s.swingDeg > 6) this.penalty('swing');
      else if (s.swingDeg > 4) this.warn = `Balancement : ${s.swingDeg.toFixed(1)}°. Ralentissez doucement.`;
      // au-dessus d'une personne
      for (const wk of w.workers) {
        if (wk.fallen || wk.tagHolder) continue;
        const dx = Math.max(0, Math.abs(ld.x - wk.x) - ld.size[0] / 2), dz = Math.max(0, Math.abs(ld.z - wk.z) - ld.size[2] / 2);
        const d = Math.hypot(dx, dz);
        if (d < 0.2) this.penalty('over_person');
        else if (d < 2) this.warn = "Personne près du trajet de la charge : contournez-la.";
      }
      // vitesse rapide près d'un obstacle ou d'une personne
      if (s.cmd.fast && horiz && (this.nearObstacle(ld.x, ld.z, 3) || w.workers.some((k) => !k.tagHolder && Math.hypot(k.x - ld.x, k.z - ld.z) < 3 + ld.radius))) this.penalty('fast_near');
      // balancement : avertissement visuel en continu
    }
    // klaxon avant un déplacement du pont, si des personnes sont dans la travée
    const moving = horiz;
    if (moving && !this.wasMoving) {
      const people = w.workers.some((k) => !k.fallen);
      if (people && s.time - s.lastHorn > 6 && s.time - this.lastMoveStart > 8) this.penalty('no_horn');
      this.lastMoveStart = s.time;
    }
    this.wasMoving = moving;
  }

  nearObstacle(x, z, r) {
    return [...this.world.obstacles].some((o) => x > o.minX - r && x < o.maxX + r && z > o.minZ - r && z < o.maxZ + r);
  }
}
