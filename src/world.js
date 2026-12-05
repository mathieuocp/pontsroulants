// L'atelier : travée de 42 m × 18 m, colonnes, murs, plancher marqué, postes de travail, obstacles,
// travailleurs et charges à lever. Les objets de chaque exercice sont ajoutés puis retirés (clear()).
import * as THREE from 'three';
import { RAIL_Y, SPAN, RUNWAY, textTexture } from './crane.js';

const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: o.r ?? 0.8, metalness: o.m ?? 0.05, map: o.map || null });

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

// Travailleur : bottes, pantalon, veste haute visibilité, casque
export class Worker {
  constructor(scene, x, z, { ry = 0, helmet = 0xf2b705, label = '' } = {}) {
    const g = this.g = new THREE.Group();
    const m = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 });
    const add = (geo, mat, x2, y2, z2) => { const o = new THREE.Mesh(geo, mat); o.position.set(x2, y2, z2); o.castShadow = true; g.add(o); return o; };
    this.legs = [-0.11, 0.11].map((s) => add(new THREE.BoxGeometry(0.16, 0.85, 0.2), m(0x2d3a4f), s, 0.43, 0));
    add(new THREE.BoxGeometry(0.46, 0.62, 0.28), m(0xff7a1a), 0, 1.17, 0);
    add(new THREE.BoxGeometry(0.47, 0.05, 0.29), m(0xe8e8e0), 0, 1.06, 0);
    add(new THREE.BoxGeometry(0.47, 0.05, 0.29), m(0xe8e8e0), 0, 1.24, 0);
    this.arms = [-0.3, 0.3].map((s) => { const a = add(new THREE.BoxGeometry(0.12, 0.58, 0.14), m(0xff7a1a), s, 1.16, 0); return a; });
    add(new THREE.SphereGeometry(0.13, 16, 12), m(0xe0b48c), 0, 1.62, 0);
    const h = add(new THREE.SphereGeometry(0.155, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), m(helmet), 0, 1.66, 0);
    h.scale.set(1, 0.8, 1.1);
    g.position.set(x, 0, z); g.rotation.y = ry;
    scene.add(g);
    this.scene = scene;
    this.fallen = 0;
    this.walkT = 0;
    this.path = null;
    this.label = label;
    this.r = 0.35;
  }
  get x() { return this.g.position.x; }
  get z() { return this.g.position.z; }
  // marche vers un point (démonstrations)
  walkTo(x, z, speed = 1.1) { this.path = { x, z, speed }; }
  fall(dir = 1) { if (!this.fallen) this.fallen = 0.0001; this.fallDir = dir; }
  update(dt) {
    if (this.path && !this.fallen) {
      const dx = this.path.x - this.x, dz = this.path.z - this.z, d = Math.hypot(dx, dz);
      if (d < 0.05) { this.path = null; this.legs.forEach((l) => { l.rotation.x = 0; }); }
      else {
        const s = Math.min(d, this.path.speed * dt);
        this.g.position.x += dx / d * s; this.g.position.z += dz / d * s;
        this.g.rotation.y = Math.atan2(dx, dz);
        this.walkT += dt * 7;
        this.legs[0].rotation.x = Math.sin(this.walkT) * 0.45; this.legs[1].rotation.x = -Math.sin(this.walkT) * 0.45;
      }
    }
    if (this.fallen && this.fallen < 1) {
      this.fallen = Math.min(1, this.fallen + dt * 1.6);
      this.g.rotation.x = this.fallDir * this.fallen * Math.PI / 2 * 0.97;
      this.g.position.y = 0.12 * this.fallen;
    }
  }
  reset() { this.fallen = 0; this.g.rotation.x = 0; this.g.position.y = 0; }
  dispose() { this.scene.remove(this.g); }
}

// Charge à lever. size = [x, y, z] (m) ; mass (kg) ; kind : caisse, bloc, poutre, rouleau, moule.
// attach : points d'élingage (repère de la charge) ; sling : hauteur du crochet au-dessus du dessus de la charge.
export class Load {
  constructor(scene, { kind = 'caisse', size = [1.2, 1, 1.2], mass = 800, x = 0, z = 0, y = 0, label = '', sling = 1.6, slingColor = 0x1f5fbf, tag = false, accessory = 0 } = {}) {
    this.scene = scene; this.kind = kind; this.size = size; this.mass = mass; this.accessory = accessory;
    this.sling = sling; this.tag = tag; this.label = label;
    const g = this.g = new THREE.Group();
    let mesh;
    if (kind === 'rouleau') {
      mesh = new THREE.Mesh(new THREE.CylinderGeometry(size[1] / 2, size[1] / 2, size[2], 32), std(0x8a9098, { m: 0.8, r: 0.35 }));
      mesh.rotation.x = Math.PI / 2;
      mesh.position.y = size[1] / 2;
    } else {
      const color = { caisse: 0xc9a16a, bloc: 0x6f757c, poutre: 0x3c6aa8, moule: 0x58606a, lourde: 0x4a4f55 }[kind] || 0xc9a16a;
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
      // faces sud et nord : l'opérateur, au sud, regarde vers le nord ; l'étiquette se lit de face
      if (size[2] >= 0.8) for (const sx of [-1, 1]) {
        const p3 = pl.clone(); p3.rotation.y = sx * Math.PI / 2; p3.position.set(sx * (size[0] / 2 + 0.012), pl.position.y, 0); g.add(p3);
      }
    }
    // élingues : 2 ou 4 brins, recalculés à chaque image
    const n = size[0] > 2.5 ? 2 : 4;
    this.attach = n === 2 ? [[-size[0] * 0.3, 0], [size[0] * 0.3, 0]]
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
      const a = new THREE.Vector3(hook.x, hook.y + 0.06, hook.z);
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
    this.build();
  }

  build() {
    const s = this.scene;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(2 * RUNWAY + 8, 2 * SPAN + 6), std(0xffffff, { map: floorTexture(), r: 0.92 }));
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
    // la lettre se lit dans le bon sens pour l'opérateur, au sud, qui regarde vers le nord (et en vue de dessus)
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
    const wallM = std(0xd8dde2, { r: 0.9 }), blockM = std(0x9aa3ab, { r: 0.95 });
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
    this.dyn = []; this.obstacles = []; this.workers = []; this.loads = []; this.zones = [];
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
    // texte au sol, du côté sud de la zone : il se lit depuis le poste de l'opérateur (au sud, face au nord)
    const tw = Math.max(d, 2.2);
    const t = new THREE.Mesh(new THREE.PlaneGeometry(tw, tw * 96 / 512), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    t.rotation.x = -Math.PI / 2; t.rotation.z = -Math.PI / 2; t.position.set(-(w / 2 + 0.3), 0.016, 0); g.add(t);
    g.position.set(x, 0, z); this.scene.add(g); this.dyn.push(g);
    const zn = { x, z, w, d, restY, label, mesh: g };
    this.zones.push(zn);
    return zn;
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
    return { x, z, mesh: g, ring };
  }
  // balises de la zone de levage (cônes et chaîne)
  barrier(points) {
    const g = new THREE.Group();
    const cone = std(0xff6d00, { r: 0.6 });
    for (const [x, z] of points) {
      const c = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.6, 16), cone);
      c.position.set(x, 0.3, z); c.castShadow = true; g.add(c);
    }
    for (let i = 0; i < points.length - 1; i++) {
      const [x1, z1] = points[i], [x2, z2] = points[i + 1];
      const len = Math.hypot(x2 - x1, z2 - z1);
      const ch = new THREE.Mesh(new THREE.BoxGeometry(len, 0.03, 0.03), std(0xd21f1f));
      ch.position.set((x1 + x2) / 2, 0.5, (z1 + z2) / 2); ch.rotation.y = -Math.atan2(z2 - z1, x2 - x1); g.add(ch);
    }
    this.scene.add(g); this.dyn.push(g);
  }
  worker(x, z, o) { const w = new Worker(this.scene, x, z, o); this.workers.push(w); return w; }
  load(o) { const l = new Load(this.scene, o); this.loads.push(l); return l; }
  update(dt) { this.workers.forEach((w) => w.update(dt)); }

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
