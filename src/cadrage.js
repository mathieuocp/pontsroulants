// Cadrage commun des vues 3D (vue des pièces, accueil). Même logique dans les formations du Pavillon de l'Avenir :
// - freeRect : la partie de la zone 3D qui n'est pas couverte par un panneau (liste, fiche, barres du téléphone) ;
// - centerOn : décale la projection de la caméra pour que l'axe de visée (la cible d'orbite = la pièce) tombe au
//   centre de cette partie visible, sans changer l'échelle de l'image. La pièce reste au centre pendant la
//   rotation et le zoom : la cible d'orbite est le centre de rotation ;
// - fitDistance : distance de la caméra pour que la boîte englobante occupe la fraction « fill » de la zone visible.
import * as THREE from 'three';

const area = (r) => Math.max(0, r.width) * Math.max(0, r.height);

// base : rectangle de rendu {left, top, width, height} (px CSS). covers : rectangles qui couvrent l'image.
// Pour chaque panneau qui chevauche la zone, on garde la plus grande des 4 bandes libres (à gauche, à droite,
// au-dessus, au-dessous du panneau).
export function freeRect(base, covers) {
  let r = { left: base.left, top: base.top, width: base.width, height: base.height };
  for (const c of covers) {
    if (!c || c.width < 2 || c.height < 2) continue;
    const R = r.left + r.width, B = r.top + r.height;
    if (c.right <= r.left || c.left >= R || c.bottom <= r.top || c.top >= B) continue;
    const cand = [
      { left: r.left, top: r.top, width: c.left - r.left, height: r.height },
      { left: c.right, top: r.top, width: R - c.right, height: r.height },
      { left: r.left, top: r.top, width: r.width, height: c.top - r.top },
      { left: r.left, top: c.bottom, width: r.width, height: B - c.bottom },
    ];
    let best = cand[0];
    for (const k of cand) if (area(k) > area(best)) best = k;
    if (area(best) < 1) continue;
    r = best;
  }
  return r;
}

// Rectangles des éléments visibles (sélecteurs CSS), pour freeRect
export function coverRects(selectors) {
  const out = [];
  for (const s of selectors) for (const el of document.querySelectorAll(s)) {
    if (!el.isConnected || el.hidden) continue;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) continue;
    const b = el.getBoundingClientRect();
    if (b.width > 1 && b.height > 1) out.push(b);
  }
  return out;
}

// vw, vh : taille du rendu (px) ; rect : zone visible dans ce rendu (coordonnées relatives au rendu) ;
// fov0 : champ vertical (degrés) pour la hauteur vh. L'échelle (px par radian) ne change pas.
export function centerOn(cam, vw, vh, rect, fov0) {
  const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
  const hw = Math.max(cx, vw - cx, 1), hh = Math.max(cy, vh - cy, 1);
  cam.fov = 2 * THREE.MathUtils.radToDeg(Math.atan(Math.tan(THREE.MathUtils.degToRad(fov0) / 2) * (2 * hh) / vh));
  cam.aspect = hw / hh;
  cam.setViewOffset(2 * hw, 2 * hh, hw - cx, hh - cy, vw, vh);
  cam.updateProjectionMatrix();
}

export function clearCenter(cam, fov0, aspect) {
  cam.clearViewOffset();
  cam.fov = fov0; cam.aspect = aspect;
  cam.updateProjectionMatrix();
}

// Direction de visée (de la caméra vers la cible) pour une orbite yaw / pitch :
// position = cible + (sin yaw · cos pitch, sin pitch, cos yaw · cos pitch) × distance.
export function orbitDir(yaw, pitch) {
  return new THREE.Vector3(-Math.sin(yaw) * Math.cos(pitch), -Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
}

// Distance pour que la boîte (centrée sur la cible) occupe « fill » de la zone visible rw × rh (px), vue dans
// la direction fwd. f : focale en px (= (vh / 2) / tan(fov0 / 2)). Calcul exact sur les 8 coins.
export function fitDistance(box, target, fwd, f, rw, rh, fill = 0.5) {
  const up0 = Math.abs(fwd.y) > 0.98 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0);
  const right = new THREE.Vector3().crossVectors(fwd, up0).normalize();
  const up = new THREE.Vector3().crossVectors(right, fwd).normalize();
  const v = new THREE.Vector3();
  let d = 0;
  const ax = (fill * rw) / 2, ay = (fill * rh) / 2;
  for (let i = 0; i < 8; i++) {
    v.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).sub(target);
    const x = Math.abs(v.dot(right)), y = Math.abs(v.dot(up)), z = v.dot(fwd);
    d = Math.max(d, (f * x) / ax - z, (f * y) / ay - z, -z + 0.2);
  }
  return d;
}

// Lancer de rayon : part des points de la pièce vus de « from » (le rayon touche d'abord la pièce). pts : points de la pièce (centres de ses maillages) ;
// own : maillages de la pièce (ils ne la cachent pas) ; obstacles : maillages de la scène.
export function visibleShare(from, pts, own, obstacles) {
  const rc = new THREE.Raycaster();
  let ok = 0;
  for (const p of pts) {
    const dir = p.clone().sub(from), len = dir.length();
    rc.set(from, dir.normalize()); rc.far = len + 0.01;
    const hit = rc.intersectObjects(obstacles, false)[0];
    if (!hit || own.has(hit.object)) ok++;   // le premier objet touché est la pièce elle-même : elle est vue
  }
  return pts.length ? ok / pts.length : 1;
}
