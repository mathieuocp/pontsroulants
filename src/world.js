// L'atelier : travée de 42 m × 18 m, colonnes, murs, plancher marqué, postes de travail, obstacles,
// travailleurs et charges à lever. Les objets de chaque exercice sont ajoutés puis retirés (clear()).
import * as THREE from 'three';
import { baliseQC } from './signalisation-qc.js';
import { RAIL_Y, SPAN, RUNWAY, textTexture } from './crane.js';
import { Personnage } from './personnage.js';

const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: o.r ?? 0.8, metalness: o.m ?? 0.05, map: o.map || null });

// hachures rouges et blanches (zones interdites), partagées
let HATCH = null;
function hatchTexture(w, d) {
  if (!HATCH) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#c62828'; g.lineWidth = 22;
    for (let k = -128; k < 256; k += 64) { g.beginPath(); g.moveTo(k, 128); g.lineTo(k + 128, 0); g.stroke(); }
    HATCH = c;
  }
  const t = new THREE.CanvasTexture(HATCH); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(w / 0.8, d / 0.8); return t;
}

function floorTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 1024;
  const g = c.getContext('2d');
  g.fillStyle = '#b9b6ae'; g.fillRect(0, 0, 1024, 1024);
  // taches et grain du béton
  for (let i = 0; i < 9000; i++) {
    const v = 150 + Math.random() * 60 | 0;
    g.fillStyle = `rgba(${v},${v - 3},${v - 8},${Math.random() * 0.18})`;
    g.fillRect(Math.random() * 1024, Math.random() * 1024, 2 + Math.random() * 6, 2 + Math.random() * 6);
  }
  // joints de dalle
  g.strokeStyle = 'rgba(70,70,70,.35)'; g.lineWidth = 3;
  for (let k = 0; k <= 1024; k += 256) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 1024); g.stroke(); g.beginPath(); g.moveTo(0, k); g.lineTo(1024, k); g.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(11, 5); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

// Travailleur : personnage commun des formations (src/personnage.js) : bottes, pantalon, veste haute
// visibilité, casque de sécurité. Interface inchangée : g, legs, arms, walkTo, fall({x, z}), update, reset.
export class Worker {
  constructor(scene, x, z, { ry = 0, helmet = 0xf2b705, label = '', role = 'travailleur' } = {}) {
    const fig = this.fig = new Personnage({ role, casque: helmet });
    const g = this.g = fig.g;
    this.legs = fig.legs;
    this.arms = fig.arms;
    g.position.set(x, 0, z); g.rotation.y = ry;
    scene.add(g);
    this.scene = scene;
    this.walkT = 0;
    this.path = null;
    this.label = label;
    this.r = 0.35;
  }
  get x() { return this.g.position.x; }
  get z() { return this.g.position.z; }
  get fallen() { return this.fig.fallen; }
  set fallen(v) { this.fig.fallen = v; }
  // marche vers un point (démonstrations)
  walkTo(x, z, speed = 1.1) { this.path = { x, z, speed }; }
  // dir : sens de la poussée dans le monde, {x, z} (un nombre = ancien sens, le long de z)
  fall(dir = 1) { this.fig.tomber(dir); }
  update(dt) {
    if (this.path && !this.fallen) {
      const dx = this.path.x - this.x, dz = this.path.z - this.z, d = Math.hypot(dx, dz);
      if (d < 0.05) { this.path = null; this.fig.marche(0, 0); }
      else {
        const s = Math.min(d, this.path.speed * dt);
        this.g.position.x += dx / d * s; this.g.position.z += dz / d * s;
        this.g.rotation.y = Math.atan2(dx, dz);
        this.walkT += dt * 7;
        this.fig.marche(this.walkT, 1);
      }
    }
    // chute accélérée (bascule autour des pieds), puis le corps se couche dans le sens de la poussée
    this.fig.majChute(dt);
  }
  reset() { this.fig.relever(); }
  dispose() { this.scene.remove(this.g); }
}

// Piéton d'allée devant une charge suspendue : il ne marche pas vers elle.
// Distance de l'empreinte de la charge (même mesure que la règle « Contournez les personnes »).
export const PED_LOAD_CLEAR = 0.6;   // m : il s'arrête avant d'arriver à moins de 0,6 m de l'empreinte
const PED_LOAD_AHEAD = 2;           // m regardés devant lui
export const PED_GIVEUP = 5;        // s bloqué : il fait demi-tour dans son allée
export const loadFootDist = (l, x, z) => Math.hypot(Math.max(0, Math.abs(l.x - x) - l.size[0] / 2), Math.max(0, Math.abs(l.z - z) - l.size[2] / 2));
// vrai si une charge suspendue est sur les 2 prochains mètres de son trajet vers (tx, tz)
export function loadAhead(x, z, tx, tz, loads) {
  const dx = tx - x, dz = tz - z, d = Math.hypot(dx, dz);
  if (d < 1e-6) return false;
  const look = Math.min(d, PED_LOAD_AHEAD);
  for (const l of loads) {
    if (!l.lifted) continue;
    const now = loadFootDist(l, x, z);
    for (let k = 0.3; k <= look + 0.15; k += 0.3) {
      const f = Math.min(k, look) / d, a = loadFootDist(l, x + dx * f, z + dz * f);
      if (a < PED_LOAD_CLEAR && a < now) return true;
    }
  }
  return false;
}

// Charge à lever. size = [x, y, z] (m) ; mass (kg) ; kind : caisse, bloc, poutre, rouleau, moule.
// attach : points d'élingage (repère de la charge) ; sling : hauteur du crochet au-dessus du dessus de la charge.
export class Load {
  constructor(scene, { kind = 'caisse', size = [1.2, 1, 1.2], mass = 800, x = 0, z = 0, y = 0, label = '', sling = 1.6, slingColor = 0x1f5fbf, tag = false, accessory = 0, attach = null } = {}) {
    this.scene = scene; this.kind = kind; this.size = size; this.mass = mass; this.accessory = accessory;
    this.sling = sling; this.tag = tag; this.label = label;
    const g = this.g = new THREE.Group();
    let mesh;
    if (kind === 'rouleau') {
      mesh = new THREE.Mesh(new THREE.CylinderGeometry(size[1] / 2, size[1] / 2, size[2], 32), std(0x8a9098, { m: 0.8, r: 0.35 }));
      mesh.rotation.x = Math.PI / 2;
      mesh.position.y = size[1] / 2;
    } else {
      const color = { caisse: 0xc9a16a, bloc: 0x6f757c, poutre: 0x3c6aa8, moule: 0x58606a, lourde: 0x4a4f55, panneaux: 0xb8874a }[kind] || 0xc9a16a;
      mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), std(color, { m: kind === 'caisse' ? 0.02 : 0.6, r: kind === 'caisse' ? 0.85 : 0.45 }));
      mesh.position.y = size[1] / 2;
      if (kind === 'caisse') {
        // planches de la caisse
        const edge = std(0x9c7a4c);
        for (const sy of [0.08, size[1] - 0.08]) for (const sz of [-1, 1]) {
          const b = new THREE.Mesh(new THREE.BoxGeometry(size[0] + 0.02, 0.1, 0.04), edge);
          b.position.set(0, sy, sz * size[2] / 2); g.add(b);
        }
      }
      if (kind === 'panneaux') {
        // pile de 8 panneaux de coffrage (contreplaqué, cadre gris) : un joint sombre entre deux panneaux
        const joint = std(0x4a4f55, { r: 0.7 });
        for (let i = 1; i < 8; i++) {
          const j = new THREE.Mesh(new THREE.BoxGeometry(size[0] + 0.012, 0.012, size[2] + 0.012), joint);
          j.position.y = (size[1] * i) / 8; g.add(j);
        }
      }
      if (kind === 'poutre') {
        // poutre en I : âme plus mince
        mesh.geometry = new THREE.BoxGeometry(size[0], size[1], size[2] * 0.3);
        for (const sy of [0.02, size[1] - 0.02]) {
          const f = new THREE.Mesh(new THREE.BoxGeometry(size[0], 0.04, size[2]), mesh.material);
          f.position.y = sy; f.castShadow = true; g.add(f);
        }
      }
    }
    mesh.castShadow = true; mesh.receiveShadow = true;
    g.add(mesh); this.mesh = mesh;
    // étiquette du poids
    if (label) {
      const tex = textTexture([label], { w: 256, h: 128, sizes: [70] });
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.35), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }));
      pl.position.set(0, size[1] * 0.55, (kind === 'rouleau' ? size[2] / 2 : size[2] / 2) + 0.012);
      g.add(pl);
      const pl2 = pl.clone(); pl2.rotation.y = Math.PI; pl2.position.z = -pl.position.z; g.add(pl2);
      // faces sud et nord : le pontier, au sud, regarde vers le nord ; l'étiquette se lit de face
      if (size[2] >= 0.8) for (const sx of [-1, 1]) {
        const p3 = pl.clone(); p3.rotation.y = sx * Math.PI / 2; p3.position.set(sx * (size[0] / 2 + 0.012), pl.position.y, 0); g.add(p3);
      }
    }
    // élingues : 2 ou 4 brins, recalculés à chaque image
    const n = size[0] > 2.5 ? 2 : 4;
    this.attach = attach ? attach.map((q) => [...q]) : n === 2 ? [[-size[0] * 0.3, 0], [size[0] * 0.3, 0]]
      : [[-size[0] * 0.42, -size[2] * 0.42], [size[0] * 0.42, -size[2] * 0.42], [size[0] * 0.42, size[2] * 0.42], [-size[0] * 0.42, size[2] * 0.42]];
    this.slings = this.attach.map(() => {
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1, 0.012), std(slingColor, { r: 0.9 }));
      s.castShadow = true; s.visible = false; scene.add(s); return s;
    });
    // câble guide (charges longues)
    if (tag) {
      this.tagLine = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 5), std(0xe8d35a));
      this.tagLine.visible = false; scene.add(this.tagLine);
    }
    g.position.set(x, y, z);
    scene.add(g);
    this.restY = y;           // hauteur de l'appui (sol ou cales)
    this.attached = false;    // élingué sur le crochet
    this.lifted = false;      // suspendue
    this.dropped = false;
    this.tilt = 0;
    this.vy = 0;
  }
  get x() { return this.g.position.x; }
  get z() { return this.g.position.z; }
  get h() { return this.size[1]; }
  get total() { return this.mass + this.accessory; }
  // enveloppe horizontale (rayon) pour les règles
  get radius() { return Math.hypot(this.size[0], this.size[2]) / 2; }
  // dessus de la charge : y du fond du crochet quand les élingues sont tendues
  hookYWhenTaut() { return this.g.position.y + this.size[1] + this.sling; }
  updateSlings(hook, brokenIdx = -1) {
    const show = this.attached && !this.dropped;
    this.slings.forEach((s, i) => {
      if (!show || i === brokenIdx) { s.visible = false; return; }
      s.visible = true;
      const [ax, az] = this.attach[i];
      const local = new THREE.Vector3(ax, this.size[1], az);
      const p = this.g.localToWorld(local.clone());
      const a = new THREE.Vector3(hook.x, hook.y + 0.03, hook.z);   // creux du crochet (dessus de l'arc, au fond)
      const d = a.clone().sub(p), len = d.length();
      s.position.copy(p).addScaledVector(d, 0.5);
      s.scale.set(1, len, 1);
      s.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    });
    if (this.tagLine) {
      const holder = this.tagHolder;
      this.tagLine.visible = !!(this.attached && holder && !this.dropped);
      if (this.tagLine.visible) {
        const end = this.g.localToWorld(new THREE.Vector3(this.size[0] / 2, this.size[1] * 0.5, 0));
        const hand = new THREE.Vector3(holder.x, 1.15, holder.z);
        const d = hand.clone().sub(end), len = d.length();
        this.tagLine.position.copy(end).addScaledVector(d, 0.5);
        this.tagLine.scale.set(1, len, 1);
        this.tagLine.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
      }
    }
  }
  dispose() {
    this.scene.remove(this.g);
    this.slings.forEach((s) => this.scene.remove(s));
    if (this.tagLine) this.scene.remove(this.tagLine);
  }
}

export class World {
  constructor(scene) {
    this.scene = scene;
    this.dyn = [];          // objets de l'exercice en cours
    this.obstacles = [];    // boîtes { minX, maxX, minZ, maxZ, h, mesh }
    this.workers = [];
    this.loads = [];
    this.zones = [];
    this.forbids = [];      // zones interdites et allées piétonnes de l'exercice : aucune charge au-dessus
    this.build();
  }

  build() {
    const s = this.scene;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(2 * RUNWAY + 8, 2 * SPAN + 6), std(0xaeb1b4, { map: floorTexture(), r: 0.92 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; s.add(floor);
    // allée piétonne (est) : lignes jaunes
    const line = (x1, z1, x2, z2, c = 0xf2b705, w = 0.12) => {
      const len = Math.hypot(x2 - x1, z2 - z1);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(len, w), new THREE.MeshBasicMaterial({ color: c }));
      m.rotation.x = -Math.PI / 2; m.rotation.z = -Math.atan2(z2 - z1, x2 - x1);
      m.position.set((x1 + x2) / 2, 0.012, (z1 + z2) / 2); s.add(m); return m;
    };
    line(-RUNWAY - 2, SPAN - 0.4, RUNWAY + 2, SPAN - 0.4); line(-RUNWAY - 2, SPAN + 1.2, RUNWAY + 2, SPAN + 1.2);
    // lettres de direction au sol (correspondent aux boutons de la boîte de commande)
    // la lettre se lit dans le bon sens pour le pontier, au sud, qui regarde vers le nord (et en vue de dessus)
    const letter = (t, x, z, ry) => {
      const tex = textTexture([t], { w: 256, h: 256, bg: 'rgba(0,0,0,0)', fg: '#1d1f22', border: null, sizes: [210] });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
      m.rotation.x = -Math.PI / 2; m.rotation.z = ry; m.position.set(x, 0.015, z); s.add(m);
    };
    letter('N', RUNWAY - 0.5, 0, -Math.PI / 2); letter('S', -RUNWAY + 0.5, 0, -Math.PI / 2);
    letter('E', 0, SPAN - 1.4, -Math.PI / 2); letter('O', 0, -SPAN + 1.2, -Math.PI / 2);
    // colonnes, consoles, fermes du toit
    const colM = std(0x4a5560, { m: 0.5, r: 0.5 });
    for (let x = -RUNWAY; x <= RUNWAY; x += 6) for (const sz of [-1, 1]) {
      const c = new THREE.Mesh(new THREE.BoxGeometry(0.42, 12, 0.42), colM);
      c.position.set(x, 6, sz * (SPAN + 0.55)); c.castShadow = true; c.receiveShadow = true; s.add(c);
      const k = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.7), colM);
      k.position.set(x, RAIL_Y - 0.9, sz * (SPAN + 0.2)); s.add(k);
      // colonne : obstacle pour les charges
      this.addStatic(x - 0.21, x + 0.21, sz * (SPAN + 0.55) - 0.21, sz * (SPAN + 0.55) + 0.21, 12);
    }
    for (let x = -RUNWAY; x <= RUNWAY; x += 6) {
      const tr = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.6, 2 * SPAN + 2), std(0x59636e, { m: 0.4 }));
      tr.position.set(x, 12.2, 0); s.add(tr);
    }
    // murs (bas en blocs, haut en bardage clair) et fenêtres
    const wallM = std(0xc3cad1, { r: 0.9 }), blockM = std(0x86909a, { r: 0.95 });
    for (const sz of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.PlaneGeometry(2 * RUNWAY + 8, 13), wallM);
      w.position.set(0, 6.5, sz * (SPAN + 3)); w.rotation.y = sz > 0 ? Math.PI : 0; w.receiveShadow = true; s.add(w);
      const b = new THREE.Mesh(new THREE.BoxGeometry(2 * RUNWAY + 8, 2.4, 0.2), blockM);
      b.position.set(0, 1.2, sz * (SPAN + 2.9)); s.add(b);
      for (let x = -RUNWAY + 3; x < RUNWAY; x += 6) {
        const win = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.6), new THREE.MeshBasicMaterial({ color: 0xe9f3ff }));
        win.position.set(x, 10, sz * (SPAN + 2.95)); win.rotation.y = sz > 0 ? Math.PI : 0; s.add(win);
      }
    }
    for (const sx of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.PlaneGeometry(2 * SPAN + 6, 13), wallM);
      w.position.set(sx * (RUNWAY + 4), 6.5, 0); w.rotation.y = sx > 0 ? -Math.PI / 2 : Math.PI / 2; s.add(w);
      // grande porte au nord
      if (sx > 0) {
        const d = new THREE.Mesh(new THREE.PlaneGeometry(6, 5.5), std(0x8a949e, { m: 0.4 }));
        d.position.set(RUNWAY + 3.95, 2.75, 3); d.rotation.y = -Math.PI / 2; s.add(d);
      }
    }
    // rangées de luminaires
    for (let x = -RUNWAY + 3; x < RUNWAY; x += 6) for (const z of [-4, 4]) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.3), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      l.position.set(x, 11.6, z); s.add(l);
    }
    // poste fixe : établi et armoire au fond sud-ouest (décor)
    this.decor(-RUNWAY + 1.5, -SPAN + 0.6, 2.2, 0.9, 0.8, 0x4b6584);
    this.decor(-RUNWAY + 1.0, SPAN - 1.6, 1.2, 1.9, 0.6, 0x6a7a8a);
    this.atelier(line);
  }

  // ----------------------------------------------------------- décor permanent de l'atelier
  // Hors de la course du crochet (bandes le long des murs et bouts de la travée) : postes de travail,
  // entreposage sur chevalets, remorque de livraison, zones interdites, panneaux, allée piétonne et passants.
  // Tout ce qui a du volume est un obstacle (une charge qui y touche s'arrête).
  atelier(line) {
    const s = this.scene, W = SPAN + 2.9;   // face intérieure des murs est et ouest (z = ±11,9)
    const mesh = (geo, mat, x, y, z, o = {}) => {
      const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z);
      if (o.ry) m.rotation.y = o.ry; if (o.rx) m.rotation.x = o.rx; if (o.rz) m.rotation.z = o.rz;
      m.castShadow = o.shadow !== false; m.receiveShadow = true; s.add(m); return m;
    };
    const box = (w, h, d, c, x, y, z, o = {}) => mesh(new THREE.BoxGeometry(w, h, d), std(c, o), x, y, z, o);
    const floorQuad = (w, d, mat, x, z, y = 0.01) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; s.add(m); return m; };
    // hachures rouges et blanches (zone interdite)
    const hatch = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
      g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#c62828'; g.lineWidth = 22;
      for (let k = -128; k < 256; k += 64) { g.beginPath(); g.moveTo(k, 128); g.lineTo(k + 128, 0); g.stroke(); }
      const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
    })();
    const forbidden = (x, z, w, d, label) => {
      const t = hatch.clone(); t.needsUpdate = true; t.repeat.set(w / 0.8, d / 0.8);
      floorQuad(w, d, new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), x, z, 0.011);
      if (label) {
        const tex = textTexture([label], { w: 512, h: 128, bg: '#c62828', fg: '#ffffff', border: '#ffffff', sizes: [70] });
        floorQuad(Math.min(w - 0.2, 2.4), 0.6, new THREE.MeshBasicMaterial({ map: tex }), x, z, 0.013).rotation.z = -Math.PI / 2;
      }
    };
    // panneau mural (z = ±W, face vers l'intérieur) ou sur un poteau
    const sign = (lines, x, z, { w = 1.6, h = 1.0, bg = '#ffffff', fg = '#16181b', y = 3.2, ry = null } = {}) => {
      const tex = textTexture(lines, { w: 512, h: Math.round(512 * h / w), bg, fg, border: fg, sizes: lines.map(() => Math.round(300 * h / w / (lines.length + 0.6))) });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }));
      m.position.set(x, y, z); m.rotation.y = ry ?? (z > 0 ? Math.PI : 0); s.add(m); return m;
    };
    const solid = (x, z, w, d, h) => this.addStatic(x - w / 2, x + w / 2, z - d / 2, z + d / 2, h);

    // allée piétonne (côté est) : fond vert pâle et pictogrammes « PIÉTONS »
    floorQuad(2 * RUNWAY + 4, 1.5, std(0x9ec9a6, { r: 0.9 }), 0, SPAN + 0.4, 0.009);
    for (let x = -RUNWAY + 3; x < RUNWAY; x += 9) {
      const tex = textTexture(['PIÉTONS'], { w: 512, h: 160, bg: 'rgba(0,0,0,0)', fg: '#ffffff', border: null, sizes: [120] });
      floorQuad(1.3, 0.4, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }), x, SPAN + 0.4, 0.014).rotation.z = -Math.PI / 2;   // se lit du sud, comme les lettres
    }

    // postes de travail (côté ouest, le long du mur) : établis, étau, perceuse à colonne, armoires, écran de soudage
    const zW = -W + 0.55;
    for (const x of [-15, -6, 3]) {
      box(2.2, 0.06, 0.9, 0x6b4f2f, x, 0.9, zW, { r: 0.7 });                     // dessus en bois
      box(2.1, 0.86, 0.8, 0x3f6e8c, x, 0.43, zW, { m: 0.3, r: 0.6 });            // caisson
      box(0.22, 0.16, 0.14, 0x2b3036, x - 0.7, 1.0, zW + 0.2, { m: 0.6 });        // étau
      box(0.5, 0.35, 0.3, 0x7a8590, x + 0.5, 1.1, zW - 0.1, { m: 0.4 });          // caisse à outils
      solid(x, zW, 2.2, 0.9, 1.0);
      sign(['POSTE ' + (x === -15 ? 'A' : x === -6 ? 'B' : 'C')], x, -W + 0.02, { w: 1.2, h: 0.45, y: 2.1, bg: '#1e516d', fg: '#ffffff' });
    }
    // perceuse à colonne
    box(0.6, 0.08, 0.5, 0x2b3036, -10.5, 0.04, zW, { m: 0.5 });
    mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.6, 12), std(0x8d949b, { m: 0.7, r: 0.35 }), -10.5, 0.85, zW - 0.12);
    box(0.36, 0.42, 0.5, 0x2f7d4f, -10.5, 1.55, zW, { m: 0.3 });
    solid(-10.5, zW, 0.6, 0.6, 1.8);
    // armoires à outils
    for (const x of [-1.5, 7.5]) { box(1.0, 1.9, 0.55, 0xc62828, x, 0.95, -W + 0.35, { m: 0.3, r: 0.5 }); solid(x, -W + 0.35, 1.0, 0.55, 1.9); }
    // écran de soudage (rouge translucide) et poste de soudage
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.8), new THREE.MeshStandardMaterial({ color: 0xb3261e, transparent: true, opacity: 0.55, side: THREE.DoubleSide, roughness: 0.4 }));
    scr.position.set(12, 1.05, -W + 1.45); s.add(scr);
    for (const dx of [-1.2, 1.2]) box(0.05, 1.9, 0.05, 0x2b3036, 12 + dx, 0.95, -W + 1.45, { m: 0.6 });
    box(0.6, 0.8, 0.5, 0x2a5f9e, 12.8, 0.4, -W + 0.5, { m: 0.3 });
    solid(12, -W + 0.9, 2.5, 1.3, 1.9);
    // zone interdite : panneau électrique (mur ouest)
    box(1.2, 1.6, 0.3, 0x8d949b, 17.5, 1.4, -W + 0.15, { m: 0.4 });
    forbidden(17.5, -W + 1.1, 2.6, 1.6, 'INTERDIT');
    solid(17.5, -W + 0.15, 1.2, 0.3, 2.2);

    // entreposage (bout sud) : chevalets de dépôt avec bobines, moule, support à poutres
    const xS = -RUNWAY - 1.6;
    for (const [z, c] of [[-6.2, 0x8d949b], [-3.4, 0x9aa1a8], [-0.6, 0xb07a4a]]) {
      // chevalet en V : 2 madriers inclinés sur un socle
      box(1.6, 0.18, 1.5, 0x2b3036, xS, 0.09, z, { m: 0.5 });
      for (const sz of [-1, 1]) box(1.5, 0.12, 0.5, 0xf2b705, xS, 0.32, z + sz * 0.42, { rx: sz * 0.5, m: 0.3 });
      // bobine d'acier (axe est-ouest, comme sur un chevalet)
      const coil = mesh(new THREE.CylinderGeometry(0.75, 0.75, 1.1, 28), std(c, { m: 0.75, r: 0.35 }), xS, 0.95, z, { rx: Math.PI / 2 });
      mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.12, 20), std(0x2b3036, { m: 0.4 }), xS, 0.95, z, { rx: Math.PI / 2 });
      coil.userData.kind = 'bobine';
      solid(xS, z, 1.6, 1.5, 1.7);
    }
    sign(['CHEVALETS', 'BOBINES'], -RUNWAY - 3.95, -3.4, { w: 1.8, h: 0.9, ry: Math.PI / 2, bg: '#1e516d', fg: '#ffffff' });
    // moule de fonderie (bloc foncé avec oreilles de levage)
    box(1.6, 1.0, 1.4, 0x3a3f45, xS, 0.5 + 0.12, 3.0, { m: 0.6, r: 0.5 });
    for (const sz of [-1, 1]) box(0.08, 0.3, 0.2, 0xc62828, xS, 1.25, 3.0 + sz * 0.5, { m: 0.4 });
    for (const sz of [-1, 1]) box(1.6, 0.12, 0.15, 0x6b4f2f, xS, 0.06, 3.0 + sz * 0.5);
    solid(xS, 3.0, 1.6, 1.4, 1.4);
    // support à poutres : 3 traverses sur cales, poutres en I empilées
    for (const dx of [-0.9, 0, 0.9]) box(0.15, 0.25, 2.6, 0x6b4f2f, xS + dx, 0.12, 6.6);
    for (let i = 0; i < 3; i++) {
      const y = 0.25 + i * 0.32;
      for (const k of [-0.6, 0.6]) {
        const zz = 6.6 + k * (i % 2 ? 0.6 : 1);
        box(2.6, 0.03, 0.26, 0x4e6a86, xS, y + 0.015, zz, { m: 0.6 }); box(2.6, 0.03, 0.26, 0x4e6a86, xS, y + 0.285, zz, { m: 0.6 }); box(2.6, 0.27, 0.03, 0x4e6a86, xS, y + 0.15, zz, { m: 0.6 });
      }
    }
    solid(xS, 6.6, 2.7, 2.7, 1.3);

    // livraison (bout nord, devant la grande porte) : remorque plate avec poutres et caisse
    const xN = RUNWAY + 2.2;
    box(4.0, 0.25, 2.5, 0x2b3036, xN + 0.4, 1.15, 3, { m: 0.5 });
    for (const dz of [-0.9, 0.9]) for (const dx of [-0.8, 0.5]) mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.35, 20), std(0x16181b, { r: 0.9 }), xN + dx + 0.4, 0.45, 3 + dz, { rx: Math.PI / 2 });
    box(3.6, 0.32, 0.3, 0x4e6a86, xN + 0.4, 1.44, 2.3, { m: 0.6 });
    box(3.6, 0.32, 0.3, 0x4e6a86, xN + 0.4, 1.44, 2.8, { m: 0.6 });
    box(1.2, 0.9, 1.0, 0xc9a16a, xN + 0.9, 1.73, 3.8, { r: 0.85 });
    solid(xN + 0.4, 3, 4.0, 2.5, 2.2);
    sign(['LIVRAISON'], RUNWAY + 3.9, 7.5, { w: 1.8, h: 0.6, ry: -Math.PI / 2, y: 3.0, bg: '#1e516d', fg: '#ffffff' });
    forbidden(xN, -5.5, 3.4, 2.4, 'INTERDIT');
    box(1.0, 1.4, 0.8, 0x6a7a8a, xN + 1.2, 0.7, -5.5, { m: 0.4 });
    solid(xN + 1.2, -5.5, 1.0, 0.8, 1.4);

    // panneaux de sécurité aux murs
    sign(['PORT DU CASQUE', 'OBLIGATOIRE'], -12, -W + 0.02, { w: 1.8, h: 1.1, bg: '#1f5fbf', fg: '#ffffff' });
    sign(['NE PASSEZ JAMAIS', 'SOUS UNE CHARGE'], 0, -W + 0.02, { w: 2.0, h: 1.1, bg: '#ffffff', fg: '#c62828' });
    sign(['ALLÉE PIÉTONS', 'RESTEZ DANS L\'ALLÉE'], -6, W - 0.02, { w: 2.0, h: 1.1, bg: '#ffffff', fg: '#1f7a3a' });
    sign(['PONT ROULANT', 'CHARGE NOMINALE 5 t'], 9, W - 0.02, { w: 2.0, h: 1.1, bg: '#f2b705', fg: '#16181b' });

    // passants : un travailleur marche dans l'allée piétonne, un autre travaille au poste B
    this.ambient = [new Worker(s, -14, SPAN + 1.0, { ry: Math.PI / 2 }), new Worker(s, -6, -W + 1.4, { ry: Math.PI })];
    this.ambient[0].walkLoop = [-18, 18];
  }

  decor(x, z, w, h, d, color) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), std(color, { m: 0.3, r: 0.6 }));
    m.position.set(x, h / 2, z); m.castShadow = true; m.receiveShadow = true; this.scene.add(m);
    this.addStatic(x - w / 2, x + w / 2, z - d / 2, z + d / 2, h);
    return m;
  }
  addStatic(minX, maxX, minZ, maxZ, h) { (this.statics = this.statics || []).push({ minX, maxX, minZ, maxZ, h, label: 'structure' }); }

  // ----------------------------------------------------------- objets d'un exercice
  clear() {
    for (const o of this.dyn) this.scene.remove(o);
    this.workers.forEach((w) => w.dispose());
    this.loads.forEach((l) => l.dispose());
    this.dyn = []; this.obstacles = []; this.workers = []; this.loads = []; this.zones = []; this.forbids = [];
  }
  // obstacle : machine, pile de caisses, palettier bas
  obstacle(x, z, w, h, d, { color = 0x5d7083, label = 'obstacle', kind = 'machine' } = {}) {
    const g = new THREE.Group();
    if (kind === 'pile') {
      for (let i = 0; i < Math.round(h / 0.6); i++) {
        const c = new THREE.Mesh(new THREE.BoxGeometry(w * (0.94 + Math.random() * 0.06), 0.58, d * (0.94 + Math.random() * 0.06)), std(0xc9a16a, { r: 0.85 }));
        c.position.y = 0.3 + i * 0.6; c.rotation.y = (Math.random() - 0.5) * 0.06; c.castShadow = true; c.receiveShadow = true; g.add(c);
      }
    } else {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), std(color, { m: 0.4, r: 0.55 }));
      m.position.y = h / 2; m.castShadow = true; m.receiveShadow = true; g.add(m);
      const top = new THREE.Mesh(new THREE.BoxGeometry(w * 0.4, 0.3, d * 0.5), std(0x2b3036, { m: 0.5 }));
      top.position.set(w * 0.15, h + 0.15, 0); g.add(top);
    }
    g.position.set(x, 0, z); this.scene.add(g); this.dyn.push(g);
    const o = { minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, h: kind === 'machine' ? h + 0.3 : h, label, mesh: g };
    this.obstacles.push(o);
    return o;
  }
  // poste de montage (démonstrations) : établi, pièce en cours de montage, outils et panneau sur poteau.
  // Le panneau est au bout nord de l'établi, face au sud : il se lit depuis le poste du pontier.
  // side : côté du travailleur (1 = est, -1 = ouest) ; la pièce est de son côté, le panneau et les outils de l'autre.
  workbench(x, z, { w = 1.6, d = 0.7, side = -1, label = 'Poste de montage' } = {}) {
    const g = new THREE.Group();
    const add = (geo, mat, px, py, pz) => { const m = new THREE.Mesh(geo, mat); m.position.set(px, py, pz); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
    const box = (bw, bh, bd, c, px, py, pz, o) => add(new THREE.BoxGeometry(bw, bh, bd), std(c, o), px, py, pz);
    box(w, 0.06, d, 0x6b4f2f, 0, 0.87, 0, { r: 0.7 });                       // dessus en bois
    box(w * 0.95, 0.84, d * 0.9, 0x3f6e8c, 0, 0.42, 0, { m: 0.3, r: 0.6 });  // caisson
    // pièce en cours de montage : plaque d'acier, bride et boulons
    box(0.62, 0.05, 0.42, 0x8d969e, 0, 0.925, side * 0.08, { m: 0.7, r: 0.4 });
    add(new THREE.CylinderGeometry(0.11, 0.11, 0.16, 20), std(0x6f7880, { m: 0.8, r: 0.35 }), 0.05, 1.03, side * 0.08);
    for (const [bx, bz] of [[-0.22, -0.15], [0.22, -0.15], [-0.22, 0.15], [0.22, 0.15]]) add(new THREE.CylinderGeometry(0.018, 0.018, 0.05, 8), std(0x2b3036, { m: 0.6 }), bx, 0.975, bz + side * 0.08);
    box(0.4, 0.18, 0.2, 0xc62828, -w / 2 + 0.28, 0.99, -side * 0.2, { m: 0.3 });   // coffre à outils
    box(0.22, 0.16, 0.14, 0x2b3036, -w / 2 + 0.75, 0.98, -side * 0.2, { m: 0.6 });   // étau
    // panneau « Poste de montage » sur poteau, au bout nord de l'établi, face au sud
    box(0.04, 0.95, 0.04, 0x2b3036, w / 2 - 0.03, 1.35, -side * 0.12, { m: 0.5 });
    const tex = textTexture([label], { w: 512, h: 160, bg: '#ffffff', fg: '#16181b', border: '#16181b', sizes: [76] });
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.28), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }));
    box(0.02, 0.3, 0.92, 0x2b3036, w / 2 - 0.065, 1.66, -side * 0.12, { m: 0.4 });   // dos du panneau
    sg.rotation.y = -Math.PI / 2; sg.position.set(w / 2 - 0.08, 1.66, -side * 0.12); g.add(sg);
    g.position.set(x, 0, z); this.scene.add(g); this.dyn.push(g);
    const o = { minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, h: 0.9, label: 'établi', mesh: g };
    this.obstacles.push(o);
    return o;
  }
  // zone de dépose (carré peint) avec cales en option
  zone(x, z, w, d, { label = 'Zone de dépose', cales = true, color = 0x1f9d55 } = {}) {
    const g = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color });
    for (const [px, pz, sw, sd] of [[0, -d / 2, w, 0.12], [0, d / 2, w, 0.12], [-w / 2, 0, 0.12, d], [w / 2, 0, 0.12, d]]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(sw, sd), mat);
      m.rotation.x = -Math.PI / 2; m.position.set(px, 0.014, pz); g.add(m);
    }
    let restY = 0;
    if (cales) {
      restY = 0.12;
      for (const sx of [-1, 1]) {
        const c = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, d * 0.8), std(0x8b6a43));
        c.position.set(sx * w * 0.25, 0.06, 0); c.castShadow = true; c.receiveShadow = true; g.add(c);
      }
    }
    const tex = textTexture([label], { w: 512, h: 96, bg: 'rgba(0,0,0,0)', fg: '#1f7a45', border: null, sizes: [56] });
    // texte au sol, du côté sud de la zone : il se lit depuis le poste du pontier (au sud, face au nord)
    const tw = Math.max(d, 2.2);
    const t = new THREE.Mesh(new THREE.PlaneGeometry(tw, tw * 96 / 512), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    t.rotation.x = -Math.PI / 2; t.rotation.z = -Math.PI / 2; t.position.set(-(w / 2 + 0.3), 0.016, 0); g.add(t);
    g.position.set(x, 0, z); this.scene.add(g); this.dyn.push(g);
    const zn = { x, z, w, d, restY, label, mesh: g };
    this.zones.push(zn);
    return zn;
  }
  // chevalet de dépôt (bobines) : socle et 2 madriers en V ; la bobine y repose à 35 cm du plancher
  cradle(x, z, { label = 'Chevalet', w = 1.8, d = 1.8 } = {}) {
    const zn = this.zone(x, z, w, d, { label, cales: false, color: 0x1f5fbf });
    const g = zn.mesh;
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.14, 1.3), std(0x2b3036, { m: 0.5 }));
    base.position.y = 0.07; base.castShadow = true; base.receiveShadow = true; g.add(base);
    for (const sx of [-1, 1]) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.1, 1.3), std(0xf2b705, { m: 0.3 }));
      b.position.set(sx * 0.42, 0.24, 0); b.rotation.z = -sx * 0.5; b.castShadow = true; g.add(b);
    }
    zn.restY = 0.35; zn.cradle = true;
    return zn;
  }
  // zone interdite (hachures rouges) : aucune charge au-dessus
  forbid(x, z, w, d, label = 'INTERDIT') {
    const g = new THREE.Group();
    const q = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: hatchTexture(w, d), roughness: 0.9 }));
    q.rotation.x = -Math.PI / 2; q.position.y = 0.012; q.receiveShadow = true; g.add(q);
    const tex = textTexture([label], { w: 512, h: 128, bg: '#c62828', fg: '#ffffff', border: '#ffffff', sizes: [70] });
    const t = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(d - 0.3, 2.4), 0.6), new THREE.MeshBasicMaterial({ map: tex }));
    t.rotation.x = -Math.PI / 2; t.rotation.z = -Math.PI / 2; t.position.y = 0.014; g.add(t);
    g.position.set(x, 0, z); this.scene.add(g); this.dyn.push(g);
    const f = { x, z, w, d, label, kind: 'interdit' }; this.forbids.push(f); return f;
  }
  // allée piétonne (bande verte, nord-sud) avec un piéton qui va et vient ; aucune charge au-dessus
  aisle(z, w, x0, x1, { walker = true } = {}) {
    const g = new THREE.Group();
    const q = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, w), std(0x7fbf8a, { r: 0.9 }));
    q.rotation.x = -Math.PI / 2; q.position.y = 0.011; q.receiveShadow = true; g.add(q);
    for (const sz of [-1, 1]) {
      const l = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, 0.1), new THREE.MeshBasicMaterial({ color: 0xf2b705 }));
      l.rotation.x = -Math.PI / 2; l.position.set(0, 0.013, sz * w / 2); g.add(l);
    }
    for (let x = x0 + 3; x < x1 - 1; x += 8) {
      const tex = textTexture(['PIÉTONS'], { w: 512, h: 160, bg: 'rgba(0,0,0,0)', fg: '#ffffff', border: null, sizes: [120] });
      const t = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(w - 0.2, 1.3), 0.4), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
      t.rotation.x = -Math.PI / 2; t.rotation.z = -Math.PI / 2; t.position.set(x - (x0 + x1) / 2, 0.015, 0); g.add(t);
    }
    g.position.set((x0 + x1) / 2, 0, z); this.scene.add(g); this.dyn.push(g);
    const f = { x: (x0 + x1) / 2, z, w: x1 - x0, d: w, label: 'allée piétonne', kind: 'allée' }; this.forbids.push(f);
    if (walker) { const p = this.worker(x0 + 2, z, { ry: 0 }); p.walkLoop = [[x0 + 1, z], [x1 - 1, z]]; p.pedestrian = true; }
    return f;
  }
  // charge (enveloppe) au-dessus d'une zone interdite ou d'une allée : la zone, sinon null
  forbidAt(l) {
    for (const f of this.forbids) if (Math.abs(l.x - f.x) < f.w / 2 + l.size[0] / 2 && Math.abs(l.z - f.z) < f.d / 2 + l.size[2] / 2) return f;
    return null;
  }
  // cible au sol (prise en main) : anneau
  target(x, z, n) {
    const g = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.6, 40), new THREE.MeshBasicMaterial({ color: 0x2672c0 }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.016; g.add(ring);
    const tex = textTexture([String(n)], { w: 128, h: 128, bg: 'rgba(0,0,0,0)', fg: '#2672c0', border: null, sizes: [100] });
    const t = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    t.rotation.x = -Math.PI / 2; t.rotation.z = -Math.PI / 2; t.position.y = 0.017; g.add(t);
    g.position.set(x, 0, z); this.scene.add(g); this.dyn.push(g);
    return { x, z, n, mesh: g, ring };
  }
  // balises de la zone de levage (balises tubulaires et chaîne)
  barrier(points) {
    const g = new THREE.Group();
    // balises tubulaires orange (modèle québécois, src/signalisation-qc.js)
    for (const [x, z] of points) { const b = baliseQC(); b.position.set(x, 0, z); g.add(b); }
    for (let i = 0; i < points.length - 1; i++) {
      const [x1, z1] = points[i], [x2, z2] = points[i + 1];
      const len = Math.hypot(x2 - x1, z2 - z1);
      const ch = new THREE.Mesh(new THREE.BoxGeometry(len, 0.03, 0.03), std(0xd21f1f));
      ch.position.set((x1 + x2) / 2, 0.95, (z1 + z2) / 2); ch.rotation.y = -Math.atan2(z2 - z1, x2 - x1); g.add(ch);
    }
    this.scene.add(g); this.dyn.push(g);
  }
  // ----------------------------------------------------------- film « entretien » (rapport ED004089 de la CNESST)
  // objet du film : ajouté à la scène, retiré par clear()
  addDyn(o) { this.scene.add(o); this.dyn.push(o); return o; }
  // poutre du toit, d'une colonne à l'autre (ligne de colonnes x), dessous à yb : poutre en I d'acier
  roofBeam(x, yb) {
    const g = new THREE.Group(), L = 2 * SPAN + 1.1, m = std(0x4a5560, { m: 0.5, r: 0.5 });
    for (const [w, h, y] of [[0.3, 0.04, 0.02], [0.3, 0.04, 0.48], [0.03, 0.44, 0.25]]) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, L), m); b.position.y = y; b.castShadow = true; b.receiveShadow = true; g.add(b);
    }
    g.position.set(x, yb, 0);
    return this.addDyn(g);
  }
  // sectionneur d'un pont sur une colonne (face au sud) ; locked : poignée à Arrêt, cadenas et étiquette rouges
  sectionneur(x, z, { locked = false, label = 'SECTIONNEUR' } = {}) {
    const g = new THREE.Group();
    const add = (geo, mat, px, py, pz) => { const m = new THREE.Mesh(geo, mat); m.position.set(px, py, pz); m.castShadow = true; g.add(m); return m; };
    add(new THREE.BoxGeometry(0.22, 0.7, 0.5), std(0x9aa0a6, { m: 0.4, r: 0.5 }), 0, 0, 0);
    const lever = add(new THREE.BoxGeometry(0.06, 0.32, 0.06), std(0xc62828, { m: 0.3 }), -0.12, 0.05, 0.29);
    lever.rotation.x = locked ? -0.5 : 0.5;   // Arrêt : poignée vers le bas
    const tex = textTexture([label], { w: 256, h: 64, sizes: [40] });
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.075), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 }));
    pl.rotation.y = -Math.PI / 2; pl.position.set(-0.115, 0.22, 0); g.add(pl);
    if (locked) {
      // cadenas personnel (corps rouge, anse d'acier) et étiquette de cadenassage
      add(new THREE.BoxGeometry(0.05, 0.07, 0.06), std(0xd32f2f, { m: 0.2, r: 0.5 }), -0.14, -0.2, 0.3);
      const anse = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.006, 6, 14, Math.PI), std(0xc0c6cc, { m: 0.8, r: 0.3 }));
      anse.position.set(-0.14, -0.165, 0.3); anse.rotation.y = Math.PI / 2; g.add(anse);
      add(new THREE.BoxGeometry(0.01, 0.13, 0.08), std(0xc62828, { r: 0.8 }), -0.15, -0.31, 0.3);
    }
    g.position.set(x, 1.5, z);
    return this.addDyn(g);
  }
  // butées de condamnation serrées sur les deux rails du chemin de roulement, à x (bandes rouges et blanches)
  railStops(x) {
    const g = new THREE.Group();
    for (const sz of [-1, 1]) {
      for (let k = 0; k < 4; k++) {
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.36, 0.42), std(k % 2 ? 0xf4f4f0 : 0xc62828, { r: 0.6 }));
        b.position.set(-0.15 + k * 0.1, RAIL_Y + 0.15, sz * SPAN); b.castShadow = true; g.add(b);
      }
      const c = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.5), std(0x2b3036, { m: 0.6 }));
      c.position.set(0, RAIL_Y - 0.03, sz * SPAN); g.add(c);   // pince serrée sur le rail
    }
    g.position.x = x;
    return this.addDyn(g);
  }
  // panneau sur poteau, face au sud (se lit du poste du pontier)
  postSign(x, z, lines, { bg = '#ffd200', fg = '#16181b' } = {}) {
    const g = new THREE.Group();
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.9, 0.06), std(0x2b3036, { m: 0.5 })); post.position.y = 0.95; post.castShadow = true; g.add(post);
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.5), std(0x2b3036, { m: 0.5 })); base.position.y = 0.03; g.add(base);
    const tex = textTexture(lines, { w: 512, h: 320, bg, fg, border: fg, sizes: lines.map(() => Math.round(220 / (lines.length + 0.4))) });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.56), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }));
    m.rotation.y = -Math.PI / 2; m.position.set(-0.04, 1.6, 0); g.add(m);
    g.position.set(x, 0, z);
    return this.addDyn(g);
  }
  // personnage porté par un objet mobile (passerelle du second pont) : pivot aux pieds (rotation.x : il se penche
  // vers l'avant), hors de this.workers (ses coordonnées sont locales) ; retiré avec son parent
  rider(parent, x, y, z, { ry = 0, ...o } = {}) {
    const w = new Worker(this.scene, 0, 0, o);
    this.scene.remove(w.g);
    const pv = new THREE.Group();
    pv.rotation.order = 'YXZ'; pv.rotation.y = ry; pv.position.set(x, y, z);
    pv.add(w.g); parent.add(pv);
    w.pivot = pv;
    return w;
  }
  worker(x, z, o) { const w = new Worker(this.scene, x, z, o); this.workers.push(w); return w; }
  load(o) { const l = new Load(this.scene, o); this.loads.push(l); return l; }
  update(dt) {
    // piétons : va et vient d'un bout à l'autre de leur allée
    for (const w of [...this.workers, ...(this.ambient || [])]) {
      if (w.walkLoop && !w.path && !w.fallen) { w.leg = !w.leg; const p = w.walkLoop[w.leg ? 1 : 0]; w.walkTo(p[0] ?? p, p[1] ?? w.z, 1.0); }
      // il ne marche pas vers une charge suspendue : il attend, puis fait demi-tour après 5 s
      if (w.walkLoop && w.path && !w.fallen && loadAhead(w.x, w.z, w.path.x, w.path.z, this.loads)) {
        w.blocked = true; w.blockT = (w.blockT || 0) + dt;
        if (w.blockT > PED_GIVEUP) { w.blockT = 0; w.path = null; }   // la boucle choisit l'autre bout de l'allée
        else { w.fig.marche(w.walkT, 0); w.fig.majChute(dt); continue; }
      } else { w.blocked = false; w.blockT = 0; }
      w.update(dt);
    }
  }

  // hauteur de l'appui sous un point (sol, zone avec cales, dessus d'un obstacle)
  // self : charge à ignorer (celle qui descend). Le dessus des autres charges posées sert aussi d'appui :
  // une charge ne traverse pas une autre charge, elle se pose dessus.
  // half : demi-dimensions (x, z) de la charge qui descend ; sinon r sert de rayon.
  supportY(x, z, r = 0.4, self = null, half = null) {
    const hx = half ? half[0] : r, hz = half ? half[1] : r;
    let y = 0;
    for (const zn of this.zones) if (Math.abs(x - zn.x) < zn.w / 2 && Math.abs(z - zn.z) < zn.d / 2) y = Math.max(y, zn.restY);
    for (const o of this.obstacles) if (x + hx > o.minX && x - hx < o.maxX && z + hz > o.minZ && z - hz < o.maxZ) y = Math.max(y, o.h);
    for (const l of this.loads) {
      if (l === self || l.lifted || (l.dropped && !l.landed)) continue;
      if (Math.abs(x - l.x) < hx + l.size[0] / 2 && Math.abs(z - l.z) < hz + l.size[2] / 2) y = Math.max(y, l.g.position.y + l.h);
    }
    return y;
  }
}
