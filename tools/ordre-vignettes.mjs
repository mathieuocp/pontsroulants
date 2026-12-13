// Vérifie que la présentation lue de la Sécurité nomme les vignettes dans l'ordre de la bande et que
// chaque mot repère allume bien la vignette qu'il nomme (demande du propriétaire, 13 déc. : la vignette
// éclairée doit suivre la voix). Code 1 en cas d'écart.
import { STEPS, THEORY } from '../src/data.js';
import { forVoice } from '../src/voice-text.js';

const sec = STEPS.find((s) => s.tab === 'theory' || s.tab === 'safety');
const v = forVoice(sec.voice.replace(/\*\*/g, '')).toLowerCase();
let from = Math.max(0, v.indexOf('premières vignettes')), last = -1, bad = 0;
for (const [w, t] of sec.cards || []) {
  const at = v.indexOf(w, from), i = THEORY.findIndex((s) => s.t === t);
  const ok = at >= 0 && i > last;
  if (at >= 0) from = at + w.length;
  console.log(`${ok ? '✓' : '✗'} « ${w} » → vignette ${i + 1} : ${t}${at < 0 ? ' (mot absent de la voix, ou nommé avant le précédent)' : i <= last ? ' (pas dans l\'ordre de la bande)' : ''}`);
  if (!ok) bad++;
  last = Math.max(last, i);
}
const named = new Set((sec.cards || []).map(([, t]) => t));
const missing = THEORY.filter((s) => !named.has(s.t)).map((s) => s.t);
if (missing.length) console.log(`Vignettes non nommées : ${missing.join(' · ')}`);
console.log(bad ? `${bad} écart(s).` : 'La voix nomme les vignettes dans l\'ordre de la bande.');
process.exit(bad ? 1 : 0);
