import * as THREE from 'three';
import { fitDistance, orbitDir } from './cadrage.js';

// ---------------------------------------------------------------------------
// Accueil : le pont roulant seul, en 3D (pont, chariot, palan, câble et crochet), sans bâtiment ni plancher.
// La caméra en fait le tour comme un drone (vitesse et angle constants : un tour en 40 s). De temps en temps,
// un mouvement léger, comme un économiseur d'écran, qui démarre et s'arrête en douceur, puis revient au repos :
// le chariot roule un peu, le crochet monte et descend, le pont avance un peu, le gyrophare clignote.
// Même principe que l'accueil du simulateur de chariot (src/home3d.js de l'autre dépôt) : le rendu utilise le
// moteur 3D de l'application dans un coin de l'image (calque dédié), puis il est copié dans le cadre de l'accueil.
// L'image fixe reste en place si la 3D n'est pas disponible. Mouvement réduit : image fixe, sans rotation.
// ---------------------------------------------------------------------------

const LAYER = 7;
const TURN = 40;          // s pour un tour complet
const ELEV = 0.38;        // angle de la caméra au-dessus de l'horizon (rad)
const FOV = 30;
const deg = Math.PI / 180;

const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));

// mouvements : décalages par rapport au repos (m), temps en secondes (départ et arrêt en douceur)
const MOVES = [
  { key: 'dz', d: 9, keys: [[0, 0], [3.5, 3], [5.5, 3], [9, 0]] },                  // chariot vers l'est, retour
  { key: 'dy', d: 8, keys: [[0, 0], [3, 1.6], [4.5, 1.6], [8, 0]] },                 // crochet monte, redescend
  { key: 'dx', d: 9, keys: [[0, 0], [3.5, -1.5], [5.5, -1.5], [9, 0]] },             // pont vers le sud, retour
  { key: 'beacon', d: 5 },                                                            // gyrophare
];

function sample(keys, t) {
  for (let i = 1; i < keys.length; i++) {
    const [t0, v0] = keys[i - 1], [t1, v1] = keys[i];
    if (t <= t1) return v0 + (v1 - v0) * ease((t - t0) / (t1 - t0));
  }
  return keys[keys.length - 1][1];
}

export class HomeTurntable {
  constructor(app) {
    this.app = app;
    this.cam = new THREE.PerspectiveCamera(FOV, 1, 0.5, 120);
    this.cam.layers.set(LAYER);
    this.angle = -2.2;
    this.next = 3;          // premier mouvement après 3 s
    this.move = null;
    this.n = 0;
    this.ready = false;
    this.failed = false;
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
    // le pont seul : poutres, sommiers, chariot, palan, boîte de commande, bloc-crochet et câbles (pas le chemin de roulement)
    for (const o of [cr.bridge, cr.hookBlock, ...cr.ropes]) o.traverse((m) => m.layers.enable(LAYER));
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
    this.ready = true;
  }

  // centre et rayon du pont au repos : la caméra tourne autour de ce point
  measure(st) {
    const cr = this.app.crane;
    cr.update(st, 0);
    cr.root.updateMatrixWorld(true); cr.hookBlock.updateMatrixWorld(true);
    const b = new THREE.Box3().expandByObject(cr.bridge).expandByObject(cr.hookBlock);
    this.floorY = b.min.y - 1.2;                       // ombre un peu sous le crochet
    b.min.y = this.floorY;
    this.center = b.getCenter(new THREE.Vector3());
    this.box = b;
    this.fitKey = null;
    this.key = `${st.x}|${st.z}|${st.hookY}`;
  }

  // appelé après la mise à jour du pont et avant le rendu principal
  update(dt, t) {
    if (!this.active()) { this.move = null; this.next = 3; return; }
    const a = this.app, cr = a.crane, r = a.renderer;
    try {
      if (!this.ready) this.setup();
      const rest = a.simState();
      if (!this.center || this.key !== `${rest.x}|${rest.z}|${rest.hookY}`) this.measure(rest);
      const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!still) this.angle += dt * (Math.PI * 2 / TURN);
      // mouvement occasionnel
      const st = { ...rest };
      let beacon = false;
      if (!still) {
        if (!this.move) { this.next -= dt; if (this.next <= 0) this.move = { m: MOVES[this.n++ % MOVES.length], t: 0 }; }
        if (this.move) {
          const { m } = this.move;
          this.move.t += dt;
          if (m.key === 'beacon') beacon = true;
          else if (m.key === 'dy') st.hookY += sample(m.keys, this.move.t);
          else st[m.key === 'dx' ? 'x' : 'z'] += sample(m.keys, this.move.t);
          if (this.move.t >= m.d) { this.move = null; this.next = 5 + Math.random() * 5; }
        }
      }
      cr.beaconOn = beacon;
      cr.update(st, t);
      // image copiée environ 30 fois par seconde
      this.acc = (this.acc || 0) + dt;
      if (this.acc < 1 / 30 && this.el().parentElement.classList.contains('live')) return;
      this.acc = 0;
      const cv = this.el(), box = cv.getBoundingClientRect();
      const pr = r.getPixelRatio();
      const w = Math.max(40, Math.round(box.width)), h = Math.max(40, Math.round(box.height));
      if (h > innerHeight || w > innerWidth) return;
      if (cv.width !== Math.round(w * pr) || cv.height !== Math.round(h * pr)) { cv.width = Math.round(w * pr); cv.height = Math.round(h * pr); }
      // caméra : tour du pont, distance qui le fait tenir dans le cadre
      const cam = this.cam;
      cam.aspect = w / h;
      // distance calculée sur la boîte englobante (src/cadrage.js) : la plus grande sur un tour complet garde le
      // pont entier sous tous les angles ; il remplit environ 95 % du cadre.
      const fk = `${w}x${h}|${this.key}`;
      if (this.fitKey !== fk) {
        const f = (h / 2) / Math.tan(FOV * deg / 2);
        let d = 0;
        for (let k = 0; k < 36; k++) d = Math.max(d, fitDistance(this.box, this.center, orbitDir(k * Math.PI / 18, ELEV), f, w, h, 0.95));
        this.dist = d; this.fitKey = fk; this.f = f;
      }
      // moitié distance fixe, moitié distance de l'angle actuel : le pont reste grand de tous les côtés, et sa
      // taille ne change que lentement pendant le tour
      const dist = 0.5 * (this.dist + fitDistance(this.box, this.center, orbitDir(this.angle, ELEV), this.f, w, h, 0.95));
      const C = this.center;
      cam.position.set(C.x + Math.sin(this.angle) * Math.cos(ELEV) * dist, C.y + Math.sin(ELEV) * dist, C.z + Math.cos(this.angle) * Math.cos(ELEV) * dist);
      cam.lookAt(C);
      cam.updateProjectionMatrix();
      const hp = cr.hookPos;
      this.shadow.position.set(hp.x, this.floorY, hp.z);
      this.shadow.scale.set(4, 4, 1);
      // rendu sans décor : le pont, l'ombre et les lumières (calque dédié) ; fond = couleur de la page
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
