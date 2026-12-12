import * as THREE from 'three';
import { fitDistance, orbitDir } from './cadrage.js';

// ---------------------------------------------------------------------------
// Accueil : visite guidée lente du pont roulant en 3D (« écran de veille »), sans bâtiment ni plancher.
// Une charge suspendue (palonnier et caisse) donne l'échelle. Plan d'ensemble de trois quarts, un peu en dessous
// du pont, comme une personne au sol qui le regarde ; la caméra en fait lentement le tour. De temps en temps, un
// plan rapproché : chariot et palan (logo du SAE), crochet avec l'élingue et la charge entière, logos de la
// poutre vus de face ; puis retour au plan d'ensemble. Cycle d'environ 100 s. Le plan d'ensemble est cadré sur
// les points réels du pont et de la charge (projection), centré, à 88 % de la largeur ou de la hauteur utile. Transitions de 5 s, départ et arrivée en douceur (cible, distance et hauteur) ; l'angle
// autour du pont avance toujours dans le même sens, sans à-coup (au plus 7,2°/s).
// Le participant garde la main : glisser tourne la vue, la molette ou le pincement zoome ; la visite s'arrête et
// reprend en douceur après 15 s sans action. Double-clic : retour à la taille normale et reprise de la visite.
// Mouvement réduit : orbite très lente seulement. Rendu dans un coin de l'image (calque dédié), copié dans le
// cadre de l'accueil environ 30 fois par seconde, seulement si l'accueil est affiché et l'onglet visible.
// ---------------------------------------------------------------------------

const LAYER = 7;
const TURN = 50;            // s pour un tour en plan d'ensemble
const TURN_SLOW = 140;      // mouvement réduit
const OV_PITCH = -0.07;     // plan d'ensemble : un peu sous le centre du pont (vue d'une personne au sol)
const FOV = 30;
const TR = 5;               // durée d'une transition (s)
const IDLE = 15;            // reprise de la visite après 15 s sans action
const deg = Math.PI / 180;

const corners = (b) => Array.from({ length: 8 }, (_, i) => new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z));
const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const lerp = (a, b, u) => a + (b - a) * u;

// suite des plans (s) ; 'tr' = transition entre le plan d'avant et celui d'après
const SHOTS = [
  { k: 'ov', d: 20 },
  { k: 'tr', d: TR }, { k: 'trolley', d: 9 }, { k: 'tr', d: TR },
  { k: 'ov', d: 16 },
  { k: 'tr', d: TR }, { k: 'hook', d: 9 }, { k: 'tr', d: TR },
  { k: 'ov', d: 14 },
  { k: 'tr', d: 7 }, { k: 'logos', d: 9 }, { k: 'tr', d: 7 },
];
// plans rapprochés : hauteur de vue, part du cadre occupée, vitesse de rotation (fraction de l'orbite)
const CLOSE = {
  trolley: { pitch: 0.42, fill: 0.62, spin: 0.25 },
  hook: { pitch: 0.1, fill: 0.8, spin: 0.25 },
  logos: { pitch: -0.08, fill: 0.72, spin: 0 },
};
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export class HomeTurntable {
  constructor(app) {
    this.app = app;
    this.cam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 160);
    this.cam.layers.set(LAYER);
    this.angle = 2.15;       // trois quarts
    this.shot = 0; this.st = 0;
    this.zoom = 1; this.userPitch = 0; this.userT = 0;
    this.ready = false;
    this.failed = false;
    this.rigOn = false;
  }

  el() { return document.getElementById('home-3d'); }

  // visible : accueil affiché, onglet du navigateur au premier plan
  active() {
    const a = this.app, c = this.el();
    const tab = document.getElementById('tab-home');
    return !this.failed && a.mode === 'menu' && tab && tab.classList.contains('active') && c && c.parentElement.offsetParent !== null
      && getComputedStyle(c.parentElement).display !== 'none' && !document.hidden;
  }

  setup() {
    const a = this.app, cr = a.crane;
    // le pont seul (poutres, sommiers, chariot, palan, boîte de commande), le bloc-crochet, les câbles et la charge
    for (const o of [cr.bridge, cr.hookBlock, cr.rig, ...cr.ropes]) o.traverse((m) => m.layers.enable(LAYER));
    a.scene.traverse((o) => { if (o.isLight) o.layers.enable(LAYER); });
    // ombre douce sous la charge (pas de plancher) : disque dégradé
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(64, 64, 4, 64, 64, 64);
    grd.addColorStop(0, 'rgba(0,0,0,.30)'); grd.addColorStop(0.55, 'rgba(0,0,0,.12)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.layers.set(LAYER);
    a.scene.add(this.shadow);
    this.bind();
    this.ready = true;
  }

  // la main au participant : glisser (tourner), molette ou pincement (zoom), double-clic (taille normale)
  bind() {
    const c = this.el();
    if (!c || this.bound === c) return;
    this.bound = c;
    const fig = c.parentElement, pts = new Map();
    let d0 = 0, z0 = 1, last = null;
    const live = () => fig.classList.contains('live');
    const touch = () => { this.userT = IDLE; };
    fig.addEventListener('wheel', (e) => {
      if (!live()) return;
      e.preventDefault(); touch();
      this.zoom = Math.min(3, Math.max(0.6, this.zoom * Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015))));
    }, { passive: false });
    const gap = () => { const [p, q] = [...pts.values()]; return Math.hypot(p.x - q.x, p.y - q.y); };
    fig.addEventListener('pointerdown', (e) => {
      if (!live()) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2) { d0 = gap(); z0 = this.zoom; last = null; } else if (e.pointerType === 'mouse') last = { x: e.clientX, y: e.clientY };
    });
    fig.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2 && d0 > 10) { touch(); this.zoom = Math.min(3, Math.max(0.6, z0 * gap() / d0)); return; }
      if (last) {
        touch();
        this.angle -= (e.clientX - last.x) * 0.008;
        this.userPitch = Math.max(-0.35, Math.min(0.9, this.userPitch + (e.clientY - last.y) * 0.005));
        last = { x: e.clientX, y: e.clientY };
      }
    });
    const up = (e) => { pts.delete(e.pointerId); d0 = 0; last = null; };
    fig.addEventListener('pointerup', up);
    fig.addEventListener('pointercancel', up);
    fig.addEventListener('dblclick', () => { this.zoom = 1; this.userPitch = 0; this.userT = 0; });
  }

  // boîtes englobantes au repos : pont entier (avec la charge) et pièces des plans rapprochés
  measure(st) {
    const cr = this.app.crane;
    cr.update(st, 0);
    cr.root.updateMatrixWorld(true); cr.hookBlock.updateMatrixWorld(true);
    cr.rig.position.copy(cr.hookPos); cr.rig.updateMatrixWorld(true);
    const b = new THREE.Box3().expandByObject(cr.bridge).expandByObject(cr.hookBlock).expandByObject(cr.rig);
    this.floorY = b.min.y - 0.25;
    this.box = b;
    this.center = b.getCenter(new THREE.Vector3());
    const bx = (o, m = 0) => new THREE.Box3().setFromObject(o).expandByScalar(m);
    // chariot et palan sans la boîte de commande (suspendue au chariot jusqu'au plancher)
    const tb = new THREE.Box3();
    for (const o of cr.trolley.children) if (o !== cr.pendant && !o.isLight) tb.expandByObject(o);
    // crochet : bloc-crochet, élingue, palonnier et caisse entiers
    const hk = bx(cr.hookBlock, 0.05).union(bx(cr.rig, 0.1));
    this.parts = { trolley: tb.expandByScalar(0.1), hook: hk };
    // la boîte de commande et son câble pendent tout près : on les cadre aussi (sinon, un fil coupé au bord)
    this.pts = { trolley: corners(this.parts.trolley), hook: corners(hk).concat(corners(bx(cr.pendantBox, 0.1))) };
    // plan d'ensemble : coins des boîtes du pont, du bloc-crochet et de la charge (pas la boîte commune, trop large)
    // (une boîte par pièce : la boîte d'ensemble ajoute des coins vides qui rapetissent le pont en bout)
    const each = (g) => g.children.filter((o) => !o.isLight).flatMap((o) => { const q = bx(o); return q.isEmpty() ? [] : corners(q); });
    this.pts.ov = [].concat(each(cr.bridge), corners(bx(cr.hookBlock)), each(cr.rig));
    // logos de la poutre : une face de chaque côté (normale ±x)
    this.logos = (cr.logoFaces || []).map((f) => {
      const lb = new THREE.Box3(); f.meshes.forEach((m) => lb.expandByObject(m)); lb.expandByScalar(0.12);
      return { yaw: f.side * Math.PI / 2, box: lb, pts: corners(lb) };
    });
    this.fitKey = null;
    this.key = `${st.x}|${st.z}|${st.hookY}`;
  }

  // cadrage par projection : cible et distance pour que les points occupent « fill » du cadre, centrés
  frame(pts, yaw, pitch, fill) {
    const fw = orbitDir(yaw, pitch), up0 = new THREE.Vector3(0, 1, 0);
    const right = new THREE.Vector3().crossVectors(fw, up0).normalize(), up = new THREE.Vector3().crossVectors(right, fw);
    const tv = Math.tan(FOV * deg / 2), th = tv * this.w / this.h;
    const t = new THREE.Vector3(); pts.forEach((q) => t.add(q)); t.multiplyScalar(1 / pts.length);
    let d = 10;
    const c = new THREE.Vector3(), v = new THREE.Vector3();
    for (let it = 0; it < 10; it++) {
      c.copy(t).addScaledVector(fw, -d);
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (const q of pts) {
        v.subVectors(q, c); const z = Math.max(0.05, v.dot(fw));
        const x = v.dot(right) / (z * th), y = v.dot(up) / (z * tv);
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      }
      t.addScaledVector(right, (x0 + x1) / 2 * th * d).addScaledVector(up, (y0 + y1) / 2 * tv * d);
      d *= Math.max((x1 - x0) / 2, (y1 - y0) / 2) / fill;
    }
    return { t, d };
  }

  // pose d'un plan (cible, hauteur de vue, distance ; angle imposé pour les logos) pour l'angle actuel
  pose(k) {
    const yaw = this.angle;
    if (k === 'logos' && this.logos && this.logos.length) {
      // face de la poutre la plus proche de l'angle actuel, vue presque de face (léger biais)
      if (this.logoPick === undefined || this.shotK !== 'logos-set') {
        let best = this.logos[0];
        for (const L of this.logos) if (Math.abs(wrap(L.yaw - yaw)) < Math.abs(wrap(best.yaw - yaw))) best = L;
        this.logoPick = best; this.shotK = 'logos-set';
      }
      const L = this.logoPick, c = CLOSE.logos, ly = L.yaw + 0.12;
      const { t, d } = this.frame(L.pts, ly, c.pitch, c.fill);
      return { t, pitch: c.pitch, dist: d, yaw: ly };
    }
    if (k === 'ov' || !this.pts || !this.pts[k]) {
      const pitch = OV_PITCH;
      // 10 % distance fixe (la plus grande sur un tour), 90 % distance de l'angle actuel : le pont reste
      // grand de tous les côtés ; sa taille change lentement pendant le tour
      const { t, d } = this.frame(this.pts.ov, yaw, pitch, 0.88);
      return { t, pitch, dist: 0.1 * this.dist + 0.9 * d };
    }
    const c = CLOSE[k], { t, d } = this.frame(this.pts[k], yaw, c.pitch, c.fill);
    return { t, pitch: c.pitch, dist: d };
  }

  // position dans la suite des plans : pose de la caméra et vitesse de rotation
  timeline(dt, still) {
    if (still) { this.shot = 0; this.st = 0; return { p: this.pose('ov'), spin: TURN / TURN_SLOW }; }
    this.st += dt;
    if (this.st >= SHOTS[this.shot].d) { this.st -= SHOTS[this.shot].d; this.shot = (this.shot + 1) % SHOTS.length; }
    const s = SHOTS[this.shot];
    const spinOf = (k) => (k === 'ov' ? 1 : CLOSE[k].spin);
    const near = (k) => k === 'logos' || (s.k === 'tr' && SHOTS[(this.shot + 1) % SHOTS.length].k === 'logos');
    if (!near()) this.shotK = null;   // prochain plan des logos : choisir la face à ce moment-là
    if (s.k !== 'tr') return { p: this.pose(s.k), spin: spinOf(s.k) };
    const a = SHOTS[(this.shot + SHOTS.length - 1) % SHOTS.length].k, b = SHOTS[(this.shot + 1) % SHOTS.length].k;
    const u = ease(this.st / s.d), A = this.pose(a), B = this.pose(b);
    const p = { t: A.t.clone().lerp(B.t, u), pitch: lerp(A.pitch, B.pitch, u), dist: Math.exp(lerp(Math.log(A.dist), Math.log(B.dist), u)) };
    if (A.yaw !== undefined || B.yaw !== undefined) {
      const ya = A.yaw ?? this.angle, yb = B.yaw ?? this.angle;
      p.yaw = ya + wrap(yb - ya) * u;
    }
    return { p, spin: lerp(spinOf(a), spinOf(b), u) };
  }

  // sortie de l'accueil : la charge de l'accueil disparaît de la scène (la vue des pièces la remontre elle-même)
  leave() {
    if (!this.rigOn) return;
    this.rigOn = false;
    if (this.app.mode !== 'explore') this.app.crane.rig.visible = false;
  }

  // appelé après la mise à jour du pont et avant le rendu principal
  update(dt, t) {
    if (!this.active()) { this.leave(); return; }
    const a = this.app, cr = a.crane, r = a.renderer;
    try {
      if (!this.ready) this.setup();
      const rest = a.simState();
      if (!this.center || this.key !== `${rest.x}|${rest.z}|${rest.hookY}`) this.measure(rest);
      cr.rig.visible = true; this.rigOn = true;
      const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      cr.beaconOn = false;
      cr.update(rest, t);
      // image copiée environ 30 fois par seconde
      this.acc = (this.acc || 0) + dt;
      if (this.acc < 1 / 30 && this.el().parentElement.classList.contains('live')) return;
      const step = Math.min(0.1, this.acc);
      this.acc = 0;
      const cv = this.el(), box = cv.getBoundingClientRect();
      const pr = r.getPixelRatio();
      const w = Math.max(40, Math.round(box.width)), h = Math.max(40, Math.round(box.height));
      if (h > innerHeight || w > innerWidth) return;
      if (cv.width !== Math.round(w * pr) || cv.height !== Math.round(h * pr)) { cv.width = Math.round(w * pr); cv.height = Math.round(h * pr); }
      const cam = this.cam;
      cam.aspect = w / h;
      const fk = `${w}x${h}|${this.key}`;
      if (this.fitKey !== fk) {
        this.w = w; this.h = h; this.f = (h / 2) / Math.tan(FOV * deg / 2);
        let d = 0;
        for (let k = 0; k < 36; k++) d = Math.max(d, this.frame(this.pts.ov, k * Math.PI / 18, OV_PITCH, 0.88).d);
        this.dist = d; this.fitKey = fk;
      }
      // le participant a la main : la visite attend ; ensuite, zoom et hauteur reviennent en douceur
      let p, spin;
      if (this.userT > 0) {
        this.userT -= step;
        if (this.hold && this.hold.yaw !== undefined) { this.angle = this.hold.yaw; this.hold = { ...this.hold, yaw: undefined }; }
        p = this.hold || this.pose('ov'); spin = 0;
      } else {
        ({ p, spin } = this.timeline(step, still));
        this.hold = p;
        const k = 1 - Math.exp(-step / 1.5);
        this.zoom += (1 - this.zoom) * k; this.userPitch += (0 - this.userPitch) * k;
      }
      this.angle += step * spin * (Math.PI * 2 / TURN);
      const pitch = Math.max(-0.5, Math.min(1.2, p.pitch + this.userPitch)), dist = p.dist / this.zoom;
      // plan des logos : angle imposé ; en quittant ce plan, l'orbite reprend de là
      if (p.yaw !== undefined) { if (this.shot >= 0 && SHOTS[this.shot].k === 'logos') this.angle = p.yaw; }
      const yaw = p.yaw ?? this.angle;
      cam.position.copy(p.t).addScaledVector(orbitDir(yaw, pitch), -dist);
      cam.lookAt(p.t);
      cam.near = Math.max(0.05, dist * 0.02);
      cam.updateProjectionMatrix();
      const hp = cr.hookPos;
      this.shadow.position.set(hp.x, this.floorY, hp.z);
      this.shadow.scale.set(5, 5, 1);
      this.shadow.visible = dist > 9;   // plans rapprochés : pas d'ombre en gros plan
      // rendu sans décor : le pont, la charge, l'ombre et les lumières (calque dédié) ; fond = couleur de la page
      const sc = a.scene, bg = sc.background, fog = sc.fog;
      sc.background = null; sc.fog = null;
      const cc = r.getClearColor(new THREE.Color()), ca = r.getClearAlpha();
      r.setClearColor(this.paper(), 1);
      r.setViewport(0, 0, w, h); r.setScissor(0, 0, w, h); r.setScissorTest(true);
      r.clear();
      r.render(sc, cam);
      r.setScissorTest(false);
      r.setViewport(0, 0, innerWidth, innerHeight);
      r.setClearColor(cc, ca);
      sc.background = bg; sc.fog = fog;
      const g = cv.getContext('2d');
      const ch = Math.round(h * pr), cw = Math.round(w * pr);
      g.drawImage(r.domElement, 0, r.domElement.height - ch, cw, ch, 0, 0, cw, ch);
      cv.parentElement.classList.add('live');
    } catch (e) {
      console.warn('Accueil 3D indisponible', e);
      this.failed = true;
      const cv = this.el();
      if (cv) cv.parentElement.classList.remove('live');
    }
  }

  // couleur du fond de l'accueil, relue une fois par seconde
  paper() {
    const now = performance.now();
    if (this.paperC && now - this.paperT < 1000) return this.paperC;
    this.paperT = now;
    let el = this.el().parentElement, col = 'rgb(255,255,255)';
    while (el) {
      const bg = getComputedStyle(el).backgroundColor;
      if (bg && !/rgba\(0, 0, 0, 0\)|transparent/.test(bg)) { col = bg; break; }
      el = el.parentElement;
    }
    const m = col.match(/[\d.]+/g) || [255, 255, 255];
    this.paperC = new THREE.Color(`rgb(${Math.round(m[0])},${Math.round(m[1])},${Math.round(m[2])})`);
    return this.paperC;
  }
}
