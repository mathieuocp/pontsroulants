// Illustrations (SVG intégré, animé en CSS) des fiches de la section Sécurité et des signaux à bras.
// Même style que la formation chariot : dessin technique (fiche CNESST / CSA), traits noirs, angles vifs,
// aplats rares, sol hachuré, cotes, signalisation normalisée. Clé = titre de la fiche (THEORY.t).
// Pas de <marker> ni de <pattern> : le même dessin paraît plusieurs fois dans la page.

import { VERSION } from './version.js';

const INK = '#23272b', GRY = '#4a4f55', YEL = '#f5b800', STEEL = '#d6d6d0', WHT = '#fbfaf7',
  KRAFT = '#e2cfa8', CONC = '#e4dfd5', RED = '#c62828', GRN = '#2e7d32', BLU = '#1f4e79', SKIN = '#e8c4a0', VEST = '#ff8a1f';

const r2 = (n) => Math.round(n * 100) / 100;
const AXIS = 'stroke-dasharray="6 2 1 2"';

// Lisibilité au téléphone (demande du propriétaire, les quatre formations) : 7,5 au moins, lettres rapprochées (0,02 em au plus).
function txt(x, y, t, { size = 7.5, fill = INK, anchor = 'start', weight = 600, upper = true, cls = '', ls = 0 } = {}) {
  size = Math.max(size, 7.5); ls = Math.min(ls, 0.02);
  return `<text${cls ? ` class="${cls}"` : ''} x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}" letter-spacing="${ls}em" text-anchor="${anchor}">${upper ? t.toUpperCase() : t}</text>`;
}
function head(x, y, dx, dy, c = INK, s = 4.5) {
  const L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, bx = x - ux * s, by = y - uy * s, px = -uy * s * 0.36, py = ux * s * 0.36;
  return `<path d="M${r2(x)} ${r2(y)} L${r2(bx + px)} ${r2(by + py)} L${r2(bx - px)} ${r2(by - py)} Z" fill="${c}"/>`;
}
function arrow(x1, y1, x2, y2, { c = BLU, w = 1.2, s = 4.5, both = false } = {}) {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, k = s * 0.8;
  const ax = both ? x1 + ux * k : x1, ay = both ? y1 + uy * k : y1;
  return `<path d="M${r2(ax)} ${r2(ay)} L${r2(x2 - ux * k)} ${r2(y2 - uy * k)}" stroke="${c}" stroke-width="${w}"/>`
    + head(x2, y2, x2 - x1, y2 - y1, c, s) + (both ? head(x1, y1, x1 - x2, y1 - y2, c, s) : '');
}
const leader = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width=".7"/><circle cx="${x1}" cy="${y1}" r="1.3" fill="${INK}"/>`;
const num = (x, y, n) => `<rect x="${x}" y="${y}" width="9" height="9" fill="${WHT}" stroke="${INK}" stroke-width=".8"/>${txt(x + 4.5, y + 7, String(n), { size: 7, anchor: 'middle', weight: 700, ls: 0 })}`;
function ground(x1, x2, y, { d = 5, step = 4 } = {}) {
  let h = '';
  for (let x = x1 + d; x <= x2; x += step) h += `M${r2(x)} ${y} l${-d} ${d}`;
  return `<path d="${h}" stroke="${INK}" stroke-width=".55"/><path d="M${x1} ${y} H${x2}" stroke="${INK}" stroke-width="1.5"/>`;
}
const ok = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="7" fill="${GRN}"/><path d="M-3.4 0.2 -1 2.8 3.6 -2.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const no = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="7" fill="${RED}"/><path d="M-3 -3 3 3 M3 -3 -3 3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g>`;
const svg = (body) => `<svg class="th-svg" viewBox="0 0 240 160" fill="none" stroke-linejoin="round">${body}</svg>`;

// Poutre du pont (vue de face) : treillis simple, chariot et palan
function girder(x1, x2, y) {
  let w = `<rect x="${x1}" y="${y}" width="${x2 - x1}" height="9" fill="${YEL}" stroke="${INK}" stroke-width="1.1"/>`;
  for (let x = x1 + 6; x < x2 - 3; x += 12) w += `<path d="M${x} ${y + 1.5} l6 6" stroke="${INK}" stroke-width=".45" opacity=".55"/>`;
  return w;
}
const trolley = (x, y) => `<rect x="${x - 11}" y="${y + 9}" width="22" height="9" fill="${STEEL}" stroke="${INK}" stroke-width="1"/><circle cx="${x}" cy="${y + 13.5}" r="3.2" fill="${WHT}" stroke="${INK}" stroke-width=".8"/>`;
// Bloc-crochet et crochet, le haut du câble en (x, y1), le crochet en (x, y2)
function hook(x, y1, y2, { rope = true } = {}) {
  // crochet simple à tige, avec linguet (pont roulant) : y2 = fond du creux ; les élingues qui partent de (x, y2)
  // reposent dans la partie ronde. Tige droite sous le bloc, creux arrondi, pointe qui remonte, linguet qui ferme l'ouverture.
  const r = 3.6, cy = y2 - r + 0.8, t = cy - 6.4;   // cy : centre du creux ; son bord intérieur bas est à y2
  return (rope ? `<path d="M${x - 1.5} ${y1} V${t - 12} M${x + 1.5} ${y1} V${t - 12}" stroke="${GRY}" stroke-width=".9"/>` : '')
    + `<rect x="${x - 5}" y="${t - 13}" width="10" height="8" rx="1" fill="${YEL}" stroke="${INK}" stroke-width=".9"/>`
    + `<path d="M${x} ${t - 5} V${cy - 2.2} C${x} ${cy - 0.6} ${x + r} ${cy - 1.4} ${x + r} ${cy} A${r} ${r} 0 0 1 ${x - r} ${cy} V${cy - 3.4}" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M${x - r - 0.9} ${cy - 3.2} l0.9 -1.8 l0.9 1.8" fill="${INK}" stroke="${INK}" stroke-width=".6"/>`
    + `<path d="M${x + 0.2} ${cy - 4.4} L${x - r + 0.3} ${cy - 3.2}" stroke="${YEL}" stroke-width=".9" stroke-linecap="round"/>`;
}
// Personne de face (signaux) : tête, casque, veste ; arms = chemins des bras (coordonnées absolues)
function person(cx, base, arms = '', { helmet = YEL } = {}) {
  const top = base - 64;
  return `<g stroke="${INK}" stroke-width="1" stroke-linecap="round">`
    + `<path d="M${cx - 5} ${base} L${cx - 3} ${top + 38} M${cx + 5} ${base} L${cx + 3} ${top + 38}" stroke-width="3.2"/>`
    + `<rect x="${cx - 7}" y="${top + 14}" width="14" height="25" rx="3" fill="${VEST}"/>`
    + `<path d="M${cx - 7} ${top + 24} h14 M${cx - 7} ${top + 30} h14" stroke="#e8e8e8" stroke-width="1.4"/>`
    + `<circle cx="${cx}" cy="${top + 7}" r="5.2" fill="${SKIN}"/>`
    + `<path d="M${cx - 6.5} ${top + 5.5} a6.5 6.2 0 0 1 13 0 z" fill="${helmet}"/><path d="M${cx - 8} ${top + 5.5} h16" stroke-width="1.2"/>`
    + `<g stroke-width="2.8" fill="none">${arms}</g></g>`;
}

// ------------------------------------------------------------------ Signaux à bras normalisés
// Personne de face, centrée en x = 120, pieds en y = 150 (dessin 240 × 160).
const CX = 120, BASE = 150, SH = BASE - 64 + 18;   // épaules
const circ = (x, y) => `<path d="M${x - 6} ${y} a6 4 0 1 0 6 -4" stroke="${BLU}" stroke-width="1.2" fill="none"/>` + head(x, y - 4, 1, 0, BLU, 4);
export const SIGNAL_LABEL = { monter: 'Monter', descendre: 'Descendre', pont: 'Déplacer le pont', chariot: 'Déplacer le chariot', arret: 'Arrêt', urgence: "Arrêt d'urgence", lentement: 'Lentement' };
export const SIGNAL_BODY = {
  monter: () => person(CX, BASE, `<path d="M${CX + 7} ${SH} L${CX + 20} ${SH + 12} L${CX + 20} ${SH - 12}"/><path d="M${CX - 7} ${SH} L${CX - 12} ${SH + 22}"/>`)
    + `<path d="M${CX + 20} ${SH - 12} v-7" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>` + circ(CX + 20, SH - 24) + arrow(CX + 34, SH, CX + 34, SH - 26, { c: GRN }),
  descendre: () => person(CX, BASE, `<path d="M${CX + 7} ${SH} L${CX + 22} ${SH + 26}"/><path d="M${CX - 7} ${SH} L${CX - 12} ${SH + 22}"/>`)
    + `<path d="M${CX + 22} ${SH + 26} l2 7" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>` + circ(CX + 25, SH + 40) + arrow(CX + 40, SH + 8, CX + 40, SH + 34, { c: GRN }),
  pont: () => person(CX, BASE, `<path d="M${CX + 7} ${SH} L${CX + 34} ${SH - 4}"/><path d="M${CX - 7} ${SH} L${CX - 12} ${SH + 22}"/>`)
    + `<path d="M${CX + 34} ${SH - 4} l5 -6 M${CX + 34} ${SH - 4} l6 -2" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>` + arrow(CX + 44, SH - 8, CX + 64, SH - 8, { c: GRN }),
  chariot: () => person(CX, BASE, `<path d="M${CX + 7} ${SH} L${CX + 20} ${SH + 12} L${CX + 34} ${SH + 6}"/><path d="M${CX - 7} ${SH} L${CX - 12} ${SH + 22}"/>`)
    + `<circle cx="${CX + 36}" cy="${SH + 5}" r="3" fill="${SKIN}" stroke="${INK}" stroke-width=".8"/><path d="M${CX + 38} ${SH + 3} l6 0" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>` + arrow(CX + 48, SH + 3, CX + 66, SH + 3, { c: GRN }),
  arret: () => person(CX, BASE, `<path d="M${CX + 7} ${SH} L${CX + 40} ${SH}"/><path d="M${CX - 7} ${SH} L${CX - 12} ${SH + 22}"/>`)
    + arrow(CX + 30, SH - 10, CX + 52, SH - 10, { c: RED, both: true }),
  // D6 (ASME B30.2) : même position que l'arrêt, un seul bras, la main va vite de gauche à droite
  urgence: () => person(CX, BASE, `<path d="M${CX + 7} ${SH} L${CX + 40} ${SH}"/><path d="M${CX - 7} ${SH} L${CX - 12} ${SH + 22}"/>`)
    + arrow(CX + 30, SH - 18, CX + 52, SH - 18, { c: RED, both: true }) + arrow(CX + 30, SH - 12, CX + 52, SH - 12, { c: RED, both: true }) + arrow(CX + 30, SH - 6, CX + 52, SH - 6, { c: RED, both: true })
    + txt(CX + 41, SH + 12, 'Vite', { size: 7, fill: RED, anchor: 'middle' }),
  lentement: () => person(CX, BASE, `<path d="M${CX + 7} ${SH} L${CX + 20} ${SH + 12} L${CX + 20} ${SH - 12}"/><path d="M${CX - 7} ${SH} L${CX + 4} ${SH + 6} L${CX + 18} ${SH - 2}"/>`)
    + `<path d="M${CX + 20} ${SH - 12} v-7" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>` + txt(CX + 36, SH - 2, 'Lent', { size: 7, fill: BLU }),
};
export const signalSVG = (id) => `<svg class="th-svg sig-svg" viewBox="52 74 150 82" fill="none" stroke-linejoin="round"><path d="M56 ${BASE} H198" stroke="${INK}" stroke-width="1.2"/>${SIGNAL_BODY[id]()}</svg>`;
// Image du signal (demande du propriétaire) : le personnage du simulateur (src/personnage.js), posé dans le signal par
// tools/signaux.js (assets/signaux/<id>.webp, fond transparent, mouvement en flèches). Repli : le dessin SVG ci-dessus,
// affiché si l'image ne se charge pas.
export const signalArt = (id) => `<span class="sig-art"><img class="sig-img" src="assets/signaux/${id}.webp?v=${VERSION}" width="1200" height="800" decoding="async" alt="Signal : ${SIGNAL_LABEL[id] || id}" onerror="this.parentNode.classList.add('sig-noimg')">${signalSVG(id)}</span>`;
// Planche des signaux (vignette Signaleur, règle d'or) : le même personnage, six signaux et leur nom
export const SIGNAL_PLANCHE_IDS = ['monter', 'descendre', 'pont', 'chariot', 'arret', 'urgence'];
export const signalPlanche = () => `<span class="sig-planche">${SIGNAL_PLANCHE_IDS.map((id) => `<span class="sp-cell">${signalArt(id)}<span class="sp-name">${SIGNAL_LABEL[id]}</span></span>`).join('')}</span>`;

// partie du dessin dont parle le point lu (D3, l'illustration suit la voix) : 0 = introduction, 1… = points
const H = (ks, body) => `<g class="hl ${ks.map((k) => `hl-${k}`).join(' ')}">${body}</g>`;
export const THEORY_ILLUS = {
  'Cadre légal (Québec)': svg(
    txt(120, 16, 'Ce que la loi exige', { anchor: 'middle', size: 9, weight: 700 })
    + `<path d="M60 20 H180" stroke="${INK}" stroke-width=".7"/>`
    // 1. carte de formation
    + H([0, 1], `<rect x="10" y="30" width="68" height="92" fill="${WHT}" stroke="${INK}" stroke-width="1.2"/>` + num(10, 30, 1)
    + `<rect x="18" y="46" width="52" height="32" fill="#fff" stroke="${INK}" stroke-width=".9"/><rect x="22" y="50" width="12" height="15" fill="${CONC}" stroke="${INK}" stroke-width=".7"/><circle cx="28" cy="55" r="3" fill="${SKIN}" stroke="${INK}" stroke-width=".5"/>`
    + `<path d="M38 53 h26 M38 59 h22 M38 65 h26 M22 71 h42" stroke="${INK}" stroke-width=".7"/>`
    + `<rect x="35" y="90" width="18" height="18" fill="#fff" stroke="${GRN}" stroke-width="1.4"/><path class="th-draw" d="M38.5 99 l4 4 l8 -9" stroke="${GRN}" stroke-width="2" fill="none"/>`
    + txt(44, 135, 'Formation', { anchor: 'middle', size: 8, weight: 700 }) + txt(44, 145, 'RSST 254.1', { anchor: 'middle', size: 6.5, fill: GRY }))
    // 2. pont inspecté
    + H([2], `<rect x="86" y="30" width="68" height="92" fill="${WHT}" stroke="${INK}" stroke-width="1.2"/>` + num(86, 30, 2)
    + girder(92, 148, 48) + trolley(120, 48) + hook(120, 66, 98)
    + `<g class="pr-cl-ok"><g class="th-blink">${ok(140, 100, 0.9)}</g></g>`
    + txt(120, 135, 'Inspection', { anchor: 'middle', size: 8, weight: 700 }) + txt(120, 145, 'chaque quart', { anchor: 'middle', size: 6.5, fill: GRY }))
    // 3. norme
    + H([4], `<rect x="162" y="30" width="68" height="92" fill="${WHT}" stroke="${INK}" stroke-width="1.2"/>` + num(162, 30, 3)
    + `<path d="M172 44 h38 l10 10 v58 h-48 z" fill="#fff" stroke="${INK}" stroke-width="1"/><path d="M210 44 v10 h10" stroke="${INK}" stroke-width=".8"/>`
    + txt(176, 60, 'CSA B167', { size: 7.5, weight: 700 }) + [36, 30, 36, 26, 34].map((w, i) => `<path class="pr-cl-ln" style="animation-delay:${(0.3 + i * 0.45).toFixed(2)}s" d="M177 ${70 + i * 6} h${w}" stroke="${INK}" stroke-width=".6"/>`).join('')
    + txt(196, 135, 'Norme', { anchor: 'middle', size: 8, weight: 700 }) + txt(196, 145, 'CSA B167', { anchor: 'middle', size: 6.5, fill: GRY }))
  ),

  'Charge nominale': svg(
    // pont et plaque
    girder(8, 232, 14) + H([2], `<g class="pr-cn-plate"><rect x="80" y="23" width="80" height="21" fill="${WHT}" stroke="${INK}" stroke-width="1"/>`
    + txt(120, 31.5, 'Charge nominale', { anchor: 'middle', size: 7.5, ls: 0 }) + txt(120, 41, '5 t', { anchor: 'middle', size: 8, weight: 800 }) + '</g>')
    // gauche : 4,2 t + 0,1 t : conforme
    + H([1, 3, 5], trolley(60, 14) + hook(60, 32, 76)
    + `<path class="pr-cn-acc" d="M60 76 L40 98 M60 76 L80 98" stroke="${GRN}" stroke-width="1.2"/>`
    + `<rect x="30" y="98" width="60" height="34" fill="${KRAFT}" stroke="${INK}" stroke-width="1.1"/>` + `<g class="pr-cn-w">${txt(60, 119, '4,2 t', { anchor: 'middle', size: 10, weight: 800 })}</g>`
    + `<g class="pr-cn-sum">${txt(60, 150, '4,2 t + 0,1 t = 4,3 t', { anchor: 'middle', size: 6.5, upper: false })}</g>` + ok(100, 84)
    // étiquette de l'élingue (point 5)
    + `<g class="pr-cn-tag"><path d="M48 89 l-8 2" stroke="${INK}" stroke-width=".6"/><rect x="22" y="86" width="18" height="11" fill="#fff" stroke="${INK}" stroke-width=".8"/>`
    + txt(31, 94, '5 t', { anchor: 'middle', size: 6, weight: 800, ls: 0 }) + '</g>')
    // droite : 6 t : surcharge
    + H([0], `<g class="pr-cn-lift">${hook(180, 32, 76)}`
    + `<path class="pr-cn-sling" d="M180 76 L158 98 M180 76 L202 98" stroke="${RED}" stroke-width="1.2"/>`
    + `<rect x="148" y="98" width="64" height="34" fill="#9aa0a6" stroke="${INK}" stroke-width="1.1"/>` + txt(180, 119, '6 t', { anchor: 'middle', size: 10, weight: 800, fill: '#fff' }) + '</g>' + trolley(180, 14)
    + `<g class="th-blink">${no(222, 84)}</g>` + txt(180, 150, 'Surcharge : ne levez pas', { anchor: 'middle', size: 6.5, upper: false, fill: RED }))
    + ground(6, 234, 133, { d: 3, step: 5 })
  ),

  'Élingage et angle des élingues': svg(
    [[40, 60, '1,15', GRN, [1, 2, 4]], [120, 45, '1,41', '#b07800', [1, 2]], [200, 30, '2', RED, [0, 1, 2]]].map(([cx, ang, f, col, ks], i) => {
      const yb = 118;
      const h = Math.tan(ang * Math.PI / 180) * 26;   // hauteur du crochet au-dessus des points d'attache
      const yh = yb - h;
      return H(ks, `<path class="pr-el-s" d="M${cx} ${yh} L${cx - 26} ${yb} M${cx} ${yh} L${cx + 26} ${yb}" stroke="${col}" stroke-width="1.8"/>`
        + hook(cx, Math.max(8, yh - 30), yh + 4)
        + `<rect x="${cx - 34}" y="${yb}" width="68" height="16" fill="${KRAFT}" stroke="${INK}" stroke-width="1"/>`
        + `<path d="M${cx + 26 - 12} ${yb} A12 12 0 0 0 ${r2(cx + 26 - 12 * Math.cos(ang * Math.PI / 180))} ${r2(yb - 12 * Math.sin(ang * Math.PI / 180))}" stroke="${INK}" stroke-width=".7"/>`
        + txt(cx + 8, yb - 3, `${ang}°`, { size: 6.5, weight: 700 })
        + `<g class="pr-el-f pr-el-f${i}">${txt(cx, 150, `× ${f}`, { anchor: 'middle', size: 10, weight: 800, fill: col, ls: 0 })}</g>`
        + txt(cx, 129, '2 t', { anchor: 'middle', size: 7, weight: 700 })
        // point 1 : 60° et 45° conviennent, 30° non
        + `<g class="pr-el-ok">${ang >= 45 ? ok(cx + 24, yh - 6, 0.8) : no(cx + 24, yh - 6, 0.8)}</g>`
        // point 4 : protections sur les arêtes de la charge (point 3 : sans nœud, point 5 : type d'élingage, sans dessin propre)
        + (i === 0 ? `<g class="pr-el-pad"><path d="M${cx - 30} ${yb + 5} V${yb - 1} H${cx - 21} M${cx + 30} ${yb + 5} V${yb - 1} H${cx + 21}" stroke="${BLU}" stroke-width="2.6" fill="none"/></g>` : ''));
    }).join('')
    + txt(120, 160, '', {})
  ),

  'Centre de gravité et crochet': svg(
    // gauche : crochet centré
    girder(8, 112, 10) + H([1, 2, 3], `<g class="pr-cg-lift">${hook(60, 28, 70)}`
    + `<path d="M60 70 L36 96 M60 70 L84 96" stroke="${INK}" stroke-width="1.1"/>`
    + `<rect x="22" y="96" width="76" height="24" fill="${KRAFT}" stroke="${INK}" stroke-width="1.1"/><path d="M22 96 h34 v24 h-34 z" fill="#b9a57d" stroke="${INK}" stroke-width=".6"/>`
    + `<g class="pr-cg-dot"><circle cx="60" cy="108" r="4" fill="${YEL}" stroke="${INK}" stroke-width="1"/></g>`
    + `<g class="pr-cg-latch"><path d="M55.5 68 l3.5 -4" stroke="${GRN}" stroke-width="1.6"/>${leader(56, 66, 34, 54)}${txt(6, 52, 'Linguet', { size: 5.5 })}</g></g>`
    + trolley(60, 10) + `<path d="M60 30 V140" stroke="${BLU}" stroke-width=".7" ${AXIS}/>` + ground(16, 104, 121, { d: 3, step: 5 })
    + `<g class="pr-cg-10">${arrow(16, 121, 16, 111, { c: BLU, s: 3.5 })}${txt(19, 116, 'Essai', { size: 5.5, fill: BLU, upper: false })}</g>`
    + `<g class="pr-cg-up">${arrow(44, 88, 44, 66, { c: GRN })}</g>`
    + ok(100, 76) + txt(60, 150, 'Crochet centré', { anchor: 'middle', size: 7, weight: 700 }))
    // droite : crochet décalé, la charge bascule
    + girder(128, 232, 10) + H([0], trolley(196, 10) + hook(196, 28, 70)
    + `<g class="pr-cg-tilt" style="transform-origin:196px 70px"><g transform="rotate(14 196 70)"><path d="M196 70 L172 96 M196 70 L220 96" stroke="${INK}" stroke-width="1.1"/>`
    + `<rect x="158" y="96" width="76" height="24" fill="${KRAFT}" stroke="${INK}" stroke-width="1.1"/><path d="M158 96 h34 v24 h-34 z" fill="#b9a57d" stroke="${INK}" stroke-width=".6"/>`
    + `<circle cx="180" cy="108" r="4" fill="${YEL}" stroke="${INK}" stroke-width="1"/></g></g>`
    + `<path d="M196 30 V140" stroke="${BLU}" stroke-width=".7" ${AXIS}/>`
    + `<g class="th-blink">${no(228, 64)}</g>` + txt(180, 150, 'Crochet décalé', { anchor: 'middle', size: 7, weight: 700, fill: RED }))
  ),

  'Balancement de la charge': svg(
    girder(6, 234, 12)
    + H([0, 1, 2, 3], `<g class="pr-trolley">${trolley(80, 12)}<g class="pr-pend" style="transform-origin:80px 30px">${hook(80, 30, 96)}`
    + `<path d="M80 96 L64 112 M80 96 L96 112" stroke="${INK}" stroke-width="1.1"/><rect x="56" y="112" width="48" height="20" fill="${KRAFT}" stroke="${INK}" stroke-width="1.1"/></g></g>`)
    + H([1], `<rect x="196" y="58" width="12" height="82" fill="${CONC}" stroke="${INK}" stroke-width="1"/>` + txt(202, 54, 'Colonne', { anchor: 'middle', size: 5.5 }))
    + H([0, 1], arrow(30, 150, 90, 150, { c: BLU }) + `<g class="pr-b-hard">${txt(96, 152, 'Démarrage brusque', { size: 6.5, upper: false })}</g>`
    + `<g class="pr-b-soft">${txt(96, 152, 'Démarrage en vitesse lente', { size: 6.5, upper: false })}</g>`)
    + `<path d="M80 30 V140" stroke="${BLU}" stroke-width=".6" ${AXIS}/>`
    + ground(4, 236, 140, { d: 3, step: 5 }).replace('M4 140 H236', 'M4 140 H236')
  ),

  'Zone de levage et personnes': svg(
    // vue en plan : travée, poste de travail, trajet
    `<rect x="10" y="16" width="220" height="124" fill="${CONC}" stroke="${INK}" stroke-width="1.2"/>`
    + txt(14, 12, 'Vue de dessus', { size: 6 })
    + H([0, 1, 6], `<rect x="92" y="56" width="56" height="44" fill="#fff" stroke="${RED}" stroke-width="1.2" stroke-dasharray="4 2"/>` + txt(120, 53, 'Poste de travail', { anchor: 'middle', size: 5.5, fill: RED })
    // point 6 : cônes autour de la zone
    + [[86, 60], [154, 60], [86, 104], [154, 104]].map(([x, y], i) => `<g class="pr-zl-cone" style="animation-delay:${(0.3 + i * 0.5).toFixed(1)}s"><path d="M${x} ${y - 6} l4 8 h-8 z" fill="${VEST}" stroke="${INK}" stroke-width=".7"/></g>`).join('')
    + `<circle cx="120" cy="78" r="7" fill="${VEST}" stroke="${INK}" stroke-width="1"/><circle cx="120" cy="78" r="3.4" fill="${YEL}" stroke="${INK}" stroke-width=".7"/>`)
    // trajet interdit (en ligne droite au-dessus de la personne)
    + H([0], `<path d="M30 78 H210" stroke="${RED}" stroke-width="1.2" stroke-dasharray="3 3" opacity=".8"/>` + `<g class="th-blink">${no(120, 110, 0.8)}</g>`
    + `<g class="pr-zl-bad"><rect x="24" y="72" width="12" height="12" fill="${KRAFT}" stroke="${INK}" stroke-width="1.2"/></g>`)
    // trajet sécuritaire (contourne le poste)
    + H([1], `<path d="M30 78 V30 H210 V78" stroke="${GRN}" stroke-width="2" stroke-dasharray="5 3"/>` + head(210, 80, 0, 1, GRN, 6) + ok(120, 30, 0.8)
    + `<g class="pr-zl-horn"><path d="M42 66 a6 6 0 0 1 0 8 M46 63 a10 10 0 0 1 0 14" stroke="${BLU}" stroke-width="1.2" fill="none"/></g>`
    + `<g class="pr-zl-good"><rect x="24" y="72" width="12" height="12" fill="${KRAFT}" stroke="${INK}" stroke-width="1.2"/></g>`)
    + `<rect x="22" y="70" width="16" height="16" fill="${KRAFT}" stroke="${INK}" stroke-width="1"/>` + txt(30, 98, 'Départ', { anchor: 'middle', size: 5.5 })
    + `<rect x="202" y="88" width="16" height="16" fill="none" stroke="${INK}" stroke-width="1" stroke-dasharray="2 2"/>` + txt(210, 114, 'Dépose', { anchor: 'middle', size: 5.5 })
    + txt(120, 152, 'Jamais de charge au-dessus d\'une personne', { anchor: 'middle', size: 7, upper: false, weight: 700 })
  ),

  'Communication et signaux': svg(
    ['monter', 'descendre', 'pont', 'chariot', 'arret', 'urgence'].map((id, i) => {
      const cx = 30 + (i % 3) * 78, base = i < 3 ? 76 : 152;
      // étiquette longue sur deux lignes (« Déplacer / le chariot »), pour garder 7,5 sans déborder de la colonne
      const lab = SIGNAL_LABEL[id], cut = lab.length > 10 ? lab.search(/ (le |d')|'/) : -1;
      const lines = cut < 0 ? [lab] : lab[cut] === "'" ? [lab.slice(0, cut - 1), lab.slice(cut - 1)] : [lab.slice(0, cut), lab.slice(cut + 1)];
      return H(id === 'urgence' ? [2, 3] : id === 'arret' ? [2, 4] : [2], `<g transform="translate(${cx} ${base - 10}) scale(.62) translate(-120 -150)">${SIGNAL_BODY[id]()}</g>`
        + lines.map((l, k) => txt(cx + 12, base + (lines.length > 1 ? -2.5 + k * 7.5 : 0), l, { anchor: 'middle', size: 5.8, weight: 700 })).join(''));
    }).join('')
  ),

  'Inspection et fin de course': svg(
    // câble, crochet et linguet, boîte de commande, fin de course
    girder(6, 160, 10) + trolley(60, 10)
    + H([2, 4], `<rect class="pr-in-ls" x="74" y="20" width="10" height="7" fill="${RED}" stroke="${INK}" stroke-width=".8"/>` + leader(79, 27, 100, 40) + txt(102, 42, 'Fin de course', { size: 5.5 }))
    + H([0, 1, 4], `<path class="pr-in-rope" d="M58.5 28 V88 M61.5 28 V88" stroke="${GRY}" stroke-width=".9"/>`
    + `<g class="pr-in-hook">${hook(60, 28, 100, { rope: false })}<path d="M54.5 88 l3.5 -4" stroke="${GRN}" stroke-width="1.2"/></g>`)
    + H([0, 1], leader(58, 54, 30, 50) + txt(4, 47, 'Câble', { size: 5.5 })
    + leader(56, 96, 26, 108) + txt(4, 116, 'Linguet', { size: 5.5 })
    + leader(61, 102, 92, 120) + txt(80, 129, 'Crochet', { size: 5.5 })
    + [[35, 44.5, 0.3], [44, 113.5, 0.9], [125, 126.5, 1.5]].map(([x, y, d]) => `<g class="pr-in-ok" style="animation-delay:${d}s">${ok(x, y, 0.5)}</g>`).join(''))
    // boîte de commande
    + H([2, 3], `<path d="M140 19 V58" stroke="${INK}" stroke-width=".8"/><rect x="128" y="58" width="24" height="56" rx="3" fill="${YEL}" stroke="${INK}" stroke-width="1.1"/>`
    + `<circle class="pr-in-es" cx="140" cy="67" r="5" fill="${RED}" stroke="${INK}" stroke-width=".8"/>`
    + [0, 1, 2].map((k) => `<rect x="132" y="${77 + k * 11}" width="7" height="7" fill="#222" /><rect x="141" y="${77 + k * 11}" width="7" height="7" fill="#222"/>`).join('')
    + leader(145, 66, 172, 60) + txt(174, 58, 'Arrêt', { size: 5.5 }) + txt(174, 66, "d'urgence", { size: 5.5 }) + leader(152, 96, 172, 98) + txt(174, 96, 'Boîte de', { size: 5.5 }) + txt(174, 104, 'commande', { size: 5.5 })
    // point 3 : étiquette « Hors service » sur la boîte de commande
    + `<g class="pr-in-tag"><path d="M140 114 V120" stroke="${INK}" stroke-width=".7"/><rect x="120" y="120" width="40" height="20" fill="#fff" stroke="${RED}" stroke-width="1.2"/>`
    + txt(140, 129, 'Hors', { anchor: 'middle', size: 5.5, fill: RED, weight: 800 }) + txt(140, 137, 'service', { anchor: 'middle', size: 5.5, fill: RED, weight: 800 }) + '</g>')
    // élingue
    + H([1], `<path d="M178 132 c10 -12 30 -12 40 0" stroke="${BLU}" stroke-width="4" fill="none"/>` + txt(198, 146, 'Élingues', { anchor: 'middle', size: 5.5 })
    + `<g class="pr-in-ok" style="animation-delay:2.1s">${ok(224, 143.5, 0.5)}</g>`
    + `<rect x="194" y="120" width="8" height="5" fill="#fff" stroke="${INK}" stroke-width=".5"/>`)
  ),

  'Énergie et cadenassage': svg(
    H([2], `<rect x="40" y="18" width="80" height="110" fill="${STEEL}" stroke="${INK}" stroke-width="1.3"/>`
    + txt(80, 32, 'Sectionneur', { anchor: 'middle', size: 7, weight: 700 }) + txt(80, 41, 'principal', { anchor: 'middle', size: 6 })
    + `<rect x="114" y="66" width="18" height="10" fill="${GRY}" stroke="${INK}" stroke-width="1"/>`
    + `<path class="pr-en-lever" d="M128 71 L148 96" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>`
    + txt(108, 60, 'Marche', { size: 5.5, anchor: 'end' }) + txt(108, 98, 'Arrêt', { size: 5.5, anchor: 'end', weight: 800 }))
    // cadenas et étiquette
    + H([1, 2], `<g class="pr-en-lock"><path class="pr-en-shackle" d="M150 100 v-8 a6 6 0 0 1 12 0 v8" stroke="${INK}" stroke-width="2" fill="none"/><rect x="146" y="100" width="20" height="16" rx="2" fill="${RED}" stroke="${INK}" stroke-width="1"/>`
    + `<path d="M156 116 v8" stroke="${INK}" stroke-width=".8"/><rect x="146" y="124" width="22" height="28" fill="#fff" stroke="${INK}" stroke-width="1"/>`
    + txt(157, 133, 'Danger', { anchor: 'middle', size: 5, fill: RED, weight: 800 }) + txt(157, 141, 'Ne pas', { anchor: 'middle', size: 4.4 }) + txt(157, 147, 'utiliser', { anchor: 'middle', size: 4.4 }) + '</g>')
    + H([0], `<g class="th-blink">${ok(196, 108)}</g>` + txt(196, 126, 'Cadenassé', { anchor: 'middle', size: 6, weight: 700 })
    + `<path d="M40 140 H120" stroke="${INK}" stroke-width=".7"/>` + txt(80, 150, 'Aucun démarrage possible', { anchor: 'middle', size: 6, upper: false }))
  ),
};


// Dessins des catégories de la page « Le pont roulant » : même style que les vignettes de la section Sécurité
// (trait noir, pont jaune, repères et étiquettes techniques). Cadre 240 × 120 (tuile plus basse, comme le chariot).
const csvg = (body, label) => `<svg class="th-svg" viewBox="0 0 240 120" fill="none" stroke-linejoin="round" role="img" aria-label="${label}">${body}</svg>`;
const col = (x, y1, y2) => `<rect x="${x - 4}" y="${y1}" width="8" height="${y2 - y1}" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>`;
export const CAT_ILLUS = [
  // Vue d'ensemble : colonnes, chemin de roulement, pont, chariot, crochet
  csvg(ground(8, 232, 112) + col(30, 22, 112) + col(210, 22, 112)
    + `<rect x="20" y="20" width="200" height="5" fill="${GRY}" stroke="${INK}" stroke-width=".8"/>`
    + girder(36, 204, 26) + trolley(132, 26) + hook(132, 44, 84)
    + `<rect x="118" y="88" width="28" height="22" fill="${KRAFT}" stroke="${INK}" stroke-width="1"/>`
    + leader(60, 30, 52, 52) + txt(36, 62, 'Pont', { size: 9 })
    + leader(140, 38, 176, 56) + txt(160, 66, 'Chariot', { size: 9 })
    + leader(26, 22, 8, 10) + txt(8, 8, 'Chemin de roulement', { size: 7.5 }), "Vue d'ensemble du pont roulant"),
  // Commandes et sécurité : boîte de commande, arrêt d'urgence, sectionneur
  csvg(`<path d="M70 4 V22" stroke="${GRY}" stroke-width="1.2"/><rect x="56" y="22" width="28" height="80" rx="4" fill="${YEL}" stroke="${INK}" stroke-width="1.2"/>`
    + `<circle cx="70" cy="34" r="7" fill="${RED}" stroke="${INK}"/>`
    + [50, 62, 74, 86].map((y) => `<rect x="61" y="${y}" width="8" height="7" fill="${GRY}" stroke="${INK}" stroke-width=".6"/><rect x="71" y="${y}" width="8" height="7" fill="${GRY}" stroke="${INK}" stroke-width=".6"/>`).join('')
    + `<rect x="160" y="30" width="40" height="54" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/><rect x="176" y="46" width="8" height="22" fill="${RED}" stroke="${INK}"/><path d="M164 92 h32" stroke="${INK}"/>`
    + leader(76, 34, 104, 22) + txt(96, 16, "Arrêt d'urgence", { size: 8 })
    + leader(84, 70, 108, 84) + txt(92, 96, 'Boîte de', { size: 8 }) + txt(92, 105, 'commande', { size: 8 })
    + txt(180, 104, 'Sectionneur', { size: 8, anchor: 'middle' }), "Commandes et sécurité : boîte de commande, arrêt d'urgence et sectionneur"),
  // Crochet et palan : chariot, tambour, câble, bloc-crochet
  csvg(girder(8, 232, 10)
    + `<rect x="80" y="19" width="80" height="20" fill="${STEEL}" stroke="${INK}" stroke-width="1.1"/>`
    + `<rect x="94" y="23" width="40" height="12" rx="6" fill="${WHT}" stroke="${INK}" stroke-width="1"/><path d="M100 23 v12 M106 23 v12 M112 23 v12 M118 23 v12 M124 23 v12" stroke="${GRY}" stroke-width=".6"/>`
    + hook(120, 39, 104)
    + leader(150, 30, 186, 40) + txt(172, 50, 'Chariot', { size: 9 })
    + leader(100, 29, 54, 48) + txt(14, 58, 'Tambour', { size: 9 })
    + leader(122, 70, 170, 78) + txt(158, 88, 'Câble', { size: 9 })
    + leader(125, 94, 170, 104) + txt(158, 114, 'Crochet', { size: 9 }), 'Crochet et palan : tambour, câble et crochet'),
  // Accessoires de levage : élingues, manille, charge
  csvg(hook(120, 2, 30) + `<path d="M118 30 L64 80 M122 30 L176 80" stroke="${BLU}" stroke-width="3"/>`
    + `<rect x="50" y="80" width="140" height="28" fill="${KRAFT}" stroke="${INK}" stroke-width="1.1"/>`
    + `<path d="M58 80 a6 6 0 0 1 12 0 M170 80 a6 6 0 0 1 12 0" stroke="${INK}" stroke-width="1.4"/>`
    + ground(8, 232, 112)
    + leader(90, 56, 40, 50) + txt(8, 46, 'Élingue', { size: 9 })
    + leader(176, 78, 204, 62) + txt(188, 56, 'Manille', { size: 9 }), 'Accessoires de levage : élingues et manille'),
  // Structure : poutres, sommiers, butoir de fin de voie
  csvg(`<rect x="8" y="58" width="224" height="5" fill="${GRY}" stroke="${INK}" stroke-width=".8"/>`
    + `<rect x="30" y="40" width="34" height="18" fill="${YEL}" stroke="${INK}" stroke-width="1.1"/><circle cx="38" cy="58" r="4" fill="${WHT}" stroke="${INK}"/><circle cx="56" cy="58" r="4" fill="${WHT}" stroke="${INK}"/>`
    + girder(64, 196, 42) + girder(64, 196, 30)
    + `<rect x="196" y="40" width="20" height="18" fill="${YEL}" stroke="${INK}" stroke-width="1.1"/>`
    + `<rect x="220" y="46" width="10" height="12" fill="${RED}" stroke="${INK}" stroke-width="1"/>`
    + leader(110, 36, 104, 84) + txt(84, 94, 'Poutres', { size: 9 })
    + leader(46, 46, 34, 84) + txt(14, 94, 'Sommier', { size: 9 })
    + leader(225, 52, 206, 84) + txt(180, 94, 'Butoir', { size: 9 }), 'Structure du pont : poutres, sommiers et butoir'),
];


// Dessins propres à certaines règles d'or (page Révision), quand aucune fiche de sécurité ne montre la règle.
// Clé fixe (art: { gold: n } dans GOLDEN_RULES ; n ne suit pas le rang de la règle). Même cadre et même style que les fiches (240 × 160).
const box = (x, y, w, h, fill = KRAFT) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${INK}" stroke-width="1.1"/>`;
const sling = (x, y1, y2, hw, c = BLU) => `<path d="M${x} ${y1} L${x - hw} ${y2} M${x} ${y1} L${x + hw} ${y2}" stroke="${c}" stroke-width="1.4"/>`;
const sx = (cx, base, s, body) => `<g transform="translate(${cx} ${base}) scale(${s}) translate(${-cx} ${-base})">${body}</g>`;
const waves = (x, y) => `<g class="th-horn"><path d="M${x} ${y - 6} a8 8 0 0 1 0 12 M${x + 5} ${y - 10} a13 13 0 0 1 0 20 M${x + 10} ${y - 14} a18 18 0 0 1 0 28" stroke="${RED}" stroke-width="1.3" fill="none"/></g>`;
export const GOLD_ILLUS = {
  // Règle « Klaxonnez, puis faites passer la charge à côté des personnes » : ne passez jamais une charge au-dessus d'une personne : trajet au-dessus du travailleur (non), trajet qui le contourne (oui)
  4: svg(girder(8, 232, 10)
    // gauche : la charge passe au-dessus de la personne
    + trolley(42, 10) + hook(42, 28, 58) + sling(42, 58, 74, 14) + box(24, 74, 36, 22)
    + `<path d="M62 85 H110" stroke="${RED}" stroke-width="1.6" stroke-dasharray="4 3"/>` + head(116, 85, 1, 0, RED)
    + `<rect x="74" y="74" width="36" height="22" fill="none" stroke="${RED}" stroke-width=".9" stroke-dasharray="3 2"/>`
    + sx(92, 148, 0.7, person(92, 148)) + `<g class="th-blink">${no(110, 56)}</g>`
    + txt(64, 156, 'Au-dessus : non', { anchor: 'middle', size: 6.5, fill: RED, upper: false })
    // droite : la personne est hors du trajet, la charge passe loin d'elle
    + `<path d="M126 18 V146" stroke="${GRY}" stroke-width=".6" stroke-dasharray="2 3"/>`
    + trolley(192, 10) + hook(192, 28, 58) + sling(192, 58, 74, 14) + box(174, 74, 36, 22)
    + arrow(212, 85, 232, 85, { c: GRN, w: 1.6 })
    + sx(144, 148, 0.7, person(144, 148)) + arrow(160, 136, 132, 136, { c: GRN, w: 1 })
    + ok(162, 104) + txt(182, 156, 'Personne hors du trajet', { anchor: 'middle', size: 6.5, fill: GRN, upper: false })
    + ground(6, 234, 148, { d: 3, step: 5 })),

  // Règle « Ne montez jamais » : ne montez jamais sur la charge ou sur le crochet
  5: svg(girder(8, 232, 10)
    // gauche : personne debout sur la charge
    + trolley(62, 10) + hook(62, 28, 64) + sling(62, 64, 96, 26) + box(30, 96, 64, 26)
    + sx(62, 96, 0.55, person(62, 96, `<path d="M${62 - 7} ${96 - 46} L${62 - 16} ${96 - 34} M${62 + 7} ${96 - 46} L${62 + 4} ${96 - 64 + 24}"/>`))
    + `<g class="th-blink">${no(104, 58)}</g>`
    + txt(62, 146, 'Sur la charge : non', { anchor: 'middle', size: 6.5, fill: RED, upper: false })
    // droite : personne accrochée au crochet
    + `<path d="M124 18 V140" stroke="${GRY}" stroke-width=".6" stroke-dasharray="2 3"/>`
    + trolley(178, 10) + hook(178, 28, 64)
    + sx(178, 112, 0.55, person(178, 112, `<path d="M${178 - 6} ${112 - 46} L${178 - 2} ${112 - 82} M${178 + 6} ${112 - 46} L${178 + 2} ${112 - 82}"/>`))
    + `<g class="th-blink">${no(214, 58)}</g>`
    + txt(178, 146, 'Sur le crochet : non', { anchor: 'middle', size: 6.5, fill: RED, upper: false })
    + ground(6, 234, 124, { d: 3, step: 5 })),

  // Klaxon (ancienne règle, fondue dans la règle « Klaxonnez, puis… » ; dessin gardé en réserve) : 1. klaxon, 2. les personnes s'éloignent, 3. le pont part
  7: svg(girder(8, 232, 12) + trolley(70, 12) + hook(70, 30, 62)
    + `<rect x="96" y="22" width="12" height="9" fill="${GRY}" stroke="${INK}" stroke-width=".8"/>` + waves(110, 26)
    + num(8, 26, 1) + txt(22, 34, 'Klaxon', { size: 7 })
    + arrow(150, 40, 214, 40, { c: BLU, w: 1.6 }) + num(150, 46, 3) + txt(164, 54, 'Le pont part', { size: 7 })
    // boîte de commande tenue par le pontier, bouton du klaxon allumé
    + `<rect x="30" y="80" width="16" height="36" rx="2" fill="${YEL}" stroke="${INK}" stroke-width="1"/>`
    + `<circle cx="38" cy="87" r="3" fill="${RED}" stroke="${INK}" stroke-width=".6"/><rect class="th-blink" x="34" y="94" width="8" height="5" fill="${BLU}" stroke="${INK}" stroke-width=".6"/>`
    + `<path d="M38 80 V66" stroke="${GRY}" stroke-width=".8"/>` + sx(54, 150, 0.75, person(54, 150))
    // travailleur alerté qui s'éloigne de la travée
    + sx(170, 150, 0.75, person(170, 150)) + arrow(186, 128, 226, 128, { c: GRN, w: 1.2 })
    + num(150, 84, 2) + txt(164, 92, 'Les personnes', { size: 6.5, upper: false }) + txt(164, 100, "s'éloignent", { size: 6.5, upper: false })
    + ground(6, 234, 150, { d: 3, step: 5 })),

  // Règle « Déposez la charge » : ne laissez jamais une charge suspendue sans surveillance : pontier qui part (non), charge déposée (oui)
  9: svg(girder(8, 232, 10)
    + trolley(58, 10) + hook(58, 28, 60) + sling(58, 60, 78, 18) + box(36, 78, 44, 26)
    + sx(98, 148, 0.7, person(98, 148)) + arrow(108, 120, 122, 120, { c: RED, w: 1.2 })
    + `<g class="th-blink">${no(92, 52)}</g>`
    + txt(64, 158, 'Pontier parti : non', { anchor: 'middle', size: 5.6, fill: RED, upper: false })
    + `<path d="M130 18 V146" stroke="${GRY}" stroke-width=".6" stroke-dasharray="2 3"/>`
    // droite : la charge est posée sur des cales, le crochet est remonté
    + trolley(184, 10) + hook(184, 28, 52)
    + box(162, 114, 44, 26) + `<rect x="166" y="140" width="10" height="8" fill="${GRY}" stroke="${INK}" stroke-width=".8"/><rect x="192" y="140" width="10" height="8" fill="${GRY}" stroke="${INK}" stroke-width=".8"/>`
    + ok(220, 100) + txt(184, 158, 'Charge sur des cales', { anchor: 'middle', size: 5.6, fill: GRN, upper: false })
    + ground(6, 234, 148, { d: 3, step: 5 })),
};
