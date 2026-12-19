// Extrait tous les textes vus ou entendus par le participant, pour l'analyse de style (docs/qualite/).
// Sortie JSON : [{ "id": "fichier:clé lisible", "texte": "…" }]. L'id dit où corriger.
// Usage : node tools/qualite/extraire.mjs > /tmp/textes.json
//         python3 tools/qualite/analyse.py /tmp/textes.json
// Les libellés de 1 ou 2 mots sont laissés de côté : la grille ne note pas leur construction (grille.md, B1).
// Dernière passe (« balayage ») : toute autre chaîne rédigée de src/*.js et tout texte ou infobulle d'index.html
// sont ajoutés avec l'id fichier:ligne, pour que tools/qualite/balayage.py ne trouve plus rien hors extraction.
import { readFileSync, readdirSync } from 'node:fs';
import { STEPS, LEVELS, WELCOME_VOICE, THEORY, SIGNALS, PARTS, QUIZ, QUIZ_INVITE, GOLDEN_RULES, READY, NEXT_PATH, INSPECTION } from '../../src/data.js';
import { DEMOS } from '../../src/demos.js';
import { EXERCISES } from '../../src/exercises.js';
import { RULES } from '../../src/rules.js';
import { tourSteps } from '../../src/tour.js';
import { missionTexts } from '../../src/pilote.js';
import { EXPLORE_INTRO } from '../../src/explore.js';

const out = [];
const vus = new Set();
const add = (id, t) => {
  if (!t || typeof t !== 'string') return;
  const s = t.replace(/\s+/g, ' ').trim();
  if (s.split(' ').length < 3) return;
  // reste d'un gabarit mal découpé (code, attributs) : ignoré
  if (/[`{}<>]|' [?:]|"\s*[?:]|class=|^X\.?$/.test(s)) return;
  const k = id + '|' + s;
  if (vus.has(k)) return;
  vus.add(k);
  out.push({ id, texte: s });
};

// ------------------------------------------------------------------ src/data.js
add('data.js:WELCOME_VOICE', WELCOME_VOICE);
STEPS.forEach((s) => { add(`data.js:STEPS[${s.tab}].lead`, s.lead); add(`data.js:STEPS[${s.tab}].voice`, s.voice); });
LEVELS.filter((l) => !l.hidden).forEach((l) => { add(`data.js:LEVELS[${l.id}].d`, l.d); add(`data.js:LEVELS[${l.id}].path`, l.path); });
THEORY.forEach((s) => {
  const k = `data.js:THEORY[${s.t}]`;
  add(`${k}.h`, s.h);
  add(`${k}.d`, s.d);
  s.p.forEach((p, i) => add(`${k}.p.${i}`, p));
  if (s.r) add(`${k}.r`, s.r);
  add(`${k}.img`, s.img);
});
SIGNALS.forEach((g) => add(`data.js:SIGNALS[${g.id}].d`, g.d));
PARTS.forEach((p) => { add(`data.js:PARTS[${p.id}].d`, p.d); add(`data.js:PARTS[${p.id}].r`, p.r); });
QUIZ.forEach((q, i) => {
  const k = `data.js:QUIZ.${i}`;
  add(`${k}.q`, q.q);
  q.a.forEach((a, j) => add(`${k}.a.${j}`, a));
  add(`${k}.e`, q.e);
});
add('data.js:QUIZ_INVITE', QUIZ_INVITE);
GOLDEN_RULES.forEach((g, i) => add(`data.js:GOLDEN_RULES.${i}`, g.r));
READY.forEach((r, i) => add(`data.js:READY.${i}`, r.s));
NEXT_PATH.forEach((n, i) => add(`data.js:NEXT_PATH.${i}.d`, n.d));
INSPECTION.forEach((x) => { add(`data.js:INSPECTION[${x.k}].ok`, x.ok); x.bad.forEach((b, i) => add(`data.js:INSPECTION[${x.k}].bad.${i}`, b)); });

// ------------------------------------------------------------------ src/explore.js
EXPLORE_INTRO.forEach((t, i) => add(`explore.js:EXPLORE_INTRO.${i}`, t));

// ------------------------------------------------------------------ src/demos.js
DEMOS.forEach((d) => {
  const k = `demos.js:DEMOS[${d.id}]`;
  add(`${k}.title`, d.title);
  add(`${k}.risk`, d.risk);
  if (d.source) add(`${k}.source`, d.source);
  add(`${k}.summary`, d.summary);
  add(`${k}.predict`, d.predict);
  add(`${k}.focus`, d.focus);
  add(`${k}.quiz.q`, d.quiz.q);
  d.quiz.a.forEach((a, j) => add(`${k}.quiz.a.${j}`, a));
  add(`${k}.quiz.e`, d.quiz.e);
  d.lesson.forEach((l, i) => add(`${k}.lesson.${i}`, l));
  d.bad.caps.forEach((c, i) => add(`${k}.bad.caps.${i}`, c[1]));
  d.good.caps.forEach((c, i) => add(`${k}.good.caps.${i}`, c[1]));
});

// ------------------------------------------------------------------ src/exercises.js
EXERCISES.forEach((e) => {
  const k = `exercises.js:EXERCISES[${e.id}]`;
  add(`${k}.text`, e.text);
  (e.goals || []).forEach((g, i) => add(`${k}.goals.${i}`, g));
  (e.steps || []).forEach((st, i) => { add(`${k}.steps.${i}.text`, st.text); add(`${k}.steps.${i}.hint`, st.hint); });
});

// ------------------------------------------------------------------ src/rules.js
Object.entries(RULES).forEach(([id, r]) => { add(`rules.js:RULES.${id}.label`, r.label); add(`rules.js:RULES.${id}.why`, r.why); });

// ------------------------------------------------------------------ src/tour.js (tous les appareils)
['kbd', 'pad', 'touch'].forEach((dev) => tourSteps(dev).forEach((st, i) => {
  add(`tour.js:tourSteps[${i}].text`, st.text);
  st.segs.forEach((s, j) => add(`tour.js:tourSteps[${i}].segs.${j}`, s.say));
}));

// ------------------------------------------------------------------ src/pilote.js
missionTexts().forEach((t, i) => add(`pilote.js:missionPhases.${i}`, t));

// ------------------------------------------------------------------ chaînes affichées, lues dans le source
// (messages du simulateur, bilans, fenêtres) : littéraux passés à toast(), notify(), this.warn, return,
// et paragraphes rédigés des gabarits HTML. ${…} devient « X ».
const lit = (s) => s.replace(/\$\{[^}]*\}/g, 'X').replace(/\\'/g, "'").replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ');
function source(file) {
  const src = readFileSync(new URL(`../../src/${file}`, import.meta.url), 'utf8');
  const lines = src.split('\n');
  lines.forEach((ln, n) => {
    const id = `${file}:${n + 1}`;
    // toast("…") / notify("…") / warn = "…" / return "…"
    for (const m of ln.matchAll(/(?:toast|notify)\(\s*(['"`])((?:\\.|(?!\1).)*)\1/g)) add(id, lit(m[2]));
    for (const m of ln.matchAll(/(?:this\.warn\s*=|return)\s*(?:[^'"`;]*\?\s*)?(['"`])((?:\\.|(?!\1).)*)\1(?:\s*:\s*(['"`])((?:\\.|(?!\3).)*)\3)?/g)) {
      if (/[A-ZÀ-Ö]/.test(m[2][0] || '') && / /.test(m[2])) add(id, lit(m[2]));
      if (m[4] && / /.test(m[4])) add(id, lit(m[4]));
    }
    // paragraphes rédigés dans les gabarits : <p…>texte</p>, <td>…, <div class="rep-why">…
    for (const m of ln.matchAll(/<(p|li|td|figcaption)(?:\s[^>]*)?>((?:(?!<\/\1>).)+)<\/\1>/g)) {
      const t = lit(m[2]).trim();
      if (/[a-zà-ÿ]{3,}.*[.!?:]/.test(t) && !/^X\.?$/.test(t)) add(id, t);
    }
  });
}
['main.js', 'explore.js', 'rules.js', 'exercises.js', 'phone-ui.js'].forEach(source);

// ------------------------------------------------------------------ index.html (texte visible)
{
  let h = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
  h = h.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, '');
  const ids = [];
  for (const m of h.matchAll(/<(p|li|td|figcaption|div|span|small|label)(\s[^>]*)?>([^<]*(?:<(?:b|i|em|strong|br)\b[^>]*>[^<]*(?:<\/(?:b|i|em|strong)>)?[^<]*)*)<\/\1>/g)) {
    const t = m[3].replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
    if (!/[a-zà-ÿ]{3,}/.test(t)) continue;
    // phrases rédigées seulement (un verbe probable : au moins 5 mots, ou un point final)
    if (t.split(' ').length < 5 && !/[.!?]$/.test(t)) continue;
    const idm = (m[2] || '').match(/\bid="([^"]+)"/);
    const line = h.slice(0, m.index).split('\n').length;
    ids.push([idm ? `index.html:#${idm[1]}` : `index.html:${m[1]}@${line}`, t]);
  }
  ids.forEach(([id, t]) => add(id, t));
}

// ------------------------------------------------------------------ balayage : tout le reste
// Même lecture que tools/qualite/balayage.py : chaînes de src/*.js (commentaires sautés), texte et infobulles
// (title, aria-label, placeholder, alt) d'index.html. Exclus : src/voice-text.js (expressions de prononciation, du code).
{
  const norm = (t) => t.replace(/<[^>]+>|\*\*|\$\{[^}]*\}|\{[A-Za-z0-9_]+\}/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
    .toLowerCase().replace(/[^\wÀ-ÿ' ]/g, ' ').replace(/\s+/g, ' ').trim();
  const corpus = () => out.map((o) => norm(o.texte)).join(' | ');
  let have = corpus();
  const CODE = /^[\w.#[\]=:>~ -]*$|function|=>|\bvar\b|\bconst\b|px\b|rgba?\(|querySelector|\.js\b|https?:\/\/|^[a-z-]+( [a-z-]+)*$/;
  const ART = /(^|[ '])(le|la|les|un|une|des|de|du|vous|est|et|à|au|en|pour|sur|avec)( |$)/;
  const take = (id, raw) => {
    const t = raw.replace(/\\(['"`])/g, '$1').replace(/\\n/g, ' ').trim();
    const n = norm(t);
    if (n.split(' ').length < 4 || !/[a-zà-ÿ]/.test(t) || CODE.test(t) || !ART.test(n) || have.includes(n)) return;
    add(id, t.replace(/&nbsp;/g, ' '));
    have += ' | ' + n;
  };
  const dir = new URL('../../src/', import.meta.url);
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.js') && x !== 'voice-text.js').sort()) {
    const src = readFileSync(new URL(f, dir), 'utf8');
    for (const m of src.matchAll(/"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`|(\/\/[^\n]*|\/\*[\s\S]*?\*\/)/g)) {
      if (m[4] !== undefined) continue;
      const s = m[1] ?? m[2] ?? m[3];
      if (s.length < 12) continue;
      const line = src.slice(0, m.index).split('\n').length;
      for (const piece of s.split(/<[^>]+>|\$\{[^}]*\}/)) take(`${f}:${line}`, piece);
    }
  }
  let h = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
  h = h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, (x) => '\n'.repeat(x.split('\n').length - 1));
  for (const m of h.matchAll(/>([^<>]{12,})<|(?:title|aria-label|placeholder|alt)="([^"]{12,})"/g)) {
    const line = h.slice(0, m.index).split('\n').length;
    take(`index.html:${m[2] ? 'infobulle' : 'texte'}@${line}`, (m[1] || m[2]).replace(/\s+/g, ' '));
  }
}

process.stdout.write(JSON.stringify(out, null, 1) + '\n');
