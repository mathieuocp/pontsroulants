// Étape 2 : le pont roulant en 3D, pièce par pièce. Liste des pièces regroupées par partie, filtre
// « ★ Essentielles / Toutes », pièce mise en évidence (teinte lumineuse) et nommée, caméra qui s'y place,
// fiche (à quoi elle sert + règle de sécurité). Sur grand écran : catalogue (index | fiche | vue encadrée).
// Quiz en classe : « nommer la pièce » (4 choix).
import * as THREE from 'three';
import { PARTS, PART_GROUPS, stepOf } from './data.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const md = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const shuffle = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
export const EXPLORE_INTRO = [
  "Un pont roulant est un appareil de levage. Il lève et déplace des charges lourdes dans un bâtiment, au-dessus du plancher.",
  "Le pont de la formation est un **pont bipoutre de 5 t**. Il roule sur un chemin de roulement fixé aux colonnes. Le chariot porte le palan et roule sur les poutres.",
  "Le pont fait **3 mouvements** : le pont (nord et sud), le chariot (est et ouest) et le levage (monter et descendre). L'opérateur commande les mouvements avec la **boîte de commande**.",
  "Chaque mouvement a 2 vitesses. Un premier cran donne la vitesse lente. Un deuxième cran donne la vitesse rapide.",
];
// gros plan : vue de face (du sud, un peu à l'est), comme l'opérateur qui tient la boîte de commande
const FRONT_YAW = -Math.PI / 2 + 0.35;
export const partVoice = (p) => `${p.n}. ${p.d} ${p.r}`;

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
    });
    $('#xp-foot').addEventListener('click', (e) => {
      const a = e.target.closest('[data-act]');
      if (a && a.dataset.act === 'xp-prev') this.step(-1);
      if (a && a.dataset.act === 'xp-next') this.step(1);
    });
    $$('#xp-view [data-view]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); this.setView(b.dataset.view); }));
  }

  // numéro de référence et ordre de la liste (par partie)
  buildList() {
    const nKey = PARTS.filter((p) => p.s).length;
    this.ref = new Map();
    let rn = 0;
    PART_GROUPS.forEach((g, gi) => PARTS.forEach((p, i) => { if (p.g === gi) this.ref.set(i, String(++rn).padStart(2, '0')); }));
    let html = `<div class="xp-guide">
      <p class="xp-goal"><b>Objectif :</b> ${esc(stepOf('discover').lead.replace(/^Objectif : /, ''))}</p>
      <ol class="xp-steps"><li>Commencez par les pièces <span class="star">★</span> <b>essentielles</b>.</li><li>Choisissez une pièce : elle <b>s'allume</b> sur le pont.</li><li>Lisez <b>à quoi elle sert</b> et sa <b>règle de sécurité</b>.</li></ol></div>
      <div class="xp-filter" role="group" aria-label="Pièces affichées"><button data-filter="key"><span class="star">★</span> Essentielles <small>${nKey}</small></button><button data-filter="all">Toutes <small>${PARTS.length}</small></button></div>`;
    PART_GROUPS.forEach((cat, gi) => {
      const items = PARTS.map((p, i) => [p, i]).filter(([p]) => p.g === gi);
      html += `<section class="xp-sec${items.some(([p]) => p.s) ? ' has-key' : ''}" data-cat="${gi}"><div class="xp-cat"><span>${esc(cat)}</span><span class="xp-cat-n"></span></div>`;
      for (const [p, i] of items) html += `<button class="xp-item${p.s ? ' key' : ''}${this.seen.has(p.id) ? ' seen' : ''}" data-part="${i}"><span class="xp-star">${p.s ? '<span class="star" title="Pièce essentielle">★</span>' : ''}</span><span class="xp-nm"><span class="xp-ref">${this.ref.get(i)}</span>${esc(p.n)}</span><span class="xp-ck" aria-label="vue">✔</span></button>`;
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
  }

  setFilter(f, silent = false) {
    this.filter = f;
    if (!silent) this.app.store.set('partsFilter', f);
    $('#xp-list').classList.toggle('only-key', f === 'key');
    $$('.xp-filter [data-filter]').forEach((b) => { const on = b.dataset.filter === f; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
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
    $('#xp-prog-txt').innerHTML = `<span class="star">★</span> <b>${seenKey} / ${key.length}</b> essentielles vues · ${this.seen.size} / ${PARTS.length} en tout`;
    $('#xp-bar').style.width = `${(seenKey / key.length) * 100}%`;
    $$('.xp-sec').forEach((sec) => {
      const items = PARTS.filter((p) => p.g === +sec.dataset.cat && (this.filter !== 'key' || p.s));
      const n = items.filter((p) => this.seen.has(p.id)).length;
      const el = sec.querySelector('.xp-cat-n');
      el.textContent = `${n} / ${items.length}`; el.classList.toggle('done', n === items.length && n > 0);
    });
    const o = this.order(), k = o.indexOf(this.idx);
    $('#xp-count').textContent = k >= 0 ? `${k + 1} / ${o.length}` : `– / ${o.length}`;
  }
  allKeySeen() { return PARTS.every((p) => !p.s || this.seen.has(p.id)); }

  start(partId = null) {
    const app = this.app;
    this.quiz = null;
    document.body.classList.remove('xp-quiz');
    app.mode = 'explore';
    app.world.clear();
    app.sim.reset({ x: 0, z: 0, hookY: 4.2 });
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
    this.idx = -1;
    app.mode = 'menu';
    app.showScreen('#menu');
    if (tab) app.selectTab(tab);
  }
  catalog() { return !document.body.classList.contains('xp-quiz') && !document.body.classList.contains('mobile') && window.innerWidth > 1000; }

  overview() {
    this.idx = -1;
    this.app.crane.highlight(null);
    Object.assign(this.orbit, { yaw: -Math.PI / 4, pitch: 0.3, dist: 26 });
    this.orbit.target.set(0, 6.4, 0);
    $('#xp-label').style.display = 'none';
    $$('.xp-detail').forEach((d) => d.remove());
    $$('.xp-item').forEach((b) => b.classList.remove('active'));
    this.syncProgress();
    if (this.catalog()) { this.viewMode = 'iso'; this.syncViewBtns(); this.fillSheet(); }
    this.resetFrame();
  }

  select(i) {
    this.hideLabel = false;
    const n = PARTS.length;
    this.idx = (i + n) % n;
    const p = PARTS[this.idx], crane = this.app.crane;
    crane.highlight(p.id);
    const size = crane.partSize(p.id);
    this.orbit.target.copy(crane.partCenter(p.id));
    this.orbit.dist = clamp(size * 1.5, 2.2, 30);
    if (p.id === 'pont') { this.orbit.target.set(0, 6.4, 0); this.orbit.dist = 26; }
    if (p.id === 'boite' || p.id === 'urgence') {
      // la boîte elle-même (pas le câble qui la suspend), vue de face : boutons vers l'opérateur
      crane.pendant.updateMatrixWorld();
      this.orbit.target.copy(crane.pendantBox.getWorldPosition(new THREE.Vector3()));
      this.orbit.dist = 2.4; this.orbit.pitch = 0.1; this.orbit.yaw = FRONT_YAW;
    }
    // marques : vues du sud, « ← O » à gauche et « E → » à droite, la plaque au centre
    if (p.id === 'marques') { this.orbit.target.set(crane.bridge.position.x - 0.8, 8.8, 0); this.orbit.dist = 17; this.orbit.pitch = 0.08; this.orbit.yaw = -Math.PI / 2; }
    $('#xp-label').textContent = p.n;
    $$('.xp-detail').forEach((d) => d.remove());
    $$('.xp-item').forEach((b) => b.classList.toggle('active', +b.dataset.part === this.idx));
    if (!document.body.classList.contains('xp-quiz')) this.markSeen(p);
    const act = $('.xp-item.active');
    if (this.catalog()) {
      this.syncProgress();
      this.viewMode = size < 2.2 || ['boite', 'urgence', 'marques'].includes(p.id) ? 'proche' : (this.viewMode && this.viewMode !== 'proche' ? this.viewMode : 'iso');
      this.applyView();
      this.fillSheet();
      if (act) requestAnimationFrame(() => act.scrollIntoView({ block: 'nearest' }));
      return;
    }
    if (act) {
      const d = document.createElement('div');
      d.className = 'xp-detail';
      d.innerHTML = `<h4>À quoi ça sert</h4><p>${md(p.d)}</p><div class="xp-safe"><h4>⚠ Sécurité</h4><p>${md(p.r)}</p></div>`;
      act.after(d);
      requestAnimationFrame(() => { act.scrollIntoView({ block: 'nearest' }); d.scrollIntoView({ block: 'nearest' }); });
    }
    this.resetFrame();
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
  //   Face : du sud, comme l'opérateur (nord devant, est à droite) ; boutons de la boîte de commande et
  //          plaque de charge nominale vus de face, marques « ← O » à gauche et « E → » à droite.
  //   Côté : de l'est (nord à droite, comme sur le plan tourné) ; on voit le sommier est et le klaxon.
  //   Isométrique : en hauteur, du coin sud-est. Dessous : du plancher, côté sud-est.
  applyView() {
    const V = { iso: [-Math.PI / 4, 0.3], cote: [0, 0.12], face: [-Math.PI / 2, 0.12], dessous: [-Math.PI / 4, -0.25] };
    if (this.viewMode !== 'proche') {
      const [y, p] = V[this.viewMode] || V.iso;
      this.orbit.yaw = y; this.orbit.pitch = p;
      if (this.idx < 0 || PARTS[this.idx].id === 'pont') { this.orbit.dist = 26; this.orbit.target.set(0, 6.4, 0); }
      else this.orbit.dist = Math.max(this.orbit.dist, 9);
    } else if (this.idx >= 0) {
      const id = PARTS[this.idx].id;
      if (id === 'marques') { this.orbit.yaw = -Math.PI / 2; this.orbit.pitch = 0.08; this.orbit.dist = 17; this.orbit.target.set(this.app.crane.bridge.position.x - 0.8, 8.8, 0); }
      else if (id === 'boite' || id === 'urgence') { this.orbit.yaw = FRONT_YAW; this.orbit.pitch = 0.1; this.orbit.dist = 2.4; }
      else { this.orbit.yaw = FRONT_YAW; this.orbit.pitch = 0.2; this.orbit.dist = clamp(this.app.crane.partSize(id) * 1.6, 1.8, 6); }
    }
    this.syncViewBtns();
    this.resetFrame();
  }
  syncViewBtns() { $$('#xp-view [data-view]').forEach((b) => b.classList.toggle('on', b.dataset.view === this.viewMode)); }

  // Catalogue : index | fiche + vue encadrée ; sécurité en bas, sur toute la largeur
  layoutCatalog() {
    const on = this.app.mode === 'explore' && this.catalog();
    document.body.classList.toggle('xp-catalog', on);
    if (!on) return;
    const W = window.innerWidth, H = window.innerHeight, g = 12;
    const navR = this.app.navWidth();
    const key = `${W}x${H}x${navR}`;
    if (key === this.layoutKey) return;
    this.layoutKey = key;
    const x0 = navR + g, listW = clamp(W * 0.19, 290, 380), x1 = x0 + listW + g, rest = W - x1 - g;
    const viewW = Math.round(rest * 0.6), sheetW = rest - viewW - g, topH = Math.round((H - 3 * g) * 0.74);
    const put = (sel, l, t, w, h) => Object.assign($(sel).style, { left: `${l}px`, top: `${t}px`, width: `${w}px`, height: `${h}px` });
    put('#xp-right', x0, g, listW, H - 2 * g);
    put('#xp-sheet', x1, g, sheetW, topH);
    put('#xp-view', x1 + sheetW + g, g, viewW, topH);
    put('#xp-foot', x1, 2 * g + topH, rest, H - 3 * g - topH);
  }

  fillSheet() {
    const sh = $('#xp-sheet'), ft = $('#xp-foot');
    const p = PARTS[this.idx];
    const nav = `<div class="xs-nav"><button data-act="xp-prev">◀ Précédente</button><span>${esc($('#xp-count').textContent)}</span><button data-act="xp-next" class="primary">Suivante ▶</button></div>`;
    if (!p) {
      sh.innerHTML = `<div class="xs-ref">Catalogue des pièces</div><h2>Le pont roulant bipoutre</h2>${EXPLORE_INTRO.slice(0, 2).map((t) => `<p>${md(t)}</p>`).join('')}`;
      ft.innerHTML = `<div class="xs-row"><div class="xs-text"><h4>Présentation</h4>${EXPLORE_INTRO.slice(2).map((t) => `<p>${md(t)}</p>`).join('')}<p>Choisissez une pièce dans l'index. La pièce s'éclaire sur le pont.</p></div>${nav}</div>`;
      return;
    }
    sh.innerHTML = `<div class="xs-ref">Réf. ${this.ref.get(this.idx)} · ${esc(PART_GROUPS[p.g])}${p.s ? ' · <span class="star">★</span> Pièce essentielle' : ''}</div>
      <h2>${esc(p.n)}</h2><h4>Fonction</h4><p>${md(p.d)}</p>`;
    ft.innerHTML = `<div class="xs-row"><div class="xs-text xs-safe"><h4>⚠ Sécurité</h4><p>${md(p.r)}</p></div>${nav}</div>`;
  }

  // ---------------------------------------------------------- quiz « nommer la pièce »
  startQuiz() {
    const app = this.app;
    app.closeQuizInvite();
    document.body.classList.add('xp-quiz');
    document.body.classList.remove('xp-catalog');
    this.layoutKey = null;
    const pool = shuffle(PARTS.filter((p) => p.s && p.id !== 'pont')).slice(0, 10);
    this.quiz = { pool, k: 0, good: 0 };
    this.askQuiz();
  }
  askQuiz() {
    const Q = this.quiz;
    if (Q.k >= Q.pool.length) {
      const pct = Math.round((Q.good / Q.pool.length) * 100);
      if (pct >= 80) this.app.progressSet('partsQuiz');
      $('#xq-body').innerHTML = `<div class="xq-head">Quiz en classe · Identification des pièces</div>
        <h2>Résultat de la classe</h2><div class="rep-score">${Q.good}<small> / ${Q.pool.length}</small></div>
        <p class="quiz-verdict ${pct >= 80 ? 'good' : 'bad'}">${pct >= 80 ? '✔ Objectif atteint' : '↺ Objectif pas encore atteint'} (${pct} %).</p>
        <div class="modal-actions"><button id="xq-again">Recommencer</button><button id="xq-end" class="primary">Terminer</button></div>`;
      $('#xq-again').onclick = () => this.startQuiz();
      $('#xq-end').onclick = () => { this.quiz = null; document.body.classList.remove('xp-quiz'); this.layoutKey = null; this.overview(); };
      return;
    }
    const p = Q.pool[Q.k];
    this.select(PARTS.indexOf(p));
    $('#xp-label').style.display = 'none';
    this.hideLabel = true;
    const opts = shuffle([p, ...shuffle(PARTS.filter((x) => x !== p && x.id !== 'pont')).slice(0, 3)]);
    $('#xq-body').innerHTML = `<div class="xq-head">Quiz en classe · Question ${Q.k + 1} / ${Q.pool.length} · Score : ${Q.good}</div>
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

  // ---------------------------------------------------------- cadrage du catalogue (comme le chariot)
  // Boîte englobante de ce qu'il faut cadrer : la pièce choisie, ou le pont seul (sans le chemin de roulement).
  frameBox() {
    const crane = this.app.crane, b = new THREE.Box3();
    crane.root.updateMatrixWorld(true); crane.hookBlock.updateMatrixWorld(true);
    const id = this.idx >= 0 ? PARTS[this.idx].id : 'pont';
    if (id === 'pont') { b.expandByObject(crane.bridge); b.expandByObject(crane.hookBlock); }
    else if (id === 'boite' || id === 'urgence') b.expandByObject(crane.pendantBox);
    else (crane.parts[id] || []).forEach((m) => b.expandByObject(m));
    return b.isEmpty() ? null : b;
  }
  // nouveau cadrage (pièce ou angle de vue changé) : la correction repart de zéro
  resetFrame() {
    this.lastBox = this.frameBox();
    if (this.frameAdj) this.frameAdj.set(0, 0, 0);
    this.fitScale = 1;
    this.presetDist = this.orbit.dist;
  }
  // Le centre de la silhouette (8 coins de la boîte projetés à l'écran) va au centre de la partie visible du
  // cadre, sous la barre des angles de vue et au-dessus de la consigne « Glisser pour tourner ». Sans zoom choisi
  // par l'utilisateur (molette), la silhouette occupe environ 80 % de cette zone. Correction progressive à chaque image.
  centerInFrame(cam, dist, k) {
    const view = $('#xp-view');
    const r = view.getBoundingClientRect();
    if (r.height < 40) return;
    const bar = view.querySelector('.xv-views'), hint = view.querySelector('.xv-hint');
    const top = bar ? bar.getBoundingClientRect().bottom - r.top + 6 : 0;
    const bot = hint ? r.bottom - hint.getBoundingClientRect().top + 4 : 0;
    const y1 = 1 - 2 * top / r.height, y0 = -1 + 2 * bot / r.height;
    const b = this.lastBox, v = new THREE.Vector3();
    let minX = 9, maxX = -9, minY = 9, maxY = -9;
    for (let i = 0; i < 8; i++) {
      v.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).project(cam);
      if (v.z > 1) return;   // un coin derrière la caméra : pas de correction
      minX = Math.min(minX, v.x); maxX = Math.max(maxX, v.x); minY = Math.min(minY, v.y); maxY = Math.max(maxY, v.y);
    }
    const ex = (minX + maxX) / 2, ey = (minY + maxY) / 2 - (y0 + y1) / 2;
    const th = Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2);
    const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0);
    const up = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
    const g = Math.min(1, k * 1.5);
    this.frameAdj.addScaledVector(right, ex * dist * th * cam.aspect * g).addScaledVector(up, ey * dist * th * g);
    if (this.frameAdj.length() > 6) this.frameAdj.setLength(6);
    const s = Math.max((maxX - minX) / 2, (maxY - minY) / (y1 - y0)) / 0.8;
    if (Number.isFinite(s) && s > 0.05) this.fitScale = clamp((this.fitScale || 1) * (1 + (s - 1) * g * 0.6), 0.12, 3);
  }

  // ---------------------------------------------------------- caméra en orbite, sélection à la souris
  bindPointer() {
    const el = this.app.renderer.domElement;
    let drag = null;
    el.addEventListener('pointerdown', (e) => { if (this.app.mode !== 'explore') return; drag = { x: e.clientX, y: e.clientY, moved: 0 }; });
    window.addEventListener('pointermove', (e) => {
      if (!drag || this.app.mode !== 'explore') return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.moved += Math.abs(dx) + Math.abs(dy);
      drag.x = e.clientX; drag.y = e.clientY;
      this.orbit.yaw -= dx * 0.006; this.orbit.pitch = clamp(this.orbit.pitch + dy * 0.005, -0.6, 1.35);
    });
    window.addEventListener('pointerup', (e) => {
      if (drag && drag.moved < 6 && this.app.mode === 'explore' && !this.quiz) this.pick(e);
      drag = null;
    });
    el.addEventListener('wheel', (e) => {
      if (this.app.mode !== 'explore') return;
      // zoom choisi : on part de la distance affichée (cadrage compris), puis le cadrage automatique s'arrête
      const eff = this.cam.dist * (this.fitScale && Math.abs(this.orbit.dist - (this.presetDist ?? this.orbit.dist)) < 1e-3 ? this.fitScale : 1);
      this.cam.dist = eff; this.fitScale = 1;
      this.orbit.dist = clamp(eff * (e.deltaY > 0 ? 1.1 : 0.9), 1.5, 60);
    }, { passive: true });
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
    if (i >= 0) { if (this.filter === 'key' && !PARTS[i].s) this.setFilter('all'); this.select(i); this.say(); }
  }

  update(dt) {
    const c = this.cam, o = this.orbit, k = this.snap ? 1 : Math.min(1, dt * 4);
    this.snap = false;
    let dy = o.yaw - c.yaw;
    while (dy > Math.PI) dy -= 2 * Math.PI;
    while (dy < -Math.PI) dy += 2 * Math.PI;
    c.yaw += dy * k; c.pitch += (o.pitch - c.pitch) * k; c.dist += (o.dist - c.dist) * k;
    c.target.lerp(o.target, k);
    const cam = this.app.camera;
    this.layoutCatalog();
    // catalogue : correction de cadrage mesurée sur la silhouette (voir centerInFrame)
    const frame = document.body.classList.contains('xp-catalog') && !!this.lastBox;
    const adj = this.frameAdj || (this.frameAdj = new THREE.Vector3());
    if (!frame) adj.set(0, 0, 0);
    let dist = c.dist;
    if (frame && this.fitScale && Math.abs(o.dist - (this.presetDist ?? o.dist)) < 1e-3) dist *= this.fitScale;
    const t = c.target.clone().add(adj);
    cam.position.set(t.x + Math.sin(c.yaw) * Math.cos(c.pitch) * dist, Math.max(0.3, t.y + Math.sin(c.pitch) * dist), t.z + Math.cos(c.yaw) * Math.cos(c.pitch) * dist);
    cam.lookAt(t);
    if (frame) {
      const r = $('#xp-view').getBoundingClientRect();
      if (r.width > 0 && r.height > 0) cam.aspect = r.width / r.height;
      cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      this.centerInFrame(cam, dist, k);
    }
    // étiquette flottante au-dessus de la pièce
    const lab = $('#xp-label');
    if (this.idx < 0 || this.hideLabel) { lab.style.display = 'none'; return; }
    const crane = this.app.crane, id = PARTS[this.idx].id;
    const box = new THREE.Box3(); (crane.parts[id] || []).forEach((m) => box.expandByObject(m));
    if (box.isEmpty()) return;
    const ctr = box.getCenter(new THREE.Vector3());
    cam.updateMatrixWorld();
    const p = new THREE.Vector3(ctr.x, box.max.y, ctr.z).project(cam);
    const fr = document.body.classList.contains('xp-catalog') ? $('#xp-view').getBoundingClientRect() : { left: 0, top: 0, width: innerWidth, height: innerHeight };
    lab.style.left = `${fr.left + (p.x * 0.5 + 0.5) * fr.width}px`;
    lab.style.top = `${fr.top + (-p.y * 0.5 + 0.5) * fr.height}px`;
    lab.style.display = p.z < 1 && Math.abs(p.x) < 0.98 && Math.abs(p.y) < 0.98 ? 'block' : 'none';
  }
}
