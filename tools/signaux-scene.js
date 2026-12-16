// Scène des signaux à bras (navigateur) : le personnage commun (src/personnage.js, non modifié) posé dans chaque
// signal, vu de face, fond transparent ; le mouvement est dessiné par-dessus (flèches de couleur).
// Paquet construit et piloté par tools/signaux.js ; les poses viennent d'un fichier de configuration
// (tools/signaux-poses.js) : ce fichier-ci sert tel quel au pont roulant et au camion-grue.
//
// Repère du personnage : origine aux pieds, +y vers le haut, il regarde vers +z (vers le spectateur).
// Bras 0 = bras droit du personnage (côté −x, à GAUCHE de l'image) ; bras 1 = bras gauche (côté +x).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { Personnage, matPerso, DIM } from '../src/personnage.js';

const V = (a) => new THREE.Vector3(...a);
const WRIST = DIM.avantBras - 0.02;   // poignet, le long de l'avant-bras depuis le coude

// ---------------------------------------------------------------- mains (ajoutées au personnage, de l'extérieur)
// Repère de la main : +Y = sens des doigts (du poignet vers le bout), +Z = sortie de la paume, X = Y × Z.
// Pouce : côté +X pour la main droite (bras 0), −X pour la main gauche (bras 1).
const GEO = {};
function geos() {
  if (GEO.palm) return GEO;
  GEO.palm = new RoundedBoxGeometry(0.084, 0.088, 0.036, 3, 0.014);
  GEO.flat = new RoundedBoxGeometry(0.078, 0.082, 0.024, 3, 0.011);
  GEO.curl = new RoundedBoxGeometry(0.08, 0.046, 0.05, 3, 0.02);
  GEO.finger = new THREE.CapsuleGeometry(0.0115, 0.062, 3, 8);
  GEO.thumb = new THREE.CapsuleGeometry(0.0135, 0.045, 3, 8);
  GEO.thumbOut = new THREE.CapsuleGeometry(0.016, 0.06, 3, 8);
  return GEO;
}
// forme : 'plat' (main ouverte), 'poing', 'index' (index tendu), 'pouce' (pouce tendu), 'detendu'
function makeHand(forme, side) {
  const G = geos(), skin = matPerso('peau'), g = new THREE.Group();
  const add = (geo, x, y, z, dir) => {
    const m = new THREE.Mesh(geo, skin);
    m.position.set(x, y, z);
    if (dir) m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), V(dir).normalize());
    m.castShadow = true;
    g.add(m);
    return m;
  };
  const t = side;                                            // côté du pouce (±X)
  add(G.palm, 0, 0.045, 0);
  if (forme === 'plat' || forme === 'detendu') {
    const curl = forme === 'detendu' ? 0.35 : 0;
    const f = add(G.flat, 0, 0.122 - curl * 0.02, -0.002 + curl * 0.012);
    f.rotation.x = curl;
    add(G.thumb, t * 0.05, 0.05, 0.008, [t * 0.75, 0.66, 0.1]);
  } else {
    add(G.curl, 0, 0.098, 0.014);                            // doigts repliés vers la paume
    if (forme === 'index') add(G.finger, t * 0.026, 0.15, 0.004);
    if (forme === 'pouce') add(G.thumbOut, t * 0.07, 0.075, 0.006, [t, 0.12, 0]);
    else add(G.thumb, t * 0.02, 0.075, 0.035, [-t * 0.6, 0.75, 0.2]);   // pouce rabattu sur les doigts
  }
  // bout du geste : bout de l'index, du pouce tendu ou des doigts
  g.userData.tip = forme === 'pouce' ? new THREE.Vector3(t * 0.12, 0.08, 0) : new THREE.Vector3(0, forme === 'index' ? 0.19 : forme === 'poing' ? 0.12 : 0.16, 0);
  return g;
}

// ---------------------------------------------------------------- pose d'un bras
// Bras donné par la direction du bras (up : épaule → coude) et de l'avant-bras (fore : coude → poignet),
// ou par un point à atteindre (reach : poignet). Le coude plie vers l'avant du bras.
export function setArm(p, i, a) {
  const sh = p.arms[i], el = p.elbows[i];
  if (a.reach) {
    // cible du personnage = centre de la main d'origine (au bout de l'avant-bras) ; notre poignet est un peu avant
    p.atteindre(i, V(a.reach));
    return;
  }
  const U = V(a.up).normalize(), F = V(a.fore).normalize();
  const y = U.clone().negate();
  let perp = F.clone().addScaledVector(U, -F.dot(U));
  if (perp.lengthSq() < 1e-6) perp = V(a.twist || [0, 0, 1]).addScaledVector(U, -V(a.twist || [0, 0, 1]).dot(U));
  const z = perp.clone().normalize();
  const x = new THREE.Vector3().crossVectors(y, z);
  sh.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
  el.rotation.set(-Math.atan2(F.clone().addScaledVector(U, -F.dot(U)).length(), F.dot(U)), 0, 0);
}

// Main au bout de l'avant-bras : forme, sens des doigts (doigts) et sortie de la paume (paume), repère du personnage
export function setHand(p, i, a) {
  p.hands[i].visible = false;
  const el = p.elbows[i];
  const h = makeHand(a.main || 'detendu', i === 0 ? 1 : -1);
  h.position.set(0, -WRIST, 0);
  h.scale.setScalar(a.grosseur || 1.35);   // main un peu plus grande que nature : le geste se lit sur une vignette
  el.add(h);
  p.g.updateMatrixWorld(true);
  const qEl = el.getWorldQuaternion(new THREE.Quaternion());
  // valeurs par défaut : doigts dans le prolongement de l'avant-bras, paume vers le corps
  const fore = new THREE.Vector3(0, -1, 0).applyQuaternion(qEl);
  const Y = a.doigts ? V(a.doigts).normalize() : fore;
  let Z = a.paume ? V(a.paume) : new THREE.Vector3(i === 0 ? 1 : -1, 0, 0);
  Z.addScaledVector(Y, -Z.dot(Y)).normalize();
  const X = new THREE.Vector3().crossVectors(Y, Z);
  const qW = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
  h.quaternion.copy(qEl.clone().invert().multiply(qW));
  return h;
}

// ---------------------------------------------------------------- rendu
let R = null;
function setup(W, H) {
  if (R && R.W === W && R.H === H) return R;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(W, H, false);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8478, 1.5));
  const sun = new THREE.DirectionalLight(0xffffff, 2.1);
  sun.position.set(1.6, 4.5, 3.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -2, right: 2, top: 2.5, bottom: -0.5, near: 0.5, far: 12 });
  sun.shadow.radius = 4;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xffffff, 0.7);
  fill.position.set(-3, 2, 2);
  scene.add(fill);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.ShadowMaterial({ opacity: 0.22 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);
  const camera = new THREE.PerspectiveCamera(24, W / H, 0.1, 50);
  R = { W, H, canvas, renderer, scene, camera };
  return R;
}

// opt : { role, casque, gilet, camera: { pos, look }, arms: [a0, a1], tete: [rx, ry] , marks: [...] }
// Renvoie une image (data URL) : le personnage et les marques de mouvement.
export async function renderPose(opt, { W = 1200, H = 800, type = 'image/webp', quality = 0.9 } = {}) {
  const { renderer, scene, camera, canvas } = setup(W, H);
  const p = new Personnage({ role: opt.role || 'signaleur', ...(opt.gilet ? { gilet: opt.gilet } : {}), ...(opt.casque !== undefined ? { casque: opt.casque } : {}) });
  p.repos();
  const hands = [];
  (opt.arms || []).forEach((a, i) => {
    if (!a) { hands[i] = setHand(p, i, { main: 'detendu' }); return; }
    setArm(p, i, a);
    p.g.updateMatrixWorld(true);
    hands[i] = setHand(p, i, a);
  });
  for (let i = 0; i < 2; i++) if (!hands[i]) hands[i] = setHand(p, i, { main: 'detendu' });
  if (opt.tete) p.head.rotation.set(opt.tete[0] || 0, opt.tete[1] || 0, 0);
  scene.add(p.g);
  const cam = opt.camera || {};
  camera.position.set(...(cam.pos || [1.6, 1.55, 6.2]));
  camera.lookAt(...(cam.look || [-0.12, 0.98, 0]));
  if (cam.fov) camera.fov = cam.fov;
  camera.updateProjectionMatrix();
  p.g.updateMatrixWorld(true);
  renderer.render(scene, camera);
  // points d'ancrage des marques : bout des doigts (tip0, tip1), main (main0, main1), épaules (epaule0, epaule1)
  const anchors = {};
  hands.forEach((h, i) => {
    anchors['tip' + i] = h.localToWorld(h.userData.tip.clone());
    anchors['main' + i] = h.localToWorld(new THREE.Vector3(0, 0.06, 0));
    anchors['epaule' + i] = p.arms[i].getWorldPosition(new THREE.Vector3());
  });
  const out = document.createElement('canvas');
  out.width = W; out.height = H;
  const c = out.getContext('2d');
  c.drawImage(canvas, 0, 0);
  const pt = (q) => {
    const v = (typeof q === 'string' ? anchors[q].clone() : Array.isArray(q) && typeof q[0] === 'string' ? anchors[q[0]].clone().add(V(q[1])) : V(q)).project(camera);
    return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H];
  };
  const P3 = (q) => (typeof q === 'string' ? anchors[q].clone() : Array.isArray(q) && typeof q[0] === 'string' ? anchors[q[0]].clone().add(V(q[1])) : V(q));
  for (const m of opt.marks || []) drawMark(c, m, { pt, P3, camera, W, H });
  scene.remove(p.g);
  if (opt.centrer === false) return out.toDataURL(type, quality);
  // centrage horizontal : le personnage et ses flèches (l'ombre, plus pâle, ne compte pas)
  const px = c.getImageData(0, 0, W, H).data;
  let x0 = W, x1 = 0;
  for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x++) if (px[(y * W + x) * 4 + 3] > 90) { if (x < x0) x0 = x; if (x > x1) x1 = x; }
  const fin = document.createElement('canvas');
  fin.width = W; fin.height = H;
  fin.getContext('2d').drawImage(out, x1 > x0 ? Math.round(W / 2 - (x0 + x1) / 2) : 0, 0);
  return fin.toDataURL(type, quality);
}

// ---------------------------------------------------------------- marques de mouvement (2D, sur l'image)
const COL = { vert: '#2e7d32', rouge: '#c62828', bleu: '#1f4e79', noir: '#23272b' };
function drawPath(c, pts, { color, w, heads }) {
  const s = w * 3.2;
  const tri = (a, b) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    c.beginPath();
    c.moveTo(b[0] + ux * s * 0.35, b[1] + uy * s * 0.35);
    c.lineTo(b[0] - ux * s + -uy * s * 0.55, b[1] - uy * s + ux * s * 0.55);
    c.lineTo(b[0] - ux * s - -uy * s * 0.55, b[1] - uy * s - ux * s * 0.55);
    c.closePath();
  };
  // recule le bout du trait sous la pointe
  const trim = (arr, atEnd) => {
    const a = arr.slice();
    let need = s * 0.7;
    while (a.length > 2 && need > 0) {
      const [p0, p1] = atEnd ? [a[a.length - 1], a[a.length - 2]] : [a[0], a[1]];
      const d = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
      if (d > need) { const k = need / d, q = [p0[0] + (p1[0] - p0[0]) * k, p0[1] + (p1[1] - p0[1]) * k]; if (atEnd) a[a.length - 1] = q; else a[0] = q; need = 0; } else { if (atEnd) a.pop(); else a.shift(); need -= d; }
    }
    return a;
  };
  let line = pts;
  if (heads.end) line = trim(line, true);
  if (heads.start) line = trim(line, false);
  for (const pass of [{ col: 'rgba(255,255,255,.92)', ww: w + w * 1.1 }, { col: color, ww: w }]) {
    c.strokeStyle = pass.col; c.fillStyle = pass.col; c.lineWidth = pass.ww; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath();
    line.forEach((q, k) => (k ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
    c.stroke();
    const n = pts.length;
    if (heads.end) { tri(pts[n - 2], pts[n - 1]); if (pass.col === color) c.fill(); else { c.lineWidth = w * 1.1; c.stroke(); c.fill(); } }
    if (heads.start) { tri(pts[1], pts[0]); if (pass.col === color) c.fill(); else { c.lineWidth = w * 1.1; c.stroke(); c.fill(); } }
  }
}
// m.type :
//  'fleche' : de m.de à m.a (points 3D ou ancres), m.double = pointe aux deux bouts
//  'cercle' : petit cercle horizontal (plan xz) de centre m.centre et de rayon m.r, ouvert, avec une pointe
//  'courbe' : flèche courbe à l'écran de m.de à m.a (va-et-vient vu de face), m.double, m.bombe
//  'arc'    : arc horizontal autour de m.centre (rayon m.r, de m.a0 à m.a1 en degrés ; 0 = +z, 90 = +x), m.double
function drawMark(c, m, { pt, P3, W }) {
  const color = COL[m.couleur] || m.couleur || COL.vert, w = (m.epaisseur || 1) * W * 0.0072;
  if (m.type === 'fleche') {
    drawPath(c, [pt(m.de), pt(m.a)], { color, w, heads: { end: true, start: !!m.double } });
  } else if (m.type === 'cercle') {
    // petit cercle horizontal, vu un peu d'en haut (ellipse à l'écran) pour qu'il se lise de face
    const C = P3(m.centre), [cx, cy] = pt(C.toArray()), [ex] = pt([C.x + m.r, C.y, C.z]);
    const rx = Math.abs(ex - cx), ry = rx * (m.aplati || 0.42), a0 = (m.debut ?? 110) * Math.PI / 180, pts = [];
    for (let k = 0; k <= 48; k++) { const a = a0 + (Math.PI * 2 * 0.84) * k / 48; pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); }
    drawPath(c, pts, { color, w, heads: { end: true } });
  } else if (m.type === 'courbe') {
    // va-et-vient vu de face : flèche courbe à l'écran, de m.de à m.a, bombée vers le haut (m.bombe, part de la longueur)
    const [x1, y1] = pt(m.de), [x2, y2] = pt(m.a), L = Math.hypot(x2 - x1, y2 - y1), k = (m.bombe ?? 0.22) * L, pts = [];
    const nx = (y1 - y2) / L, ny = (x2 - x1) / L, sg = ny > 0 ? -1 : 1;   // normale tournée vers le haut de l'image
    for (let j = 0; j <= 40; j++) { const t = j / 40, b = 4 * t * (1 - t) * k * sg; pts.push([x1 + (x2 - x1) * t + nx * b, y1 + (y2 - y1) * t + ny * b]); }
    drawPath(c, pts, { color, w, heads: { end: true, start: !!m.double } });
  } else if (m.type === 'arc') {
    const C = P3(m.centre), n = 48;
    const a0 = m.a0 * Math.PI / 180, a1 = m.a1 * Math.PI / 180;
    const pts = [];
    for (let k = 0; k <= n; k++) {
      const a = a0 + (a1 - a0) * k / n;
      pts.push(pt([C.x + Math.sin(a) * m.r, C.y + (m.dy || 0) * k / n, C.z + Math.cos(a) * m.r]));
    }
    drawPath(c, pts, { color, w, heads: { end: true, start: !!m.double } });
  }
}

if (typeof window !== 'undefined') window.renderPose = renderPose;
