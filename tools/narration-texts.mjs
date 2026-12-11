// Liste des phrases dites par la narration, avec leur clé d'enregistrement (assets/voix/<clé>.mp3).
// Sortie JSON : [{ key, text }]. Lu par tools/gen-voices.py (voir .github/workflows/narration.yml).
// Doit suivre les appels à speakPage() et narrator.say() de src/main.js et src/explore.js.
import { STEPS, WELCOME_VOICE, THEORY, SIGNALS, QUIZ_INVITE, GOLDEN_RULES, PARTS } from '../src/data.js';
import { DEMOS } from '../src/demos.js';
import { tourTexts } from '../src/tour.js';
import { missionTexts } from '../src/pilote.js';
import { partVoice } from '../src/explore.js';
import { clean, forVoice, voiceKey } from '../src/voice-text.js';

const texts = [
  WELCOME_VOICE,
  ...STEPS.map((s) => s.voice),
  // fiches : une partie par point (src/main.js, slideVoice), puis la fin de page dite
  ...THEORY.flatMap((s) => [`${s.h || s.t}. ${s.d}`, ...s.p]), 'Appuyez sur Suivant pour continuer.',
  ...SIGNALS.map((g) => `${g.t}. ${g.d}`),
  QUIZ_INVITE,
  ...GOLDEN_RULES.map((g) => g.v),
  ...PARTS.map(partVoice),
  ...tourTexts(),
  ...missionTexts(),
  ...DEMOS.flatMap((d) => [`Bonne pratique. ${d.title}.`, d.predict, ...d.bad.caps.map((c) => c[1]), ...d.good.caps.map((c) => c[1]), 'À retenir. ' + d.lesson.join(' ')]),
].filter(Boolean);

const seen = new Map();
for (const t of texts) {
  const key = voiceKey(t);
  if (!seen.has(key)) seen.set(key, { key, text: forVoice(clean(t)) });
}
process.stdout.write(JSON.stringify([...seen.values()], null, 1));
