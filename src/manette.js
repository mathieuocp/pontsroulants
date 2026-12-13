// Manette de jeu dessinée (modèle du chariot élévateur, demande 224) : chaque bouton porte le dessin de la
// fonction du pont qu'il commande. Correspondance réelle : Input.read() dans src/main.js (disposition « standard »).
// Noms des boutons en français ; le marquage imprimé sur la manette entre parenthèses (Loi 101).

// Icônes des fonctions (grille 24 × 24, trait blanc ; .f = forme pleine)
const IC = {
  pontN: '<path d="M4 16h16" stroke-width="3.2"/><path d="M12 12V3M8.5 6.5 12 3l3.5 3.5"/>',
  pontS: '<path d="M4 8h16" stroke-width="3.2"/><path d="M12 12v9M8.5 17.5 12 21l3.5-3.5"/>',
  chE: '<path d="M2 7h20"/><rect x="5" y="8" width="6" height="5" rx="1"/><path d="M13 17h8M18 14l3 3-3 3"/>',
  chO: '<path d="M2 7h20"/><rect x="13" y="8" width="6" height="5" rx="1"/><path d="M11 17H3M6 14l-3 3 3 3"/>',
  // pont vu de dessus : la poutre (pont) va vers le nord ou le sud, le chariot glisse dessus vers l'est ou l'ouest
  move: '<path d="M2.5 12h19" stroke-width="3"/><rect x="9.5" y="9.5" width="5" height="5" rx="1" class="f"/><path d="M12 7.5V1.5M9.5 4 12 1.5 14.5 4M12 16.5v6M9.5 20l2.5 2.5 2.5-2.5"/>',
  // crochet et flèches : monter (↑), descendre (↓)
  hoist: '<path d="M11 6v9a3.5 3.5 0 1 1-3.5-3.5"/><path d="M18 2.5v8M15.5 5 18 2.5 20.5 5M18 13.5v8M15.5 19l2.5 2.5 2.5-2.5"/>',
  fast: '<path d="M4 6l6 6-6 6M12 6l6 6-6 6"/>',
  // klaxon : un cornet (jamais un haut-parleur, réservé au son)
  horn: '<path d="M2.5 10.2h4.5v3.6H2.5z" class="f"/><path d="M7 10.2c5 0 9.5-2.2 13.5-6v15.6c-4-3.8-8.5-6-13.5-6z" class="f"/>',
  rig: '<path d="M12 2v4"/><circle cx="12" cy="7.5" r="1.6"/><path d="M11 9 5 17M13 9l6 8"/><rect x="3" y="17" width="18" height="5" rx="1"/>',
  estop: '<circle cx="12" cy="12" r="9"/><path d="M7 12h10" stroke-width="3.2"/>',
  on: '<path d="M8.5 6v12l10-6z" class="f"/>',
  cam: '<rect x="2.5" y="7" width="19" height="13" rx="2"/><path d="M8 7l1.6-3h4.8L16 7"/><circle cx="12" cy="13.5" r="3.6"/>',
  pause: '<path d="M8.5 6v12M15.5 6v12" stroke-width="3"/>',
};
const ic = (k, x, y, s, cls = '') => `<g class="pi ${cls}" transform="translate(${x - 12 * s} ${y - 12 * s}) scale(${s})">${IC[k] || ''}</g>`;

// Boutons : nom français (marquage Xbox), fonction, icône, couleur. Équivalents PlayStation dans la légende.
const BTN = {
  a: { name: 'bouton du bas (A)', mark: 'A', fn: 'Klaxon', icon: 'horn', color: '#2f6fd6' },
  b: { name: 'bouton de droite (B)', mark: 'B', fn: "Arrêt d'urgence", icon: 'estop', color: '#d9342b' },
  x: { name: 'bouton de gauche (X)', mark: 'X', fn: 'Élinguer, retirer les élingues', icon: 'rig', color: '#f5a300', dark: true },
  y: { name: 'bouton du haut (Y)', mark: 'Y', fn: 'Caméra', icon: 'cam', color: '#f2c200', dark: true },
  view: { name: 'bouton Affichage ⧉', mark: '⧉', fn: "Marche : réarmer après l'arrêt d'urgence", icon: 'on', color: '#2e9e4f' },
  menu: { name: 'bouton Menu ☰', mark: '☰', fn: 'Pause', icon: 'pause', color: '#2a3039' },
  lb: { name: 'bouton supérieur gauche (LB)', mark: 'LB' },
  rb: { name: 'bouton supérieur droit (RB)', mark: 'RB' },
};
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const low = (t) => t.charAt(0).toLowerCase() + t.slice(1);
const cross = (x, y, w, L) => `M${x - w},${y - L} h${2 * w} v${L - w} h${L - w} v${2 * w} h${w - L} v${L - w} h${-2 * w} v${w - L} h${w - L} v${-2 * w} h${L - w} Z`;
const BODY = 'M300,166 Q450,148 600,166 Q662,176 684,232 L734,384 Q748,446 702,452 Q662,456 630,402 L600,352 Q450,336 300,352 L270,402 Q238,456 198,452 Q152,446 166,384 L216,232 Q238,176 300,166 Z';

// Petite manette dessinée : chaque bouton montre la fonction du pont (gris et marquage seul si le bouton est libre)
export function padIconsSVG() {
  const btn = (id, x, y, r, s) => {
    const b = BTN[id], t = `${cap(b.name)} : ${low(b.fn)}`;
    return `<g class="pbtn" data-b="${id}"><title>${t}</title><circle cx="${x}" cy="${y}" r="${r + 7}" class="pd-halo"/><circle cx="${x}" cy="${y}" r="${r}" fill="${b.color}" class="pd-face"/>${ic(b.icon, x, y, s, b.dark ? 'dark' : '')}</g>`;
  };
  const bump = (id, x) => `<g class="pbtn" data-b="${id}"><title>${cap(BTN[id].name)} : libre</title><rect x="${x}" y="138" width="138" height="34" rx="15" class="pd-bump" style="fill:#5b6470"/><text x="${x + 69}" y="161" text-anchor="middle" class="pd-mark" style="fill:#e3e8ee;font:700 17px sans-serif">${BTN[id].mark}</text></g>`;
  const stk = (id, x, y, k, ring, t) => `<g class="pbtn" data-b="${id}"><title>${t}</title><circle cx="${x}" cy="${y}" r="47" class="pd-halo"/><circle cx="${x}" cy="${y}" r="40" class="pd-well" style="stroke:${ring};stroke-width:5"/><circle cx="${x}" cy="${y}" r="31" class="pd-stick"/>${ic(k, x, y, 2.0)}</g>`;
  const [dx, dy] = [385, 307];
  const arm = (k, x, y) => ic(k, x, y, 0.95);
  return `<svg class="pad-icons" viewBox="190 74 520 312" role="img" aria-label="Manette : chaque bouton montre la fonction du pont qu'il commande">
    <g class="pbtn" data-b="lt"><title>Gâchette gauche (LT) : libre</title><rect x="288" y="80" width="94" height="56" rx="18" class="pd-trig" style="fill:#5b6470"/><text x="335" y="114" text-anchor="middle" style="fill:#e3e8ee;font:700 17px sans-serif">LT</text></g>
    <g class="pbtn" data-b="rt"><title>Gâchette droite (RT) : vitesse 2 (maintenir)</title><rect x="511" y="73" width="108" height="70" rx="25" class="pd-halo"/><rect x="518" y="80" width="94" height="56" rx="18" class="pd-trig" style="fill:#7b4fd0"/>${ic('fast', 565, 108, 1.75)}</g>
    <path class="pd-body" d="${BODY}"/>
    ${bump('lb', 262)}${bump('rb', 500)}
    ${stk('ls', 330, 235, 'move', '#8a96a3', 'Manche gauche : pont vers le nord (↑) ou le sud (↓), chariot vers l\'est (→) ou l\'ouest (←). Poussez peu pour aller lentement.')}
    ${stk('rs', 515, 300, 'hoist', '#d9342b', 'Manche droit : monter (↑) et descendre (↓) le crochet')}
    <g class="pbtn" data-b="dpad"><title>Pavé directionnel (la croix) : pont vers le nord (↑) ou le sud (↓), chariot vers l'est (→) ou l'ouest (←)</title><circle cx="${dx}" cy="${dy}" r="56" class="pd-halo"/><circle cx="${dx}" cy="${dy}" r="49" class="pd-well"/><path class="pd-dpad" d="${cross(dx, dy, 15, 43)}"/>${arm('pontN', dx, dy - 28)}${arm('pontS', dx, dy + 28)}${arm('chO', dx - 28, dy)}${arm('chE', dx + 28, dy)}</g>
    ${btn('view', 424, 224, 16, 1.0)}${btn('menu', 476, 224, 16, 1.0)}
    ${btn('y', 582, 196, 23, 1.45)}${btn('b', 626, 240, 23, 1.45)}${btn('x', 538, 240, 23, 1.45)}${btn('a', 582, 284, 23, 1.45)}
  </svg>`;
}

// Pastille d'un bouton (marquage imprimé) et nom français en info-bulle
const B = (id, name) => {
  const cls = /^[abxy]$/.test(id) ? `pb pb-face pb-${id}` : id === 'rt' ? 'pb pb-trig' : /^[GD]$/.test(id) ? 'pb pb-stick' : 'pb pb-misc';
  const mark = id === 'dpad' ? '✛' : id === 'rt' ? 'RT' : /^[GD]$/.test(id) ? id : BTN[id].mark;
  return `<span class="${cls}" title="${name}">${mark}</span>`;
};
const R = (id) => [id, BTN[id].name, BTN[id].fn];

// Fonctions regroupées par tâche : pastille du bouton, fonction, nom français du bouton
export function padCardHTML(big) {
  const groups = [
    ['Déplacer', [['G', 'manche gauche', 'Pont ↕ · chariot ↔'], ['dpad', 'pavé directionnel', 'Pont ↕ · chariot ↔'], ['D', 'manche droit', 'Monter ↑ · descendre ↓'], ['rt', 'gâchette droite (RT)', 'Vitesse 2 (maintenir)']]],
    ['Sécurité', [R('b'), R('view'), R('a')]],
    ['Autres', [R('x'), R('y'), R('menu')]],
  ];
  return `<div class="padcard${big ? ' big' : ''}">${groups.map(([t, rows]) => `<div class="pc-group"><div class="pc-t">${t}</div>${
    rows.map(([k, name, l]) => `<span class="pc-row">${B(k, name)}<span>${l}<small class="pc-name">${name}</small></span></span>`).join('')}</div>`).join('')}</div>`;
}
