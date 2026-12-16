// Poses des signaux à bras du pont roulant (CSA B167 / ASME B30.2), pour tools/signaux.js.
// Texte de chaque signal : SIGNALS dans src/data.js. Le signaleur donne les signaux du bras droit (bras 0, à gauche de
// l'image : il fait face au pontier).
// Repère du personnage : x vers sa gauche (droite de l'image), y vers le haut, z vers le pontier (le spectateur).
// Bras : up = direction épaule → coude, fore = coude → poignet (ou reach = point à atteindre) ;
//        main = 'plat' | 'poing' | 'index' | 'pouce' | 'detendu', doigts = sens des doigts, paume = sortie de la paume.
// Marques (le mouvement, dessiné par-dessus) : 'fleche' (de, a, double), 'cercle' (centre, r), 'arc' (centre, r, a0, a1 en
// degrés, 0 = vers le spectateur, -90 = vers la gauche de l'image), couleur 'vert' | 'rouge' | 'bleu'.
// Un point est [x, y, z] ou une ancre ('tip0', 'main0', 'epaule0'…), ou [ancre, [dx, dy, dz]].
const BRAS_HAUT = { up: [-0.8, -0.45, 0.35], fore: [0, 1, 0.04], main: 'index', doigts: [0, 1, 0.02], paume: [0.15, 0, 1] };
const BRAS_TENDU = { up: [-0.78, -0.02, 0.62], fore: [-0.78, 0, 0.62], main: 'plat', doigts: [-0.78, -0.02, 0.62], paume: [0, -1, 0] };

module.exports = {
  out: 'assets/signaux',
  size: { W: 1200, H: 800 },
  base: { role: 'signaleur', camera: { pos: [1.5, 1.75, 6.6], look: [-0.25, 0.93, 0], fov: 19 } },
  signaux: {
    monter: {
      arms: [BRAS_HAUT, null],
      marks: [
        { type: 'cercle', centre: ['tip0', [0, 0.05, 0]], r: 0.075, couleur: 'bleu' },
        { type: 'fleche', de: ['tip0', [-0.25, -0.2, 0]], a: ['tip0', [-0.25, 0.12, 0]], couleur: 'vert' },
      ],
    },
    descendre: {
      arms: [{ up: [-0.42, -0.9, 0.18], fore: [-0.38, -0.9, 0.24], main: 'index', doigts: [-0.32, -0.94, 0.12], paume: [0.2, 0, 1] }, null],
      marks: [
        { type: 'cercle', centre: ['tip0', [0, -0.05, 0]], r: 0.075, couleur: 'bleu' },
        { type: 'fleche', de: ['tip0', [-0.25, 0.25, 0]], a: ['tip0', [-0.25, -0.08, 0]], couleur: 'vert' },
      ],
    },
    pont: {
      arms: [{ up: [-0.75, -0.12, 0.6], fore: [-0.7, 0.1, 0.7], main: 'plat', grosseur: 1.45, doigts: [-0.25, 0.96, 0.15], paume: [-0.6, 0, 0.8] }, null],
      marks: [{ type: 'fleche', de: ['main0', [-0.14, 0.02, 0]], a: ['main0', [-0.55, 0.02, 0]], couleur: 'vert' }],
    },
    chariot: {
      arms: [{ up: [-0.45, -0.85, 0.25], fore: [-0.35, 0.1, 0.93], main: 'pouce', grosseur: 1.5, doigts: [-0.2, 0, 1], paume: [0, 1, 0] }, null],
      marks: [{ type: 'fleche', de: ['tip0', [-0.06, 0, 0]], a: ['tip0', [-0.44, 0, 0]], couleur: 'vert' }],
    },
    arret: {
      arms: [BRAS_TENDU, null],
      marks: [{ type: 'courbe', de: ['main0', [0.12, 0.16, 0]], a: ['main0', [-0.3, 0.16, 0]], double: true, couleur: 'rouge' }],
    },
    urgence: {
      arms: [BRAS_TENDU, null],
      marks: [0.14, 0.25, 0.36].map((dy) => ({ type: 'courbe', de: ['main0', [0.08, dy, 0]], a: ['main0', [-0.26, dy, 0]], double: true, bombe: 0.12, couleur: 'rouge' })),
    },
    lentement: {
      arms: [
        { up: [-0.1, -0.85, 0.5], fore: [0, 1, 0.04], main: 'index', doigts: [0, 1, 0.02], paume: [0.15, 0, 1] },
        { up: [0.15, -0.75, 0.65], fore: [-1, 0.45, 0.12], main: 'plat', doigts: [-1, 0.05, 0.15], paume: [0, -1, 0] },
      ],
      marks: [{ type: 'cercle', centre: ['tip0', [0, 0.05, 0]], r: 0.075, couleur: 'bleu' }],
    },
  },
};
