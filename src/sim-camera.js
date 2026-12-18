// Caméras de conduite du pont roulant (adaptées du simulateur de chariot élévateur et du chargeur sur roues).
//
// Indices (app.camIdx) : 0 Pontier (au sol, au sud, avec la télécommande), 1 Vue d'ensemble, 2 Dessus,
// 3 Vue cinéma, 4 Crochet. La touche C passe de l'une à l'autre dans l'ordre CYCLE (Vue cinéma d'abord).
//
// - Vue cinéma : caméra automatique, comme un cinéaste. Elle reste du côté sud (l'est reste à droite de
//   l'écran, comme pour le pontier et sur le plan), suit le crochet ou la charge en douceur et cadre aussi
//   le prochain point d'intérêt : la cible ou la zone de dépose de l'étape, un travailleur proche.
//   En déplacement : plus loin et un peu en avant dans le sens du mouvement. Près du sol (prise ou dépose) :
//   plus près et plus bas, de trois quarts, pour voir le contact. Charge haute : la caméra monte un peu.
// - Crochet : de trois quarts sud-ouest, du crochet jusqu'à l'appui (élingues, charge, plancher ou cales).
// - Plan « Objectif » (demande 277, les quatre formations) : au début d'un défi seulement (demande 281 : aux
//   destinations suivantes, la caméra ne bouge pas ; message, plan et consigne guident, cueDest de src/main.js),
//   un plan d'environ 3 s, plus haut et plus large, cadre ensemble le crochet, la charge à déplacer et sa
//   destination ; puis la caméra revient en 1 s derrière le crochet. Toute commande l'interrompt aussitôt.
// - Zone libre (demande 277) : la projection est décalée pour que le centre de l'image tombe au centre de la partie
//   de l'écran que rien ne cache (panneaux du tableau de bord, messages, carte de la visite guidée), calculée sur
//   les rectangles réels des éléments affichés (src/cadrage.js) ; la destination et la charge y restent.
// Glisser (souris, un doigt) : tourner (au plus 60° de chaque côté) et monter ; molette ou pincer : zoom.
// Sans geste pendant 4 s, la caméra revient doucement à son plan. Mouvements amortis sans dépassement
// (amortissement critique) ; passage d'une vue à l'autre en fondu de 0,9 s.
import * as THREE from 'three';
import { freeRect, coverRects, centerOn, clearCenter, fitDistance } from './cadrage.js';

export const CAM_NAMES = ['Pontier', "Vue d'ensemble", 'Dessus', 'Vue cinéma', 'Crochet'];
export const CYCLE = [3, 0, 4, 1, 2];
const IDLE_RETURN = 4;
const BLEND = 0.9;
// plan Objectif : entrée, durée totale à l'écran, retour
const OBJ_IN = 0.8, OBJ_HOLD = 3, OBJ_OUT = 1;
// éléments qui peuvent cacher l'image pendant la conduite (zone libre)
const COVERS = ['#hud > .panel', '#hud > #warn', '#toasts > *', '#tour:not(.hidden) .tour-card', '#side-nav', '#m-tabbar'];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };

// amortissement critique de s[k] vers target ; time ≈ temps de réponse (s)
export function damp(s, k, target, time, dt) {
  const cur = s[k] ?? target, v = s[k + 'V'] || 0;
  const om = 2 / Math.max(1e-3, time), x = om * dt, e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const ch = cur - target, tmp = (v + om * ch) * dt;
  s[k + 'V'] = (v - om * tmp) * e;
  s[k] = target + (ch + tmp) * e;
  return s[k];
}

export class CraneCams {
  constructor(app) {
    this.app = app;
    this.reset();
  }
  reset() { this.s = {}; this.u = { yaw: 0, pitch: 0, idle: 99 }; this.zoom = 1; this.blend = null; this.snap = true; this.obj = null; this.zr = null; }
  // plan Objectif : lancé par l'application (départ d'un défi) ; interrompu par toute commande
  objective() { this.obj = { t: 0, w: 0, out: null }; }
  interrupt() { const o = this.obj; if (o && o.out === null) o.out = { t: 0, w: o.w }; }
  get objActive() { return !!this.obj; }
  // partie libre de l'écran (px, relative au rendu), relue toutes les 0,25 s
  zone() {
    const now = performance.now(), el = this.app.renderer && this.app.renderer.domElement;
    if (this.zc && now - this.zc.t < 250) return this.zc.r;
    const b = el ? el.getBoundingClientRect() : { left: 0, top: 0, width: innerWidth, height: innerHeight };
    const covers = coverRects(COVERS).sort((p, q) => q.width * q.height - p.width * p.height);
    let r = freeRect({ left: b.left, top: b.top, width: b.width, height: b.height }, covers);
    // jamais plus petit que le tiers de l'écran : sinon, tout l'écran (l'image ne se déforme pas)
    if (r.width < b.width / 3 || r.height < b.height / 3) r = { left: b.left, top: b.top, width: b.width, height: b.height };
    r = { left: r.left - b.left, top: r.top - b.top, width: r.width, height: r.height, vw: b.width, vh: b.height };
    this.zc = { t: now, r };
    return r;
  }
  // projection centrée sur la zone libre (amortie : un message qui apparaît ne fait pas sauter l'image)
  center(cam, dt, fov) {
    const z = this.zone(), s = this.zr || (this.zr = {});
    const k = dt > 1 ? 10 : dt;
    const l = damp(s, 'l', z.left, 0.6, k), t = damp(s, 't', z.top, 0.6, k);
    const w = damp(s, 'w', z.width, 0.6, k), h = damp(s, 'h', z.height, 0.6, k);
    const rect = { left: l, top: t, width: w, height: h };
    centerOn(cam, z.vw, z.vh, rect, fov);
    this.centered = true; this.cineFrame = true;
    return { ...rect, vw: z.vw, vh: z.vh };
  }
  uncenter() {
    if (!this.centered) return;
    const cam = this.app.camera;
    clearCenter(cam, cam.fov, innerWidth / innerHeight);
    this.centered = false; this.zr = null;
  }
  // nouvelle vue : fondu depuis la position actuelle
  changed() {
    const cam = this.app.camera;
    this.obj = null;
    this.blend = { t: 0, p: cam.position.clone(), q: cam.quaternion.clone() };
    this.s = {}; this.u = { yaw: 0, pitch: 0, idle: 99 }; this.zoom = 1; this.snap = true;
  }
  drag(dx, dy) { this.interrupt(); const u = this.u; u.yaw = clamp(u.yaw - dx * 0.005, -1.05, 1.05); u.pitch = clamp(u.pitch + dy * 0.004, -0.4, 0.9); u.idle = 0; }
  zoomBy(k) { this.interrupt(); this.zoom = clamp(this.zoom * k, 0.5, 2.2); this.u.idle = 0; }

  // repères : crochet, charge suspendue (centre, taille), vitesse, prochain point d'intérêt, travailleur proche
  scene() {
    const a = this.app, S = a.sim, h = a.crane.hookPos;
    const L = S.load && S.load.lifted ? S.load : null;
    const c = L ? L.g.position.clone().setY(L.g.position.y + (L.h || 1) / 2) : h.clone();
    const size = L ? Math.max(L.size ? Math.max(L.size[0], L.size[2]) : 1.5, 1) : 0.6;
    let tg = null;
    const st = a.ex && a.ex.steps ? a.ex.steps[a.stepIdx] : null;
    if (a.mode === 'demo' && this.poi) tg = this.poi.clone();
    else try { const t = st && st.target ? st.target.call(a.ex, a) : null; if (t && Number.isFinite(t.x)) tg = new THREE.Vector3(t.x, 0.2, t.z); } catch (e) { /* étape sans cible */ }
    let ped = null, pd = 12;
    for (const w of [...(a.world.workers || []), ...(a.world.ambient || [])]) {
      const d = Math.hypot(w.x - c.x, w.z - c.z);
      if (d < pd && !w.fallen) { pd = d; ped = new THREE.Vector3(w.x, 1.0, w.z); }
    }
    return { S, h, L, c, size, tg, ped, v: Math.hypot(S.vx || 0, S.vz || 0), vx: S.vx || 0, vz: S.vz || 0 };
  }

  // idx 3 : Vue cinéma, 4 : Crochet ; blendOnly : vue calculée ailleurs (pontier, ensemble, dessus), fondu seulement
  update(dt, idx, blendOnly = false) {
    const cam = this.app.camera, u = this.u;
    if (blendOnly) { if (cam.fov !== 55) { cam.fov = 55; cam.near = 0.05; cam.updateProjectionMatrix(); } this.finish(cam, dt); return; }
    if (this.snap) { this.s = {}; dt = 10; }
    u.idle += dt;
    if (u.idle > IDLE_RETURN) {
      const d = Math.min(dt, 0.1);
      u.yaw = damp(u, 'yawR', 0, 1.0, d); u.pitch = damp(u, 'pitchR', 0, 1.0, d); this.zoom = damp(this, 'zoomR', 1, 1.2, d);
    } else { u.yawR = u.yaw; u.pitchR = u.pitch; u.yawRV = u.pitchRV = 0; this.zoomR = this.zoom; this.zoomRV = 0; }
    const F = this.scene();
    cam.up.set(0, 1, 0);
    if (idx === 4) { this.obj = null; this.hook(cam, F, dt); } else this.cine(cam, F, dt);
    cam.updateProjectionMatrix();
    this.finish(cam, this.snap ? 0 : dt);
  }
  finish(cam, dt) {
    // projection décalée seulement en vue cinéma pendant la conduite ; ailleurs, projection normale
    if (!this.cineFrame) this.uncenter();
    this.cineFrame = false;
    if (this.blend) {
      const B = this.blend; B.t += Math.min(dt, 0.1);
      const k = ease(B.t / BLEND);
      if (k >= 1) this.blend = null;
      else { cam.position.lerpVectors(B.p, cam.position, k); cam.quaternion.slerpQuaternions(B.q, cam.quaternion.clone(), k); }
    }
    this.snap = false;
  }
  // pas de caméra dans un mur, sous le plancher ou dans la poutre du pont
  keep(p) {
    p.x = clamp(p.x, -24, 24); p.z = clamp(p.z, -11.4, 11.4); p.y = clamp(p.y, 0.8, 7.4);
    return p;
  }

  cine(cam, F, dt) {
    const s = this.s, u = this.u;
    const spd = damp(s, 'spd', F.v, 0.8, dt), sp = clamp(spd / 0.6, 0, 1);
    // travail près du sol : charge (ou crochet) à moins de 2,5 m du sol et presque à l'arrêt
    const low = F.c.y < 2.5 + (F.L ? F.L.h || 1 : 0) && spd < 0.15 ? 1 : 0;
    const wk = damp(s, 'wk', low, 1.2, dt);
    const ped = damp(s, 'ped', F.ped ? 1 : 0, 1.0, dt);
    // centre du plan : la charge, un peu en avant dans le sens du mouvement, et le prochain point d'intérêt
    const lead = new THREE.Vector3(F.vx, 0, F.vz).multiplyScalar(2.2);
    const ctr = F.c.clone().add(lead);
    let span = F.size;
    if (F.tg) { const d = Math.hypot(F.tg.x - F.c.x, F.tg.z - F.c.z); const k = (d < 16 ? 0.35 : 0.12) * (F.L ? 0.7 : 1); ctr.lerp(F.tg, k * (1 - wk * 0.6)); span = Math.max(span, d * (1 - wk * 0.6)); }
    if (F.ped) { ctr.lerp(F.ped, 0.3 * ped); span = Math.max(span, Math.hypot(F.ped.x - F.c.x, F.ped.z - F.c.z) * ped); }
    // angle : de trois quarts, du côté ouest ou est selon la position (le pont reste dans le champ)
    const side = F.c.z > 2 ? 1 : F.c.z < -2 ? -1 : (s.side ?? -1);
    s.side = side;
    const aT = side * lerp(0.5, 0.35, sp) * (1 - wk) + side * 0.75 * wk;
    const a = damp(s, 'a', aT, 1.6, dt) + u.yaw;
    const dist = damp(s, 'd', clamp(8 + span * 0.75 + spd * 4, 8, 24) * lerp(1, 0.72, wk), 0.9, dt) * this.zoom;
    const hgt = damp(s, 'h', clamp(lerp(4.2 + span * 0.08, 2.0 + F.c.y * 0.35, wk), 1.4, 6.8), 1.0, dt) + u.pitch * dist * 0.5;
    const cx = damp(s, 'cx', ctr.x, 0.6, dt), cz = damp(s, 'cz', ctr.z, 0.6, dt);
    const lyT = lerp(Math.max(1.2, F.c.y * 0.75), Math.max(0.5, F.c.y - 0.6), wk);
    const ly = damp(s, 'ly', lyT, 0.5, dt);
    // la destination reste dans l'image avec la charge (demande 273) : si elle sort de la partie libre de l'écran
    // (entre les colonnes du tableau de bord), la caméra recule ; elle revient doucement quand tout est cadré
    const fit = damp(s, 'fit', s.fitT ?? 1, 0.8, dt);
    const D = dist * fit;
    const p = new THREE.Vector3(cx - Math.cos(a) * D, hgt * lerp(1, fit, 0.5), cz - Math.sin(a) * D);
    cam.fov = 50; cam.near = 0.1;
    cam.position.copy(this.keep(p));
    cam.lookAt(cx, ly, cz);
    const play = this.app.mode === 'play' || this.app.mode === 'pause';
    // plan Objectif : mélange de la vue de conduite et du plan large (entrée, maintien, retour)
    let fov = 50;
    const O = this.obj;
    if (O && play) {
      const odt = this.app.mode === 'play' ? Math.min(dt, 0.1) : 0;
      O.t += odt;
      if (O.out === null && O.t >= OBJ_HOLD) O.out = { t: 0, w: O.w };
      if (O.out) { O.out.t += odt; O.w = O.out.w * (1 - ease(O.out.t / OBJ_OUT)); }
      else O.w = ease(O.t / OBJ_IN);
      if (O.out && O.out.t >= OBJ_OUT) this.obj = null;
      else if (O.w > 0.001) {
        const G = this.objPose(F, a);
        if (G) {
          cam.position.lerp(G.p, O.w);
          const q0 = cam.quaternion.clone(); cam.quaternion.slerpQuaternions(q0, G.q, O.w);
          fov = lerp(50, G.fov, O.w);
        }
      }
    } else if (!play) this.obj = null;
    if (!play) { cam.fov = fov; s.fitT = 1; return; }
    const Z = this.center(cam, dt, fov);
    // la destination et la charge restent dans la zone libre (demande 273) : sinon la caméra recule ; elle revient
    // doucement quand tout est cadré (pas pendant le plan Objectif, qui cadre déjà tout)
    if (F.tg && !this.obj) {
      cam.updateMatrixWorld();
      const cxp = Z.left + Z.width / 2, cyp = Z.top + Z.height / 2;
      let worst = 0;
      for (const q of [F.tg, F.c]) {
        const v = q.clone().project(cam), px = (v.x + 1) / 2 * Z.vw, py = (1 - v.y) / 2 * Z.vh;
        worst = Math.max(worst, Math.abs(px - cxp) / (Z.width * 0.45), Math.abs(py - cyp) / (Z.height * 0.42), v.z > 1 ? 9 : 0);
      }
      const cur = s.fitT ?? 1;
      s.fitT = worst > 1 ? clamp(cur + dt * 0.9, 1, 2.6) : worst < 0.75 ? clamp(cur - dt * 0.25, 1, 2.6) : cur;
    } else if (!F.tg) s.fitT = 1;
  }

  // plan Objectif : vue haute, du même côté que la vue de conduite, qui cadre le crochet (ou la charge suspendue),
  // la charge à déplacer, la destination de l'étape et la zone de dépose, dans la zone libre de l'écran
  objPose(F, a) {
    const A = this.app, ex = A.ex || {}, pts = [F.c.clone()];
    if (F.tg) pts.push(F.tg.clone());
    if (ex.load && ex.load.g) pts.push(ex.load.g.position.clone().setY(ex.load.g.position.y + (ex.load.h || 1)));
    if (ex.zone && Number.isFinite(ex.zone.x)) pts.push(new THREE.Vector3(ex.zone.x, 0.2, ex.zone.z));
    if (pts.length < 2) return null;
    const box = new THREE.Box3().setFromPoints(pts).expandByScalar(0.8);
    box.min.y = 0;
    const tgt = box.getCenter(new THREE.Vector3());
    // presque dans l'axe de la travée (du sud), sous le chemin de roulement, entre les colonnes
    const az = (this.s.side ?? -1) * 0.3, el = 0.45;
    const fwd = new THREE.Vector3(Math.cos(az) * Math.cos(el), -Math.sin(el), Math.sin(az) * Math.cos(el)).normalize();
    const Z = this.zone(), fov = 50;
    const f = (Z.vh / 2) / Math.tan(THREE.MathUtils.degToRad(fov) / 2);
    const d = clamp(fitDistance(box, tgt, fwd, f, Z.width, Z.height, 0.8), 6, 40);
    const p = tgt.clone().addScaledVector(fwd, -d);
    p.x = clamp(p.x, -24, 24); p.y = clamp(p.y, 2.5, 6.5); p.z = clamp(p.z, -8, 8);
    const cam = this.tmp || (this.tmp = new THREE.PerspectiveCamera());
    cam.up.set(0, 1, 0); cam.fov = fov; cam.aspect = Z.width / Z.height; cam.updateProjectionMatrix();
    cam.position.copy(p); cam.lookAt(tgt); cam.updateMatrixWorld();
    // caméra retenue par le toit ou un mur : champ plus large pour tout garder
    let m = 0;
    for (let i = 0; i < 8; i++) {
      const v = new THREE.Vector3(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).project(cam);
      m = Math.max(m, Math.abs(v.x), Math.abs(v.y));
    }
    const fv = clamp(2 * THREE.MathUtils.radToDeg(Math.atan(Math.tan(THREE.MathUtils.degToRad(fov) / 2) * Math.max(1, m / 0.85))), fov, 72);
    return { p, q: cam.quaternion.clone(), fov: fv };
  }

  hook(cam, F, dt) {
    const s = this.s, u = this.u, L = F.L;
    const c = L ? L.g.position.clone().setY(L.g.position.y + (L.h || 1) * 0.6) : F.h.clone();
    // sans charge : le crochet et ce qui est dessous (la charge à élinguer, le plancher)
    const top = F.h.y + 0.4, bot = L ? L.g.position.y : Math.max(0, this.app.world.supportY(F.h.x, F.h.z, 0.4));
    const mid = (top + bot) / 2;
    const span = Math.max(top - bot + 0.6, F.size * 1.1, 1.6);
    const cx = damp(s, 'cx', c.x, 0.25, dt), cz = damp(s, 'cz', c.z, 0.25, dt), cy = damp(s, 'cy', mid, 0.3, dt);
    // de trois quarts sud-ouest : la boîte de commande (au nord-est du crochet) reste derrière
    const a = 0.6 + u.yaw, dist = clamp(span * 1.5, 3.2, 10) * this.zoom;
    const p = new THREE.Vector3(cx - Math.cos(a) * dist, cy + 0.6 + u.pitch * dist * 0.6, cz - Math.sin(a) * dist);
    cam.fov = 50; cam.near = 0.05;
    cam.position.copy(this.keep(p));
    cam.lookAt(cx, cy, cz);
  }
}
