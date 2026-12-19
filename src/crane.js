// Modèle 3D du pont roulant bipoutre (5 t) et de son chemin de roulement.
// Axes : x = déplacement du pont (Nord = +x), z = déplacement du chariot (Est = +z), y = hauteur.
// Chaque pièce nommée (PARTS de data.js) est enregistrée dans this.parts[id] : liste de maillages,
// pour la mise en évidence dans la vue 3D des pièces.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
// Logos intégrés au paquet (data URL), comme dans le chariot élévateur
import logoPavillon from './decal-pavillon-fonce.webp';
import logoSae from './decal-sae.webp';
import logoCss from './decal-css.webp';

export const RAIL_Y = 8.0;          // dessus des rails du chemin de roulement
export const SPAN = 9;              // demi-portée : les rails sont à z = ±9
export const RUNWAY = 21;           // demi-longueur du chemin de roulement : x = ±21
export const PIVOT_Y = 9.65;        // sortie du câble sous le tambour
export const HOOK_TO_BLOCK = 0.55;  // du fond du crochet au centre du bloc-crochet
export const HOOK_MAX = 7.45;       // la fin de course haute arrête le crochet ici
export const HOOK_CRASH = 8.0;      // sans fin de course : le bloc-crochet touche le tambour
export const TROLLEY_LIM = 7.6;     // course du chariot : z = ±7,6
export const BRIDGE_LIM = 19.2;     // course du pont : x = ±19,2

const C = { yellow: 0xf2b705, steel: 0x8d949b, dark: 0x2b3036, black: 0x16181b, red: 0xc62828, blue: 0x1f5fbf, orange: 0xff7a1a, white: 0xf4f4f0, rail: 0x5b6168 };

export function textTexture(lines, { w = 512, h = 256, bg = '#fbfaf7', fg = '#16181b', border = '#16181b', font = 'Barlow Condensed, Arial Narrow, sans-serif', sizes = null } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  if (border) { g.strokeStyle = border; g.lineWidth = Math.max(6, w / 60); g.strokeRect(g.lineWidth / 2, g.lineWidth / 2, w - g.lineWidth, h - g.lineWidth); }
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  const n = lines.length;
  lines.forEach((t, i) => {
    const s = sizes ? sizes[i] : h / (n + 0.8);
    g.font = `700 ${s}px ${font}`;
    g.fillText(t, w / 2, (h / (n + 1)) * (i + 1) + (n === 1 ? 0 : 0));
  });
  const tex = new THREE.CanvasTexture(c);
  tex.userData.lines = lines;   // texte affiché (tests d'orientation)
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export class Crane {
  constructor(scene) {
    this.scene = scene;
    this.parts = {};
    this.root = new THREE.Group();
    scene.add(this.root);
    this.buildRunway();
    this.buildBridge();
    this.buildTrolley();
    this.buildHook();
    this.buildPendant();
    this.buildRig();
    this.ropes = [];
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1, 6), this.mat(C.steel, 'cable', { metalness: 0.8, roughness: 0.35 }));
      m.castShadow = true;
      this.scene.add(m);
      this.reg('cable', m);
      this.ropes.push(m);
    }
    // point lumineux au sol, sous le crochet
    const spot = this.spot = new THREE.Mesh(new THREE.CircleGeometry(0.32, 32), new THREE.MeshBasicMaterial({ color: 0x2a7bff, transparent: true, opacity: 0.55, depthWrite: false }));
    spot.rotation.x = -Math.PI / 2; spot.position.y = 0.025;
    scene.add(spot);
    this.reg('gyrophare', spot);
    this.state = { x: 0, z: 0, hookY: 5, swingX: 0, swingZ: 0 };
    this.beaconOn = false;
    this.update(this.state, 0);
  }

  mat(color, part, o = {}) {
    return new THREE.MeshStandardMaterial({ color, roughness: o.roughness ?? 0.55, metalness: o.metalness ?? 0.35, map: o.map || null, transparent: !!o.transparent, emissive: o.emissive ?? 0x000000, emissiveIntensity: o.ei ?? 1 });
  }
  reg(id, ...meshes) { (this.parts[id] = this.parts[id] || []).push(...meshes); }
  // boîte à arêtes légèrement adoucies (comme le chariot élévateur : pas trop carré, pas trop rond) ;
  // rayon ≈ 15 % de la plus petite cote, au plus 4 cm ; les pièces très minces restent à angles vifs
  box(w, h, d, color, part, parent, x = 0, y = 0, z = 0, o = {}) {
    const mn = Math.min(w, h, d), r = Math.min(0.04, mn * 0.15);
    const geo = mn >= 0.05 && o.round !== false ? new RoundedBoxGeometry(w, h, d, 2, r) : new THREE.BoxGeometry(w, h, d);
    const m = new THREE.Mesh(geo, this.mat(color, part, o));
    m.position.set(x, y, z); m.castShadow = o.shadow !== false; m.receiveShadow = true;
    parent.add(m); if (part) this.reg(part, m);
    return m;
  }
  cyl(r, len, color, part, parent, x, y, z, axis = 'y', o = {}) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(o.r2 ?? r, r, len, o.seg || 20), this.mat(color, part, o));
    if (axis === 'x') m.rotation.z = Math.PI / 2;
    if (axis === 'z') m.rotation.x = Math.PI / 2;
    m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
    parent.add(m); if (part) this.reg(part, m);
    return m;
  }
  // autocollant plat (logo) : léger décalage de profondeur pour éviter le scintillement sur la surface
  decal(parent, url, w, aspect, x, y, z, ry, part) {
    const tex = new THREE.TextureLoader().load(url);
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.05, roughness: 0.5, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2 });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * aspect), mat);
    m.position.set(x, y, z); m.rotation.y = ry; parent.add(m);
    if (part) this.reg(part, m);
    return m;
  }
  label(parent, tex, w, h, x, y, z, ry = 0, part = null) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, metalness: 0 }));
    m.position.set(x, y, z); m.rotation.y = ry; parent.add(m);
    if (part) this.reg(part, m);
    return m;
  }

  // Chemin de roulement : poutres sur consoles de colonnes, rails, barres collectrices, arrêts
  buildRunway() {
    const g = this.runway = new THREE.Group();
    this.root.add(g);
    for (const s of [-1, 1]) {
      this.box(2 * RUNWAY + 1.2, 0.55, 0.36, C.dark, 'chemin', g, 0, RAIL_Y - 0.43, s * SPAN);
      this.box(2 * RUNWAY + 1.2, 0.12, 0.08, C.rail, 'chemin', g, 0, RAIL_Y - 0.08, s * SPAN, { metalness: 0.8, roughness: 0.3 });
      // arrêts de fin de voie
      for (const e of [-1, 1]) this.box(0.25, 0.4, 0.4, C.red, 'butoirs', g, e * (RUNWAY + 0.3), RAIL_Y + 0.1, s * SPAN);
    }
    // barres collectrices (côté ouest), sous tension
    for (let k = 0; k < 3; k++) this.box(2 * RUNWAY, 0.03, 0.03, k === 0 ? 0xd9a400 : C.red, 'collecteur', g, 0, RAIL_Y - 0.85 - k * 0.09, -SPAN - 0.32, { shadow: false });
    for (let x = -RUNWAY; x <= RUNWAY; x += 3) this.box(0.04, 0.3, 0.3, C.dark, 'collecteur', g, x, RAIL_Y - 0.9, -SPAN - 0.2, { shadow: false });
  }

  buildBridge() {
    const b = this.bridge = new THREE.Group();
    this.root.add(b);
    // 2 poutres-caissons
    for (const s of [-1, 1]) {
      this.box(0.36, 1.0, 2 * SPAN + 0.4, C.yellow, 'poutre', b, s * 0.56, RAIL_Y + 0.8, 0);
      this.box(0.08, 0.08, 2 * SPAN - 0.2, C.rail, 'poutre', b, s * 0.56, RAIL_Y + 1.34, 0, { metalness: 0.8 });
    }
    // sommiers, galets et butoirs
    for (const s of [-1, 1]) {
      this.box(3.2, 0.5, 0.42, C.yellow, 'sommier', b, 0, RAIL_Y + 0.38, s * SPAN);
      this.box(3.2, 0.08, 0.5, C.dark, 'sommier', b, 0, RAIL_Y + 0.66, s * SPAN);
      for (const e of [-1, 1]) {
        this.cyl(0.2, 0.48, C.dark, 'galets', b, e * 1.2, RAIL_Y + 0.2, s * SPAN, 'z', { metalness: 0.7 });   // dépasse des 2 faces du sommier : visible
        this.cyl(0.11, 0.3, C.black, 'butoirs', b, e * 1.75, RAIL_Y + 0.38, s * SPAN, 'x', { roughness: 0.9, metalness: 0 });
      }
      // moteur de translation
      this.cyl(0.13, 0.35, 0x3d6fb5, 'galets', b, 0.9, RAIL_Y + 0.4, s * (SPAN - 0.42), 'z');
    }
    // plaque de charge nominale (2 faces) et marques de direction
    const plate = textTexture(['CHARGE NOMINALE', '5 t'], { w: 512, h: 300, sizes: [44, 150] });
    for (const s of [-1, 1]) {
      this.label(b, plate, 1.5, 0.88, s * 0.745, RAIL_Y + 0.8, 0, s > 0 ? Math.PI / 2 : -Math.PI / 2, 'plaque');
    }
    // marques : texte plus large que haut (lettre + flèche) pour que rien ne soit coupé au bord
    const mk = (t, w = 384) => textTexture([t], { w, h: 256, bg: '#16181b', fg: '#f2b705', border: '#f2b705', sizes: [150] });
    // face +x : vue de l'extérieur (du nord), l'est est à gauche ; face -x : vue du sud, l'est est à droite
    const T = { Er: mk('E →'), El: mk('← E'), Or: mk('O →'), Ol: mk('← O') };
    // logos sur chaque face extérieure de la poutre (comme une plaque de marque) :
    // Pavillon de l'Avenir en haut, Centre de services scolaire juste en dessous, même centre
    // (espace entre les deux ≈ 4,5 % de la largeur du Pavillon ; même centre)
    this.logoFaces = [];
    for (const s of [-1, 1]) {
      const ry = s * Math.PI / 2, z = 3.4;   // côté est : loin du feston quand le chariot est au centre
      const pav = this.decal(b, logoPavillon, 1.36, 355 / 900, s * 0.742, RAIL_Y + 0.983, z, ry, 'poutre');
      const css = this.decal(b, logoCss, 0.78, 344 / 871, s * 0.742, RAIL_Y + 0.499, z, ry, 'poutre');
      this.logoFaces.push({ side: s, meshes: [pav, css] });
    }
    this.label(b, T.El, 1.2, 0.8, 0.745, RAIL_Y + 0.8, 6.5, Math.PI / 2, 'marques');
    this.label(b, T.Or, 1.2, 0.8, 0.745, RAIL_Y + 0.8, -6.5, Math.PI / 2, 'marques');
    this.label(b, T.Er, 1.2, 0.8, -0.745, RAIL_Y + 0.8, 6.5, -Math.PI / 2, 'marques');
    this.label(b, T.Ol, 1.2, 0.8, -0.745, RAIL_Y + 0.8, -6.5, -Math.PI / 2, 'marques');
    // N et S aux extrémités des sommiers, posés sur la plaque du dessus (le butoir cacherait une lettre plus basse)
    const N = mk('N', 256), S = mk('S', 256);
    for (const s of [-1, 1]) {
      this.label(b, N, 0.42, 0.42, 1.56, RAIL_Y + 0.92, s * SPAN, Math.PI / 2, 'marques');
      this.label(b, S, 0.42, 0.42, -1.56, RAIL_Y + 0.92, s * SPAN, -Math.PI / 2, 'marques');
    }
    // klaxon (sur le sommier est)
    this.cyl(0.07, 0.2, C.red, 'klaxon', b, -0.9, RAIL_Y + 0.75, SPAN - 0.2, 'x', { r2: 0.13 });
    // feston : chariots porte-câbles et boucles de câble plat, le long de la poutre sud (x < 0)
    this.festoon = [];
    for (let i = 0; i < 7; i++) {
      const fg = new THREE.Group();
      this.box(0.12, 0.08, 0.14, C.dark, 'feston', fg, 0, 0, 0);
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.025, 6, 20, Math.PI), this.mat(C.black, 'feston', { roughness: 0.9, metalness: 0 }));
      loop.rotation.z = Math.PI; loop.rotation.y = Math.PI / 2; loop.position.set(0, -0.02, 0.3);
      fg.add(loop); this.reg('feston', loop);
      fg.position.set(-0.85, RAIL_Y + 1.25, 0);
      b.add(fg); this.festoon.push(fg);
    }
    this.box(0.03, 0.03, 2 * SPAN, C.dark, 'feston', b, -0.85, RAIL_Y + 1.31, 0);
  }

  buildTrolley() {
    const t = this.trolley = new THREE.Group();
    this.bridge.add(t);
    const y0 = RAIL_Y + 1.38;
    this.box(1.7, 0.16, 1.5, C.yellow, 'chariot', t, 0, y0 + 0.1, 0);
    // tôle de protection sur les 2 côtés du chariot (descend à côté de la poutre) ; logo du SAE dessus
    for (const sx of [-1, 1]) {
      this.box(0.04, 0.36, 1.2, C.yellow, 'chariot', t, sx * 0.87, y0 + 0.0, 0);
      this.decal(t, logoSae, 1.05, 201 / 1024, sx * 0.892, y0 + 0.0, 0, sx * Math.PI / 2, 'chariot');
    }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) this.cyl(0.11, 0.08, C.dark, 'chariot', t, sx * 0.56, y0 + 0.04, sz * 0.55, 'x');
    // palan : tambour, moteur, réducteur, frein
    this.drum = this.cyl(0.25, 0.95, 0x9aa1a8, 'tambour', t, 0, y0 + 0.5, 0, 'z', { metalness: 0.75, roughness: 0.3 });
    for (let k = -4; k <= 4; k++) this.cyl(0.255, 0.012, 0x5c6269, 'tambour', t, 0, y0 + 0.5, k * 0.1, 'z', { metalness: 0.7 });
    this.cyl(0.21, 0.55, 0x3d6fb5, 'palan', t, 0, y0 + 0.5, 0.82, 'z');
    this.box(0.5, 0.5, 0.25, C.dark, 'palan', t, 0, y0 + 0.45, -0.68);
    this.cyl(0.16, 0.12, 0x6b2f2f, 'palan', t, 0, y0 + 0.5, 1.13, 'z');
    for (const sz of [-1, 1]) this.box(0.6, 0.55, 0.06, C.yellow, 'palan', t, 0, y0 + 0.43, sz * 0.5);
    // fin de course haute : boîtier rouge et levier à contrepoids
    this.box(0.16, 0.16, 0.12, C.red, 'fdc', t, 0.42, y0 + 0.28, -0.3);
    this.fdcArm = this.box(0.03, 0.03, 0.4, C.dark, 'fdc', t, 0.42, y0 + 0.17, -0.1);
    this.box(0.08, 0.08, 0.08, C.dark, 'fdc', t, 0.42, y0 + 0.08, 0.1);
    // gyrophare
    this.beacon = this.cyl(0.08, 0.14, C.orange, 'gyrophare', t, -0.6, y0 + 0.28, 0.55, 'y', { emissive: 0x000000, transparent: true });
    this.beaconLight = new THREE.PointLight(0xff8a2a, 0, 6);
    this.beaconLight.position.set(-0.6, y0 + 0.45, 0.55);
    t.add(this.beaconLight);
    this.pivotY = PIVOT_Y;
  }

  buildHook() {
    const h = this.hookBlock = new THREE.Group();
    this.scene.add(h);
    this.box(0.5, 0.42, 0.26, C.yellow, 'bloc', h, 0, HOOK_TO_BLOCK, 0);
    for (const sx of [-0.12, 0.12]) this.cyl(0.17, 0.05, 0x9aa1a8, 'bloc', h, sx, HOOK_TO_BLOCK + 0.08, 0, 'x', { metalness: 0.7 });
    this.box(0.3, 0.05, 0.14, C.dark, 'bloc', h, 0, HOOK_TO_BLOCK - 0.24, 0);
    // crochet : tige et arc
    this.cyl(0.035, 0.22, C.dark, 'crochet', h, 0, 0.2, 0, 'y', { metalness: 0.6 });
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.04, 10, 24, Math.PI * 1.45), this.mat(C.dark, 'crochet', { metalness: 0.6, roughness: 0.35 }));
    arc.position.set(0.0, 0.1, 0); arc.rotation.z = Math.PI * 0.78; arc.castShadow = true;
    h.add(arc); this.reg('crochet', arc);
    this.latch = this.box(0.018, 0.16, 0.05, C.yellow, 'linguet', h, 0.075, 0.13, 0);
    this.latch.rotation.z = -0.55;
  }

  // Boîte de commande suspendue au chariot, du côté nord du pont (x > 0). Les boutons regardent vers le sud :
  // le pontier, au sud de la charge, tient la boîte devant lui, face au nord.
  buildPendant() {
    const p = this.pendant = new THREE.Group();
    this.trolley.add(p);
    const top = RAIL_Y + 1.3, bot = 1.35;
    this.pendantCable = this.cyl(0.012, top - bot, C.black, 'boite', p, 0, (top + bot) / 2, 0, 'y', { roughness: 0.9, metalness: 0 });
    this.pendantBox = this.box(0.16, 0.42, 0.1, C.yellow, 'boite', p, 0, bot - 0.2, 0);
    this.cyl(0.04, 0.04, C.red, 'urgence', p, 0, bot - 0.06, 0.06, 'z', { r2: 0.045 });
    // boutons (local +x = est = droite du pontier), dans l'ordre de la boîte à l'écran :
    // monter / descendre, N / S, O / E, marche / klaxon. Les lettres se lisent du sud.
    const BT = [['▲', '▼'], ['N', 'S'], ['O', 'E'], ['MARCHE', 'KLAXON']];
    const BID = [['up', 'down'], ['n', 's'], ['o', 'e'], ['on', 'horn']];
    this.pendantButtons = {};
    BT.forEach((row, k) => row.forEach((t, c) => {
      const sx = c ? 1 : -1;
      const tex = textTexture([t], { w: 128, h: 128, bg: k === 3 && !c ? '#1f7a45' : '#16181b', fg: '#f2f2f2', border: null, sizes: [k === 3 ? 27 : 96] });
      const mats = Array.from({ length: 6 }, (_, f) => new THREE.MeshStandardMaterial(f === 4 ? { map: tex, roughness: 0.6 } : { color: C.black, roughness: 0.6 }));
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, 0.02), mats);
      m.position.set(sx * 0.035, bot - 0.15 - k * 0.065, 0.055);
      p.add(m); this.reg('boite', m);
      this.pendantButtons[BID[k][c]] = m;
    }));
    p.position.set(1.0, 0, 0.75);
    p.rotation.y = -Math.PI / 2;   // face avant (boutons, local +z) vers le sud (-x)
  }

  // Accessoires de levage (vue des pièces seulement) : sous le crochet, une élingue en chaîne à 2 brins, des
  // manilles, un palonnier, 2 élingues en sangle autour d'une caisse et un câble guide jusqu'au plancher.
  // Repère : origine = fond du crochet ; le palonnier est orienté est-ouest (z), vu de face par le pontier au sud.
  // floor : hauteur du plancher dans ce repère (le crochet est à -floor du plancher).
  buildRig(floor = -2.65) {
    const g = this.rig = new THREE.Group();
    g.visible = false;
    this.scene.add(g);
    const chainM = this.mat(0x7c838a, 'chaine', { metalness: 0.75, roughness: 0.35 });
    const link = new THREE.TorusGeometry(0.032, 0.009, 6, 12);
    const add = (geo, mat, part, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; g.add(m); this.reg(part, m); return m; };
    // anneau de tête dans le crochet (plan est-ouest, perpendiculaire au crochet)
    const ring = add(new THREE.TorusGeometry(0.085, 0.018, 8, 20), chainM, 'chaine', 0, 0.02, 0);
    ring.rotation.y = Math.PI / 2;
    // 2 brins de chaîne : de l'anneau aux manilles du haut du palonnier
    const yB = -0.95, lugZ = 0.6;
    for (const sz of [-1, 1]) {
      const a = new THREE.Vector3(0, -0.06, sz * 0.03), bq = new THREE.Vector3(0, yB + 0.22, sz * lugZ);
      const d = bq.clone().sub(a), n = Math.round(d.length() / 0.055);
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
      for (let k = 0; k <= n; k++) {
        const m = add(link, chainM, 'chaine', 0, 0, 0);
        m.position.copy(a).addScaledVector(d, k / n);
        m.quaternion.copy(q).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, k % 2 ? Math.PI / 2 : 0, Math.PI / 2)));
        m.scale.set(1.35, 0.8, 1);
      }
    }
    // palonnier : poutre de levage orange, oreilles en haut et en bas
    const beamM = this.mat(0xd9531e, 'palonnier', { metalness: 0.3 });
    add(new RoundedBoxGeometry(0.12, 0.16, 1.7, 2, 0.018), beamM, 'palonnier', 0, yB, 0);
    for (const sz of [-1, 1]) {
      add(new THREE.BoxGeometry(0.03, 0.12, 0.12), beamM, 'palonnier', 0, yB + 0.13, sz * lugZ);
      add(new THREE.BoxGeometry(0.03, 0.12, 0.12), beamM, 'palonnier', 0, yB - 0.13, sz * 0.75);
    }
    // manilles : arc en U et axe vissé (2 en haut, 2 en bas du palonnier)
    const shM = this.mat(0xb8bec4, 'manille', { metalness: 0.7, roughness: 0.3 });
    const bow = new THREE.TorusGeometry(0.045, 0.012, 8, 16, Math.PI);
    const pin = new THREE.CylinderGeometry(0.012, 0.012, 0.11, 10);
    for (const [y, z, up] of [[yB + 0.19, -lugZ, 1], [yB + 0.19, lugZ, 1], [yB - 0.19, -0.75, -1], [yB - 0.19, 0.75, -1]]) {
      const u = add(bow, shM, 'manille', 0, y, z);
      u.rotation.y = Math.PI / 2; if (up < 0) u.rotation.z = Math.PI;
      const pn = add(pin, shM, 'manille', 0, y - up * 0.005, z);
      pn.rotation.z = Math.PI / 2;
    }
    // caisse (la charge) et 2 élingues en sangle vertes (2 t) en panier sous la caisse
    const cw = 0.9, ch = 0.7, yTop = yB - 0.75, yC = yTop - ch / 2;
    const crate = new THREE.Mesh(new RoundedBoxGeometry(cw, ch, 1.8, 2, 0.03), new THREE.MeshStandardMaterial({ color: 0xc9a16a, roughness: 0.85 }));
    crate.position.set(0, yC, 0); crate.castShadow = true; g.add(crate);
    const slM = this.mat(0x2e8b3a, 'elingue', { roughness: 0.9, metalness: 0 });
    for (const sz of [-1, 1]) {
      const z = sz * 0.75, top = new THREE.Vector3(0, yB - 0.24, z);
      for (const sx of [-1, 1]) {
        const e = new THREE.Vector3(sx * (cw / 2 + 0.008), yTop, z), d = e.clone().sub(top);
        const m = add(new THREE.BoxGeometry(0.014, d.length(), 0.07), slM, 'elingue', 0, 0, 0);
        m.position.copy(top).addScaledVector(d, 0.5);
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
        add(new THREE.BoxGeometry(0.014, ch, 0.07), slM, 'elingue', sx * (cw / 2 + 0.008), yC, z);
      }
      add(new THREE.BoxGeometry(cw + 0.03, 0.014, 0.07), slM, 'elingue', 0, yTop - ch - 0.008, z);
      add(new THREE.BoxGeometry(0.004, 0.07, 0.05), this.mat(0xf4f4f0, 'elingue'), 'elingue', -cw / 2 - 0.018, yTop - 0.18, z);   // étiquette
    }
    // câble guide : attaché au coin sud-ouest de la caisse, il descend jusqu'au plancher, vers l'élingueur
    const pts = [new THREE.Vector3(-cw / 2, yC - 0.1, -0.9), new THREE.Vector3(-0.8, yC - 0.25, -1.2), new THREE.Vector3(-1.3, floor + 0.15, -1.5), new THREE.Vector3(-1.9, floor + 0.02, -1.7)];
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.02, 6), this.mat(0xf07a1a, 'guide', { roughness: 0.8, metalness: 0 }), 'guide', 0, 0, 0);
    // anneau du câble guide sur la caisse
    add(new THREE.TorusGeometry(0.03, 0.007, 6, 12), this.mat(0xf07a1a, 'guide', { roughness: 0.8, metalness: 0 }), 'guide', -cw / 2 - 0.01, yC - 0.1, -0.88).rotation.y = Math.PI / 2;
  }

  // Sectionneur principal sur une colonne (appelé par l'application). ry : orientation de la face avant
  // (étiquette et levier) ; -π/2 = face vers le sud, visible du pontier qui regarde vers le nord.
  addDisconnect(parent, x, z, ry = 0) {
    const g = new THREE.Group();
    this.box(0.5, 0.7, 0.22, 0x9aa0a6, 'sectionneur', g, 0, 0, 0);
    const lever = this.box(0.06, 0.32, 0.06, C.red, 'sectionneur', g, 0.29, 0.05, 0);
    lever.rotation.z = 0.3;
    this.box(0.3, 0.16, 0.01, 0xfbfaf7, 'sectionneur', g, 0, 0.18, 0.115, { map: textTexture(['SECTIONNEUR', 'PONT ROULANT'], { w: 256, h: 128, sizes: [36, 30] }) });
    g.position.set(x, 1.5, z); g.rotation.y = ry;
    parent.add(g);
  }

  // Second pont roulant sur le même chemin de roulement (film « entretien » de la Prévention, rapport ED004089 de la
  // CNESST) : copie du pont (géométries et matériaux partagés), sans boîte pendante ni lumière, avec son bloc-crochet
  // en haut et une passerelle de service le long de la poutre nord (plancher à 0,4 m sous le dessus des poutres,
  // garde-corps). Repère du groupe : celui du pont principal (x = 0 au centre du pont). Le groupe n'est pas ajouté
  // à la scène : l'appelant le place (x) et le retire. Rien n'est enregistré dans this.parts.
  secondBridge({ trolleyZ = 0, hookY = 7 } = {}) {
    const g = new THREE.Group();
    g.name = 'pont-2';
    const pv = this.pendant.visible, bx = this.bridge.position.x, tz = this.trolley.position.z;
    this.pendant.visible = false; this.bridge.position.x = 0; this.trolley.position.z = 0;
    const b = this.bridge.clone(true);
    this.pendant.visible = pv; this.bridge.position.x = bx; this.trolley.position.z = tz;
    const lights = [];
    b.traverse((o) => { if (o.isLight) lights.push(o); if (o.isMesh && o.material === this.beacon.material) o.material = this.mat(C.orange, null); });
    lights.forEach((l) => l.parent.remove(l));
    const t = b.children[this.bridge.children.indexOf(this.trolley)] || null;   // chariot (copie)
    if (t) t.position.z = trolleyZ;
    g.add(b);
    g.userData.trolley = t;
    // bloc-crochet en haut, sous le chariot, et ses 4 brins de câble
    const h = this.hookBlock.clone(true);
    h.position.set(0, hookY, trolleyZ); h.rotation.set(0, 0, 0);
    g.add(h);
    const top = hookY + HOOK_TO_BLOCK + 0.2;
    for (const ox of [-0.15, -0.09, 0.09, 0.15]) {
      const r = this.ropes[0].clone();
      r.position.set(ox, (PIVOT_Y + top) / 2, trolleyZ); r.quaternion.identity(); r.scale.set(1, PIVOT_Y - top, 1);
      g.add(r);
    }
    // passerelle de service (côté nord) : plancher en caillebotis, plinthe et garde-corps
    const deckY = RAIL_Y + 0.9, x0 = 0.76, w = 0.8, len = 2 * SPAN - 0.8;
    g.userData.deckY = deckY + 0.03;
    this.box(w, 0.05, len, 0x6b7178, null, g, x0 + w / 2, deckY, 0, { metalness: 0.6 });
    this.box(0.02, 0.15, len, C.yellow, null, g, x0 + w - 0.01, deckY + 0.09, 0);
    for (let z = -len / 2; z <= len / 2 + 0.01; z += len / 10) this.box(0.05, 1.0, 0.05, C.yellow, null, g, x0 + w - 0.03, deckY + 0.5, z);
    for (const y of [0.5, 1.0]) this.box(0.05, 0.05, len, C.yellow, null, g, x0 + w - 0.03, deckY + y, 0);
    for (let z = -len / 2 + 1; z < len / 2; z += 2.2) this.box(0.42, 0.06, 0.06, C.dark, null, g, x0 - 0.05 + 0.21, deckY - 0.06, z);   // consoles
    // dessus du chariot (le point le plus haut du pont) : la poutre du toit du film passe 9 cm au-dessus
    g.updateMatrixWorld(true);
    g.userData.trolleyTop = t ? new THREE.Box3().setFromObject(t).max.y : RAIL_Y + 2.15;
    return g;
  }

  // État : x (pont), z (chariot), hookY (fond du crochet), swingX / swingZ (angles du câble, rad),
  // ropeLen calculé ici. t : temps (gyrophare).
  update(st, t) {
    this.state = st;
    this.bridge.position.x = st.x;
    this.trolley.position.z = st.z;
    const L = Math.max(0.3, PIVOT_Y - (st.hookY + HOOK_TO_BLOCK + 0.2));
    const px = st.x + Math.sin(st.swingX) * L, pz = st.z + Math.sin(st.swingZ) * L;
    const blockTop = PIVOT_Y - Math.cos(st.swingX) * Math.cos(st.swingZ) * L;
    const hy = blockTop - HOOK_TO_BLOCK - 0.2;
    this.hookPos = new THREE.Vector3(px, hy, pz);
    this.hookBlock.position.copy(this.hookPos);
    this.hookBlock.rotation.set(-st.swingZ, 0, st.swingX);
    this.hookBlock.rotation.z = st.swingX; this.hookBlock.rotation.x = -st.swingZ;
    if (this.rig.visible) { this.rig.position.copy(this.hookPos); this.rig.rotation.copy(this.hookBlock.rotation); }
    // 4 brins de câble : du tambour aux poulies du bloc-crochet
    const offs = [-0.15, -0.09, 0.09, 0.15];
    this.ropes.forEach((r, i) => {
      const a = new THREE.Vector3(st.x + offs[i], PIVOT_Y, st.z);
      const bq = new THREE.Vector3(px + offs[i] * 0.8, blockTop + 0.02, pz);
      const d = bq.clone().sub(a), len = d.length();
      r.position.copy(a).addScaledVector(d, 0.5);
      r.scale.set(1, len, 1);
      r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    });
    // feston : les chariots porte-câbles se répartissent entre l'extrémité ouest et le chariot
    const z0 = -SPAN + 0.2, z1 = st.z - 0.9;
    this.festoon.forEach((f, i) => { f.position.z = z0 + (z1 - z0) * (i / (this.festoon.length - 1)); });
    // point lumineux : sous la charge
    this.spot.position.x = px; this.spot.position.z = pz;
    // gyrophare : clignote quand un mouvement est en cours
    const on = this.beaconOn && (Math.floor(t * 3) % 2 === 0);
    this.beacon.material.emissive.setHex(on ? 0xff6a00 : 0x000000);
    this.beaconLight.intensity = on ? 3 : 0;
    this.drum.rotation.y = -st.hookY * 2.2;
  }

  // Vue 3D des pièces : met en évidence une pièce (teinte lumineuse), les autres reprennent leur aspect
  highlight(id) {
    for (const [pid, list] of Object.entries(this.parts)) for (const m of list) {
      const on = id && (pid === id || (id === 'pont' && ['poutre', 'sommier'].includes(pid)));
      for (const mt of [].concat(m.material || [])) {
        if (!mt.emissive) continue;
        if (mt.userData.base === undefined) mt.userData.base = mt.emissive.getHex();
        mt.emissive.setHex(on ? 0x2a6cff : mt.userData.base);
        mt.emissiveIntensity = on ? 0.55 : 1;
      }
    }
  }

  // centre approximatif d'une pièce (pour placer la caméra)
  partCenter(id) {
    const list = this.parts[id];
    if (!list || !list.length) return new THREE.Vector3(0, 6, 0);
    const box = new THREE.Box3();
    list.forEach((m) => box.expandByObject(m));
    return box.getCenter(new THREE.Vector3());
  }
  partSize(id) {
    const list = this.parts[id];
    if (!list || !list.length) return 6;
    const box = new THREE.Box3();
    list.forEach((m) => box.expandByObject(m));
    return box.getSize(new THREE.Vector3()).length();
  }
}
