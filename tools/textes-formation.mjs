// Tous les textes de la formation en un document (docs/textes-formation.md), pour la relecture.
// Les règles d'écriture sont rappelées en tête, puis une liste des mots à surveiller trouvés dans les textes.
// Usage : npm run textes
import { writeFileSync } from 'node:fs';
import { STEPS, WELCOME_VOICE, LEVELS, THEORY, QUIZ, GOLDEN_RULES, READY, NEXT_PATH, SIGNALS, SIGNAL_ROLE, PARTS, INSPECTION } from '../src/data.js';
import { DEMOS } from '../src/demos.js';
import { EXERCISES } from '../src/exercises.js';
import { RULES } from '../src/rules.js';
import { PROCEDURES } from '../src/procedures.js';

const out = [];
const h = (n, t) => out.push('', `${'#'.repeat(n)} ${t}`, '');
const li = (t) => t && out.push(`- ${t}`);

out.push('# Textes de la formation « Utilisation sécuritaire du pont roulant »', '',
  'Document généré par `npm run textes` (tools/textes-formation.mjs). Corriger les textes dans `src/`, pas ici.', '',
  '## Règles d\'écriture (guide de la signature, partie F)', '',
  '- Mandat : l\'utilisation sécuritaire, pas l\'apprentissage de la conduite.',
  '- Vouvoiement, français du Québec ; « formateur » et « participant ».',
  '- Aucun mot alarmiste (accident, mort, décès, écraser, blessure grave, conséquence).',
  '- Formulation positive : dire quoi faire ; éviter « jamais » et « ne… pas » quand une consigne d\'action dit la même chose.',
  '- Titres = le bon geste ; le risque en sous-titre (« Risque : … »).',
  '- Une idée par phrase (environ 9 mots) ; le geste à la fin, à l\'impératif.',
  '- Le chiffre reste attaché à la grandeur qu\'il mesure ; pas d\'abréviation dans une phrase dite.',
  '- Touches : seulement dans la voix. Un texte affiché montre le dessin du bouton, jamais le nom de la touche.');

h(2, 'Accueil');
li(WELCOME_VOICE);
LEVELS.filter((l) => !l.hidden).forEach((l) => li(`**${l.t}** : ${l.d} ${l.path}`));
h(2, 'Sections');
STEPS.filter((s) => s.n).forEach((s) => { li(`**${s.head || s.title}** : ${s.lead}`); li(`Voix : ${s.voice}`); });
h(2, 'Section 1 : fiches de sécurité');
THEORY.forEach((s) => { h(3, s.h || s.t); li(`Risque : ${s.d}`); s.p.forEach(li); if (s.r) li(`Phrase clé (barre du bas) : ${s.r}`); li(`Image : ${s.img}`); });
h(2, 'Section 2 : pièces du pont roulant');
PARTS.forEach((p) => li(`**${p.n}** : ${p.d} ${p.r || ''}`));
h(2, 'Section 3 : mises en situation (films)');
DEMOS.forEach((d, i) => {
  h(3, `${i + 1}. ${d.title}`);
  li(`Risque : ${d.risk}`); if (d.source) li(d.source); li(`Mise en situation : ${d.predict}`); li(`À observer : ${d.focus}`);
  d.bad.caps.forEach((c) => li(`Pratique à risque : ${c[1]}`));
  ((d.reprise && d.reprise.arrets) || []).forEach((a) => li(`Moment clé (arrêt sur image) : ${a.say}`));
  d.good.caps.forEach((c) => li(`Bonne pratique : ${c[1]}`));
  li(`À retenir : ${d.lesson.join(' ')}`);
});
h(2, 'Section 4 : signaux');
h(3, 'Signaux à bras');
SIGNALS.forEach((g) => li(`**${g.t}** : ${g.d}`));
h(3, SIGNAL_ROLE.h); li(`Risque : ${SIGNAL_ROLE.d}`); SIGNAL_ROLE.p.forEach(li); li(`Phrase clé : ${SIGNAL_ROLE.r}`);
h(2, 'Section 5 : révision');
GOLDEN_RULES.forEach((g) => li(g.v));
READY.forEach((r) => li(r.s));
NEXT_PATH.forEach((n) => li(`**${n.t}** : ${n.d}`));
h(3, 'Remettre les étapes en ordre');
PROCEDURES.forEach((pr) => { h(4, pr.title); li(`Situation : ${pr.intro}`); pr.steps.forEach((st) => li(`Étape ${st.r} : ${st.t}. ${st.why}`)); pr.traps.forEach((t) => li(`Piège : ${t.t}. ${t.why}`)); });
h(2, 'Quiz');
QUIZ.forEach((q) => li(`${q.q} → ${q.a[q.c]}. ${q.e || ''}`));
h(2, 'Simulateur');
h(3, 'Inspection avant utilisation');
INSPECTION.forEach((x) => li(`**${x.t}** : ${x.ok} / ${x.bad.join(" / ")}`));
h(3, 'Exercices');
EXERCISES.forEach((e) => { li(`**${e.title}** : ${e.brief || ''} ${(e.goals || []).join(' · ')}`); (e.steps || []).forEach((st) => li(`${st.text || ''} ${st.hint || ''}`)); });
h(3, 'Règles notées');
Object.values(RULES).forEach((r) => li(`**${r.label}** : ${r.why}`));

// mots à surveiller (partie F)
const body = out.slice(out.indexOf('## Accueil')).join('\n');
const watch = ['accident', 'mort', 'décès', 'écraser', 'écrasé', 'blessure grave', 'conséquence', 'jamais', 'danger', 'instructeur', 'élève', 'apprenant', 'enseignant'];
const found = watch.map((w) => [w, (body.match(new RegExp(`\\b${w}`, 'gi')) || []).length]).filter(([, n]) => n);
out.splice(out.indexOf('## Accueil') - 1, 0, '', '## Mots à surveiller', '', found.length ? found.map(([w, n]) => `- « ${w} » : ${n}`).join('\n') : '- Aucun.');
writeFileSync(new URL('../docs/textes-formation.md', import.meta.url), out.join('\n') + '\n');
console.log(`docs/textes-formation.md écrit. Mots à surveiller : ${found.map(([w, n]) => `${w} (${n})`).join(', ') || 'aucun'}.`);
