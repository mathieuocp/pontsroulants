// Mécanique du pont roulant : 3 mouvements (pont, chariot, levage) à 2 vitesses avec rampes,
// balancement du câble (pendule sphérique, petits et grands angles), charge élinguée qui décolle,
// se dépose, heurte un obstacle ou tombe. Les événements sont transmis à on(type, données).
import { PIVOT_Y, HOOK_TO_BLOCK, HOOK_MAX, HOOK_CRASH, TROLLEY_LIM, BRIDGE_LIM } from './crane.js';

export const CAPACITY = 5000;   // charge nominale (kg)
const G = 9.81;
export const SPEEDS = {
  bridge: [0.3, 0.9], trolley: [0.22, 0.6], hoist: [0.07, 0.22],
};
const ACC = { bridge: 0.5, trolley: 0.45, hoist: 0.45 };

export class CraneSim {
  constructor(world) {
    this.world = world;
    this.listeners = [];
    this.reset();
  }
  on(fn) { this.listeners.push(fn); }
  emit(type, d = {}) { this.listeners.forEach((f) => f(type, d)); }

  reset(pose = {}) {
    this.x = pose.x ?? 0; this.z = pose.z ?? 0; this.hookY = pose.hookY ?? 5;
    this.vx = 0; this.vz = 0; this.vy = 0;
    this.thx = 0; this.thz = 0; this.wx = 0; this.wz = 0;
    this.cmd = { bridge: 0, trolley: 0, hoist: 0, fast: false };
    this.estop = false;
    this.powered = pose.powered ?? true;
    this.fdcWorking = pose.fdcWorking ?? true;
    this.brakeSlip = false;
    this.load = null;
    this.hookFall = null;      // câble rompu : le bloc-crochet tombe
    this.lastHorn = -99;
    this.time = 0;
    this.fdcHit = false;
    this.brokenSling = -1;
    this.timeScale = 1;
    this.inContact = false; this.lastHitT = -9;
    this.assist = !!pose.assist;   // niveau Initiation : vitesse 2 bloquée, balancement amorti
  }

  get moving() { return Math.abs(this.vx) > 0.01 || Math.abs(this.vz) > 0.01 || Math.abs(this.vy) > 0.005; }
  get swingDeg() { return Math.hypot(this.thx, this.thz) * 180 / Math.PI; }
  get ropeLen() { return Math.max(0.3, PIVOT_Y - (this.hookY + HOOK_TO_BLOCK + 0.2)); }
  // longueur du pendule : jusqu'au bloc-crochet, ou jusqu'au centre de la charge suspendue
  get pendLen() {
    const L = this.ropeLen + 0.25;
    const ld = this.load;
    return ld && ld.lifted ? this.ropeLen + 0.2 + HOOK_TO_BLOCK + ld.sling + ld.h / 2 : L;
  }
  get hookPos() {
    const L = this.ropeLen, sx = Math.sin(this.thx), sz = Math.sin(this.thz);
    const blockTop = PIVOT_Y - Math.cos(this.thx) * Math.cos(this.thz) * L;
    return { x: this.x + sx * L, y: blockTop - HOOK_TO_BLOCK - 0.2, z: this.z + sz * L };
  }
  // poids lu par le limiteur de charge (kg)
  get weight() { return this.load && this.load.lifted ? this.load.total : 0; }
  horn() { this.lastHorn = this.time; this.emit('horn'); }
  setEstop(on) { this.estop = on; if (on) this.emit('estop'); }

  // élinguer : la charge la plus proche, sous le crochet (à moins de 0,35 m de son centre)
  canAttach() {
    if (this.load || this.hookFall) return null;
    const h = this.hookPos;
    let best = null, bd = 0.35;   // crochet centré : au-delà, la levée serait en biais
    for (const l of this.world.loads) {
      if (l.dropped) continue;
      const d = Math.hypot(l.x - h.x, l.z - h.z);
      const top = l.g.position.y + l.h;
      // le crochet est au-dessus de la charge, entre son dessus et la longueur des élingues (+ 1 m)
      if (d < bd && h.y > top - 0.05 && h.y < l.hookYWhenTaut() + 1.0) { best = l; bd = d; }
    }
    return best;
  }
  // charge la plus proche du crochet (pour guider le pontier quand le crochet n'est pas centré)
  nearestLoad(r = 2) {
    const h = this.hookPos;
    let best = null, bd = r;
    for (const l of this.world.loads) {
      if (l.dropped || l.lifted) continue;
      const d = Math.hypot(l.x - h.x, l.z - h.z);
      if (d < bd) { best = l; bd = d; }
    }
    return best;
  }
  attach(l = this.canAttach()) {
    if (!l) return false;
    this.load = l; l.attached = true; l.lifted = false;
    this.emit('attach', { load: l });
    return true;
  }
  // le crochet se pose sur le dessus d'une charge au sol : il ne la traverse pas
  hookFloor() {
    let f = 0;
    // dessus des machines et des piles : le crochet vide se pose dessus
    for (const o of [...this.world.obstacles, ...(this.world.statics || [])]) {
      if (this.x > o.minX - 0.1 && this.x < o.maxX + 0.1 && this.z > o.minZ - 0.1 && this.z < o.maxZ + 0.1) {
        const top = o.h + 0.08;
        if (this.hookY >= top - 0.3) f = Math.max(f, top);
      }
    }
    for (const l of this.world.loads) {
      if (l.dropped || l.lifted) continue;
      if (Math.abs(this.x - l.x) < l.size[0] / 2 + 0.1 && Math.abs(this.z - l.z) < l.size[2] / 2 + 0.1) {
        const top = l.g.position.y + l.h + 0.08;
        if (this.hookY >= top - 0.3) {   // seulement si le crochet arrive par-dessus
          f = Math.max(f, top);
          if (this.hookY <= top && this.vy < 0) this.vy = 0;
        }
      }
    }
    return f;
  }
  canDetach() { return !!(this.load && !this.load.lifted && this.hookY < this.load.hookYWhenTaut() - 0.1); }
  detach() {
    if (!this.canDetach()) return false;
    const l = this.load; l.attached = false; this.load = null;
    l.updateSlings(this.hookPos);
    this.emit('detach', { load: l });
    return true;
  }

  // ----------------------------------------------------------- un pas de simulation
  step(dt) {
    this.time += dt;
    // position au début du pas : une charge qui touche un obstacle y revient (rien ne traverse)
    const x0 = this.x, z0 = this.z, y0 = this.hookY;
    const c = this.cmd, ok = this.powered && !this.estop && !this.hookFall;
    const sp = (axis, dir) => (ok && dir ? dir * SPEEDS[axis][c.fast && !this.assist ? 1 : 0] : 0);
    // inversion du sens avant l'arrêt (contre-courant) : signalée
    const rev = (v, dir, axis) => { if (dir && v * dir < 0 && Math.abs(v) > SPEEDS[axis][0] * 0.8) this.emit('reversal', { axis }); };
    rev(this.vx, c.bridge, 'bridge'); rev(this.vz, c.trolley, 'trolley');
    const ramp = (v, target, a) => (v < target ? Math.min(target, v + a * dt) : Math.max(target, v - a * dt));
    const ax0 = this.vx, az0 = this.vz;
    // arrêt d'urgence : freinage plus sec (les freins tombent)
    const k = this.estop ? 2.4 : 1;
    this.vx = ramp(this.vx, sp('bridge', c.bridge), ACC.bridge * k);
    this.vz = ramp(this.vz, sp('trolley', c.trolley), ACC.trolley * k);
    let vyT = sp('hoist', c.hoist);
    // limiteur de charge : la levée d'une charge trop lourde est bloquée
    const ld = this.load;
    if (ld && !ld.lifted && vyT > 0 && ld.total > CAPACITY && this.hookY >= ld.hookYWhenTaut() - 0.01) {
      vyT = 0; this.vy = 0;
      if (!this.overloadSent) { this.overloadSent = true; this.emit('overload', { load: ld }); }
    } else if (!(ld && ld.total > CAPACITY)) this.overloadSent = false;
    this.vy = ramp(this.vy, vyT, ACC.hoist * 2);
    // frein du palan défectueux : le crochet descend un peu à l'arrêt
    if (this.brakeSlip && !c.hoist) this.hookY -= 0.02 * dt;
    // positions
    this.x += this.vx * dt; this.z += this.vz * dt;
    if (Math.abs(this.x) > BRIDGE_LIM) { if (Math.abs(this.vx) > 0.2) this.emit('bumper', { axis: 'bridge' }); this.x = Math.sign(this.x) * BRIDGE_LIM; this.vx = 0; }
    if (Math.abs(this.z) > TROLLEY_LIM) { if (Math.abs(this.vz) > 0.2) this.emit('bumper', { axis: 'trolley' }); this.z = Math.sign(this.z) * TROLLEY_LIM; this.vz = 0; }
    if (!this.hookFall) {
      this.hookY += this.vy * dt;
      if (this.fdcWorking && this.hookY >= HOOK_MAX) {
        this.hookY = HOOK_MAX; this.vy = Math.min(0, this.vy);
        if (!this.fdcHit) { this.fdcHit = true; this.emit('fdc'); }
      } else if (this.hookY < HOOK_MAX - 0.15) this.fdcHit = false;
      if (!this.fdcWorking && this.hookY >= HOOK_CRASH) this.twoBlock();
      const floor = Math.max(0.35, this.hookFloor());
      if (this.hookY <= floor) { this.hookY = floor; if (this.vy < 0) this.vy = 0; }
    }
    // accélérations du point de suspension
    const axP = (this.vx - ax0) / dt, azP = (this.vz - az0) / dt;

    // ---- charge élinguée : décollage
    if (ld && !ld.lifted && !ld.dropped && this.hookY > ld.hookYWhenTaut() + 0.002 && ld.total <= CAPACITY) {
      const h = this.hookPos;
      const dx = ld.x - h.x, dz = ld.z - h.z, off = Math.hypot(dx, dz);
      ld.lifted = true;
      ld.liftT = this.time;
      const L = this.pendLen;
      // la charge part de sa position au sol : levée en biais = balancement au décollage
      this.thx = Math.asin(Math.max(-0.9, Math.min(0.9, (ld.x - this.x) / L)));
      this.thz = Math.asin(Math.max(-0.9, Math.min(0.9, (ld.z - this.z) / L)));
      this.wx = 0; this.wz = 0;
      this.emit('liftoff', { load: ld, offset: off });
    }
    // ---- pendule (le bloc-crochet seul, ou avec la charge)
    if (!this.hookFall) {
      const L = this.pendLen, damp = this.assist ? (ld && ld.lifted ? 0.32 : 0.5) : ld && ld.lifted ? 0.06 : 0.12;
      // variation de longueur (levée) : terme de Coriolis
      const dL = -this.vy;
      const acc = (th, w, a) => -(G / L) * Math.sin(th) - (a / L) * Math.cos(th) - damp * w - 2 * (dL / L) * w;
      // sous-pas pour la stabilité
      const n = 4, h = dt / n;
      for (let i = 0; i < n; i++) {
        this.wx += acc(this.thx, this.wx, axP) * h; this.thx += this.wx * h;
        this.wz += acc(this.thz, this.wz, azP) * h; this.thz += this.wz * h;
      }
    }
    // ---- charge suspendue : position, dépose, chocs
    if (ld && ld.lifted && !ld.dropped) {
      const prev = { thx: this.thx, thz: this.thz }, yPrev = ld.g.position.y;
      this.placeLoad(ld);
      // appui sous la charge : sol, cales, obstacle ou autre charge (elle se pose dessus, sans la traverser)
      const sup = this.world.supportY(ld.x, ld.z, 0, ld, [ld.size[0] / 2 * 0.9, ld.size[2] / 2 * 0.9]);
      const low = ld.g.position.y <= sup + 0.001;
      // la charge arrive par-dessus l'appui : dépose ; sinon, c'est un choc de côté (voir collide)
      const hit = low && yPrev >= sup - 0.06 ? null : this.collide(ld);
      if (low && !hit) {
        // dépose
        const vH = Math.hypot(this.vx + this.wx * this.pendLen, this.vz + this.wz * this.pendLen);
        ld.lifted = false; ld.restY = sup; ld.g.position.y = sup; ld.g.rotation.set(0, 0, 0);
        this.thx *= 0.2; this.thz *= 0.2; this.wx = 0; this.wz = 0;
        this.emit('setdown', { load: ld, vy: -this.vy, vh: vH });
      } else if (hit) {
        this.thx = prev.thx - this.wx * dt * 2; this.thz = prev.thz - this.wz * dt * 2;
        const sp = Math.hypot(this.wx, this.wz) * this.pendLen;
        this.wx *= -0.3; this.wz *= -0.3;
        // la charge ne traverse pas l'obstacle : le pont et le chariot s'arrêtent à la position d'avant le contact,
        // et la descente s'arrête (le pontier doit reculer ou monter la charge)
        this.x = x0; this.z = z0; this.vx = 0; this.vz = 0;
        if (this.vy < 0) { this.vy = 0; this.hookY = y0; }
        this.placeLoad(ld);
        // un seul événement par contact ; il revient après 1 s sans contact
        if (!this.inContact) this.emit('collide', { load: ld, what: hit, speed: sp });
        this.inContact = true; this.lastHitT = this.time;
      }
      if (this.inContact && this.time - this.lastHitT > 1) this.inContact = false;
    }
    // ---- chute (élingue rompue, câble rompu)
    for (const l of this.world.loads) if (l.dropped && !l.landed) this.fall(l, dt);
    if (this.hookFall) this.fallHook(dt);
  }

  // la charge suit la direction du câble (même angle), sous le crochet
  placeLoad(ld) {
    const dist = this.ropeLen + 0.2 + HOOK_TO_BLOCK + ld.sling + ld.h;
    const sx = Math.sin(this.thx), sz = Math.sin(this.thz);
    ld.g.position.set(this.x + sx * dist, PIVOT_Y - Math.cos(this.thx) * Math.cos(this.thz) * dist, this.z + sz * dist);
    ld.g.rotation.set(-this.thz * 0.85, 0, this.thx * 0.85);
  }

  // chevauchement de la charge suspendue avec un obstacle, une colonne, une autre charge ou une personne
  collide(ld) {
    const p = ld.g.position, hx = ld.size[0] / 2, hz = ld.size[2] / 2, y0 = p.y, y1 = p.y + ld.h;
    const boxes = [...this.world.obstacles, ...(this.world.statics || [])];
    for (const o of boxes) if (p.x + hx > o.minX && p.x - hx < o.maxX && p.z + hz > o.minZ && p.z - hz < o.maxZ && y0 < o.h) return o.label || 'obstacle';
    for (const l of this.world.loads) {
      if (l === ld || l.lifted || l.dropped) continue;
      if (Math.abs(p.x - l.x) < hx + l.size[0] / 2 && Math.abs(p.z - l.z) < hz + l.size[2] / 2 && y0 < l.g.position.y + l.h && y1 > l.g.position.y) return 'charge';
    }
    for (const w of this.world.workers) {
      if (w.fallen || w.ghost) continue;   // ghost : démonstration scénarisée, le contact est déclenché par le script
      const dx = Math.max(0, Math.abs(p.x - w.x) - hx), dz = Math.max(0, Math.abs(p.z - w.z) - hz);
      if (Math.hypot(dx, dz) < w.r && y0 < 1.8) { this.emit('hit_person', { worker: w, load: ld, v: { x: this.vx, z: this.vz } }); return 'personne'; }
    }
    return null;
  }

  // ---- ruptures (démonstrations)
  breakSling(i = 0) {
    const ld = this.load;
    if (!ld) return;
    this.brokenSling = i;
    ld.dropped = true; ld.lifted = false; ld.attached = false; ld.vy = 0; ld.vx = this.vx; ld.vz = this.vz; ld.tiltV = (i % 2 ? 1 : -1) * 2.2;
    this.load = null;
    this.emit('drop', { load: ld });
  }
  dropLoad() { this.breakSling(0); }
  twoBlock() {
    // le bloc-crochet touche le tambour : le câble se rompt
    this.emit('twoblock');
    this.hookFall = { y: this.hookY, vy: 0 };
    if (this.load) { const ld = this.load; ld.dropped = true; ld.lifted = false; ld.attached = false; ld.vy = 0; ld.vx = this.vx; ld.vz = this.vz; ld.tiltV = 0.6; this.load = null; this.emit('drop', { load: ld }); }
  }
  fall(l, dt) {
    l.vy -= G * dt;
    l.g.position.y += l.vy * dt;
    l.g.position.x += (l.vx || 0) * dt; l.g.position.z += (l.vz || 0) * dt;
    l.g.rotation.z += (l.tiltV || 0) * dt;
    l.g.rotation.z = Math.max(-1.2, Math.min(1.2, l.g.rotation.z));
    const sup = this.world.supportY(l.x, l.z, 0.3, l);
    if (l.g.position.y <= sup) {
      l.g.position.y = sup; l.landed = true;
      l.g.rotation.z = Math.sign(l.g.rotation.z) * Math.min(Math.abs(l.g.rotation.z), 0.25);
      const vx0 = l.vx || 0, vz0 = l.vz || 0;
      this.emit('impact', { load: l, speed: -l.vy });
      l.vx = 0; l.vz = 0;
      for (const w of this.world.workers) if (!w.fallen && Math.hypot(w.x - l.x, w.z - l.z) < l.radius + 0.5) this.emit('hit_person', { worker: w, load: l, v: { x: vx0, z: vz0 } });
    }
  }
  fallHook(dt) {
    const f = this.hookFall;
    if (f.done) return;
    f.vy -= G * dt; f.y += f.vy * dt;
    if (f.y <= 0.2) { f.y = 0.2; f.done = true; this.emit('impact', { speed: -f.vy }); }
    this.hookY = f.y;
  }
}
