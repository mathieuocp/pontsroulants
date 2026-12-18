// Étape 2 : le pont roulant en 3D, pièce par pièce. Liste des pièces regroupées par partie, filtre
// « ★ Clés / Toutes », pièce mise en évidence (teinte lumineuse) et nommée, caméra qui s'y place,
// fiche (à quoi elle sert + règle de sécurité). Sur grand écran : catalogue (index | fiche | vue encadrée).
// Quiz en classe : « nommer la pièce » (4 choix).
import * as THREE from 'three';
import { PARTS, PART_GROUPS, stepOf } from './data.js';
import { freeRect, coverRects, centerOn, clearCenter, orbitDir, fitDistance, visibleShare } from './cadrage.js';
import { icon } from './phone-ui.js';
import { CAT_ILLUS as CAT_ART } from './illustrations.js';   // dessins des catégories (style des vignettes Sécurité)

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const md = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const shuffle = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
export const EXPLORE_INTRO = [
  "Un pont roulant est un appareil de levage. Il lève et déplace des charges lourdes dans un bâtiment, au-dessus du plancher.",
  "Le pont de la formation est un **pont bipoutre de 5 t**. Il roule sur un chemin de roulement fixé aux colonnes. Le chariot porte le palan et roule sur les poutres.",
  "Le pont roulant fait **3 mouvements**. Le pont roule vers le nord ou le sud, et le chariot vers l'est ou l'ouest. Le palan monte ou descend la charge. La personne qui utilise le pont, le **pontier**, commande les mouvements avec la **boîte de commande**.",
  "Chaque mouvement a 2 vitesses. Le premier cran du bouton donne la vitesse lente, et le deuxième, la vitesse rapide.",
];
// Vues « à hauteur d'humain » de chaque pièce. Le pont roulant n'a pas de cabine : le pontier est debout au
// plancher, au sud de la charge, et il regarde vers le nord (est à droite). Orbite : yaw = -π/2 : caméra au sud.
//   eye : hauteur des yeux (m) d'une personne au plancher (1,6) ; la caméra regarde la pièce vers le haut.
//   pitch : angle fixé (vue d'une passerelle ou d'une nacelle, pour les petites pièces en hauteur).
//   fill : fraction de la zone 3D visible occupée par la pièce. focus : partie de la pièce à cadrer
//   (ex. : le sommier est, la plaque du côté sud). clipX : tronçon cadré d'une pièce très longue.
const S = -Math.PI / 2, FOV0 = 55, EYE = 1.6;
const east = (m, c) => m.getWorldPosition(new THREE.Vector3()).z > 4;
const south = (m, c) => m.getWorldPosition(new THREE.Vector3()).x < c.bridge.position.x;
const high = (m) => m.getWorldPosition(new THREE.Vector3()).y > 5;
export const PART_VIEWS = {
  chemin: { yaw: S - 0.6, pitch: -0.22, fill: 0.72, focus: east, clipX: 9 },
  poutre: { yaw: S + 0.25, pitch: -0.3, fill: 0.74 },
  sommier: { yaw: S - 0.55, pitch: 0.35, fill: 0.55, focus: east },
  galets: { yaw: S - 0.55, pitch: -0.3, fill: 0.45, focus: east },
  butoirs: { yaw: S - 0.55, pitch: 0.3, fill: 0.55, focus: (m, c) => east(m) && Math.abs(m.getWorldPosition(new THREE.Vector3()).x - c.bridge.position.x) < 4 },
  marques: { yaw: S, pitch: -0.32, fill: 0.82, focus: south },
  chariot: { yaw: S + 0.6, pitch: 0.38, fill: 0.55 },
  palan: { yaw: S + 0.6, pitch: 0.32, fill: 0.55 },
  tambour: { yaw: S + 0.25, pitch: 0.35, fill: 0.5 },
  cable: { yaw: S + 0.45, pitch: -0.12, fill: 0.72 },
  bloc: { yaw: S + 0.45, eye: EYE, fill: 0.42 },
  crochet: { yaw: -0.55, eye: EYE, fill: 0.4 },
  linguet: { yaw: 0.35, pitch: 0.12, fill: 0.3 },
  fdc: { yaw: Math.PI / 2 + 0.55, pitch: 0.3, fill: 0.4 },
  boite: { yaw: S + 0.2, pitch: 0.35, fill: 0.5, box: 'pendant' },
  urgence: { yaw: S + 0.2, pitch: 0.35, fill: 0.5, box: 'button' },
  sectionneur: { yaw: S, eye: EYE, fill: 0.42 },
  plaque: { yaw: S + 0.15, pitch: -0.4, fill: 0.48, focus: south },
  klaxon: { yaw: S - 0.45, pitch: 0.12, fill: 0.3 },
  gyrophare: { yaw: S + 0.5, pitch: 0.3, fill: 0.32, focus: high },
  feston: { yaw: S - 0.4, pitch: -0.3, fill: 0.68 },
  collecteur: { yaw: S + 0.5, pitch: -0.3, fill: 0.62, clipX: 5 },
  elingue: { yaw: S + 0.5, eye: EYE, fill: 0.5 },
  chaine: { yaw: S + 0.5, eye: EYE, fill: 0.5 },
  manille: { yaw: S + 0.5, eye: EYE, fill: 0.3, focus: (m) => m.position.z > 0 && m.position.y < -0.95 },
  palonnier: { yaw: S + 0.5, eye: EYE, fill: 0.55 },
  guide: { yaw: S + 0.5, eye: EYE, fill: 0.55 },
};
// vue d'ensemble : 3/4 avant (du sud-est), un peu en plongée ; le pont remplit environ 80 % de la zone visible (le cadrage garde
// une marge : la boîte en perspective n'est pas symétrique autour de son centre)
const OVERVIEW = { yaw: -Math.PI / 4, pitch: 0.3, fill: 0.86 };
// angles de vue du catalogue (boutons)
const ANGLES = { iso: [-Math.PI / 4, 0.3], cote: [0, 0.12], face: [-Math.PI / 2, 0.12], dessous: [-Math.PI / 4, -0.25] };
// le rig d'accessoires est sous le crochet, sa caisse un peu au-dessus du plancher
const EXPLORE_HOOK_Y = 2.65;
// nom dit sans sa parenthèse : « Pont roulant (vue d'ensemble) » se dit « Pont roulant »
export const partName = (p) => p.n.replace(/\s*\([^)]*\)$/, '');
export const partVoice = (p) => `${partName(p)}. ${p.d} ${p.r}`;
// Quiz 3D « trouver la pièce » (comme le chariot et le chargeur) : la voix nomme la pièce à toucher
export const touchVoice = (p) => `Touchez la pièce : ${p.n}.`;

export class Explorer {
  constructor(app) {
    this.app = app;
    this.idx = -1;
    this.seen = new Set(app.store.get('partsSeen', []));
    this.filter = app.store.get('partsFilter', 'key');
    this.orbit = { yaw: -Math.PI / 4, pitch: 0.35, dist: 24, target: new THREE.Vector3(0, 6, 0) };
    this.cam = { yaw: -Math.PI / 4, pitch: 0.35, dist: 24, target: new THREE.Vector3(0, 6, 0) };
    this.buildList();
    // bindPointer() : appelé par l'application quand le moteur 3D est prêt (démarrage en deux temps)
    // flèches ← → : pièce précédente, suivante (annoncé dans l'aide du catalogue)
    addEventListener('keydown', (e) => {
      if (app.mode !== 'explore' || this.quiz || (e.target.closest && e.target.closest('input, select, textarea'))) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); this.step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); this.step(-1); }
    });
    $('#xp-side').addEventListener('click', (e) => {
      const a = e.target.closest('[data-act]');
      if (!a) return;
      if (a.dataset.act === 'xp-prev') this.step(-1);
      if (a.dataset.act === 'xp-next') this.step(1);
      if (a.dataset.act === 'xq-start') this.startQuiz();
      if (a.dataset.act === 'xq-touch') this.startQuiz(true);
      if (a.dataset.act === 'xp-reset') { this.resetSeen(); if (this.app.flash) this.app.flash('Pièces remises à « non vue ».'); }
    });
    $('#xp-foot').addEventListener('click', (e) => {
      const a = e.target.closest('[data-act]');
      if (a && a.dataset.act === 'xp-prev') this.step(-1);
      if (a && a.dataset.act === 'xp-next') this.step(1);
    });
    $$('#xp-view [data-view]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); this.setView(b.dataset.view); }));
    // retour à la vue d'ensemble (bouton posé sur la vue 3D, en haut à gauche de la zone visible)
    $('#explore').insertAdjacentHTML('beforeend', `<button type="button" id="xp-whole" class="xp-whole" hidden title="Revenir à la vue d'ensemble du pont roulant">${icon('overview')}<span>Vue d'ensemble</span></button>`);
    $('#xp-whole').addEventListener('click', (e) => { e.stopPropagation(); this.overview(); });
  }

  // numéro de référence et ordre de la liste (par partie)
  buildList() {
    const nKey = PARTS.filter((p) => p.s).length;
    this.ref = new Map();
    let rn = 0;
    PART_GROUPS.forEach((g, gi) => PARTS.forEach((p, i) => { if (p.g === gi) this.ref.set(i, String(++rn).padStart(2, '0')); }));
    let html = `<div class="xp-guide">
      <ol class="xp-steps"><li>Commencez par les pièces <span class="star">★</span> <b>clés</b>.</li><li>Choisissez une pièce : elle <b>s'allume</b> sur le pont.</li><li>Lisez son <b>rôle</b> et sa <b>règle de sécurité</b>.</li></ol></div>
      <div class="xp-filter" role="group" aria-label="Pièces affichées"><button data-filter="key"><span class="star">★</span> Clés <small>${nKey}</small></button><button data-filter="all">Toutes <small>${PARTS.length}</small></button></div>`;
    PART_GROUPS.forEach((cat, gi) => {
      const items = PARTS.map((p, i) => [p, i]).filter(([p]) => p.g === gi);
      html += `<section class="xp-sec${items.some(([p]) => p.s) ? ' has-key' : ''}" data-cat="${gi}"><div class="xp-cat"><span>${esc(cat)}</span><span class="xp-cat-n"></span></div>`;
      for (const [p, i] of items) html += `<button class="xp-item${p.s ? ' key' : ''}${this.seen.has(p.id) ? ' seen' : ''}" data-part="${i}"><span class="xp-star">${p.s ? '<span class="star" title="Pièce clé">★</span>' : ''}</span><span class="xp-nm"><span class="xp-ref">${this.ref.get(i)}</span>${esc(p.n)}</span><span class="xp-ck" aria-label="vue">✔</span></button>`;
      html += '</section>';
    });
    $('#xp-list').innerHTML = html;
    $('#xp-list').addEventListener('click', (e) => {
      const f = e.target.closest('[data-filter]');
      if (f) { this.setFilter(f.dataset.filter); return; }
      const b = e.target.closest('[data-part]');
      if (b) { this.select(+b.dataset.part); this.say(); }
    });
    this.setFilter(this.filter, true);
    this.buildTop();
  }

  // Catalogue (comme le chariot) : en haut, une tuile par catégorie (dessin, nom, pièces vues), la catégorie
  // choisie soulignée en bleu, et la vignette Quiz au bout. Choisir une catégorie montre sa première pièce.
  buildTop() {
    const top = $('#xp-top');
    if (!top) return;
    const nKey = PARTS.filter((p) => p.s).length;
    // en-tête de la section (numéro, titre, objectif), comme les autres sections (demande 263)
    const st = stepOf('discover');
    if (!top.querySelector('.mode-head')) top.insertAdjacentHTML('afterbegin', `<header class="sec-head mode-head teal"><svg class="sec-ico" aria-hidden="true"><use href="#ic-${st.icon}"/></svg><span class="step-num" aria-hidden="true">${String(st.n).padStart(2, '0')}</span><div><h2 class="tab-title">${esc(st.title)}</h2><p class="lead">${esc(st.lead)}</p></div></header>`);
    const xh = $('#xp-side .xp-head');
    if (xh && !xh.querySelector('.xp-obj')) xh.querySelector('.xp-title').insertAdjacentHTML('afterend', `<p class="xp-obj">${esc(st.lead)}</p>`);
    top.querySelector('.xt-cats').innerHTML = PART_GROUPS.map((c, k) => `<button class="xt-cat" role="tab" data-cat="${k}"><span class="xt-pic">${CAT_ART[k] || ''}</span><span class="xt-word">${esc(c)}</span><span class="xt-n"></span></button>`).join('')
      + `<button class="xt-cat xt-qz" data-act="xq-start" title="Une pièce s'allume. Choisissez son nom parmi quatre noms."><span class="xt-pic"><svg class="sec-ico" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="xt-word">Quiz : nommer la pièce</span></button>`
      + `<button class="xt-cat xt-qz" data-act="xq-touch" title="Le nom de la pièce s'affiche. Touchez la pièce sur le pont roulant."><span class="xt-pic"><svg class="sec-ico" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><use href="#i-target"/></svg></span><span class="xt-word">Quiz 3D : trouver la pièce</span></button>`;
    // option « toutes les pièces » (par défaut : les pièces clés) : en bas à gauche, dans le bandeau du bas
    const side = document.createElement('div');
    side.className = 'xt-side';
    side.innerHTML = `<label class="xt-all"><input type="checkbox" id="xt-all"${this.filter === 'all' ? ' checked' : ''}><span>Afficher toutes les pièces</span><small>(${PARTS.length} au lieu de ${nKey} clés)</small></label>`
      + `<button type="button" class="sec-reset" data-act="xp-reset" title="Pour un nouveau groupe, remettez toutes les pièces à « non vue »">Tout décocher</button>`;
    side.querySelector('input').addEventListener('change', (e) => this.setFilter(e.target.checked ? 'all' : 'key'));
    side.querySelector('[data-act="xp-reset"]').addEventListener('click', () => { this.resetSeen(); if (this.app.flash) this.app.flash('Pièces remises à « non vue ».'); });
    this.sideEl = side;
    top.addEventListener('click', (e) => {
      if (e.target.closest('[data-act="xq-start"]')) { this.startQuiz(); return; }
      if (e.target.closest('[data-act="xq-touch"]')) { this.startQuiz(true); return; }
      const c = e.target.closest('[data-cat]');
      if (c) { const o = this.order().filter((i) => PARTS[i].g === +c.dataset.cat); if (o.length) { this.select(o[0]); this.say(); } else { this.topCat = +c.dataset.cat; this.syncTop(); } return; }
      const b = e.target.closest('[data-part]');
      if (b) { this.select(+b.dataset.part); this.say(); }
    });
    this.syncTop();
  }

  syncTop() {
    const top = $('#xp-top');
    if (!top) return;
    const cur = this.idx >= 0 ? PARTS[this.idx].g : (this.topCat ?? -1);
    this.topCat = cur;
    top.querySelectorAll('.xt-cat[data-cat]').forEach((b) => {
      const k = +b.dataset.cat, items = PARTS.filter((p) => p.g === k && (this.filter !== 'key' || p.s));
      const n = items.filter((p) => this.seen.has(p.id)).length;
      b.classList.toggle('on', k === cur);
      b.setAttribute('aria-selected', String(k === cur));
      b.classList.toggle('done', n === items.length && n > 0);
      b.querySelector('.xt-n').textContent = `${n} / ${items.length}`;
    });
    const list = PARTS.map((p, i) => [p, i]).filter(([p]) => p.g === cur && (this.filter !== 'key' || p.s));
    top.querySelector('.xt-parts').innerHTML = list.map(([p, i]) => `<button class="xt-part${i === this.idx ? ' on' : ''}${this.seen.has(p.id) ? ' seen' : ''}" data-part="${i}" aria-pressed="${i === this.idx}">${p.s ? '<span class="star" title="Pièce clé">★</span>' : ''}<span class="xp-ref">${this.ref.get(i)}</span>${esc(p.n)}<span class="xp-ck" aria-hidden="true">${icon('check')}</span></button>`).join('');
  }

  setFilter(f, silent = false) {
    this.filter = f;
    if (!silent) this.app.store.set('partsFilter', f);
    $('#xp-list').classList.toggle('only-key', f === 'key');
    $$('.xp-filter [data-filter]').forEach((b) => { const on = b.dataset.filter === f; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    const all = document.getElementById('xt-all');
    if (all) all.checked = f === 'all';
    if (!silent && this.idx >= 0 && this.order().indexOf(this.idx) < 0) this.select(this.order()[0]);
    this.syncProgress();
  }
  order() {
    const out = [];
    PART_GROUPS.forEach((g, gi) => PARTS.forEach((p, i) => { if (p.g === gi && (this.filter !== 'key' || p.s)) out.push(i); }));
    return out;
  }
  step(d) {
    const o = this.order(), k = o.indexOf(this.idx);
    this.select(k < 0 ? (d > 0 ? o[0] : o[o.length - 1]) : o[((k + d) % o.length + o.length) % o.length]);
    this.say();
  }
  syncProgress() {
    const key = PARTS.filter((p) => p.s), seenKey = key.filter((p) => this.seen.has(p.id)).length;
    $('#xp-prog-txt').innerHTML = `<span class="star">★</span> <b>${seenKey} / ${key.length}</b> clés vues · ${this.seen.size} / ${PARTS.length} en tout`;
    $('#xp-bar').style.width = `${(seenKey / key.length) * 100}%`;
    $$('.xp-sec').forEach((sec) => {
      const items = PARTS.filter((p) => p.g === +sec.dataset.cat && (this.filter !== 'key' || p.s));
      const n = items.filter((p) => this.seen.has(p.id)).length;
      const el = sec.querySelector('.xp-cat-n');
      el.textContent = `${n} / ${items.length}`; el.classList.toggle('done', n === items.length && n > 0);
    });
    const o = this.order(), k = o.indexOf(this.idx);
    $('#xp-count').textContent = k >= 0 ? `${k + 1} / ${o.length}` : `– / ${o.length}`;
    this.syncTop();
  }
  allKeySeen() { return PARTS.every((p) => !p.s || this.seen.has(p.id)); }

  start(partId = null) {
    const app = this.app;
    this.quiz = null;
    document.body.classList.remove('xp-quiz');
    app.mode = 'explore';
    app.world.clear();
    app.sim.reset({ x: 0, z: 0, hookY: EXPLORE_HOOK_Y });
    app.crane.rig.visible = true;
    if (app.pontier) app.pontier.hide();
    app.crane.pendant.visible = true;   // vue des pièces : la boîte pendante à sa place, sous le chariot
    app.crane.update(app.simState(), 0);
    app.showScreen(null);
    $('#hud').classList.add('hidden');
    $('#explore').classList.remove('hidden');
    this.snap = true;
    this.layoutKey = null;
    if (partId === null) { this.overview(); return; }
    this.select(Math.max(0, PARTS.findIndex((p) => p.id === partId)));
  }
  exit(tab) {
    const app = this.app;
    app.closeQuizInvite();
    $('#explore').classList.add('hidden');
    document.body.classList.remove('xp-catalog', 'xp-quiz');
    $('#xp-label').style.display = 'none';
    app.crane.highlight(null);
    app.crane.rig.visible = false;
    $('#xp-whole').hidden = true;
    clearCenter(app.camera, FOV0, innerWidth / innerHeight);
    this.idx = -1;
    app.mode = 'menu';
    app.showScreen('#menu');
    if (tab) app.selectTab(tab);
  }
  catalog() { return !document.body.classList.contains('xp-quiz') && !document.body.classList.contains('mobile') && window.innerWidth > 1000; }

  overview() {
    this.idx = -1;
    this.app.crane.highlight(null);
    this.viewMode = 'iso';
    $('#xp-label').style.display = 'none';
    $$('.xp-detail').forEach((d) => d.remove());
    $$('.xp-item').forEach((b) => b.classList.remove('active'));
    this.syncProgress();
    if (this.catalog()) { this.syncViewBtns(); this.fillSheet(); }
    this.aim();
  }

  select(i) {
    this.hideLabel = false;
    const n = PARTS.length;
    this.idx = (i + n) % n;
    const p = PARTS[this.idx], crane = this.app.crane;
    crane.highlight(p.id);
    // chaque pièce s'ouvre sur sa vue « à hauteur d'humain » (gros plan) ; le pont entier : vue d'ensemble
    this.viewMode = p.id === 'pont' ? 'iso' : 'proche';
    $('#xp-label').textContent = p.n;
    $$('.xp-detail').forEach((d) => d.remove());
    $$('.xp-item').forEach((b) => b.classList.toggle('active', +b.dataset.part === this.idx));
    if (!document.body.classList.contains('xp-quiz')) this.markSeen(p);
    const act = $('.xp-item.active');
    if (this.catalog()) {
      this.syncProgress();
      this.applyView();
      this.fillSheet();
      if (act) requestAnimationFrame(() => act.scrollIntoView({ block: 'nearest' }));
      return;
    }
    if (act) {
      const d = document.createElement('div');
      d.className = 'xp-detail';
      d.innerHTML = `<h4>Rôle</h4><p>${md(p.d)}</p><div class="xp-safe"><h4>⚠ Sécurité</h4><p>${md(p.r)}</p></div>`;
      act.after(d);
      requestAnimationFrame(() => { act.scrollIntoView({ block: 'nearest' }); d.scrollIntoView({ block: 'nearest' }); });
    }
    this.aim();
    this.syncProgress();
  }

  say() { if (this.idx >= 0) this.app.speakPage(partVoice(PARTS[this.idx])); }

  markSeen(p) {
    if (this.seen.has(p.id)) return;
    this.seen.add(p.id);
    this.app.store.set('partsSeen', [...this.seen]);
    const b = $(`.xp-item[data-part="${PARTS.indexOf(p)}"]`);
    if (b) b.classList.add('seen');
    this.syncProgress();
    if (this.app.settings.student) this.app.syncSteps();
    if (p.s && this.allKeySeen()) setTimeout(() => { if (this.app.mode === 'explore' && !this.quiz) this.app.inviteQuiz($('#explore'), 'xq-start', 'discover'); }, 1200);
  }

  setView(mode) { this.viewMode = mode; this.applyView(); }
  // Angles de vue. Caméra en orbite : position = cible + (sin(yaw), …, cos(yaw)) × distance, donc
  // yaw = -π/2 : caméra au sud (-x), elle regarde vers le nord ; yaw = 0 : caméra à l'est (+z), elle regarde vers l'ouest.
  //   Gros plan : la vue « à hauteur d'humain » de la pièce (PART_VIEWS).
  //   Face : du sud, comme le pontier (nord devant, est à droite). Côté : de l'est (nord à droite).
  //   Isométrique : en hauteur, du coin sud-est. Dessous : du plancher, côté sud-est.
  applyView() { this.syncViewBtns(); this.aim(); }
  syncViewBtns() { $$('#xp-view [data-view]').forEach((b) => b.classList.toggle('on', b.dataset.view === this.viewMode)); }

  // Catalogue (comme le chariot) : catégories en haut, fiche + pont encadré, sécurité en bas sur toute la largeur.
  // Mêmes marges que les autres pages (48 px à gauche et à droite, 22 px en haut, 18 px en bas, × taille du texte).
  layoutCatalog() {
    const on = this.app.mode === 'explore' && this.catalog();
    document.body.classList.toggle('xp-catalog', on);
    const was = this.wasCatalog;
    this.wasCatalog = on;
    if (!on) {
      if (was) {
        ['#xp-right', '#xp-sheet', '#xp-view', '#xp-foot', '#xp-top'].forEach((sel) => { const e = $(sel); if (e) ['left', 'top', 'width', 'height'].forEach((k) => e.style.removeProperty(k)); });
        this.layoutKey = null;
      }
      return;
    }
    const W = window.innerWidth, H = window.innerHeight, g = 12;
    const navR = this.app.navWidth();
    const k = this.app.uiScale || 1;
    const key = `${W}x${H}x${navR}x${k}`;
    if (key === this.layoutKey) return;
    this.layoutKey = key;
    const mx = Math.round(48 * k), mt = Math.round(22 * k), mb = Math.round(18 * k);
    const x1 = navR + mx, rest = W - x1 - mx;
    const put = (sel, l, t, w, h) => { const e = $(sel); if (e) Object.assign(e.style, { left: `${l}px`, top: `${t}px`, width: `${w}px`, height: `${h}px` }); };
    // barre du haut : agrandie avec le texte (zoom), donc placée en unités de la page agrandie
    const top = $('#xp-top');
    Object.assign(top.style, { left: `${x1 / k}px`, top: `${mt / k}px`, width: `${rest / k}px`, height: 'auto' });
    const barH = Math.round(top.getBoundingClientRect().height);
    const y1 = mt + g + barH, avail = H - y1 - mb;
    const viewW = Math.round(rest * 0.6), sheetW = rest - viewW - g, upH = Math.round((avail - g) * 0.68);
    put('#xp-sheet', x1, y1, sheetW, upH);
    put('#xp-view', x1 + sheetW + g, y1, viewW, upH);
    put('#xp-foot', x1, y1 + upH + g, rest, avail - upH - g);
    requestAnimationFrame(() => this.fitSheet());
    if (document.fonts) document.fonts.ready.then(() => this.fitSheet());
  }

  fillSheet() {
    const sh = $('#xp-sheet'), ft = $('#xp-foot');
    const p = PARTS[this.idx];
    const nav = `<div class="xs-nav"><div class="xs-pn"><button data-act="xp-prev" aria-label="Pièce précédente">${icon('back')} Précédente</button><span>${esc($('#xp-count').textContent)}</span><button data-act="xp-next" class="primary" aria-label="Pièce suivante">Suivante ${icon('forward')}</button></div></div>`;
    if (!p) {
      sh.innerHTML = `<div class="xs-ref">Catalogue des pièces</div><h2>Le pont roulant bipoutre</h2>${EXPLORE_INTRO.slice(0, 3).map((t) => `<p>${md(t)}</p>`).join('')}`;
      ft.innerHTML = `<div class="xs-row"><div class="xs-text"><h4>Présentation</h4>${EXPLORE_INTRO.slice(3).map((t) => `<p>${md(t)}</p>`).join('')}<p>Choisissez une catégorie en haut de l'écran, puis passez d'une pièce à l'autre avec <b>Suivante</b>. Vous pouvez aussi cliquer sur une pièce du pont : elle s'allume.</p></div>${nav}</div>`;
    } else {
      sh.innerHTML = `<div class="xs-ref">Réf. ${this.ref.get(this.idx)} · ${esc(PART_GROUPS[p.g])}${p.s ? ' · <span class="star">★</span> Pièce clé' : ''}</div>
      <h2>${esc(p.n)}</h2><h4>Fonction</h4><p>${md(p.d)}</p>`;
      ft.innerHTML = `<div class="xs-row"><div class="xs-text xs-safe"><h4>⚠ Sécurité</h4><p>${md(p.r)}</p></div>${nav}</div>`;
    }
    const row = $('#xp-foot .xs-row');
    if (row && this.sideEl) row.prepend(this.sideEl);
    this.fitSheet();
  }

  // Fiche et bandeau du bas : tout le texte visible, sans ascenseur (le texte réduit juste assez, au plus
  // jusqu'à 65 % de sa taille de lecture)
  fitSheet() {
    if (!document.body.classList.contains('xp-catalog')) return;
    for (const el of [$('#xp-sheet'), $('#xp-foot')]) {
      if (!el) continue;
      el.style.fontSize = '';
      const nv0 = el.querySelector('.xs-nav'); if (nv0) nv0.style.fontSize = '';
      const base = parseFloat(getComputedStyle(el).fontSize);
      const over = () => {
        if (el.scrollHeight > el.clientHeight + 1) return true;
        const lim = el.getBoundingClientRect().bottom - parseFloat(getComputedStyle(el).paddingBottom) * 0.5;
        return [...el.querySelectorAll('p, h2, h4, .xs-text')].some((x) => x.scrollHeight > x.clientHeight + 1 || x.getBoundingClientRect().bottom > lim + 1);
      };
      if (!over()) continue;
      let lo = base * 0.65, hi = base;
      for (let n = 0; n < 7; n++) { const m = (lo + hi) / 2; el.style.fontSize = m + 'px'; if (over()) hi = m; else lo = m; }
      el.style.fontSize = lo + 'px';
      const nv = el.querySelector('.xs-nav');
      if (nv) nv.style.fontSize = (base * 0.8) + 'px';
    }
  }

  // remise à zéro pour un nouveau groupe : toutes les pièces redeviennent « non vue » (comme le chariot)
  resetSeen() {
    this.seen.clear();
    this.app.store.set('partsSeen', []);
    $$('.xp-item.seen, .xt-part.seen').forEach((b) => b.classList.remove('seen'));
    this.syncProgress();
    if (this.syncTop) this.syncTop();
  }

  // ---------------------------------------------------------- quiz « nommer la pièce » ; touch : « Quiz 3D :
  // trouver la pièce » (le nom s'affiche, on touche la pièce sur le pont roulant), comme le chariot et le chargeur
  startQuiz(touch = false) {
    const app = this.app;
    app.narrator.stop();   // un quiz commence : la narration se tait
    app.closeQuizInvite();
    document.body.classList.add('xp-quiz');
    document.body.classList.remove('xp-catalog');
    this.layoutKey = null;
    const pool = shuffle(PARTS.filter((p) => p.s && p.id !== 'pont')).slice(0, 10);
    this.quiz = { pool, k: 0, good: 0, touch: !!touch };
    this.askQuiz();
  }
  askQuiz() {
    const Q = this.quiz;
    if (Q.k >= Q.pool.length) {
      // évaluation formative (demandes 275 et 276) : le quiz fait compte, sans seuil ; le score ne s'affiche
      // qu'en mode Individuel (en classe, aucun point)
      const pct = Math.round((Q.good / Q.pool.length) * 100), solo = !!this.app.settings.student;
      this.app.progressSet('partsQuiz');
      $('#xq-body').innerHTML = `<div class="xq-head">Quiz · Identification des pièces</div>
        <h2>Quiz terminé</h2>${solo ? `<div class="rep-score">${Q.good}<small> / ${Q.pool.length}</small></div>` : ''}
        <p>${Q.good === Q.pool.length ? 'Félicitations : chaque pièce est bien nommée.' : `${solo ? `${pct} % de bonnes réponses. ` : ''}Revoyez les pièces clés ★ dans la liste, puis refaites le quiz.`}</p>
        <div class="modal-actions"><button id="xq-again">Recommencer</button><button id="xq-end" class="primary">Terminer</button></div>`;
      $('#xq-again').onclick = () => this.startQuiz(Q.touch);
      $('#xq-end').onclick = () => { this.quiz = null; document.body.classList.remove('xp-quiz'); this.layoutKey = null; this.overview(); };
      return;
    }
    const p = Q.pool[Q.k];
    if (Q.touch) {
      // vue d'ensemble, rien d'allumé : la personne trouve la pièce sur le pont roulant
      // consigne selon l'appareil : écran tactile (glisser, pincer) ou souris (glisser, molette)
      const tactile = document.body.classList.contains('touch') || document.body.classList.contains('mobile') || matchMedia('(pointer: coarse)').matches;
      this.overview();
      $('#xp-label').style.display = 'none';
      this.hideLabel = true;
      $('#xq-body').innerHTML = `<div class="xq-head">Quiz · Question ${Q.k + 1} / ${Q.pool.length}${this.app.settings.student ? ` · Score : ${Q.good}` : ''}</div>
        <h2>Touchez la pièce&nbsp;: <span class="xq-target">${esc(p.n)}</span></h2>
        <p class="note">Touchez-la directement sur le pont roulant. ${tactile ? 'Glissez un doigt pour tourner autour du pont, et pincez avec deux doigts pour zoomer.' : 'Glissez pour tourner autour du pont, et utilisez la molette pour zoomer.'}</p>
        <div class="xp-nav"><button id="xq-skip">Je ne sais pas</button></div><div id="xq-fb"></div>`;
      $('#xq-skip').onclick = () => this.touchAnswer(-1);
      this.app.speakPage(touchVoice(p));
      return;
    }
    this.select(PARTS.indexOf(p));
    $('#xp-label').style.display = 'none';
    this.hideLabel = true;
    const opts = shuffle([p, ...shuffle(PARTS.filter((x) => x !== p && x.id !== 'pont')).slice(0, 3)]);
    $('#xq-body').innerHTML = `<div class="xq-head">Quiz · Question ${Q.k + 1} / ${Q.pool.length}${this.app.settings.student ? ` · Score : ${Q.good}` : ''}</div>
      <p class="xq-q">Quelle est la pièce allumée en bleu ?</p>
      <div class="xq-opts quiz-a">${opts.map((o) => `<button data-xq="${PARTS.indexOf(o)}">${esc(o.n)}</button>`).join('')}</div><div id="xq-fb"></div>`;
    $$('#xq-body [data-xq]').forEach((b) => b.addEventListener('click', () => {
      if (Q.answered === Q.k) return;
      Q.answered = Q.k;
      const ok = +b.dataset.xq === PARTS.indexOf(p);
      if (ok) Q.good++;
      $$('#xq-body [data-xq]').forEach((x) => { if (+x.dataset.xq === PARTS.indexOf(p)) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      $('#xq-body .xq-opts').classList.add('answered');
      this.hideLabel = false;
      $('#xq-fb').innerHTML = `<div class="quiz-e">${ok ? '<b class="good">Bonne réponse.</b>' : `<b class="bad">C'est : ${esc(p.n)}.</b>`} ${md(p.d)}</div>
        <div class="modal-actions"><button class="primary" id="xq-next">Suivante ▶</button></div>`;
      $('#xq-next').onclick = () => { Q.k++; this.askQuiz(); };
    }));
  }

  // Quiz 3D : réponse (pièce touchée, ou -1 pour « Je ne sais pas ») ; la bonne pièce s'allume ensuite
  touchAnswer(j) {
    const Q = this.quiz;
    if (!Q || Q.answered === Q.k) return;
    Q.answered = Q.k;
    const p = Q.pool[Q.k], i = PARTS.indexOf(p), ok = j === i;
    if (ok) Q.good++;
    this.select(i);
    this.hideLabel = false;
    const sk = $('#xq-skip'); if (sk) sk.parentElement.remove();
    const miss = (j >= 0 ? `Vous avez touché : ${esc(PARTS[j].n)}. ` : '') + "Elle s'allume maintenant sur le pont roulant.";
    $('#xq-fb').innerHTML = `<div class="quiz-e">${ok ? '<b class="good">Bonne réponse.</b>' : `<b class="bad">${miss}</b>`} ${md(p.d)}</div>
      <div class="modal-actions"><button class="primary" id="xq-next">Suivante ▶</button></div>`;
    $('#xq-next').onclick = () => { Q.k++; this.askQuiz(); };
  }

  // ---------------------------------------------------------- cadrage (src/cadrage.js)
  // Maillages et boîte englobante à cadrer : la pièce choisie (ou la partie utile de la pièce), ou le pont entier.
  frameInfo() {
    const crane = this.app.crane, b = new THREE.Box3();
    crane.root.updateMatrixWorld(true); crane.hookBlock.updateMatrixWorld(true); crane.rig.updateMatrixWorld(true);
    const id = this.idx >= 0 ? PARTS[this.idx].id : 'pont', V = PART_VIEWS[id] || {};
    let own = [];
    this.focusList = [];
    if (id === 'pont') { b.expandByObject(crane.bridge); b.expandByObject(crane.hookBlock); b.expandByObject(crane.rig); }
    else if (V.box === 'pendant' || V.box === 'button') {
      own = crane.parts.boite.concat(crane.parts.urgence);
      b.expandByObject(crane.pendantBox);
      if (V.box === 'button') { b.makeEmpty(); crane.parts.urgence.forEach((m) => b.expandByObject(m)); b.expandByScalar(0.06); }
      this.focusList = V.box === 'button' ? crane.parts.urgence : crane.parts.boite.slice(1);
    } else {
      own = crane.parts[id] || [];
      const list = V.focus ? own.filter((m) => V.focus(m, crane)) : own;
      this.focusList = list;
      list.forEach((m) => b.expandByObject(m));
      if (V.clipX) { const cx = crane.bridge.position.x; b.min.x = Math.max(b.min.x, cx - V.clipX); b.max.x = Math.min(b.max.x, cx + V.clipX); }
    }
    return { box: b.isEmpty() ? null : b, own: new Set(own), id, V, list: this.focusList };
  }

  // Zone 3D visible (px, relative au rendu) : le rendu moins les panneaux qui le couvrent
  viewRect() {
    const cat = document.body.classList.contains('xp-catalog');
    const base = cat ? $('#xp-view').getBoundingClientRect() : { left: 0, top: 0, width: innerWidth, height: innerHeight };
    const covers = cat ? coverRects(['#xp-view .xv-views', '#xp-view .xv-hint']) : coverRects(['#xp-right', '#side-nav', '#m-tabbar']);
    const r = freeRect({ left: base.left, top: base.top, width: base.width, height: base.height }, covers);
    const m = 6;   // petite marge
    return { base, rect: { left: r.left - base.left + m, top: r.top - base.top + m, width: Math.max(40, r.width - 2 * m), height: Math.max(40, r.height - 2 * m) }, abs: r };
  }

  // Calcule la vue visée (orbite) : cible = centre de la pièce (centre de rotation), angle selon la pièce ou le
  // bouton choisi, distance qui donne la taille voulue dans la zone visible ; si la pièce est cachée, on décale l'angle.
  aim() {
    const app = this.app, crane = app.crane;
    const { box, own, id, V, list } = this.frameInfo();
    if (!box) return;
    const { base, rect } = this.viewRect();
    this.layoutKey2 = `${Math.round(base.width)}x${Math.round(base.height)}:${Math.round(rect.width)}x${Math.round(rect.height)}`;
    const target = box.getCenter(new THREE.Vector3());
    const f = (base.height / 2) / Math.tan(THREE.MathUtils.degToRad(FOV0) / 2);
    const human = this.viewMode === 'proche' && id !== 'pont';
    let yaw, pitch, fill;
    if (human) ({ yaw, pitch, fill } = { yaw: V.yaw ?? S, pitch: V.pitch ?? 0.2, fill: V.fill ?? 0.5 });
    else { [yaw, pitch] = ANGLES[this.viewMode] || ANGLES.iso; fill = id === 'pont' ? OVERVIEW.fill : Math.min(0.6, (V.fill ?? 0.5) + 0.05); }
    const solve = (yw, pt) => {
      let d = 1;
      for (let k = 0; k < 4; k++) {
        d = Math.max(0.35, fitDistance(box, target, orbitDir(yw, pt), f, rect.width, rect.height, fill));
        if (!(human && V.eye !== undefined)) break;
        pt = clamp(Math.asin(clamp((V.eye - target.y) / d, -1, 1)), -0.85, 0.6);   // les yeux d'une personne au plancher
      }
      return { yaw: yw, pitch: pt, dist: d };
    };
    let best = solve(yaw, pitch);
    if (human) {
      // pièce cachée par une autre (lancer de rayon) : on essaie des angles voisins
      const obstacles = [];
      app.scene.traverse((o) => { if (o.isMesh && o.visible && o.material && !o.material.transparent && !(o.material.isMeshBasicMaterial)) obstacles.push(o); });
      // points visés : sur les maillages de la pièce (au plus 10 maillages)
      const pts = [];
      const step = Math.max(1, Math.ceil(list.length / 10));
      const bb = new THREE.Box3(), cc = new THREE.Vector3();
      for (let i = 0; i < list.length; i += step) {
        // centre du maillage et 4 coins de sa boîte, ramenés de 25 % vers le centre (points sur la pièce)
        bb.setFromObject(list[i]); bb.getCenter(cc); pts.push(cc.clone());
        for (const k of [0, 3, 5, 6]) pts.push(new THREE.Vector3(k & 1 ? bb.max.x : bb.min.x, k & 2 ? bb.max.y : bb.min.y, k & 4 ? bb.max.z : bb.min.z).lerp(cc, 0.25));
      }
      if (!pts.length) pts.push(target.clone());
      const camAt = (v) => target.clone().addScaledVector(orbitDir(v.yaw, v.pitch), -v.dist);
      let bestScore = -1;
      for (const [dy, dp] of [[0, 0], [0.3, 0], [-0.3, 0], [0, 0.25], [0.55, 0], [-0.55, 0], [0.3, 0.25], [-0.3, 0.25], [0, -0.25]]) {
        const v = solve(yaw + dy, clamp(pitch + dp, -1, 1.2));
        const vis = visibleShare(camAt(v), pts, own, obstacles), sc = vis - Math.abs(dy) * 0.1 - Math.abs(dp) * 0.1;
        if (sc > bestScore + 1e-6) { bestScore = sc; best = v; this.lastVisible = vis; }
        if (sc >= 0.999) break;
      }
    }
    Object.assign(this.orbit, best);
    this.orbit.target.copy(target);
    this.goalDist = best.dist;
    this.size = box.getSize(new THREE.Vector3()).length();
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) this.snap = true;
  }

  // Mesure (tests) : où tombe le centre de la pièce dans la zone visible, et quelle part de la zone elle occupe
  probe() {
    const cam = this.app.camera, { box } = this.frameInfo();
    if (!box) return null;
    const { base, abs } = this.viewRect();
    cam.updateMatrixWorld();
    const toPx = (v) => { v.project(cam); return [base.left + (v.x * 0.5 + 0.5) * base.width, base.top + (-v.y * 0.5 + 0.5) * base.height]; };
    const c = toPx(box.getCenter(new THREE.Vector3()));
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (let i = 0; i < 8; i++) {
      const [x, y] = toPx(new THREE.Vector3(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z));
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    return { center: c.map(Math.round), zone: [abs.left, abs.top, abs.width, abs.height].map(Math.round),
      share: +Math.max((x1 - x0) / abs.width, (y1 - y0) / abs.height).toFixed(2), visible: this.viewMode === 'proche' && this.lastVisible !== undefined ? +this.lastVisible.toFixed(2) : 1 };
  }

  // ---------------------------------------------------------- caméra en orbite, sélection à la souris
  bindPointer() {
    const el = this.app.renderer.domElement;
    let drag = null;
    const pts = new Map();   // doigts posés (pincement = zoom vers la pièce)
    const zoom = (k) => {
      const g = this.goalDist || this.orbit.dist, s = this.size || 5;
      this.orbit.dist = clamp(this.orbit.dist * k, Math.max(0.25, Math.min(g * 0.35, s * 0.6)), Math.max(g * 3, 8));
    };
    el.addEventListener('pointerdown', (e) => { if (this.app.mode !== 'explore') return; pts.set(e.pointerId, [e.clientX, e.clientY]); drag = { x: e.clientX, y: e.clientY, moved: 0 }; });
    window.addEventListener('pointercancel', (e) => { pts.delete(e.pointerId); drag = null; });
    window.addEventListener('pointermove', (e) => {
      if (!drag || this.app.mode !== 'explore') return;
      if (pts.has(e.pointerId)) {
        const before = [...pts.values()];
        pts.set(e.pointerId, [e.clientX, e.clientY]);
        if (pts.size >= 2) {
          const after = [...pts.values()], d0 = Math.hypot(before[0][0] - before[1][0], before[0][1] - before[1][1]), d1 = Math.hypot(after[0][0] - after[1][0], after[0][1] - after[1][1]);
          if (d0 > 10 && d1 > 10) zoom(d0 / d1);
          drag.moved += 99; drag.x = e.clientX; drag.y = e.clientY;
          return;
        }
      }
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.moved += Math.abs(dx) + Math.abs(dy);
      drag.x = e.clientX; drag.y = e.clientY;
      this.orbit.yaw -= dx * 0.006; this.orbit.pitch = clamp(this.orbit.pitch + dy * 0.005, -0.6, 1.35);
    });
    window.addEventListener('pointerup', (e) => {
      pts.delete(e.pointerId);
      const touchQ = this.quiz && this.quiz.touch && this.quiz.answered !== this.quiz.k;
      if (drag && drag.moved < 6 && this.app.mode === 'explore' && (!this.quiz || touchQ)) this.pick(e);
      drag = null;
    });
    // molette : zoom vers le centre de la pièce (centre de rotation), limites selon la taille de la pièce
    el.addEventListener('wheel', (e) => { if (this.app.mode === 'explore') zoom(e.deltaY > 0 ? 1.1 : 0.9); }, { passive: true });
  }
  pick(e) {
    const app = this.app;
    const fr = document.body.classList.contains('xp-catalog') ? $('#xp-view').getBoundingClientRect() : { left: 0, top: 0, width: innerWidth, height: innerHeight };
    const m = new THREE.Vector2(((e.clientX - fr.left) / fr.width) * 2 - 1, -((e.clientY - fr.top) / fr.height) * 2 + 1);
    if (Math.abs(m.x) > 1 || Math.abs(m.y) > 1) return;
    const rc = new THREE.Raycaster();
    rc.setFromCamera(m, app.camera);
    const meshes = []; const owner = new Map();
    for (const [id, list] of Object.entries(app.crane.parts)) for (const o of list) { meshes.push(o); owner.set(o, id); }
    const hit = rc.intersectObjects(meshes, false)[0];
    if (!hit) return;
    const id = owner.get(hit.object);
    const i = PARTS.findIndex((p) => p.id === id);
    if (this.quiz && this.quiz.touch) { if (i >= 0) this.touchAnswer(i); return; }
    if (i >= 0) { if (this.filter === 'key' && !PARTS[i].s) this.setFilter('all'); this.select(i); this.say(); }
  }

  update(dt) {
    const c = this.cam, o = this.orbit;
    // transition douce (environ 0,8 s) ; mouvement réduit : saut direct
    const k = this.snap ? 1 : Math.min(1, dt * 5);
    this.snap = false;
    let dy = o.yaw - c.yaw;
    while (dy > Math.PI) dy -= 2 * Math.PI;
    while (dy < -Math.PI) dy += 2 * Math.PI;
    c.yaw += dy * k; c.pitch += (o.pitch - c.pitch) * k;
    c.dist = Math.exp(Math.log(c.dist) + (Math.log(o.dist) - Math.log(c.dist)) * k);
    c.target.lerp(o.target, k);
    const cam = this.app.camera;
    this.layoutCatalog();
    // zone visible : la cible (la pièce) est au centre ; nouveau cadrage si la zone change (rotation de l'écran)
    const { base, rect } = this.viewRect();
    const key = `${Math.round(base.width)}x${Math.round(base.height)}:${Math.round(rect.width)}x${Math.round(rect.height)}`;
    if (key !== this.layoutKey2) { this.aim(); }
    centerOn(cam, base.width, base.height, rect, FOV0);
    const t = c.target;
    cam.position.set(t.x + Math.sin(c.yaw) * Math.cos(c.pitch) * c.dist, t.y + Math.sin(c.pitch) * c.dist, t.z + Math.cos(c.yaw) * Math.cos(c.pitch) * c.dist);
    if (cam.position.y < 0.3) cam.position.y = 0.3;
    cam.lookAt(t);
    cam.updateMatrixWorld();
    // bouton « Vue d'ensemble » : en haut à gauche de la zone visible, quand une pièce est choisie
    const wb = $('#xp-whole');
    const showW = this.idx >= 0 && PARTS[this.idx].id !== 'pont' && !this.quiz;
    if (wb.hidden === showW) wb.hidden = !showW;
    if (showW) { const r = this.viewRect().abs; wb.style.left = `${Math.round(r.left + 8)}px`; wb.style.top = `${Math.round(r.top + 8)}px`; }
    // étiquette flottante au-dessus de la pièce
    const lab = $('#xp-label');
    if (this.idx < 0 || this.hideLabel || PARTS[this.idx].id === 'pont') { lab.style.display = 'none'; return; }
    const box = this.frameInfo().box;
    if (!box) return;
    const ctr = box.getCenter(new THREE.Vector3());
    const p = new THREE.Vector3(ctr.x, box.max.y, ctr.z).project(cam);
    const fr = document.body.classList.contains('xp-catalog') ? $('#xp-view').getBoundingClientRect() : { left: 0, top: 0, width: innerWidth, height: innerHeight };
    lab.style.left = `${fr.left + (p.x * 0.5 + 0.5) * fr.width}px`;
    lab.style.top = `${fr.top + (-p.y * 0.5 + 0.5) * fr.height}px`;
    lab.style.display = p.z < 1 && Math.abs(p.x) < 0.98 && Math.abs(p.y) < 0.98 ? 'block' : 'none';
  }
}
