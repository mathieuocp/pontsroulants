// Le pontier au sol (demandes 272 et 273 du propriétaire) : il tient la boîte de commande pendante, dont le câble
// monte jusqu'au chariot, et il suit la charge en marchant, à côté ou derrière elle, jamais dessous, à une distance
// sûre, tourné vers la charge. Même personnage dans le simulateur et dans les films de Prévention.
// Un seul modèle de commande : la boîte pendante (fiche Inspection, aide-mémoire, boîte de commande à l'écran).
import * as THREE from 'three';
import { Worker } from './world.js';
import { RAIL_Y, SPAN, RUNWAY } from './crane.js';

const HANDS = new THREE.Vector3(0, 1.06, 0.3);       // boîte tenue des deux mains, devant la taille
// côtés possibles autour de la charge (x = nord, z = est) : sud-est d'abord (derrière la charge, vu du poste),
// puis sud, sud-ouest, est, ouest, nord-est, nord-ouest
const SIDES = [[-0.8, 0.6], [-1, 0], [-0.8, -0.6], [0, 1], [0, -1], [0.8, 0.6], [0.8, -0.6]];
const V = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);

export class Pontier {
  constructor(scene) {
    this.scene = scene;
    const w = this.w = new Worker(scene, 0, 0, { helmet: 0xffffff, role: 'operateur' });
    // boîte de commande pendante dans les mains : boîtier jaune, arrêt d'urgence rouge sur le dessus
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.26, 0.08), new THREE.MeshStandardMaterial({ color: 0xf2b705, roughness: 0.6 }));
    box.position.copy(HANDS).add(V.set(0, 0.08, 0)); box.castShadow = true; w.g.add(box);
    const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.03, 12), new THREE.MeshStandardMaterial({ color: 0xc62828 }));
    btn.position.copy(HANDS).add(V.set(0, 0.225, 0)); w.g.add(btn);
    // bouton du klaxon (face avant du boîtier) : il s'allume quand le pontier klaxonne (demande 283 : le geste se voit)
    const hb = this.hornBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.02, 12), new THREE.MeshStandardMaterial({ color: 0x2e7d32, emissive: 0x000000 }));
    hb.rotation.x = Math.PI / 2; hb.position.copy(HANDS).add(V.set(0, 0.15, 0.045)); w.g.add(hb);
    // ondes sonores autour du boîtier pendant le klaxon (trois anneaux qui s'élargissent)
    this.waves = [0, 1, 2].map(() => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 6, 40), new THREE.MeshBasicMaterial({ color: 0xffd54f, transparent: true, opacity: 0, depthWrite: false }));
      m.position.copy(HANDS).add(V.set(0, 0.15, 0.05)); m.visible = false; w.g.add(m); return m;
    });
    // câble de la boîte : du chariot jusqu'au dessus du boîtier
    this.cable = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 6), new THREE.MeshStandardMaterial({ color: 0x1d1f22, roughness: 0.9 }));
    scene.add(this.cable);
    this.pos = null; this.side = 0; this.walkT = 0; this.still = true;
    w.fig.pose('telecommande');
    this.hide();
  }
  // caché : la boîte pendante reprend sa place, sous le chariot
  hide() { this.w.g.visible = false; this.cable.visible = false; if (this.crane) this.crane.pendant.visible = true; }
  reset() { this.pos = null; this.last = null; }

  // place libre : dans la travée, loin des obstacles, des charges posées et des autres personnes
  free(x, z, world, ld) {
    if (Math.abs(x) > RUNWAY - 0.6 || Math.abs(z) > SPAN + 1.5) return false;
    for (const o of world.obstacles || []) if (x > o.minX - 0.7 && x < o.maxX + 0.7 && z > o.minZ - 0.7 && z < o.maxZ + 0.7) return false;
    for (const l of world.loads || []) if (l !== ld && Math.hypot(l.x - x, l.z - z) < (l.radius || 1) + 0.8) return false;
    for (const k of world.workers || []) if (Math.hypot(k.x - x, k.z - z) < 1.3) return false;
    return true;
  }

  // dt : temps écoulé ; o : { crane, sim, world, show, away } (away : le pontier ne regarde pas la charge)
  update(dt, { crane, sim, world, show, away = false }) {
    this.crane = crane;
    if (!show) { this.hide(); return; }
    const h = crane.hookPos, ld = sim.load || null;
    const cx = ld ? ld.x : h.x, cz = ld ? ld.z : h.z;
    // distance sûre : hors de l'aplomb de la charge (sa demi-diagonale), plus 2,4 m ; 3,2 m au moins du crochet
    const rad = ld ? Math.hypot(ld.size[0], ld.size[2]) / 2 : 0.4, R = Math.max(3.2, rad + 2.4);
    const at = (k) => [cx + SIDES[k][0] * R, cz + SIDES[k][1] * R];
    if (!this.free(...at(this.side), world, ld)) {
      const k = SIDES.findIndex((_, i) => this.free(...at(i), world, ld));
      if (k >= 0) this.side = k;
    }
    // déplacement autour de la charge (jamais à travers elle) : angle et rayon autour de son centre ;
    // il marche à 1,4 m/s au plus pour changer de côté
    const ta = Math.atan2(SIDES[this.side][1], SIDES[this.side][0]);
    if (!this.pos) this.pos = { a: ta, r: R };
    let da = Math.atan2(Math.sin(ta - this.pos.a), Math.cos(ta - this.pos.a));
    const maxA = 1.4 * dt / Math.max(R, 1), dr = R - this.pos.r;
    const walking = Math.abs(da) > 0.02 || Math.abs(dr) > 0.1 || (this.last && Math.hypot(cx - this.last.x, cz - this.last.z) > 0.25 * dt);
    this.pos.a += Math.max(-maxA, Math.min(maxA, da));
    this.pos.r += Math.max(-1.4 * dt, Math.min(1.4 * dt, dr));
    this.pos.x = cx + Math.cos(this.pos.a) * this.pos.r; this.pos.z = cz + Math.sin(this.pos.a) * this.pos.r;
    this.last = { x: cx, z: cz };
    const g = this.w.g;
    g.visible = true;
    g.position.set(this.pos.x, 0, this.pos.z);
    g.rotation.y = Math.atan2(cx - this.pos.x, cz - this.pos.z) + (away ? Math.PI * 0.85 : 0);
    const fig = this.w.fig;
    if (walking) {
      this.walkT += dt * 7; fig.marche(this.walkT, 0.8);
      fig.atteindre(0, V.set(-0.07, 1.06, 0.3)); fig.atteindre(1, V.set(0.07, 1.06, 0.3));
      this.still = false;
    } else if (!this.still) { fig.pose('telecommande'); this.still = true; }
    // klaxon (demande 283) : le pouce droit sur le bouton, le bouton s'allume, des ondes partent du boîtier
    const hk = sim.time - (sim.lastHorn ?? -99), press = hk >= 0 && hk < 1.2;
    if (press) { fig.atteindre(0, V.set(-0.01, 1.2, 0.36)); this.still = false; }
    this.hornBtn.material.emissive.setHex(press ? 0x66ff66 : 0x000000);
    this.waves.forEach((m, i) => {
      const u = (hk - i * 0.25) / 0.7;
      m.visible = press && u > 0 && u < 1;
      if (m.visible) { const r = 0.12 + u * 0.45; m.scale.set(r, r, r); m.material.opacity = 0.9 * (1 - u); }
    });
    // tête : le pontier regarde la charge (ou le crochet) ; away : il regarde ailleurs, devant lui
    const hd = fig.head;
    if (away) hd.rotation.set(0.12, 0, 0);
    else {
      const ty = ld ? ld.g.position.y + (ld.h || 0.5) / 2 : h.y, dx = cx - this.pos.x, dz = cz - this.pos.z;
      hd.rotation.set(Math.max(-0.9, Math.min(0.5, -Math.atan2(ty - 1.66, Math.hypot(dx, dz)))), 0, 0);
    }
    // câble : point d'attache sous le chariot → dessus du boîtier
    crane.pendant.visible = false;
    crane.trolley.getWorldPosition(A); A.y = RAIL_Y + 1.3; A.x += 0.5;
    g.updateMatrixWorld(); B.copy(HANDS).add(V.set(0, 0.24, 0)); g.localToWorld(B);
    const c = this.cable; V.subVectors(A, B);
    c.visible = true;
    c.position.copy(B).addScaledVector(V, 0.5);
    c.scale.set(1, V.length(), 1);
    c.quaternion.setFromUnitVectors(UP, V.normalize());
  }
}
