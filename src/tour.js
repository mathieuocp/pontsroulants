// Visite guidée de l'écran du simulateur (guide de la signature, A8) : six étapes au plus, dans l'ordre de l'écran.
// Chaque panneau s'éclaire à son tour ; la carte montre un titre et une image (ou une ligne) ; la voix porte le reste.
// L'élément que la voix nomme s'éclaire pendant sa phrase (repère secondaire). La conduite est en pause.
// Au premier exercice ; se revoit depuis la Pause. Suivant : bouton, Entrée ou flèche droite ; Passer : Échap.
// Case « Ne plus afficher » : mémorisée (store 'tourOff'). Au clavier, la voix nomme la touche (D9).
import { picto } from './cheatsheet.js';

const S = (hl, say) => ({ hl, say });
const row = (...ks) => `<div class="tim-row">${ks.map((k) => picto(k, 44)).join('')}</div>`;

// dev : 'kbd', 'pad' ou 'touch'. Texte pur : tourTexts() le donne à l'enregistrement des voix.
export function tourSteps(dev) {
  const kb = dev === 'kbd', pad = dev === 'pad';
  const key = (k) => (kb ? `, touche ${k}` : '');
  return [
    { title: 'À faire maintenant', img: null, text: "L'action en cours.", sel: ['#hud-steps'], segs: [
      S(null, 'La visite présente les panneaux du simulateur.'),
      S('#step-text', "En haut à gauche, le panneau indique l'action à faire maintenant."),
      S('.progress', 'La barre montre où vous en êtes dans l\'exercice.'),
    ] },
    { title: 'État du pont', img: null, text: 'Charge nominale : 5 000 kg.', sel: ['#hud-tl'], segs: [
      S('#hud-tl .status', "Sous ce panneau, l'état du pont montre la marche, l'arrêt d'urgence et la vitesse choisie."),
      S('#hud-tl .plate', 'La plaque donne la charge nominale et le poids de la charge.'),
    ] },
    { title: 'Boîte de commande', img: row('pontN', 'chE', 'up'), text: '', sel: ['#pendant'], segs: [
      S(null, "Sur la boîte de commande, le pont bouge tant que vous maintenez un bouton. Il s'arrête dès que vous relâchez le bouton."),
      S('#pendant .pd-cross', kb ? 'Les flèches du clavier déplacent le pont et le chariot.' : pad ? 'Le manche gauche déplace le pont et le chariot.' : 'La croix déplace le pont et le chariot.'),
      S('#pendant .pd-grid', kb ? 'Le bouton Monter, touche R, monte le crochet. Le bouton Descendre, touche F, le descend.' : 'Ces boutons montent et descendent le crochet.'),
      S('#pendant .pd-rig', kb ? "Le bouton Élinguer, touche Entrée, fait accrocher la charge par l'élingueur." : "Le bouton Élinguer fait accrocher la charge par l'élingueur."),
    ] },
    { title: 'Crochet et balancement', img: null, text: 'Balancement : moins de 6°.', sel: ['#crane-dash'], segs: [
      S('#crane-dash .cd-g', 'En bas, le tableau donne la hauteur du crochet et celle de la charge au-dessus du sol.'),
      S('#crane-dash .cd-swing', 'L\'aiguille montre le balancement. Gardez-la dans le vert.'),
    ] },
    { title: 'Évaluation et plan', img: null, text: '100 points au départ.', sel: ['#hud-tr', '#map-panel'], segs: [
      S('#hud-tr .score-line', 'À droite se trouvent le score et le plan.'),
      S('#minimap', 'Sur le plan, le nord est en haut. Dans la vue du pontier, le nord est devant vous.'),
      S('#hud-tr .btn-row', kb ? 'Ces boutons règlent la caméra, le son et la pause. La touche C change la caméra, et la touche Échap ouvre la pause.' : 'Ces boutons règlent la caméra, le son et la pause.'),
    ] },
    { title: "Arrêt d'urgence", img: row('estop', 'on'), text: '', sel: ['#pendant .pd-top'], segs: [
      S('#pendant .pd-estop', `En cas de doute, appuyez sur l'arrêt d'urgence${key('Espace')} : tous les mouvements s'arrêtent.`),
      S('#pendant .pd-on', kb ? 'Le bouton Marche, touche E, remet le pont en service.' : 'Le bouton Marche remet le pont en service.'),
      S(null, "Choisissez Commencer pour démarrer l'exercice."),
    ] },
  ];
}
// toutes les phrases dites, pour tous les appareils (tools/narration-texts.mjs)
export function tourTexts() {
  return [...new Set(['kbd', 'pad', 'touch'].flatMap((d) => tourSteps(d).flatMap((st) => st.segs.map((s) => s.say))))];
}

export class GuidedTour {
  constructor(app, store) {
    this.app = app; this.store = store; this.on = false;
    const el = document.createElement('div');
    el.id = 'tour'; el.className = 'screen hidden'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'tour-t');
    el.innerHTML = `<svg class="tour-dim" aria-hidden="true"><path fill-rule="evenodd"/></svg><div class="tour-rings" aria-hidden="true"></div><div class="tour-hls" aria-hidden="true"><i></i></div>
      <div class="tour-card">
        <div class="tour-top"><span class="tour-n" id="tour-n"></span></div>
        <h3 id="tour-t"></h3>
        <div id="tour-img" class="tour-img"></div>
        <p id="tour-p"></p>
        <div class="tour-acts"><button type="button" id="tour-prev">Précédent</button><button type="button" id="tour-next" class="primary">Suivant</button></div>
        <div class="tour-foot"><label class="tour-off"><input type="checkbox" id="tour-off"> Ne plus afficher</label><button type="button" id="tour-skip" class="tour-skip">Passer la visite</button></div>
      </div>`;
    document.body.appendChild(el);
    this.el = el;
    el.querySelector('#tour-next').addEventListener('click', () => this.go(1));
    el.querySelector('#tour-prev').addEventListener('click', () => this.go(-1));
    el.querySelector('#tour-skip').addEventListener('click', () => this.close());
    el.querySelector('#tour-off').addEventListener('change', (e) => this.store.set('tourOff', e.target.checked));
    document.addEventListener('keydown', (e) => {
      if (!this.on || (e.target.closest && e.target.closest('input'))) return;
      if (e.key === 'Escape') this.close();
      else if (e.key === 'Enter' || e.key === 'ArrowRight') this.go(1);
      else if (e.key === 'ArrowLeft') this.go(-1);
      else return;
      e.preventDefault(); e.stopPropagation();
    }, true);
    addEventListener('resize', () => { if (this.on) this.place(); });
  }
  // premier exercice : la visite s'ouvre seule, une fois
  auto() { if (!this.store.get('tourOff', false) && !this.store.get('tourSeen', false)) this.open(); }
  open() {
    const a = this.app;
    this.list = tourSteps(a.input.device === 'pad' ? 'pad' : document.body.classList.contains('touch') ? 'touch' : 'kbd');
    this.i = 0; this.on = true;
    a.mode = 'pause'; a.input.enabled = false;
    $$('.screen').forEach((s) => { if (s !== this.el) s.classList.add('hidden'); });
    $('#hud').classList.remove('hidden');
    // panneaux à leur place et remplis avant le premier éclairage (état du pont, plan)
    try { a.lastHud = 0; if (a.updateHud) a.updateHud(); if (a.drawMinimap) a.drawMinimap(); } catch (e) { /* conduite pas encore prête */ }
    // étape sans panneau à l'écran (téléphone : état du pont masqué) : passée
    this.list = this.list.filter((st) => this.rects(st.sel).length);
    if (!this.list.length) { this.on = false; if (a.discovery) a.afterDiscovery(); else a.resume(); return; }
    this.el.classList.remove('hidden');
    document.body.classList.add('tour-on');
    this.el.querySelector('#tour-off').checked = !!this.store.get('tourOff', false);
    a.narrator.prepare(this.list.flatMap((st) => st.segs.map((s) => s.say)));
    this.show();
  }
  close() {
    if (!this.on) return;
    this.on = false;
    this.store.set('tourSeen', true);
    this.app.narrator.stop();
    this.el.classList.add('hidden');
    document.body.classList.remove('tour-on');
    // carte « Découverte du simulateur » : la visite mène au premier défi
    if (this.app.discovery) this.app.afterDiscovery(); else this.app.resume();
  }
  go(d) {
    const n = this.i + d;
    if (n < 0) return;
    if (n >= this.list.length) { this.close(); return; }
    this.i = n; this.show();
  }
  show() {
    const st = this.list[this.i], el = this.el, last = this.i === this.list.length - 1;
    el.querySelector('#tour-n').textContent = `${this.i + 1} / ${this.list.length}`;
    el.querySelector('#tour-t').textContent = st.title;
    const p = el.querySelector('#tour-p'); p.textContent = st.text; p.hidden = !st.text;
    const box = el.querySelector('#tour-img'); box.innerHTML = st.img || ''; box.hidden = !st.img;
    el.querySelector('#tour-prev').disabled = this.i === 0;
    el.querySelector('#tour-next').textContent = last ? 'Commencer' : 'Suivant';
    this.mark(null);
    if (this.app.deskFocus) this.app.deskFocus(st.sel);   // panneau présenté : déplié (ordinateur)
    this.place();
    // la visite parle toujours (sauf son coupé) ; l'élément nommé s'éclaire pendant sa phrase
    const a = this.app;
    if (a.settings.sound !== false) a.narrator.sayAll(st.segs.map((s) => s.say), (k) => { if (this.on && this.list[this.i] === st) this.mark(k >= 0 && st.segs[k] ? st.segs[k].hl : null); });
    else this.mark(st.segs.find((s) => s.hl) ? st.segs.find((s) => s.hl).hl : null);
    el.querySelector('#tour-next').focus({ preventScroll: true });
  }
  // zones à l'écran ; un panneau sans taille (écran tactile : boutons de la boîte répartis) donne ceux de ses enfants
  rects(sels) {
    const ok = (r) => r.width > 2 && r.height > 2;
    const of = (e) => { const r = e.getBoundingClientRect(); return ok(r) ? [r] : [...e.children].flatMap(of); };
    return sels.flatMap((s) => [...document.querySelectorAll(s)]).flatMap((e) => (getComputedStyle(e).display === 'none' ? [] : of(e))).filter(ok);
  }
  mark(sel) {
    const i = this.el.querySelector('.tour-hls i');
    const r = sel ? this.rects([sel]) : [];
    if (!r.length) { i.classList.remove('on'); return; }
    const u = this.union(r), m = 4;
    Object.assign(i.style, { left: `${u.left - m}px`, top: `${u.top - m}px`, width: `${u.width + 2 * m}px`, height: `${u.height + 2 * m}px` });
    i.classList.add('on');
  }
  union(rs) {
    const l = Math.min(...rs.map((r) => r.left)), t = Math.min(...rs.map((r) => r.top));
    const r = Math.max(...rs.map((x) => x.right)), b = Math.max(...rs.map((x) => x.bottom));
    return { left: l, top: t, right: r, bottom: b, width: r - l, height: b - t };
  }
  // voile percé d'un trou par panneau ; carte à côté des panneaux, sans les couvrir
  place() {
    const st = this.list[this.i], W = innerWidth, H = innerHeight, m = 6;
    const holes = this.rects(st.sel);
    const path = `M0 0H${W}V${H}H0Z` + holes.map((r) => `M${r.left - m} ${r.top - m}h${r.width + 2 * m}v${r.height + 2 * m}h${-(r.width + 2 * m)}Z`).join('');
    const svg = this.el.querySelector('.tour-dim'); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.querySelector('path').setAttribute('d', path);
    this.el.querySelector('.tour-rings').innerHTML = holes.map((r) => `<i style="left:${r.left - m}px;top:${r.top - m}px;width:${r.width + 2 * m}px;height:${r.height + 2 * m}px"></i>`).join('');
    const card = this.el.querySelector('.tour-card');
    card.style.left = card.style.top = '';
    this.el.classList.toggle('center', !holes.length);
    if (!holes.length) return;
    const cw = card.offsetWidth, ch = card.offsetHeight;
    const lit = holes.map((r) => ({ l: r.left - 10, t: r.top - 10, r: r.right + 10, b: r.bottom + 10 }));
    const others = ['#hud-steps', '#hud-tl', '#hud-tr', '#pendant', '#crane-dash', '#map-panel'].flatMap((s) => this.rects([s]))
      .map((r) => ({ l: r.left, t: r.top, r: r.right, b: r.bottom }));
    const u = this.union(holes), cx = (u.left + u.right) / 2, cy = (u.top + u.bottom) / 2;
    const hit = (a, x, y) => x < a.r && x + cw > a.l && y < a.b && y + ch > a.t;
    let best = null;
    for (const mode of [0, 1]) {
      for (let y = 8; y + ch <= H - 8; y += 12) {
        for (let x = 8; x + cw <= W - 8; x += 12) {
          if (lit.some((a) => hit(a, x, y))) continue;
          const cover = others.filter((a) => hit(a, x, y)).length;
          if (mode === 0 && cover) continue;
          const d = Math.hypot(x + cw / 2 - cx, y + ch / 2 - cy) + cover * 3000;
          if (!best || d < best.d) best = { x, y, d };
        }
      }
      if (best) break;
    }
    if (!best) { this.el.classList.add('center'); return; }
    card.style.left = `${Math.round(best.x)}px`; card.style.top = `${Math.round(best.y)}px`;
  }
}
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
