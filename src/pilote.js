// Démonstration d'une mission par pilote automatique (guide de la signature, C5).
// L'exercice « Levage d'une caisse » se joue seul, dans l'écran du simulateur : le pilote commande le pont
// comme un pontier (mêmes commandes, mêmes règles notées), une phase à la fois. Chaque phase a une légende,
// dite par la voix : elle explique le geste. La phase suivante attend la fin du geste et la fin de la phrase dite
// (comme le chariot ; sans voix : le temps de la lire). La dernière phrase finie, le bilan s'ouvre. Pas de ralenti : la mission se joue à vitesse réelle.
// vitesses de src/sim.js (SPEEDS) : copiées ici, car tools/narration-texts.mjs lit ce fichier sous Node,
// et sim.js mène à crane.js, qui charge des images (.webp) que Node ne sait pas lire
const SPEEDS = { bridge: [0.3, 0.9], trolley: [0.22, 0.6] };

const ACC = { bridge: 0.5, trolley: 0.45 };
const off = (a) => Object.assign(a.sim.cmd, { bridge: 0, trolley: 0, hoist: 0, fast: false });
const clearOf = (l) => l.g.position.y;   // hauteur du dessous de la charge
export const MISSION_END = "La démonstration est terminée. Faites maintenant l'exercice vous-même.";

// commande d'un axe vers une cible : vitesse 2 loin, vitesse 1 en approche, arrêt doux (rampe de freinage)
function axis(e, v, name, fast) {
  const stop = (v * v) / (2 * ACC[name]) + 0.03;
  if (Math.abs(e) <= stop) return { dir: 0, done: Math.abs(e) < 0.12 && Math.abs(v) < 0.02 };
  // vitesse 2 seulement quand le pont roule déjà en vitesse 1 (jamais un départ direct en vitesse rapide)
  const f = fast && Math.abs(v) >= SPEEDS[name][0] * 0.95 && Math.abs(e) > (SPEEDS[name][1] ** 2) / (2 * ACC[name]) + 1.5;
  return { dir: Math.sign(e), fast: f, done: false };
}
function goTo(a, x, z, fast) {
  const s = a.sim, b = axis(x - s.x, s.vx, 'bridge', fast), t = axis(z - s.z, s.vz, 'trolley', fast);
  Object.assign(s.cmd, { bridge: b.dir, trolley: t.dir, hoist: 0, fast: !!(b.fast || t.fast) });
  return b.done && t.done;
}
// le pont est arrêté et la charge ne balance presque plus (ou attente trop longue)
const settled = (a, p) => !a.sim.moving && (a.sim.swingDeg < 1.2 || p.t > 12);

// Phases de la mission. say : la légende (dite) ; go(a, p) : un pas ; renvoie true quand le geste est fini.
export function missionPhases(ex) {
  const L = () => ex.load, Z = () => ex.zone;
  return [
    { say: 'Klaxonnez avant de déplacer le pont.', go: (a, p) => { if (!p.horn) { p.horn = true; a.action('horn'); } return p.t > 1; } },
    { say: 'Amenez le crochet au-dessus du centre de la caisse.', go: (a) => goTo(a, L().x, L().z, true) },
    { say: 'Descendez le crochet jusqu\'à ce qu\'il touche la caisse.', go: (a) => { const s = a.sim; const taut = L().hookYWhenTaut();
      // crochet posé sur la caisse (ou sous la tension des élingues) : elles restent molles à l'accrochage
      if ((s.hookY <= taut - 0.15 || s.hookY <= Math.max(0.35, s.hookFloor()) + 0.02) && s.canAttach() === L()) { off(a); return !s.moving; }
      Object.assign(s.cmd, { bridge: 0, trolley: 0, hoist: -1, fast: s.hookY > taut + 0.6 }); return false; } },
    { say: 'Faites élinguer la charge par l\'élingueur.', go: (a, p) => { if (!p.rig) { p.rig = true; a.action('rig'); } return p.t > 1.5; } },
    { say: "Faites la levée d'essai : montez lentement et arrêtez la caisse à quelques centimètres du sol.", go: (a) => {
      const s = a.sim, l = L();
      if (l.lifted && clearOf(l) > 0.1) { off(a); return a.safety.trialDone; }
      Object.assign(s.cmd, { bridge: 0, trolley: 0, hoist: 1, fast: false }); return false;
    } },
    { say: 'La charge reste droite : montez-la au-dessus du muret.', go: (a) => { const s = a.sim, c = clearOf(L()); if (c > 1.55) { off(a); return !s.moving; } Object.assign(s.cmd, { bridge: 0, trolley: 0, hoist: 1, fast: c > 0.3 && c < 1.3 }); return false; } },
    { say: 'Klaxonnez, puis transportez la charge en vitesse lente : le muret et la zone sont proches.', go: (a, p) => { if (!p.horn) { p.horn = true; a.action('horn'); } if (p.t < 1) return false; return goTo(a, Z().x, Z().z, false); }, until: (a) => Math.abs(Z().x - a.sim.x) < 2.5 },
    { say: 'Arrêtez doucement la charge au-dessus de la zone verte.', go: (a) => goTo(a, Z().x, Z().z, false) },
    { say: 'Attendez que la charge soit immobile.', go: (a, p) => { off(a); return settled(a, p); } },
    { say: 'Descendez la caisse en vitesse lente et posez-la sur les cales.', go: (a) => {
      const s = a.sim, l = L();
      if (!l.lifted && s.canDetach()) { off(a); return true; }
      Object.assign(s.cmd, { bridge: 0, trolley: 0, hoist: -1, fast: l.lifted && clearOf(l) > 0.7 }); return false;
    } },
    { say: 'Faites retirer les élingues.', go: (a, p) => { if (!p.rig) { p.rig = true; a.action('rig'); } return p.t > 1.5; } },
    { say: 'Montez le crochet au-dessus de la hauteur des têtes.', go: (a) => { const s = a.sim; if (s.hookY > 3) { off(a); return true; } Object.assign(s.cmd, { bridge: 0, trolley: 0, hoist: 1, fast: false }); return false; } },
    // dernière phrase : le bilan s'ouvre quand elle est finie (demande 282)
    { say: MISSION_END, go: (a) => { off(a); return true; } },
  ];
}
// toutes les phrases dites (tools/narration-texts.mjs)
export function missionTexts() { return missionPhases({}).map((p) => p.say); }

export class AutoPilot {
  constructor(app) {
    this.app = app;
    this.phases = missionPhases(app.ex);
    this.i = -1; this.p = null;
    this.capEl = this.cap();
    this.next();
  }
  // Légende (demande 282) : la phrase dite s'écrit dans le panneau « À faire maintenant » (#hud-steps), à la place
  // de la consigne de l'étape, avec un petit bouton Arrêter. Aucune carte sur la scène : sur téléphone comme sur
  // ordinateur, la machine et la charge restent visibles.
  cap() {
    const box = document.getElementById('hud-steps');
    let el = document.getElementById('auto-stop');
    if (!el) {
      el = document.createElement('button');
      el.type = 'button'; el.id = 'auto-stop'; el.className = 'auto-stop'; el.dataset.act = 'auto-stop';
      el.title = 'Arrêter la démonstration'; el.setAttribute('aria-label', 'Arrêter la démonstration');
      el.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg><span>Arrêter</span>';
      box.querySelector('.steps-title').appendChild(el);
    }
    document.getElementById('ex-title').textContent = 'Démonstration';
    document.getElementById('step-hint').textContent = '';
    const t = document.getElementById('step-text');
    t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite');
    return box;
  }
  get caption() { const ph = this.phases[this.i]; return ph ? ph.say : ''; }
  say(t) {
    document.getElementById('step-text').textContent = t;
    const a = this.app;
    // jamais par-dessus une phrase en cours : next() n'est appelé qu'une fois la voix libre (demande 282)
    if (a.settings.sound !== false) a.narrator.sayNext(t);
  }
  next() {
    this.i++;
    const ph = this.phases[this.i];
    if (!ph) return;
    // avec la voix, la phase suivante attend la fin de la phrase (tick) ; sans voix, le temps de la lire
    this.p = { t: 0, min: this.voice() ? 0.4 : Math.min(6, 1 + ph.say.length / 18) };
    this.say(ph.say);
  }
  voice() { const a = this.app; return a.settings.sound !== false && a.narrator.enabled !== false; }
  // la voix dit encore une phrase (garde-fou si l'audio échoue : narrator.busy)
  speaking() { return this.voice() && this.app.narrator.busy; }
  // toutes les phases jouées et la dernière phrase finie : le bilan peut s'ouvrir
  get done() { return this.i >= this.phases.length; }
  // un pas de pilote, avant le pas de simulation
  tick(dt) {
    const ph = this.phases[this.i];
    if (!ph) { off(this.app); return; }
    this.p.t += dt;
    const fin = ph.go(this.app, this.p) || (ph.until && ph.until(this.app));
    // la phrase en cours se termine toujours avant la suite (demande 282) ; une phase bloquée passe après 60 s
    // dernière phrase : 0,9 s de silence avant le bilan (comme le chariot)
    const quiet = this.speaking() ? (this.p.quiet = 0) : (this.p.quiet = (this.p.quiet || 0) + dt);
    const last = this.i === this.phases.length - 1;
    if ((fin || this.p.t > 60) && this.p.t >= this.p.min && quiet > 0 && (!last || quiet >= 0.9)) this.next();
  }
  close() {
    const b = document.getElementById('auto-stop'); if (b) b.remove();
    const t = document.getElementById('step-text'); t.removeAttribute('role'); t.removeAttribute('aria-live');
    off(this.app);
  }
}
