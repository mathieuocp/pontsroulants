// Liste des phrases dites par la narration, avec leur clé d'enregistrement (assets/voix/<clé>.mp3).
// Sortie JSON : [{ key, text }]. Lu par tools/gen-voices.py (voir .github/workflows/narration.yml).
// Doit suivre les appels à speakPage() et narrator.say() de src/main.js et src/explore.js.
import { STEPS, WELCOME_VOICE, WELCOME_VOICE_CLASSE, THEORY, SIGNALS, SIGNAL_ROLE, QUIZ_INVITE, VOICE_ESSAI, GOLDEN_RULES, PARTS } from '../src/data.js';
import { DEMOS, DEMO_VOICE } from '../src/demos.js';
import { tourTexts } from '../src/tour.js';
import { missionTexts } from '../src/pilote.js';
import { partVoice, touchVoice } from '../src/explore.js';
import { clean, forVoice, voiceKey } from '../src/voice-text.js';

const texts = [
  WELCOME_VOICE,
  WELCOME_VOICE_CLASSE,
  ...STEPS.map((s) => s.voice),
  // fiches : une partie par point (src/main.js, slideVoice), puis la fin de page dite
  ...THEORY.flatMap((s) => [`${s.h || s.t}. ${s.d}`, ...s.p, ...(s.r ? [s.r] : [])]), 'Appuyez sur Suivant pour continuer.',
  // section Signaux (src/main.js, showSignal) : chaque signal, puis le rôle du signaleur, point par point
  ...SIGNALS.map((g) => `${g.t}. ${g.d}`), `${SIGNAL_ROLE.h}. ${SIGNAL_ROLE.d}`, ...SIGNAL_ROLE.p, SIGNAL_ROLE.r,
  QUIZ_INVITE,
  VOICE_ESSAI,
  ...GOLDEN_RULES.map((g) => g.v),
  ...PARTS.map(partVoice),
  ...PARTS.filter((p) => p.s && p.id !== 'pont').map(touchVoice),
  ...tourTexts(),
  ...missionTexts(),
  ...DEMOS.flatMap((d) => [DEMO_VOICE.bad(d), ...d.bad.caps.map((c) => c[1]), d.reprise && DEMO_VOICE.replay(d), ...(d.reprise ? d.reprise.arrets || [] : []).map((a) => a.say), DEMO_VOICE.good(d), ...d.good.caps.map((c) => c[1]), 'À retenir. ' + d.lesson.join(' ')]),
].filter(Boolean);

const seen = new Map();
for (const t of texts) {
  const key = voiceKey(t);
  if (!seen.has(key)) seen.set(key, { key, text: forVoice(clean(t)) });
}
process.stdout.write(JSON.stringify([...seen.values()], null, 1));
