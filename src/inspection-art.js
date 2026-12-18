// Dessins de l'inspection avant utilisation (comme le chariot, src/inspection-art.js du chariot) : un par point
// de vérification, en version conforme ou défectueuse. La défectuosité est dessinée sans être nommée : c'est au
// participant de la repérer. Style : dessin technique de manuel (traits d'encre, angles droits, sol hachuré).
// Repère : viewBox 200 × 130, sol à y = 118.

const INK = '#23272b', MUTE = '#4a4f55', Y = '#f5b800', STEEL = '#d6d6d0', PAPER = '#fbfaf7', DARK = '#4a4f55',
  RED = '#c62828', GRN = '#2e7d32', SLING = '#5b3fa0';

const svg = (body) => `<svg class="ic-svg" viewBox="0 0 200 130" aria-hidden="true" stroke-linejoin="miter" stroke-linecap="butt">${body}</svg>`;

// Sol : trait d'encre et hachures à 45° (identifiant unique par dessin et par variante).
const ground = (u, y = 118) => `<defs><pattern id="ic-h-${u}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="${INK}" stroke-width=".6"/></pattern></defs>
  <rect x="0" y="${y}" width="200" height="${130 - y}" fill="url(#ic-h-${u})"/><line x1="0" y1="${y}" x2="200" y2="${y}" stroke="${INK}" stroke-width="1.4"/>`;

// Étiquette technique : texte en capitales, ligne de rappel et point sur la pièce.
const tag = (t, x, y, anchor = 'start') => `<text x="${x}" y="${y}" fill="${INK}" font-size="7.5" font-weight="600" letter-spacing=".04em" text-anchor="${anchor}">${t}</text>`;
const lead = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width=".75" fill="none"/><circle cx="${x2}" cy="${y2}" r="1.5" fill="${INK}"/>`;

// Pointe de flèche pleine, orientée en degrés (0 = vers la droite).
const head = (x, y, deg, s = 1) => `<path d="M0 0 L${-6 * s} ${-2.6 * s} L${-6 * s} ${2.6 * s} Z" fill="${INK}" transform="translate(${x} ${y}) rotate(${deg})"/>`;
const arrow = (x1, y1, x2, y2, w = 2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="${w}" fill="none"/>${head(x2, y2, Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, 1.2)}`;
const dim = (x1, x2, y) => `<path d="M${x1 + 5} ${y} H${x2 - 5}" stroke="${INK}" stroke-width=".8"/>${head(x2, y, 0, 0.8)}${head(x1, y, 180, 0.8)}<path d="M${x1} ${y - 5} v10 M${x2} ${y - 5} v10" stroke="${INK}" stroke-width=".6"/>`;

// Doigt qui appuie (vu de côté, vers le bas) au point x, y.
const finger = (x, y) => `<path d="M${x - 5} ${y - 30} V${y - 4} Q${x - 5} ${y} ${x} ${y} Q${x + 5} ${y} ${x + 5} ${y - 4} V${y - 30}" fill="#e8c4a0" stroke="${INK}" stroke-width="1.1"/>
  <path d="M${x - 3} ${y - 6} H${x + 3}" stroke="${INK}" stroke-width=".6"/>`;

// Boîte de commande pendante (vue de face) : câble, arrêt d'urgence, puis les boutons par paires.
// press : bouton enfoncé par un doigt ('n', 'estop', 'horn').
function pendant(x, y, press = '') {
  const w = 44, btn = (bx, by, t, k) => `<rect x="${bx}" y="${by}" width="15" height="11" fill="${press === k ? MUTE : INK}"/>
    <text x="${bx + 7.5}" y="${by + 8.3}" fill="${PAPER}" font-size="7" font-weight="700" text-anchor="middle">${t}</text>`;
  let s = `<path d="M${x + w / 2} 0 V${y}" stroke="${INK}" stroke-width="2"/>
    <rect x="${x}" y="${y}" width="${w}" height="96" rx="6" fill="${Y}" stroke="${INK}" stroke-width="1.4"/>
    <circle cx="${x + w / 2}" cy="${y + 15}" r="${press === 'estop' ? 6.5 : 8}" fill="${RED}" stroke="${INK}" stroke-width="1.2"/>
    ${btn(x + 5, y + 30, '▲', 'up')}${btn(x + 24, y + 30, '▼', 'down')}
    ${btn(x + 5, y + 46, 'N', 'n')}${btn(x + 24, y + 46, 'S', 's')}
    ${btn(x + 5, y + 62, 'O', 'o')}${btn(x + 24, y + 62, 'E', 'e')}
    <rect x="${x + 5}" y="${y + 78}" width="15" height="11" fill="${GRN}"/>${btn(x + 24, y + 78, '♪', 'horn')}`;
  const at = { n: [x + 12.5, y + 50], estop: [x + w / 2, y + 12], horn: [x + 31.5, y + 82] }[press];
  if (at) s += finger(at[0], at[1]);
  return s;
}

// Pont vu de dessus (nord en haut) : rails du chemin de roulement, poutre et chariot. y0 : position de la poutre.
const topView = (x0, x1, y0, ghost) => `
  <path d="M${x0} 8 V122 M${x1} 8 V122" stroke="${INK}" stroke-width="2.4"/>
  ${ghost !== undefined ? `<rect x="${x0 - 4}" y="${ghost}" width="${x1 - x0 + 8}" height="12" fill="none" stroke="${MUTE}" stroke-width="1" stroke-dasharray="3 2"/>` : ''}
  <rect x="${x0 - 4}" y="${y0}" width="${x1 - x0 + 8}" height="12" fill="${Y}" stroke="${INK}" stroke-width="1.3"/>
  <rect x="${(x0 + x1) / 2 - 8}" y="${y0 - 3}" width="16" height="18" fill="${STEEL}" stroke="${INK}" stroke-width="1.1"/>
  <text x="${(x0 + x1) / 2}" y="16" fill="${INK}" font-size="10" font-weight="800" text-anchor="middle">N</text>
  <text x="${(x0 + x1) / 2}" y="126" fill="${MUTE}" font-size="8" font-weight="700" text-anchor="middle">S</text>`;

// Crochet (vue de face) : tige, bec ; open = bec ouvert (déformé) ; latch : 'ok', 'gap' ou 'broken'.
function hook(open, latch) {
  const tip = open ? 'L160 56' : 'V62';
  const shape = `M100 22 V80 A21 21 0 0 0 142 80 ${tip}`;
  let s = `<rect x="88" y="6" width="24" height="16" fill="${STEEL}" stroke="${INK}" stroke-width="1.3"/>
    <path d="${shape}" stroke="${INK}" stroke-width="14" fill="none"/><path d="${shape}" stroke="${STEEL}" stroke-width="11" fill="none"/>`;
  if (latch === 'ok') s += `<path d="M108 42 L${open ? 150 : 140} 58" stroke="${INK}" stroke-width="4.2"/><path d="M108 42 L${open ? 150 : 140} 58" stroke="${Y}" stroke-width="2.2"/>`;
  else if (latch === 'gap') s += `<path d="M108 42 L138 54" stroke="${INK}" stroke-width="4.2"/><path d="M108 42 L138 54" stroke="${Y}" stroke-width="2.2"/>`;
  else s += `<path d="M108 42 L118 64" stroke="${INK}" stroke-width="4.2"/><path d="M108 42 L118 64" stroke="${Y}" stroke-width="2.2"/>
    <path d="M118 64 l-3 4 l4 1 l-2 4" stroke="${INK}" stroke-width=".9" fill="none"/>`;
  return s;
}

const ART = {
  // chemin de roulement, colonne et sol : trajet libre, ou échelle appuyée contre la poutre de roulement
  zone: (bad, u) => svg(`${ground(u)}
    <rect x="0" y="14" width="200" height="12" fill="${Y}" stroke="${INK}" stroke-width="1.4"/>
    <path d="M0 10 H200" stroke="${INK}" stroke-width="2.4"/>
    <rect x="164" y="26" width="12" height="92" fill="${STEEL}" stroke="${INK}" stroke-width="1.3"/>
    ${tag('CHEMIN DE ROULEMENT', 6, 36)}
    <rect x="22" y="96" width="30" height="22" fill="#c9a16a" stroke="${INK}" stroke-width="1.2"/><path d="M22 102 H52 M22 112 H52" stroke="${INK}" stroke-width=".7"/>
    <path d="M60 117 H150" stroke="${Y}" stroke-width="2.4" stroke-dasharray="8 5"/>
    ${bad ? `<g stroke="${INK}" stroke-width="1.6" fill="none"><path d="M112 118 L150 26 M124 118 L160 30"/>
      ${[0.15, 0.3, 0.45, 0.6, 0.75, 0.9].map((k) => `<path d="M${112 + 38 * k} ${118 - 92 * k} L${124 + 36 * k} ${118 - 88 * k}"/>`).join('')}</g>` : ''}`),

  // plaque de charge nominale sur la poutre du pont
  plaque: (bad) => svg(`
    <rect x="6" y="22" width="188" height="70" fill="${Y}" stroke="${INK}" stroke-width="1.5"/>
    <path d="M6 30 H194 M6 84 H194" stroke="${INK}" stroke-width=".8"/>
    ${tag('POUTRE DU PONT', 100, 108, 'middle')}
    ${bad ? `<rect x="62" y="36" width="76" height="42" fill="none" stroke="${MUTE}" stroke-width="1" stroke-dasharray="4 3"/>
      ${[[67, 41], [133, 41], [67, 73], [133, 73]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${INK}"/>`).join('')}`
    : `<rect x="62" y="36" width="76" height="42" fill="${PAPER}" stroke="${INK}" stroke-width="1.4"/>
      ${[[67, 41], [133, 41], [67, 73], [133, 73]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${MUTE}"/>`).join('')}
      <text x="100" y="66" fill="${INK}" font-size="24" font-weight="800" text-anchor="middle">5 t</text>`}`),

  // tambour et câble de levage : torons réguliers, ou fils cassés et écrasement
  cable: (bad) => {
    let wraps = '';
    for (let x = 36; x < 164; x += 6) wraps += `<path d="M${x} 12 l4 34" stroke="${INK}" stroke-width=".8"/>`;
    let strands = '';
    for (let y = 52; y < 128; y += 6) strands += `<path d="M93 ${y} l14 5" stroke="${INK}" stroke-width=".8"/>`;
    return svg(`
    <rect x="30" y="10" width="140" height="38" fill="${STEEL}" stroke="${INK}" stroke-width="1.4"/>${wraps}
    <rect x="24" y="6" width="6" height="46" fill="${DARK}" stroke="${INK}" stroke-width="1.1"/><rect x="170" y="6" width="6" height="46" fill="${DARK}" stroke="${INK}" stroke-width="1.1"/>
    <rect x="93" y="48" width="14" height="82" fill="${STEEL}" stroke="${INK}" stroke-width="1.3"/>${strands}
    ${tag('TAMBOUR', 186, 64, 'end')}${lead(170, 61, 160, 46)}${tag('CÂBLE', 140, 96)}${lead(138, 93, 107, 90)}
    ${bad ? `<path d="M93 76 l-9 -5 M93 80 l-10 2 M107 78 l9 -6 M107 82 l11 1 M93 84 l-7 6" stroke="${INK}" stroke-width="1.1" fill="none"/>
      <rect x="88" y="100" width="24" height="10" fill="${DARK}" stroke="${INK}" stroke-width="1.2"/><path d="M89 105 H111" stroke="${PAPER}" stroke-width=".6"/>` : ''}`);
  },

  // crochet : ouverture du bec
  crochet: (bad) => svg(`${hook(bad, bad ? 'gap' : 'ok')}
    ${dim(107, bad ? 160 : 135, 116)}${tag('OUVERTURE', 30, 119)}
    ${tag('LINGUET', 160, 40)}${lead(158, 38, 126, 50)}`),
  // crochet : linguet (fermé sur le bec, ou cassé et ouvert)
  linguet: (bad) => svg(`${hook(false, bad ? 'broken' : 'ok')}
    ${tag('LINGUET', 160, 40)}${lead(158, 38, bad ? 113 : 126, bad ? 52 : 50)}${tag('CROCHET', 40, 110)}${lead(74, 107, 101, 98)}`),

  // sangle et son étiquette
  elingue: (bad) => {
    let st = '';
    for (let x = 18; x < 184; x += 8) st += `<path d="M${x} 46 h4 M${x} 72 h4" stroke="${PAPER}" stroke-width=".9"/>`;
    return svg(`
    <path d="M10 42 H190 V76 H10 Z" fill="${SLING}" stroke="${INK}" stroke-width="1.4"/>${st}
    ${bad ? `<path d="M128 76 L136 58 L144 76 Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.1"/><path d="M131 70 l-2 3 M141 70 l2 3 M134 64 l-2 -2 M138 64 l2 -2" stroke="${INK}" stroke-width=".7"/>
      <path d="M52 76 H92 V96 L88 100 L84 96 L78 102 L72 96 L66 101 L60 96 L52 100 Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.1"/>
      <path d="M58 84 l6 4 M72 82 l10 6 M62 92 l4 -3" stroke="${MUTE}" stroke-width=".9"/>`
    : `<rect x="52" y="76" width="40" height="28" fill="${PAPER}" stroke="${INK}" stroke-width="1.1"/>
      <text x="72" y="88" fill="${INK}" font-size="8" font-weight="800" text-anchor="middle">2000 kg</text><path d="M57 94 H87 M57 99 H80" stroke="${INK}" stroke-width=".8"/>`}
    ${tag('ÉTIQUETTE', 100, 120)}${lead(112, 113, 88, 100)}${tag('SANGLE', 150, 34)}`);
  },

  // bouton relâché : il remonte, ou il reste enfoncé
  bouton: (bad) => svg(`${pendant(16, 20)}
    <rect x="96" y="66" width="80" height="30" fill="${Y}" stroke="${INK}" stroke-width="1.4"/>
    <rect x="122" y="${bad ? 62 : 46}" width="28" height="${bad ? 8 : 24}" fill="${INK}"/>
    <rect x="118" y="66" width="36" height="4" fill="${DARK}" stroke="${INK}" stroke-width=".8"/>
    ${finger(136, bad ? 50 : 36)}
    ${arrow(162, 40, 162, 16, 1.6)}
    ${tag('BOUTON', 136, 112, 'middle')}`),

  // bouton N : le pont va vers le nord, ou vers le sud
  direction: (bad) => svg(`${pendant(16, 20, 'n')}
    ${topView(110, 190, 62, 62)}
    ${bad ? arrow(150, 80, 150, 108) : arrow(150, 58, 150, 28)}`),

  // arrêt d'urgence enfoncé : le pont s'arrête, ou il continue
  estop: (bad) => svg(`${pendant(16, 20, 'estop')}
    ${topView(110, 190, bad ? 42 : 62, bad ? 62 : undefined)}
    ${bad ? arrow(150, 38, 150, 22) : `<path d="M126 84 H174 M126 90 H174" stroke="${INK}" stroke-width="2.2"/>`}`),

  // klaxon : il sonne, ou il reste muet
  klaxon: (bad) => svg(`${pendant(16, 20, 'horn')}
    <rect x="90" y="14" width="106" height="14" fill="${Y}" stroke="${INK}" stroke-width="1.4"/>
    <path d="M118 28 V38 H128 C140 38 150 32 158 26 V62 C150 56 140 50 128 50 H118 Z" fill="${DARK}" stroke="${INK}" stroke-width="1.3"/>
    ${tag('KLAXON', 138, 76, 'middle')}
    ${bad ? `<text x="176" y="52" fill="${MUTE}" font-size="16" font-weight="800">…</text>`
    : `<path class="ic-wave" d="M166 36 q6 8 0 16 M174 30 q10 14 0 28 M182 24 q14 20 0 40" stroke="${INK}" stroke-width="1.6" fill="none"/>`}`),

  // frein : bouton relâché, la charge reste au repère, ou elle descend
  frein: (bad, u) => svg(`${ground(u)}
    <rect x="166" y="0" width="12" height="118" fill="${STEEL}" stroke="${INK}" stroke-width="1.3"/>
    <path d="M150 70 H190" stroke="${RED}" stroke-width="2"/>${tag('REPÈRE', 148, 66, 'end')}
    <path d="M90 0 V${bad ? 50 : 34}" stroke="${INK}" stroke-width="2.4"/>
    <g transform="translate(0 ${bad ? 16 : 0})">
      <rect x="80" y="34" width="20" height="12" fill="${DARK}" stroke="${INK}" stroke-width="1.2"/>
      <path d="M90 46 V52 M90 52 L66 70 M90 52 L114 70" stroke="${INK}" stroke-width="1.6" fill="none"/>
    </g>
    <rect x="56" y="${bad ? 86 : 70}" width="68" height="30" fill="#c9a16a" stroke="${INK}" stroke-width="1.3"/>
    ${bad ? `<rect x="56" y="70" width="68" height="30" fill="none" stroke="${MUTE}" stroke-width="1" stroke-dasharray="3 2"/>${arrow(140, 78, 140, 100, 1.6)}` : ''}
    <path d="M124 70 H150" stroke="${RED}" stroke-width="1" stroke-dasharray="3 2"/>`),

  // fin de course haute : la montée s'arrête sous le tambour, ou le bloc-crochet monte jusqu'au tambour
  fdc: (bad) => {
    const by = bad ? 40 : 76;
    return svg(`
    <rect x="48" y="6" width="104" height="28" fill="${STEEL}" stroke="${INK}" stroke-width="1.4"/>
    ${[54, 66, 78, 90, 102, 114, 126, 138].map((x) => `<path d="M${x} 6 l4 28" stroke="${INK}" stroke-width=".8"/>`).join('')}
    ${tag('TAMBOUR', 4, 22)}
    <path d="M94 34 V${by} M106 34 V${by}" stroke="${INK}" stroke-width="1.6"/>
    <rect x="84" y="${by}" width="32" height="20" fill="${DARK}" stroke="${INK}" stroke-width="1.3"/>
    <path d="M100 ${by + 20} v8 a8 8 0 1 0 8 8" stroke="${INK}" stroke-width="3" fill="none"/>
    ${tag('BLOC-CROCHET', 124, by + 14)}
    ${bad ? arrow(70, 80, 70, 46) : `<path d="M70 38 V${by - 2}" stroke="${INK}" stroke-width=".8"/>${head(70, 38, -90, 0.8)}${head(70, by - 2, 90, 0.8)}`}`);
  },
};

// Cartes (INSPECTION, src/data.js) → dessins. Une carte qui réunit plusieurs vérifications a un dessin par
// défectuosité possible (variante v, dans l'ordre de bad) ; la variante est tirée au hasard pour chaque carte,
// conforme ou non : le dessin choisi ne trahit pas la réponse.
const CARDS = {
  crochet: ['crochet', 'linguet'],
  boite: ['bouton', 'direction'],
  urgence: ['estop', 'klaxon'],
  frein: ['frein', 'fdc'],
};

export function inspectionViews(id) { return (CARDS[id] || [id]).length; }

export function inspectionArt(id, bad, v = 0) {
  const views = CARDS[id] || [id], key = views[v % views.length];
  const f = ART[key];
  return f ? f(!!bad, `${key}-${bad ? 'd' : 'c'}`) : '';
}
