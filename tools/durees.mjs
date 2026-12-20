// Durées estimées des sections (demande 290, les quatre formations) : calcul des valeurs de DUREES (src/data.js).
// Usage : node tools/durees.mjs   (affiche le détail ; recopier les minutes arrondies dans DUREES si elles changent)
// Les valeurs calculées ici sont celles de DUREES_BASE ; DUREES les multiplie par 1,5 (langue seconde), sauf le simulateur.
// Méthode commune aux quatre formations :
//   mots narrés de la section ÷ 130 mots par minute, plus la durée des films, plus 30 s par question de quiz ;
//   Simulateur : la somme des durées des défis (milieu de chaque fourchette, conduite libre exclue).
//   Arrondi à 5 min.
import { STEPS, THEORY, SIGNALS, SIGNAL_ROLE, GOLDEN_RULES, PARTS } from '../src/data.js';
import { DEMOS, DEMO_VOICE } from '../src/demos.js';
import { EXERCISES } from '../src/exercises.js';
import { PROCEDURES } from '../src/procedures.js';
import { partVoice } from '../src/explore.js';
import { clean, forVoice } from '../src/voice-text.js';

const words = (ts) => ts.filter(Boolean).map((t) => forVoice(clean(t)).split(/\s+/).filter(Boolean).length).reduce((a, b) => a + b, 0);
const voice = (tab) => STEPS.find((s) => s.tab === tab).voice;
const mid = (d) => { const m = String(d).match(/(\d+)(?:–(\d+))?/); return m ? (+m[1] + +(m[2] || m[1])) / 2 : 0; };
const r5 = (min) => Math.max(5, Math.round(min / 5) * 5);
const Q = 0.5;   // 30 s par question

const sec = {
  theory: { mots: words([voice('theory'), ...THEORY.flatMap((s) => [`${s.h || s.t}. ${s.d}`, ...s.p, s.r])]), films: 0, questions: 10 },
  discover: { mots: words([voice('discover'), ...PARTS.map(partVoice)]), films: 0, questions: 10 },
  demo: {
    mots: words([voice('demo'), ...DEMOS.flatMap((d) => [DEMO_VOICE.bad(d), ...d.bad.caps.map((c) => c[1]), d.reprise && DEMO_VOICE.replay(d), ...(d.reprise ? d.reprise.arrets || [] : []).map((a) => a.say), DEMO_VOICE.good(d), ...d.good.caps.map((c) => c[1]), 'À retenir. ' + d.lesson.join(' ')])]),
    films: DEMOS.reduce((s, d) => s + d.bad.dur + d.good.dur + (d.reprise ? (d.reprise.a - d.reprise.de + 0.4) / (d.reprise.vitesse || 1) : 0), 0) / 60,
    questions: DEMOS.length,
  },
  signals: { mots: words([voice('signals'), ...SIGNALS.map((g) => `${g.t}. ${g.d}`), `${SIGNAL_ROLE.h}. ${SIGNAL_ROLE.d}`, ...SIGNAL_ROLE.p, SIGNAL_ROLE.r]), films: 0, questions: 9 },
  // Révision : quiz de révision (10 questions), règles d'or lues, et les procédures à remettre en ordre (leur durée)
  synth: { mots: words([voice('synth'), ...GOLDEN_RULES.map((g) => g.v)]), films: PROCEDURES.reduce((s, p) => s + mid(p.duration), 0), questions: 10 },
};
let total = 0;
for (const [tab, v] of Object.entries(sec)) {
  const min = v.mots / 130 + v.films + v.questions * Q;
  total += r5(min);
  console.log(`${tab.padEnd(9)} mots ${String(v.mots).padStart(5)}  films/activités ${v.films.toFixed(1).padStart(5)} min  questions ${v.questions}  → ${min.toFixed(1)} min ≈ ${r5(min)} min`);
}
const ex = EXERCISES.filter((e) => !e.free).reduce((s, e) => s + mid(e.duration), 0);
total += r5(ex);
console.log(`ex        défis ${EXERCISES.filter((e) => !e.free).length} : ${ex} min ≈ ${r5(ex)} min`);
console.log(`Total ≈ ${total} min`);
