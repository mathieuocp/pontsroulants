// Aide-mémoire des commandes (guide de la signature, C2) : chaque appareil est dessiné,
// chaque bouton porte le dessin de sa fonction. Noms de touches en français (loi 101) ;
// manette : marquage Xbox · PlayStation entre parenthèses.
import { padIconsSVG, padCardHTML } from './manette.js';

// Pictogrammes des fonctions (grille 24, trait)
const P = {
  pontN: '<path d="M4 16h16" stroke-width="3.2"/><path d="M12 12V3M8.5 6.5 12 3l3.5 3.5"/>',
  pontS: '<path d="M4 8h16" stroke-width="3.2"/><path d="M12 12v9M8.5 17.5 12 21l3.5-3.5"/>',
  chE: '<path d="M2 7h20"/><rect x="5" y="8" width="6" height="5" rx="1"/><path d="M13 17h8M18 14l3 3-3 3"/>',
  chO: '<path d="M2 7h20"/><rect x="13" y="8" width="6" height="5" rx="1"/><path d="M11 17H3M6 14l-3 3 3 3"/>',
  up: '<path d="M14 11v5.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 8V2M11 5l3-3 3 3"/>',
  down: '<path d="M14 2v14.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M20 10v8M17 15l3 3 3-3"/>',
  fast: '<path d="M4 6l6 6-6 6M12 6l6 6-6 6"/>',
  // klaxon : un cornet (jamais un haut-parleur)
  horn: '<path d="M2.5 10.2h4.5v3.6H2.5zM7 10.2c5 0 9.5-2.2 13.5-6v15.6c-4-3.8-8.5-6-13.5-6z" fill="currentColor" stroke="none"/>',
  rig: '<path d="M12 2v4"/><circle cx="12" cy="7.5" r="1.6"/><path d="M11 9 5 17M13 9l6 8"/><rect x="3" y="17" width="18" height="5" rx="1"/>',
  estop: '<circle cx="12" cy="12" r="9" fill="#d23" stroke="#8a1010"/><path d="M8 12h8" stroke="#fff" stroke-width="2.6"/>',
  on: '<circle cx="12" cy="12" r="9" fill="#2a8a3e" stroke="#155c25"/><path d="M10 8v8l6-4z" fill="#fff" stroke="none"/>',
  cam: '<rect x="2.5" y="7" width="19" height="13" rx="2"/><path d="M8 7l1.6-3h4.8L16 7"/><circle cx="12" cy="13.5" r="3.6"/>',
  pause: '<path d="M8.5 5v14M15.5 5v14" stroke-width="3"/>',
  // cible (message « Prochaine destination », demande 281)
  target: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/>',
};
const pic = (k, x, y, s = 24) => `<g transform="translate(${x} ${y}) scale(${s / 24})" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[k]}</g>`;
const LEG = { pontN: 'Pont vers le nord', pontS: 'Pont vers le sud', chE: "Chariot vers l'est", chO: "Chariot vers l'ouest", up: 'Monter', down: 'Descendre', fast: 'Vitesse 2', horn: 'Klaxon', rig: 'Élinguer', estop: "Arrêt d'urgence", on: 'Marche (réarmer)', cam: 'Caméra', pause: 'Pause' };

// touche : x, y, largeur, nom, fonction
function key(x, y, w, name, f) {
  const h = 52;
  return `<g class="cs-key"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/><text x="${x + 6}" y="${y + 13}" class="cs-kn">${name}</text>${f ? pic(f, x + w / 2 - 12, y + 20) : ''}</g>`;
}
function keyboard() {
  const k = [
    key(10, 10, 60, 'Échap', 'pause'),
    key(46, 70, 52, 'W', 'pontN'), key(104, 70, 52, 'E', 'on'), key(162, 70, 52, 'R', 'up'),
    key(60, 128, 52, 'A', 'chO'), key(118, 128, 52, 'S', 'pontS'), key(176, 128, 52, 'D', 'chE'), key(234, 128, 52, 'F', 'down'), key(350, 128, 52, 'H', 'horn'),
    key(10, 186, 90, 'Maj', 'fast'), key(222, 186, 52, 'C', 'cam'),
    key(150, 244, 250, 'Espace', 'estop'),
    key(440, 70, 70, 'Entrée', 'rig'),
    key(590, 186, 52, '↑', 'pontN'), key(532, 244, 52, '←', 'chO'), key(590, 244, 52, '↓', 'pontS'), key(648, 244, 52, '→', 'chE'),
  ];
  return `<svg class="cs-svg" viewBox="0 0 710 306" role="img" aria-label="Clavier">${k.join('')}</svg>`;
}
// manette : dessin du chariot élévateur, chaque bouton porte la fonction du pont (src/manette.js)
function gamepad() { return padIconsSVG() + padCardHTML(); }
// boîte de commande (comme celle de l'atelier et celle de l'écran)
function pendant() {
  const b = (x, y, f, w = 64) => `<rect class="cs-pb" x="${x}" y="${y}" width="${w}" height="54" rx="8"/>${pic(f, x + w / 2 - 15, y + 12, 30)}`;
  return `<svg class="cs-svg cs-pend" viewBox="0 0 260 470" role="img" aria-label="Boîte de commande">
  <path class="cs-cable" d="M130 0v26"/>
  <rect class="cs-pbody" x="30" y="26" width="200" height="436" rx="22"/>
  <circle cx="90" cy="76" r="30" fill="#d23" stroke="#8a1010" stroke-width="3"/><path d="M76 76h28" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  <circle cx="170" cy="76" r="22" fill="#2a8a3e" stroke="#155c25" stroke-width="3"/><path d="M164 66v20l16-10z" fill="#fff"/>
  ${b(56, 124, 'up')}${b(140, 124, 'down')}
  ${b(98, 192, 'pontN')}${b(40, 252, 'chO')}${b(156, 252, 'chE')}${b(98, 312, 'pontS')}
  ${b(40, 386, 'fast', 56)}${b(102, 386, 'horn', 56)}${b(164, 386, 'rig', 56)}
</svg>`;
}
const legend = (ks) => `<ul class="cs-leg">${ks.map((k) => `<li><svg viewBox="0 0 24 24" aria-hidden="true">${pic(k, 0, 0)}</svg>${LEG[k]}</li>`).join('')}</ul>`;

export function cheatSheetHTML() {
  return `<div class="cs-grid">
  <figure class="cs-card cs-wide"><figcaption>Clavier</figcaption>${keyboard()}</figure>
  <figure class="cs-card"><figcaption>Boîte de commande</figcaption>${pendant()}</figure>
  <figure class="cs-card cs-wide"><figcaption>Manette <small>(Xbox · PlayStation : A · croix, B · rond, X · carré, Y · triangle)</small></figcaption>${gamepad()}</figure>
  <figure class="cs-card cs-legcard"><figcaption>Les dessins</figcaption>${legend(['pontN', 'pontS', 'chE', 'chO', 'up', 'down', 'fast', 'horn', 'rig', 'estop', 'on', 'cam', 'pause'])}</figure>
</div>`;
}

// un pictogramme seul (cartes de la visite guidée, démonstration d'une mission)
export function picto(k, size = 32) {
  return `<svg class="picto" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${pic(k, 0, 0)}</svg>`;
}

// Commandes de l'appareil utilisé, en dessin (fiche de départ d'un exercice, comme l'aide-mémoire) :
// clavier, boîte de commande (écran tactile) ou manette, puis la légende des dessins.
export function controlsArt(dev) {
  const art = dev === 'pad' ? gamepad() : dev === 'touch' ? pendant() : keyboard();
  const ks = dev === 'pad' ? [] : ['pontN', 'chE', 'up', 'down', 'fast', 'horn', 'rig', 'estop'];
  return `<figure class="cs-card pb-ctl pb-ctl-${dev}">${art}</figure>${ks.length ? legend(ks) : ''}`;
}
