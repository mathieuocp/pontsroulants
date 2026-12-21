// Formation : utilisation sécuritaire du pont roulant (Pavillon de l'Avenir).
// Application : menus et étapes de la formation, diapositives de sécurité, signaux, calculateur
// d'élingage, quiz, démonstrations scénarisées, exercices notés au simulateur, bilans.
// Même interface que la formation chariot élévateur (app/style-chariot.css, copie synchronisée).
import * as THREE from 'three';
import { installPhoneUI, icon } from './phone-ui.js';
import { cheatSheetHTML, picto, controlsArt } from './cheatsheet.js';
import { inspectionArt, inspectionViews } from './inspection-art.js';
import { padIconsSVG, padCardHTML } from './manette.js';
import { GuidedTour } from './tour.js';
import { AutoPilot } from './pilote.js';
import { Pontier } from './pontier.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { VERSION } from './version.js';
import { Crane, RUNWAY, SPAN } from './crane.js';
import { World, Worker } from './world.js';
import { CraneCams, CAM_NAMES, CYCLE } from './sim-camera.js';
import { CraneSim, CAPACITY } from './sim.js';
import { Safety, RULES } from './rules.js';
import { TOL, inZone } from './exercises.js';
import { EXERCISES } from './exercises.js';
import { DEMOS, DEMO_VOICE } from './demos.js';
import { PROCEDURES } from './procedures.js';
import { Explorer, partVoice, partName, EXPLORE_INTRO } from './explore.js';
import { clean as cleanVoice, forVoice } from './voice-text.js';
import { Narrator } from './narrator.js';
import { HomeTurntable } from './home3d.js';
import { startTypo } from './typo.js';
import { THEORY_ILLUS, GOLD_ILLUS, signalArt, signalPlanche } from './illustrations.js';
import {
  STEPS, THEORY_STEPS, stepOf, THEORY, SAFETY_GROUPS, QUIZ, QUIZ_INVITE, VOICE_ESSAI, GOLDEN_RULES, READY, NEXT_PATH, SIGNALS, SIGNAL_ROLE, INSPECTION, WELCOME_VOICE, WELCOME_VOICE_CLASSE, HOME_MARKS, PARTS, LEVELS, levelOf, DUREES, durTxt, durTotal,
} from './data.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const strong = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const shuffle = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const fr = (n, d = 1) => n.toFixed(d).replace('.', ',');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const store = {
  get(k, d) { try { const v = localStorage.getItem('pont-' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('pont-' + k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } },
};
// voix d'une fiche : une partie par point (surbrillance du point lu), puis la fin de page dite
const THEORY_NEXT = 'Appuyez sur Suivant pour continuer.';
// la phrase clé (r, comme le chariot) est dite après les points
const slideVoice = (s) => [`${s.h || s.t}. ${s.d}`, ...s.p, ...(s.r ? [s.r] : []), THEORY_NEXT];
// texte d'une fiche de sécurité (titre, danger, alinéas) : le même pour l'affichage et la mesure (fitSlideText)
// data-pt = numéro du point (barre du bas ‹ › et voix : 0 = risque, 1… = alinéas)
// Mode participant (téléphone ou iPad à la verticale, un point par écran) : glisser la fiche vers la gauche ou
// la droite passe au point suivant ou précédent (comme le chariot élévateur). Bords de l'écran laissés au geste
// « retour » de Safari ; boutons, champs et outils interactifs gardent leurs propres gestes.
const swipePoints = (el, step) => {
  let t0 = null;
  el.addEventListener('touchstart', (e) => {
    const x = e.touches.length === 1 ? e.touches[0].clientX : -1;
    t0 = x > 24 && x < innerWidth - 24 && !e.target.closest('button, a, input, select, canvas, .cg-tool') ? { x, y: e.touches[0].clientY } : null;
  }, { passive: true });
  el.addEventListener('touchend', (e) => {
    if (!t0) return;
    const t = e.changedTouches && e.changedTouches[0], dx = t ? t.clientX - t0.x : 0, dy = t ? t.clientY - t0.y : 0;
    t0 = null;
    if (Math.abs(dx) < 50 || Math.abs(dx) < 1.5 * Math.abs(dy) || !matchMedia('(orientation: portrait) and (max-width: 1000px)').matches) return;
    step(dx < 0 ? 1 : -1);
  }, { passive: true });
  el.addEventListener('touchcancel', () => { t0 = null; }, { passive: true });
};
const theoryTextHtml = (s, extra = '') => `<h3>${esc(s.h || s.t)}</h3>${s.d ? `<p class="th-danger" data-pt="0"><span class="th-warn" aria-label="Important">⚠</span> <span>${strong(s.d)}</span></p>` : ''}<ul>${s.p.map((p, i) => `<li data-pt="${i + 1}">${strong(p)}</li>`).join('')}</ul>${extra}`;
// points d'une fiche, dans l'ordre de la voix (le risque, puis les alinéas)
const theoryPoints = (s) => [s.d, ...s.p];
const DT = 1 / 120;   // pas fixe de la simulation
// événements qui terminent la préparation de la 3D avant d'être traités (voir step3D)
const EV_3D = ['pointerdown', 'mousedown', 'touchstart', 'keydown', 'click', 'wheel'];
const V1 = new THREE.Vector3(), V2 = new THREE.Vector3();   // vecteurs réutilisés (caméra) : pas d'allocation par image
const UI_STEPS = [0.8, 0.9, 1, 1.15, 1.3, 1.5];   // paliers des boutons A− / A+ (comme le chariot : 150 % au plus)
const COL_MAX = 342, COL_PCT = 0.27;   // conduite sur ordinateur : largeur des deux colonnes (comme le chariot, demande 121)
const NAV_BIG = 1.15;   // menu de gauche : une seule taille pour 130 % et 150 % (il ne grossit pas avec le contenu)
const NARR_RATES = [0.8, 0.9, 1, 1.15, 1.3, 1.5];   // vitesses de la narration (bouton 1×)

// ----------------------------------------------------------------- sons (Web Audio)
class Sfx {
  constructor() { this.muted = false; this.ctx = null; }
  init() {
    if (this.ctx) return;
    try {
      const C = window.AudioContext || window.webkitAudioContext;
      this.ctx = new C();
      this.master = this.ctx.createGain(); this.master.gain.value = 0.5; this.master.connect(this.ctx.destination);
      // bourdonnement des moteurs (pont, chariot, palan)
      const o = this.ctx.createOscillator(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      o.type = 'sawtooth'; o.frequency.value = 70; f.type = 'lowpass'; f.frequency.value = 300; g.gain.value = 0;
      o.connect(f); f.connect(g); g.connect(this.master); o.start();
      this.motor = { o, g };
      // onglet caché ou fenêtre réduite : les sons se taisent
      document.addEventListener('visibilitychange', () => { if (!this.ctx) return; if (document.hidden) this.ctx.suspend(); else this.ctx.resume(); });
    } catch (e) { this.ctx = null; }
  }
  setMuted(m) { this.muted = m; if (this.master) this.master.gain.value = m ? 0 : 0.5; }
  tone(freq, dur, type = 'square', vol = 0.25, when = 0) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + when, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  }
  horn() { this.tone(440, 0.6, 'square', 0.18); this.tone(554, 0.6, 'square', 0.14); }
  thud(v = 1) { this.tone(70, 0.35 * v + 0.1, 'sine', 0.6 * v); this.tone(140, 0.12, 'triangle', 0.25 * v); }
  snap() { this.tone(1800, 0.08, 'square', 0.2); this.tone(900, 0.2, 'sawtooth', 0.15, 0.03); }
  ding() { this.tone(880, 0.18, 'sine', 0.2); this.tone(1320, 0.25, 'sine', 0.15, 0.12); }
  buzz() { this.tone(160, 0.35, 'sawtooth', 0.2); }
  setMotor(level, hoist) {
    if (!this.motor) return;
    this.motor.g.gain.setTargetAtTime(level * 0.12, this.ctx.currentTime, 0.08);
    this.motor.o.frequency.setTargetAtTime(60 + level * 50 + (hoist ? 30 : 0), this.ctx.currentTime, 0.1);
  }
}

// ----------------------------------------------------------------- commandes : clavier, manette, boîte à l'écran
class Input {
  constructor() {
    this.keys = new Set(); this.pd = new Set(); this.zone = new Map(); this.onAction = null; this.enabled = false;
    // dernier appareil utilisé : 'kbd' (clavier), 'touch' (écran tactile) ou 'pad' (manette) ; sert aux textes d'aide
    this.device = matchMedia && matchMedia('(pointer: coarse)').matches ? 'touch' : 'kbd';
    this.padWas = false; this.onPad = null; this.onMenuA = null;
    addEventListener('keydown', (e) => {
      if (e.target.closest && e.target.closest('input, select, textarea')) return;
      if (!e.repeat) this.device = 'kbd';
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (!this.enabled && k !== 'Escape') return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(k)) e.preventDefault();
      if (!e.repeat) {
        const map = { h: 'horn', Enter: 'rig', ' ': 'estop', e: 'on', c: 'camera', Escape: 'pause' };
        if (map[k] && this.onAction) this.onAction(map[k]);
      }
      this.keys.add(k);
      if (e.shiftKey) this.keys.add('Shift');
    });
    addEventListener('keyup', (e) => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; this.keys.delete(k); if (!e.shiftKey) this.keys.delete('Shift'); });
    addEventListener('blur', () => { this.keys.clear(); this.pd.clear(); });
    this.padPrev = {};
  }
  // boîte de commande à l'écran : maintenir le bouton
  bindPendant(root, onAction) {
    const cross = root.querySelector('.pd-cross');
    root.querySelectorAll('[data-pd]').forEach((b) => {
      const k = b.dataset.pd;
      const hold = ['up', 'down', 'n', 's', 'e', 'o'].includes(k);
      b.addEventListener('pointerdown', (e) => {
        // au doigt, la croix entière est une seule zone (voir plus bas) : glisser d'un bouton à l'autre, diagonales
        if (e.pointerType !== 'mouse' && cross && cross.contains(b)) return;
        e.preventDefault();
        if (e.pointerType !== 'mouse') this.device = 'touch';
        if (hold) { this.pd.add(k); b.classList.add('on'); b.dataset.y0 = e.clientY; try { b.setPointerCapture(e.pointerId); } catch (x) { /* */ } }
        else if (k === 'fast') { if (this.pd.has('fast')) this.pd.delete('fast'); else this.pd.add('fast'); b.classList.toggle('on', this.pd.has('fast')); }
        else onAction({ estop: 'estop', on: 'on', horn: 'horn', rig: 'rig' }[k]);
      });
      if (hold) {
        // levage au doigt : glisser le doigt dans le sens du mouvement (≥ 28 px) = vitesse 2 (niveau Normal)
        if (k === 'up' || k === 'down') b.addEventListener('pointermove', (e) => {
          if (e.pointerType === 'mouse' || !this.pd.has(k)) return;
          const d = (e.clientY - +b.dataset.y0) * (k === 'up' ? -1 : 1);
          if (d > 28) this.pd.add('fasth'); else if (d < 14) this.pd.delete('fasth');
        });
        for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(ev, () => { this.pd.delete(k); this.pd.delete('fasth'); b.classList.remove('on'); });
      }
    });
    if (!cross) return;
    // croix au doigt : la direction suit la position du pouce par rapport au centre de la croix ;
    // au-delà du bord de la croix (pouce glissé vers l'extérieur) = vitesse 2 (niveau Normal)
    const sync = () => {
      const all = new Set(); this.zone.forEach((ks) => ks.forEach((x) => all.add(x)));
      cross.querySelectorAll('[data-pd]').forEach((x) => x.classList.toggle('on', all.has(x.dataset.pd)));
      cross.classList.toggle('fast', all.has('fastz'));
    };
    const upd = (e) => {
      const r = cross.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const ax = Math.abs(dx), ay = Math.abs(dy), ks = new Set();
      if (Math.hypot(dx, dy) > Math.min(r.width, r.height) * 0.1) {
        if (ay > ax * 0.45) ks.add(dy < 0 ? 'n' : 's');
        if (ax > ay * 0.45) ks.add(dx > 0 ? 'e' : 'o');
        if (Math.max(ax / (r.width / 2), ay / (r.height / 2)) > 1.12) ks.add('fastz');
      }
      this.zone.set(e.pointerId, ks); sync();
    };
    cross.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') return;
      e.preventDefault(); this.device = 'touch';
      try { cross.setPointerCapture(e.pointerId); } catch (x) { /* */ }
      upd(e);
    });
    cross.addEventListener('pointermove', (e) => { if (this.zone.has(e.pointerId)) upd(e); });
    for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) cross.addEventListener(ev, (e) => { if (this.zone.delete(e.pointerId)) sync(); });
  }
  read() {
    const K = this.keys, P = new Set(this.pd);
    this.zone.forEach((ks) => ks.forEach((x) => P.add(x)));
    const has = (...a) => a.some((x) => K.has(x));
    let bridge = (has('ArrowUp', 'w') || P.has('n') ? 1 : 0) - (has('ArrowDown', 's') || P.has('s') ? 1 : 0);
    // nord = +x, est = +z : le pontier regarde vers le nord, → déplace le chariot vers l'est (à droite)
    let trolley = (has('ArrowRight', 'd') || P.has('e') ? 1 : 0) - (has('ArrowLeft', 'a') || P.has('o') ? 1 : 0);
    let hoist = (has('r') || P.has('up') ? 1 : 0) - (has('f') || P.has('down') ? 1 : 0);
    let fast = K.has('Shift') || P.has('fast') || P.has('fastz') || P.has('fasth');
    // manette : manches proportionnels (zone morte ronde de 15 %), croix de direction en tout ou rien
    const gp = navigator.getGamepads ? [...navigator.getGamepads()].find((g) => g && g.connected) : null;
    if (!!gp !== this.padWas) { this.padWas = !!gp; if (this.onPad) this.onPad(!!gp); }
    if (gp) {
      const A = (i) => gp.axes[i] || 0;
      const lx = A(0), ly = A(1), m = Math.hypot(lx, ly);
      const k = m > 0.15 ? Math.min(1, (m - 0.15) / 0.75) / m : 0;
      const ry = A(3), kr = Math.abs(ry) > 0.15 ? Math.min(1, (Math.abs(ry) - 0.15) / 0.75) : 0;
      const bt = (i) => !!(gp.buttons[i] && gp.buttons[i].pressed);
      const pb = (bt(12) ? 1 : 0) - (bt(13) ? 1 : 0) || -ly * k, pt = (bt(15) ? 1 : 0) - (bt(14) ? 1 : 0) || lx * k;
      if (pb || pt || kr || gp.buttons.some((b) => b && b.pressed)) this.device = 'pad';
      bridge = bridge || pb; trolley = trolley || pt; hoist = hoist || -Math.sign(ry) * kr;
      fast = fast || (gp.buttons[7] && gp.buttons[7].value > 0.5);
      const edge = { 0: 'horn', 1: 'estop', 2: 'rig', 3: 'camera', 8: 'on', 9: 'pause' };
      for (const [i, a] of Object.entries(edge)) {
        const now = bt(+i);
        if (now && !this.padPrev[i] && this.onAction) {
          if (this.enabled || a === 'pause') this.onAction(a);
          else if (+i === 0 && this.onMenuA) this.onMenuA();   // hors conduite : bouton du bas (A) = bouton principal de la fenêtre
        }
        this.padPrev[i] = now;
      }
    }
    if (!this.enabled) return { bridge: 0, trolley: 0, hoist: 0, fast: false };
    return { bridge, trolley, hoist, fast };
  }
}

// ----------------------------------------------------------------- application
class App {
  constructor() {
    this.settings = Object.assign({ inspection: true, sound: true, quality: 'high', scale: 'auto', narration: true, narrSlides: false, voix: 'homme', student: false, look: 'nuit', readFocus: true }, store.get('settings', {}));
    // apparence : Nuit par défaut ; seule une apparence choisie dans les réglages (lookChosen) est gardée
    if (!this.settings.lookChosen) this.settings.look = 'nuit';
    this.store = store;
    this.EXERCISES = EXERCISES; this.DEMOS = DEMOS; this.PARTS = PARTS; this.PROCEDURES = PROCEDURES;   // accès pour les outils (tools/cartes.js) et les tests
    this.mode = 'menu';
    this.camIdx = 0;
    this.progress = store.get('progress', {}) || {};
    this.best = store.get('best', {}) || {};
    if (!this.settings.drive) this.settings.drive = 'initiation';   // première fois : niveau Initiation
    this.sfx = new Sfx();
    this.sfx.setMuted(!this.settings.sound);
    this.narrator = new Narrator();
    // voix par défaut : homme, vitesse 1× (demande 259, comme le chariot) ; un choix fait dans les Réglages est gardé
    if (!this.settings.voixChosen) this.settings.voix = 'homme';
    this.narrator.setVoice(this.settings.voix);
    this.tour = new GuidedTour(this, store);
    this.narrator.setEnabled(true);
    this.input = new Input();
    this.input.onAction = (a) => this.action(a);
    this.input.onPad = (on) => this.flash(on ? 'Manette connectée. Bouton Menu ☰ : pause. Aide : Outils, Manette.' : 'Manette débranchée.');
    this.input.onMenuA = () => this.padPrimary();
    this.input.bindPendant($('#pendant'), (a) => this.action(a));
    this.explorer = new Explorer(this);
    this.home3d = new HomeTurntable(this);   // accueil : le pont en 3D qui tourne
    // vue d'ensemble : derrière le pontier, du sud un peu à l'est (nord au fond, est à droite, comme le plan)
    this.overview = { yaw: 0.4, pitch: 0.5, dist: 30 };
    this.bindUI();
    this.applyLook();
    this.applyTouch();
    this.buildMenu();
    // téléphone : barre d'application, onglets en bas, feuilles, commande de la narration au même endroit (comme le chariot)
    this.phone = installPhoneUI(this, { kicker: "Pont roulant", title: "Utilisation sécuritaire du pont roulant", machine: 'discover', machineLabel: 'Le pont', practice: 'ex', practiceTabs: ['ex'],
      slide: (d) => { if (this.mode === 'menu' && this.currentTab === 'theory') { this.theoryUser = true; this.showTheorySlide(this.theoryIdx + d); } } });
    this.applyLook();
    this.clock = new THREE.Clock();
    this.acc = 0;
    $('#loading').classList.add('hidden');
    this.syncNav();
    // Démarrage en deux temps (comme le chariot) : l'accueil s'affiche d'abord, puis la 3D (moteur, atelier,
    // pont) se prépare juste après le premier affichage. Toute action de l'utilisateur termine d'abord la 3D.
    this.need3D = () => this.init3D();
    for (const ev of EV_3D) addEventListener(ev, this.need3D, { capture: true, passive: true });
    const tick = () => { if (this.step3D()) setTimeout(tick, 0); };
    requestAnimationFrame(() => setTimeout(tick, 0));
    setTimeout(() => { if (!this.steps3D) tick(); }, 250);   // onglet en arrière-plan : la 3D se prépare quand même
    this.initHistory();
  }

  // step3D fait une étape (renvoie vrai s'il en reste) ; init3D termine tout de suite ce qui reste.
  step3D() {
    if (this.ready3D || this.busy3D) return false;
    const steps = this.steps3D || (this.steps3D = [
      () => { this.initRenderer(); this.explorer.bindPointer(); },
      () => {
        this.world = new World(this.scene);
        this.crane = new Crane(this.scene);
        this.crane.addDisconnect(this.scene, RUNWAY - 0.32, -SPAN - 0.55, -Math.PI / 2);   // colonne nord-ouest, face au sud
      },
      () => {
        this.sim = new CraneSim(this.world);
        this.safety = new Safety(this.sim, this.world, (t, lvl, why) => this.toast(t, lvl, why));
        this.sim.on((type, d) => this.onSimEvent(type, d));
        // aide du niveau Initiation : ligne d'aplomb de la charge (ou du crochet) jusqu'au sol
        const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, -1, 0)]);
        this.plumb = new THREE.Line(g, new THREE.LineDashedMaterial({ color: 0x2b7399, dashSize: 0.18, gapSize: 0.12, transparent: true, opacity: 0.9 }));
        this.plumb.computeLineDistances(); this.plumb.visible = false; this.plumb.frustumCulled = false;
        this.scene.add(this.plumb);
        this.clock.getDelta();
        this.loop();
      },
    ]);
    this.busy3D = true;
    try { steps.shift()(); } catch (e) {
      console.error(e);
      steps.length = 0;
      const l = $('#loading');
      l.textContent = 'Erreur : la formation ne démarre pas. Elle a besoin de WebGL, l\'affichage 3D du navigateur. ' + e.message;
      l.classList.remove('hidden');
    } finally { this.busy3D = false; }
    if (!steps.length) {
      this.ready3D = true;
      for (const ev of EV_3D) removeEventListener(ev, this.need3D, { capture: true });
    }
    return !this.ready3D;
  }
  init3D() { while (this.step3D()); }
  ensure3D() { if (!this.ready3D) this.init3D(); }

  // ------------------------------------------------------------- Historique du navigateur (comme le chariot)
  // Chaque section, et chaque fenêtre qui couvre la page (quiz, démonstration, conduite, quiz des pièces,
  // feuilles du téléphone), ajoute une entrée d'historique : le bouton Précédent du navigateur (ou le geste
  // de retour du téléphone) ferme la fenêtre ou revient à la section précédente, au lieu de quitter la
  // formation. La section est aussi dans l'adresse (#theory…) : un rechargement y revient.
  histState() {
    const b = document.body.classList, m = this.mode;
    let ov = '';
    if (m === 'quiz') ov = 'quiz';
    else if (m === 'demo-end' || (m === 'demo' && !this.demoPageOn())) ov = 'demo';   // grand écran : la démonstration est la page Prévention
    else if (m === 'proc') ov = 'proc';
    else if (['inspection', 'brief', 'play', 'pause', 'report'].includes(m)) ov = 'drive';
    else if (m === 'explore' && b.contains('xp-quiz')) ov = 'xq';
    else if (b.contains('phone-ui') && b.contains('nav-open')) ov = 'nav';
    else if (b.contains('sheet-open')) ov = 'more';
    const tab = m === 'explore' ? 'discover' : (this.currentTab || 'home');
    return { tab, ov };
  }

  initHistory() {
    this.hist = null;
    this.histBusy = false;
    const want = (location.hash || '').slice(1);
    if (want && want !== 'home' && $('#tab-' + want) && this.unlocked(want)) {
      this.quietIntro = true;
      this.selectTab(want);
      this.quietIntro = false;
    }
    this.hist = this.histState();
    try { history.replaceState(this.hist, '', '#' + this.hist.tab); } catch (e) { /* adresse non modifiable */ }
    addEventListener('popstate', (e) => this.histPop(e.state));
    // la boucle 3D appelle histSync à chaque image ; avant la 3D (et si l'onglet ne dessine pas), un relais lent
    setInterval(() => this.histSync(), 250);
  }

  histSync() {
    if (!this.hist || this.histBusy) return;
    const w = this.histState(), h = this.hist;
    if (w.tab === h.tab && w.ov === h.ov) return;
    try {
      if (h.ov && !w.ov) {
        // fenêtre fermée par son propre bouton : on retire son entrée (sinon Précédent ne ferait rien)
        this.histBusy = true;
        history.back();
        setTimeout(() => { if (this.histBusy) { this.histBusy = false; this.hist = this.histState(); history.replaceState(this.hist, '', '#' + this.hist.tab); } }, 600);
        return;
      }
      if ((h.ov && w.ov) || (w.ov && w.tab !== h.tab && h.ov)) history.replaceState(w, '', '#' + w.tab);
      else history.pushState(w, '', '#' + w.tab);
    } catch (e) { /* historique indisponible */ }
    this.hist = w;
  }

  histPop(st) {
    if (this.histBusy) {
      // retour lancé par histSync : la section a peut-être changé en même temps (ex. quiz → section)
      this.histBusy = false;
      this.hist = st || { tab: 'home', ov: '' };
      this.histSync();
      return;
    }
    const to = st || { tab: 'home', ov: '' }, cur = this.histState();
    this.hist = to;   // pendant les changements ci-dessous, aucune nouvelle entrée
    this.histBusy = true;
    try {
      if (cur.ov && cur.ov !== to.ov) {
        if (cur.ov === 'drive' && this.mode === 'play') {
          // pendant la conduite : Précédent fait comme le bouton Pause (le parcours n'est pas perdu)
          this.action('pause');
          this.histBusy = false;
          this.hist = to;
          try { history.pushState(cur, '', '#' + cur.tab); } catch (e) { /* */ }
          this.hist = cur;
          return;
        }
        this.closeOverlay(cur.ov);
      }
      if (this.mode === 'menu' || this.mode === 'explore') {
        const t = to.tab || 'home';
        if (t !== this.histState().tab && $('#tab-' + t) && this.unlocked(t)) this.selectTab(t);
      }
    } finally {
      this.histBusy = false;
      this.hist = this.histState();
      try { history.replaceState(this.hist, '', '#' + this.hist.tab); } catch (e) { /* */ }
    }
  }

  closeOverlay(ov) {
    if (ov === 'nav') this.setNavOpen(false);
    else if (ov === 'more') { if (this.phone && this.phone.setSheet) this.phone.setSheet(false); }
    else if (ov === 'quiz') this.backToMenu(this.quizFrom || 'synth');
    else if (ov === 'demo') this.quitDemo();
    else if (ov === 'proc') this.closeProcedure();
    else if (ov === 'xq') this.explorer.start(null);
    else if (ov === 'drive') {
      // fiche de départ, inspection, pause ou bilan : retour à la page des défis (comme le bouton Menu de la pause)
      if (this.auto) { this.stopAuto(); this.narrator.stop(); }
      if (this.mode === 'pause') this.narrator.stop();
      $('#cheat').classList.add('hidden');
      this.backToMenu(this.currentTab || 'ex');
    }
  }

  // ------------------------------------------------------------- rendu 3D
  initRenderer() {
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: false });
    r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    r.setSize(innerWidth, innerHeight);
    r.shadowMap.enabled = this.settings.quality !== 'low';
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.1;
    $('#app').appendChild(r.domElement);
    const s = this.scene = new THREE.Scene();
    s.background = new THREE.Color(0xc9d3dd);
    s.fog = new THREE.Fog(0xc9d3dd, 45, 110);
    const pm = new THREE.PMREMGenerator(r);
    s.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    s.environmentIntensity = 0.8;
    s.add(new THREE.HemisphereLight(0xffffff, 0x7a8088, 0.9));
    const sun = new THREE.DirectionalLight(0xfff6ea, 1.8);
    sun.position.set(14, 30, 8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 16, bottom: -16, near: 1, far: 80 });
    sun.shadow.bias = -0.0006;
    s.add(sun);
    this.camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.05, 200);
    this.camera.position.set(-18, 6, 12);
    this.camera.lookAt(0, 4, 0);
    this.cams = new CraneCams(this);
    addEventListener('resize', () => {
      r.setSize(innerWidth, innerHeight);
      this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix();
      if (this.settings.scale === 'auto') this.applyLook();
      this.fitHome();
      this.fitSlideText();
      this.demoPageCheck();
    });
    // vue d'ensemble : glisser pour tourner, molette pour zoomer
    let drag = null;
    r.domElement.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY }; });
    addEventListener('pointerup', () => { drag = null; });
    addEventListener('pointermove', (e) => {
      if (!drag || this.mode === 'explore') return;
      if (this.camIdx >= 3 && this.mode === 'play') { this.cams.drag(e.clientX - drag.x, e.clientY - drag.y); drag = { x: e.clientX, y: e.clientY }; return; }
      const o = this.overview;
      o.yaw -= (e.clientX - drag.x) * 0.006; o.pitch = clamp(o.pitch + (e.clientY - drag.y) * 0.004, 0.1, 1.4);
      drag = { x: e.clientX, y: e.clientY };
    });
    r.domElement.addEventListener('wheel', (e) => { if (this.camIdx >= 3 && this.mode === 'play') this.cams.zoomBy(e.deltaY > 0 ? 1.1 : 0.9); else if (this.mode !== 'explore') this.overview.dist = clamp(this.overview.dist * (e.deltaY > 0 ? 1.1 : 0.9), 8, 60); }, { passive: true });
  }

  // change de caméra de conduite (fondu, sauf au départ)
  setCam(i, now = false) {
    this.camIdx = i;
    if (this.cams) { if (now) this.cams.reset(); else this.cams.changed(); }
    const l = $('#cam-label'); if (l) l.textContent = CAM_NAMES[i];
  }

  simState() {
    const s = this.sim;
    return { x: s.x, z: s.z, hookY: s.hookY, swingX: s.thx, swingZ: s.thz };
  }

  // ------------------------------------------------------------- boucle
  loop() {
    requestAnimationFrame(() => this.loop());
    const dt = Math.min(0.05, this.clock.getDelta());
    const t = this.clock.elapsedTime;
    this.histSync();
    if (this.mode === 'play') this.updatePlay(dt);
    else if (this.mode === 'demo') this.updateDemo(dt);
    else this.input.read();
    this.world.update(this.mode === 'demo' ? 0 : dt);
    this.crane.beaconOn = this.sim.moving;
    this.crane.update(this.simState(), t);
    const fall = !!this.sim.hookFall;
    this.crane.ropes.forEach((rp) => { rp.visible = !fall; });
    for (const l of this.world.loads) l.updateSlings(this.crane.hookPos, l === this.sim.load ? -1 : -1);
    this.updatePlumb();
    this.updateGoalRings();
    if (this.mode === 'menu') this.home3d.update(dt, t); else this.home3d.leave();
    if (this.mode === 'explore') this.explorer.update(dt);
    else if (this.mode === 'proc' && this.proc) this.procCamera(dt);
    else if (['play', 'demo', 'pause'].includes(this.mode)) this.updateCamera(dt);
    else if (this.mode !== 'shot') this.idleCamera(t);
    this.render();
    if (this.mode === 'play' || (this.mode === 'demo' && !this.demoPaused && !this.demoRetenir)) {
      const lvl = Math.max(Math.abs(this.sim.vx) / 0.9, Math.abs(this.sim.vz) / 0.6, Math.abs(this.sim.vy) / 0.22);
      this.sfx.setMotor(Math.min(1, lvl), Math.abs(this.sim.vy) > 0.01);
    } else this.sfx.setMotor(0);
  }

  // niveau Initiation : ligne pointillée verticale sous la charge suspendue (ou sous le crochet) jusqu'au sol
  updatePlumb() {
    // zone interdite sous la charge suspendue : anneau rouge au plancher (personne ne doit y entrer)
    const lifted = ['play', 'demo'].includes(this.mode) && this.sim.load && this.sim.load.lifted && !this.sim.hookFall;
    if (!this.underRing) {
      const m = this.underRing = new THREE.Mesh(new THREE.RingGeometry(0.92, 1, 48), new THREE.MeshBasicMaterial({ color: 0xd32f2f, transparent: true, opacity: 0.85, depthWrite: false }));
      m.rotation.x = -Math.PI / 2; m.renderOrder = 2; this.scene.add(m);
    }
    this.underRing.visible = !!lifted;
    if (lifted) {
      const L = this.sim.load, r = L.radius + 0.6;
      this.underRing.position.set(L.x, 0.03, L.z);
      this.underRing.scale.set(r, r, 1);
    }
    const show = this.mode === 'play' && this.sim.assist && !this.sim.hookFall;
    this.plumb.visible = show;
    if (!show) return;
    const ld = this.sim.load && this.sim.load.lifted ? this.sim.load : null, h = this.crane.hookPos;
    const x = ld ? ld.x : h.x, z = ld ? ld.z : h.z, y = ld ? ld.g.position.y : h.y - 0.25;
    this.plumb.position.set(x, y, z);
    this.plumb.scale.set(1, Math.max(0.01, y - 0.02), 1);
  }

  render() {
    const r = this.renderer;
    if (this.mode === 'explore' && document.body.classList.contains('xp-catalog')) {
      const el = $('#xp-view').getBoundingClientRect();
      const H = innerHeight;
      r.setScissorTest(false); r.setViewport(0, 0, innerWidth, H);
      r.setClearColor(document.body.classList.contains('theme-nuit') ? 0x12161c : 0xf6f5f1, 1); r.clear();   // marges du catalogue : papier beige, comme les autres pages
      // projection réglée par la vue des pièces (centre de la zone visible, src/cadrage.js)
      r.setViewport(el.left, H - el.bottom, el.width, el.height); r.setScissor(el.left, H - el.bottom, el.width, el.height); r.setScissorTest(true);
      r.render(this.scene, this.camera);
      r.setScissorTest(false); r.setViewport(0, 0, innerWidth, H);
      return;
    }
    if (this.mode === 'demo') { const b = this.demoFrame(); if (b) { this.renderDemoFrame(b); return; } }
    // vue cinéma de conduite : projection centrée sur la zone libre (src/sim-camera.js) ; ailleurs, projection normale
    if (this.cams && this.cams.centered && this.mode !== 'play' && this.mode !== 'pause') this.cams.uncenter();
    if (this.mode !== 'explore' && !(this.cams && this.cams.centered) && this.camera.aspect !== innerWidth / innerHeight) { this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix(); }
    r.render(this.scene, this.camera);
  }

  // menu : la caméra tourne lentement autour du pont (arrière-plan des pages)
  idleCamera(t) {
    const a = t * 0.04;
    this.camera.position.set(Math.sin(a) * 22, 7.5, Math.cos(a) * 16);
    this.camera.lookAt(0, 5.5, 0);
  }

  updateCamera(dt) {
    const s = this.sim, h = this.crane.hookPos, cam = this.camera;
    const ld = s.load && s.load.lifted ? s.load.g.position : null;
    const focus = V1.set(h.x, ld ? ld.y + 0.4 : clamp(h.y * 0.7, 1, 4.5), h.z);
    let pos;
    if (this.mode === 'demo' && this.demo) {
      // démonstration : la vue cinéma suit la charge et cadre aussi le point important de la scène
      // gros plan sur le point critique au moment clé (phase.shots : [t, { pos, look }] ; null = retour à la vue cinéma)
      // (demande 283) pos et look : [x, y, z] ou (app) => [x, y, z] (suit le pontier, un travailleur, la charge) ;
      // arrêt sur image de la reprise : son propre gros plan (arret.shot)
      const ph = this.phaseOf(this.demoRuns[this.runIdx]);
      let shot = null;
      for (const sh of ph.shots || []) if (this.demoT >= sh[0]) shot = sh[1];
      if (this.demoHold && this.demoHold.arret.shot) shot = this.demoHold.arret.shot;
      const at = (p) => (typeof p === 'function' ? p(this, ph) : p);
      const sp = shot && at(shot.pos), sl = shot && at(shot.look);
      if (!sp || !sl) shot = null;
      const snap = this.camSnap;
      if (this.camSnap) { this.cams.reset(); this.camSnap = false; }
      if (shot !== this.demoShot) { if (!snap) this.cams.changed(); this.demoShot = shot; }
      if (shot) {
        cam.up.set(0, 1, 0); cam.fov = shot.fov || 50; cam.near = 0.05;
        cam.position.set(...sp); cam.lookAt(...sl);
        cam.updateProjectionMatrix();
        this.cams.finish(cam, snap ? 0 : dt);
      } else {
        this.cams.poi = V2.set(...this.demo.cam.look).clone();
        this.cams.update(dt, 3);
      }
      if (this.shake > 0) { this.shake = Math.max(0, this.shake - dt); cam.position.y += (Math.random() - 0.5) * this.shake * 0.4; }
      this.updatePontier(this.demoPaused || this.demoHold ? 0 : dt, !ph.noPontier, !!ph.opAway);
      return;
    }
    const mode = this.camIdx % CAM_NAMES.length;
    // pontier : au sol, au sud de la charge, à distance sécuritaire ; regarde vers le nord
    pos = V2.set(clamp(h.x - 8.5, -RUNWAY - 2, RUNWAY), 1.7, clamp(h.z + 2.5, -SPAN + 0.5, SPAN + 1.5));
    this.opPos = this.opPos || pos.clone();
    this.opPos.lerp(pos, Math.min(1, dt * 1.2));
    this.updatePontier(dt, mode !== 0);
    if (mode >= 3) { this.cams.update(dt, mode); return; }
    if (mode === 0) {
      cam.position.copy(this.opPos);
      cam.lookAt(focus);
    } else if (mode === 1) {
      const o = this.overview;
      cam.position.set(h.x - Math.cos(o.yaw) * Math.cos(o.pitch) * o.dist, 1 + Math.sin(o.pitch) * o.dist, h.z + Math.sin(o.yaw) * Math.cos(o.pitch) * o.dist);
      cam.lookAt(h.x, 2.5, h.z);
    } else {
      // dessus : nord (+x) en haut de l'écran, est (+z) à droite, comme devant le pontier et sur le plan
      cam.position.set(s.x - 0.01, 22, s.z);
      cam.up.set(1, 0, 0);
      cam.lookAt(s.x, 0, s.z);
      cam.up.set(0, 1, 0);
      this.cams.update(dt, -1, true);
      return;
    }
    cam.up.set(0, 1, 0);
    this.cams.update(dt, -1, true);
  }

  // pontier au sol avec la boîte de commande pendante (src/pontier.js) : il suit la charge, à distance sûre ;
  // caché dans sa propre vue. away : le pontier ne regarde pas la charge (erreur montrée par un film)
  updatePontier(dt, show, away = false) {
    if (!this.pontier) this.pontier = new Pontier(this.scene);
    this.pontier.update(dt, { crane: this.crane, sim: this.sim, world: this.world, show, away });
  }

  // ------------------------------------------------------------- interface : écrans, navigation
  showScreen(sel) {
    $$('.screen').forEach((s) => s.classList.add('hidden'));
    if (sel) $(sel).classList.remove('hidden');
    if (sel && sel !== '#pause') $('#hud').classList.add('hidden');
    this.input.enabled = !sel && this.mode === 'play';
    this.syncNav();
  }
  syncNav() {
    const driving = ['inspection', 'brief', 'play', 'pause', 'report'].includes(this.mode);
    document.body.classList.toggle('with-nav', !driving);
    document.body.classList.toggle('in-play', this.mode === 'play' || this.mode === 'pause');
    document.body.classList.toggle('demo', this.mode === 'demo' || this.mode === 'demo-end');
    // accessibilité (demande 196 du chariot) : on peut agrandir les pages avec deux doigts, sauf pendant la conduite
    // (le geste gênerait les commandes tactiles)
    const vp = document.querySelector('meta[name="viewport"]');
    if (vp) vp.content = `width=device-width, initial-scale=1${driving ? ', maximum-scale=1, user-scalable=no' : ''}, viewport-fit=cover`;
  }
  navWidth() {
    if (!document.body.classList.contains('with-nav') || document.body.classList.contains('phone-ui')) return 0;
    return $('#side-nav').getBoundingClientRect().right;
  }

  selectTab(t) {
    // Outils et paramètres (engrenage) : on retient d'où l'on vient pour le bouton Retour (comme le chariot)
    if (t === 'help' && this.currentTab !== 'help') {
      const xp = this.mode === 'explore';
      this.helpFrom = { tab: xp ? 'discover' : (this.currentTab || 'home'), xpIdx: xp && this.explorer ? this.explorer.idx : -1 };
    }
    if (!this.unlocked(t)) {
      const i = STEPS.findIndex((s) => s.tab === t);
      const prev = STEPS.slice(1, i).find((s) => !this.stepReq(s.tab).done);
      if (prev) { this.flash(`${stepOf(t).practice ? 'Pratique verrouillée' : 'Section verrouillée'}. Terminez d'abord la section ${prev.n}, ${prev.title} : ${this.stepReq(prev.tab).text}.`); return; }
    }
    this.setNavOpen(false);
    // Prévention sur grand écran : la page est la situation elle-même (cartes en haut, texte, film)
    if (t === 'demo' && this.demoPageOn()) {
      if (this.mode === 'demo' || this.mode === 'demo-end') { this.demoPick = this.demoPick || this.demo; this.narrator.stop(); this.demoHide(); }
      if (this.mode === 'explore') this.explorer.exit(null);
      this.currentTab = t;
      $$('.tabs button[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
      $$('.tab').forEach((x) => x.classList.toggle('active', x.id === 'tab-' + t));
      this.syncNavToggle();
      this.openDemoPage();
      if (this.quietIntro) this.syncSteps(); else this.enterStep(t);
      return;
    }
    if (this.mode === 'demo' || this.mode === 'demo-end') this.quitDemo(true);
    if (t === 'discover') {
      this.ensure3D();
      $$('.tabs button[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
      this.syncNavToggle();
      this.currentTab = t;
      if (this.mode !== 'explore') this.explorer.start(null);
      this.enterStep(t);
      return;
    }
    if (this.mode === 'explore') { this.explorer.exit(null); }
    if (this.mode === 'quiz') this.mode = 'menu';
    this.mode = 'menu';
    this.showScreen('#menu');
    this.currentTab = t;
    $$('.tabs button[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
    this.syncNavToggle();
    $$('.tab').forEach((s) => s.classList.toggle('active', s.id === 'tab-' + t));
    const main = $('.menu-main');
    if (main) main.scrollTop = 0;
    this.fitHome();
    this.enterStep(t);
    if (t === 'theory') requestAnimationFrame(() => this.fitSlideText());
    if (t === 'signals' && this.sigCards) { const on = $('#signals .sec-thumb.on[data-sig]'); this.showSignal(on ? on.dataset.sig : SIGNALS[0].id); }
  }
  enterStep(t) {
    const st = stepOf(t);
    this.stepsSeen = this.stepsSeen || store.get('stepsSeen', {});
    if (st && st.n) { this.stepsSeen[t] = true; store.set('stepsSeen', this.stepsSeen); }
    this.syncSteps();
    if (st) this.speakPage(t === 'home' ? this.welcomeVoice() : st.voice);
  }
  setNavOpen(on) {
    document.body.classList.toggle('nav-open', on);
    const tg = $('#nav-toggle'); if (tg) tg.setAttribute('aria-expanded', String(on));
  }
  syncNavToggle() { const cur = $('#nav-toggle .nt-cur'), act = $('.tabs button.active'); if (cur && act) cur.innerHTML = act.innerHTML; }

  // Mode individuel : chaque étape s'ouvre quand la précédente est terminée
  stepReq(tab) {
    const p = this.progress;
    const lv = this.settings.level === 'connais' ? 'experimente' : this.settings.level, place = lv === 'experimente' && !!p.placement;
    // « Je connais déjà » : le quiz fait remplace la lecture complète de l'étape
    if (place) {
      if (tab === 'theory') return { done: !!p.theoryQuiz || place, text: `faire le quiz de sécurité${p.theoryQuiz || place ? ' ✔' : ''}` };
      if (tab === 'discover') return { done: !!p.partsQuiz || place, text: `faire le quiz des pièces${p.partsQuiz || place ? ' ✔' : ''}` };
      if (tab === 'demo') return { done: !!p.demosQuiz || place || DEMOS.every((d) => (this.demosSeen || {})[d.id]), text: `faire le quiz de prévention ou voir toutes les démonstrations${p.demosQuiz || place ? ' ✔' : ''}` };
      if (tab === 'signals') return { done: !!p.signalsQuiz || place, text: `faire le quiz des signaux${p.signalsQuiz || place ? ' ✔' : ''}` };
      if (tab === 'synth') return { done: !!p.review || place, text: `faire le quiz de révision${p.review || place ? ' ✔' : ''}` };
    }
    if (tab === 'theory') return { done: THEORY.every((s) => this.theoryRead && this.theoryRead[s.t]) && !!p.theoryQuiz, text: 'voir toutes les vignettes et faire le quiz de sécurité' };
    if (tab === 'discover') return { done: this.explorer && this.explorer.allKeySeen() && !!p.partsQuiz, text: 'voir les pièces clés et faire le quiz des pièces' };
    if (tab === 'demo') return { done: DEMOS.every((d) => (this.demosSeen || {})[d.id]), text: 'voir toutes les démonstrations' };
    if (tab === 'signals') return { done: SIGNALS.every((g) => (this.sigSeen || {})[g.id]) && !!p.signalsQuiz, text: 'voir tous les signaux et faire le quiz des signaux' };
    if (tab === 'synth') {
      const np = PROCEDURES.filter((pr) => p.procs && p.procs[pr.id]).length;
      return { done: !!p.review || np >= PROCEDURES.length, text: `faire le quiz de révision ou remettre en ordre les ${PROCEDURES.length} procédures (${np}/${PROCEDURES.length})` };
    }
    if (tab === 'ex') return { done: false, text: '' };
    return { done: true, text: '' };
  }
  unlocked(tab) {
    if (!this.settings.student) return true;
    // expérimenté : la théorie est ouverte ; la conduite s'ouvre après le test de positionnement
    // J'utilise déjà : tout est ouvert ; le simulateur s'ouvre après le test, quand les notions à revoir sont revues
    if (['experimente', 'connais'].includes(this.settings.level)) return tab !== 'ex' || (!!this.progress.placement && !this.todoList().length);
    const i = STEPS.findIndex((s) => s.tab === tab);
    return STEPS.slice(1, i).every((s) => this.stepReq(s.tab).done);
  }
  progressSet(k) { this.progress[k] = true; store.set('progress', this.progress); this.syncSteps(); }
  syncSteps() {
    this.syncTodo();   // fiches et films « À revoir »
    for (const st of STEPS) {
      const b = $(`.tabs button[data-tab="${st.tab}"]`);
      if (!b) continue;
      const done = st.n && st.tab !== 'home' && (this.settings.student ? this.stepReq(st.tab).done : (this.stepsSeen || {})[st.tab]);
      b.classList.toggle('done', !!done);
      b.classList.toggle('visited', !!done);   // classe du chariot : étape vue (ou terminée en mode individuel)
      b.classList.toggle('locked', !this.unlocked(st.tab));
      const li = $(`#course-path li[data-step="${st.tab}"]`);
      if (li) { li.classList.toggle('done', !!done); li.classList.toggle('visited', !!done); li.classList.toggle('locked', !this.unlocked(st.tab)); }
      // mode individuel : ce qu'il reste à faire pour terminer l'étape (sous le titre de la section)
      const req = $(`[data-req="${st.tab}"]`);
      if (req) {
        const r = this.stepReq(st.tab);
        req.hidden = !this.settings.student || !r.text;
        req.innerHTML = r.done ? '<b>✔ Section terminée.</b> La section suivante est maintenant ouverte.' : `<b>Pour terminer cette section :</b> ${esc(r.text)}.`;
      }
    }
    document.body.classList.toggle('student', !!this.settings.student);
  }

  // progression remise à zéro (Outils, ou bouton Recommencer à côté d'Accueil)
  resetProgress() {
    this.progress = {}; store.set('progress', {});
    this.stepsSeen = {}; store.set('stepsSeen', {});
    this.theoryRead = {}; store.set('theoryRead', {});
    this.demosSeen = {}; store.set('demosSeen', {});
    this.sigSeen = {}; store.set('sigSeen', {});
    $$('#signals .sec-thumb').forEach((t) => t.classList.remove('read'));
    $$('#theory .sec-thumb[data-slide]').forEach((t) => t.classList.remove('read'));
    $$('[data-demo]').forEach((c) => c.classList.remove('seen', 'read'));
    if (this.explorer && this.explorer.resetSeen) this.explorer.resetSeen();
    this.syncSteps();
    this.flash('Progression remise à zéro.');
  }

  // petit message temporaire (section verrouillée, etc.) : même élément #flash que le chariot
  flash(t) {
    let el = $('#flash');
    if (!el) { el = document.createElement('div'); el.id = 'flash'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = t; el.classList.add('on');
    clearTimeout(this.flashT); this.flashT = setTimeout(() => el.classList.remove('on'), 4200);
  }

  // Accueil (demandes 114 et 142 du chariot, 234) : pendant la présentation lue, la section que la voix nomme
  // s'éclaire dans le menu de gauche (moment estimé par N.progress()), jusqu'au mot repère suivant ; le contenu
  // affiché ne change pas. Téléphone : seulement si le menu déroulant est ouvert.
  // Sécurité (demande 243, comme le chariot) : chaque vignette nommée dans la présentation de la section s'éclaire.
  // Révision : la règle d'or lue est surlignée.
  watchNarrHL() {
    clearInterval(this.narrHLT);
    const off = (keep) => $$('.narr-hl').forEach((e) => { if (e !== keep) e.classList.remove('narr-hl'); });
    const home = cleanVoice(this.welcomeVoice()), hv = forVoice(home).toLowerCase();
    const marks = HOME_MARKS.map(([w, tab]) => ({ at: hv.indexOf(w), tab })).filter((m) => m.at >= 0);
    const endAt = (k) => (k + 1 < marks.length ? marks[k + 1].at : (hv.indexOf('.', marks[k].at) + 1 || hv.length));
    // Sécurité : mots écrits sous les vignettes, cherchés après « premières vignettes » (dans l'ordre affiché)
    const theory = stepOf('theory'), tc = cleanVoice(theory.voice), tv = forVoice(tc).toLowerCase();
    let from = Math.max(0, tv.indexOf('premières vignettes'));
    const tmarks = (theory.cards || []).map(([w, t]) => { const at = tv.indexOf(w, from); if (at >= 0) from = at + w.length; return { at, i: THEORY.findIndex((s) => s.t === t) }; }).filter((m) => m.at >= 0 && m.i >= 0);
    const tEnd = (k) => (k + 1 < tmarks.length ? tmarks[k + 1].at : (tv.indexOf('.', tmarks[k].at) + 1 || tv.length));
    const golds = GOLDEN_RULES.map((g) => cleanVoice(g.v));
    const hl = { k: -1, t: 0 };
    this.narrHLT = setInterval(() => {
      const N = this.narrator, b = document.body;
      let el = null;
      if (N.current && N.curClean === home && (!this.currentTab || this.currentTab === 'home')
        && !(b.classList.contains('phone-ui') && !b.classList.contains('nav-open'))) {
        const pos = N.progress() * hv.length;
        let k = marks.findIndex((m, j) => pos >= m.at - 2 && pos < endAt(j));
        // une section nommée en fin de phrase reste éclairée au moins 1,5 s (le temps de la voir)
        if (k >= 0 && k !== hl.k) { hl.k = k; hl.t = Date.now(); } else if (k < 0 && hl.k >= 0 && Date.now() - hl.t < 1500) k = hl.k;
        if (k >= 0) el = $(`#side-nav .tabs button[data-tab="${marks[k].tab}"]`);
      } else if (N.current && N.curClean === tc && this.currentTab === 'theory') {
        const pos = N.progress() * tv.length;
        const k = tmarks.findIndex((m, j) => pos >= m.at - 2 && pos < tEnd(j));
        if (k >= 0) el = $(`#theory .sec-thumb[data-slide="${tmarks[k].i}"]`);
      } else if (N.current && this.currentTab === 'synth') {
        const g = golds.indexOf(N.curClean);
        if (g >= 0) el = $(`#gold-grid .gold[data-gold="${g}"]`);
      }
      off(el);
      if (el) el.classList.add('narr-hl');
      if (!N.current && !N.paused) { off(null); clearInterval(this.narrHLT); }
    }, 100);
  }

  // narration des pages (option) : la voix lit la page affichée
  // La voix ne démarre qu'après une première action de la personne (règle des navigateurs, comme le chariot)
  speakPage(text, onitem = null) {
    if (!this.settings.narrSlides || !text) return;
    const active = !navigator.userActivation || navigator.userActivation.hasBeenActive;
    if (!active) return;
    this.narrator.sayAll(Array.isArray(text) ? text : [text], onitem);
    this.watchNarrHL();
  }
  // fiche de sécurité lue : le point lu (risque, puis a, b, c…) est encadré pendant la lecture
  speakSlide(s, from = 0) {
    this.speakPage(slideVoice(s).slice(from), (j) => {
      const box = $('#sec-slide .sec-text');
      if (!box) return;
      const i = j + from;
      const items = [box.querySelector('.th-danger'), ...box.querySelectorAll('ul > li')];
      items.forEach((el, k) => el && el.classList.toggle('reading', k === i));
      this.figTour(false);
      this.setFigPt(i >= 0 && i < items.length ? i : -1);
      this.theoryFocus = true;
      if (i >= 0 && i < items.length) this.setTheoryPoint(i);
    });
  }
  syncVoiceBtn() {
    const b = $('#voice-btn');
    if (b) {
      const on = !!this.settings.narrSlides;
      b.classList.toggle('off', !on);
      b.setAttribute('aria-pressed', String(on));
      b.title = on ? 'Narration activée : la voix lit les pages et les diapositives. Cliquez pour la couper.' : 'Narration coupée : cliquez pour que la voix lise les pages et les diapositives.';
    }
    // accueil : invitation à écouter la narration (visible, sans obligation) ; une touche l'active ou la coupe
    const h = $('#home-voice');
    if (h) {
      const on = !!this.settings.narrSlides;
      h.classList.toggle('off', !on);
      h.setAttribute('aria-pressed', String(on));
      h.querySelector('span').textContent = on ? 'Narration activée' : 'Écouter la narration';
      h.title = on ? 'La voix lit chaque page. Touchez pour la couper.' : 'Une voix lit chaque page. Vous pouvez la couper à tout moment.';
    }
    if (this.narrator) this.syncNarrCtl();
  }
  // bouton Lire de la commande de narration : la voix lit la page affichée
  speakCurrent() {
    const t = this.currentTab || 'home', st = stepOf(t);
    if (this.mode === 'menu' && t === 'theory' && this.theoryIdx !== undefined) { this.speakSlide(THEORY[this.theoryIdx]); return; }
    this.speakPage(t === 'home' ? this.welcomeVoice() : st && st.voice);
  }

  // ------------------------------------------------------------- construction du menu
  buildMenu() {
    $$('.app-version').forEach((e) => { e.textContent = `v${VERSION}`; });
    const ico = (id) => `<svg class="sec-ico" aria-hidden="true"><use href="#ic-${id}"/></svg>`;
    $('#home-fig').innerHTML = `<img src="assets/pont-roulant.webp?v=${VERSION}" width="900" height="700" decoding="async" alt="Le pont roulant bipoutre de 5 t utilisé dans la formation"><canvas id="home-3d" aria-label="Le pont roulant bipoutre de 5 t utilisé dans la formation, en 3D" role="img"></canvas><span class="hf-wait" aria-hidden="true"></span>`;
    if ($('#course-path')) $('#course-path').innerHTML = STEPS.filter((s) => s.tab !== 'home').map((st) => `<li data-step="${st.tab}"${st.practice ? ' class="practice"' : ''}><button data-goto="${st.tab}">${ico(st.icon)}${st.practice ? '<span class="p-tag">Pratique</span>' : ''}<span class="p-step">${st.practice ? '' : st.n + '. '}${st.title}</span><span class="p-goal">${st.goal}</span></button></li>`).join('');
    for (const st of STEPS) {
      const head = $(`#tab-${st.tab} .sec-head`);
      if (!head) continue;
      const num = st.practice ? '' : `<span class="step-num" aria-hidden="true">${String(st.n).padStart(2, '0')}</span>`;
      const extra = st.tab === 'theory' ? `<div class="sec-tools"><button class="sec-reset" id="sec-reset" aria-label="Tout décocher" title="Pour un nouveau groupe, remettre toutes les vignettes à « non consultée »"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3 4v5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Tout décocher</button></div>` : '';
      head.classList.toggle('teal', !!st.n && st.n % 2 === 0);
      head.classList.toggle('slim', !!st.practice);
      head.innerHTML = `${ico(st.icon)}${num}<div><h2 class="tab-title">${st.head || st.title}</h2><p class="lead">${st.lead}</p><p class="req" data-req="${st.tab}" hidden></p></div>${extra}`;
    }
    const rs = $('#sec-reset'); if (rs) rs.addEventListener('click', () => this.resetTheory());
    // durées estimées (DUREES) : sur la ligne de chaque section du menu (visible à l'accueil) et total à l'accueil
    $$('#side-nav .tabs button[data-tab]').forEach((b) => {
      const m = DUREES[b.dataset.tab];
      if (m && !b.querySelector('.nav-dur')) b.insertAdjacentHTML('beforeend', `<span class="nav-dur" aria-label="Durée estimée : ${m} minutes">${durTxt(m)}</span>`);
    });
    const tot = Object.values(DUREES).reduce((a, m) => a + m, 0), ha = $('#tab-home .home-actions');
    if (ha && !$('#home-total')) ha.insertAdjacentHTML('beforeend', `<span class="home-total" id="home-total" title="Durée estimée de toute la formation, à votre rythme">${durTotal(tot)}</span>`);
    $('#level-row').innerHTML = LEVELS.filter((l) => !l.hidden).map((l) => `<button type="button" class="level-btn" role="radio" aria-checked="false" data-level="${l.id}"><b><i class="lv-badge" aria-hidden="true">${l.badge}</i>${esc(l.t)}</b><span>${esc(l.d)}</span></button>`).join('');
    $$('#level-row [data-level]').forEach((b) => b.addEventListener('click', () => this.setLevel(b.dataset.level)));
    this.syncLevel();
    this.buildTheoryDeck();
    this.buildCalc();
    this.buildDemoCards();
    this.buildSignals();
    this.buildExerciseCards();
    this.buildSynth();
    this.syncSteps();
    this.syncVoiceBtn();
    this.selectTab('home');
  }

  buildTheoryDeck() {
    this.theoryRead = store.get('theoryRead', {}) || {};
    // quatre groupes (SAFETY_GROUPS, champ g), chacun avec son titre et son court quiz ; le quiz de la section au bout
    const thumb = (s, i) => `<button class="sec-thumb${this.theoryRead[s.t] ? ' read' : ''}" role="tab" data-slide="${i}" title="${esc(s.h || s.t)}">
        <span class="th-mini">${THEORY_ILLUS[s.t] || ''}</span><span class="th-word">${esc(s.w)}</span><i class="seen">✔</i></button>`;
    $('#theory').innerHTML = `<div class="sec-deck">
      <div class="sec-strip sec-grouped" role="tablist">${SAFETY_GROUPS.map((name, g) => {
        const items = THEORY.map((s, i) => [s, i]).filter(([s]) => s.g === g + 1);
        return `<div class="sec-grp" style="--n:${items.length}"><div class="sec-grp-h"><span>${esc(name)}</span><button type="button" class="sec-grp-quiz" data-act="quiz-rules" data-grp="${g + 1}" data-from="theory" title="Court quiz : ${esc(name)}">Quiz</button></div>
          <div class="sec-grp-row">${items.map(([s, i]) => thumb(s, i)).join('')}</div></div>`;
      }).join('')}
        <button class="sec-thumb sec-quiz" data-act="quiz-rules" data-from="theory" title="Quiz de la section : réviser les règles de sécurité"><span class="th-mini"><svg class="sec-ico" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="th-word">Quiz</span><i class="seen">✔</i></button></div>
      <div class="sec-slide" id="sec-slide"></div>
      <div class="sec-foot" id="sec-foot">
        <button type="button" class="sf-btn sf-prev" aria-label="Point précédent" title="Point précédent">${icon('back')}</button>
        <div class="sf-body"><div class="sf-pos"></div><p class="sf-text" aria-live="polite"></p></div>
        <button type="button" class="sf-btn sf-next primary" aria-label="Point suivant" title="Point suivant">${icon('forward')}</button>
      </div>
    </div>`;
    $$('#theory .sec-thumb[data-slide]').forEach((b) => b.addEventListener('click', () => { this.theoryUser = true; this.theoryFocus = false; this.showTheorySlide(+b.dataset.slide); }));
    // la personne fait défiler le texte elle-même : tout le texte reprend le même éclairage (comme le chariot)
    const unfocus = () => { if (!this.theoryFocus) return; this.theoryFocus = false; const t = $('#sec-slide .sec-text'); if (t) t.classList.remove('reading'); };
    ['wheel', 'touchmove'].forEach((ev) => $('#theory').addEventListener(ev, (e) => { if (e.target.closest('#sec-slide')) unfocus(); }, { passive: true }));
    // Passer au point suivant (comme le chariot, demande 263) : une seule façon, la barre du bas ‹ › ; flèches du clavier
    $('#sec-foot .sf-prev').addEventListener('click', () => this.theoryStep(-1));
    $('#sec-foot .sf-next').addEventListener('click', () => this.theoryStep(1));
    swipePoints($('#sec-slide'), (d) => this.theoryStep(d));
    if (!this.theoryKeys) {
      this.theoryKeys = true;
      addEventListener('keydown', (e) => {
        if (this.mode !== 'menu' || this.currentTab !== 'theory' || (e.code !== 'ArrowLeft' && e.code !== 'ArrowRight') || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        if (/INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '') || $('#menu').classList.contains('hidden')) return;
        e.preventDefault(); this.theoryStep(e.code === 'ArrowLeft' ? -1 : 1);
      });
    }
    this.resetTheory = () => {
      this.theoryRead = {}; store.set('theoryRead', {});
      $$('#theory .sec-thumb[data-slide]').forEach((x) => x.classList.remove('read'));
      this.markTheoryRead(THEORY[this.theoryIdx]);
    };
    this.showTheorySlide(0);
  }
  showTheorySlide(i, k = 0) {
    const n = THEORY.length;
    i = (i + n) % n;
    this.theoryIdx = i;
    const s = THEORY[i], box = $('#sec-slide');
    const extra = s.w === 'Élingage' ? '<p class="th-more"><button class="sec-link" data-act="calc">Calculateur d\'élingage ▸</button></p>'
      : '';
    box.innerHTML = `<figure class="th-fig">${THEORY_ILLUS[s.t] || ''}${s.img ? `<figcaption>${esc(s.img)}</figcaption>` : ''}</figure>
      <div class="sec-text">${theoryTextHtml(s, extra)}</div>`;
    $$('#theory .sec-thumb[data-slide]').forEach((b) => { const on = +b.dataset.slide === i; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    this.markTheoryRead(s);
    requestAnimationFrame(() => this.fitSlideText());
    // D3 : toucher un point éclaire la partie du dessin dont il parle
    box.querySelectorAll('.sec-text ul > li, .sec-text .th-danger').forEach((el) => el.addEventListener('click', () => { this.figTour(false); box.querySelectorAll('.sec-text .reading').forEach((x) => x.classList.remove('reading')); el.classList.add('reading'); this.theoryFocus = true; this.setFigPt(+el.dataset.pt); this.setTheoryPoint(+el.dataset.pt); }));
    const pts = theoryPoints(s), k0 = k < 0 ? pts.length - 1 : k;
    this.setTheoryPoint(k0);
    if (k0) box.querySelectorAll('.sec-text [data-pt]').forEach((el) => el.classList.toggle('reading', +el.dataset.pt === k0));
    const fig = box.querySelector('.th-fig:not(.sig-fig)');
    if (fig) {
      fig.illusOpen = performance.now();
      fig.dataset.tap = '1'; fig.title = 'Toucher l\'image pour revoir l\'animation';
      fig.addEventListener('click', () => this.runIllus(fig, true));
      this.runIllus(fig);
    }
    if (this.theoryUser && this.settings.narrSlides) this.speakSlide(s, k0);
    else if (k0) this.setFigPt(k0);
    else this.figTour(true);
  }
  // barre du bas (comme le chariot) : « TITRE  k / n », la phrase clé de la fiche (r ; sinon la phrase du point), flèches ‹ ›
  setTheoryPoint(k) {
    const s = THEORY[this.theoryIdx || 0], foot = $('#sec-foot');
    if (!s || !foot) return;
    const pts = theoryPoints(s), n = pts.length;
    k = clamp(k | 0, 0, n - 1);
    this.theoryPt = k;
    // Lecture guidée (comme le chariot, #opt-focus) : pendant la narration ou le passage d'un point à l'autre,
    // le point lu reste net et les autres pâlissent
    const tb = $('#sec-slide .sec-text');
    if (tb) {
      tb.querySelectorAll('[data-pt]').forEach((e) => e.classList.toggle('pt-on', +e.dataset.pt === k));
      tb.classList.toggle('reading', !!this.theoryFocus && this.settings.readFocus !== false);
    }
    foot.querySelector('.sf-pos').innerHTML = `<b>${esc(s.t)}</b><span>${k + 1}&nbsp;/&nbsp;${n}</span>`;
    foot.querySelector('.sf-text').innerHTML = strong(s.r || pts[k]);
    const i = this.theoryIdx || 0;
    foot.querySelector('.sf-prev').disabled = i === 0 && k === 0;
    foot.querySelector('.sf-next').disabled = i === THEORY.length - 1 && k === n - 1;
  }
  // point suivant / précédent ; au bout de la fiche, premier point de la suivante (dernier de la précédente)
  theoryStep(d) {
    const i = this.theoryIdx || 0, s = THEORY[i], n = theoryPoints(s).length, k = (this.theoryPt || 0) + d;
    this.theoryUser = true;
    this.theoryFocus = true;
    if (k >= 0 && k < n) {
      const box = $('#sec-slide .sec-text');
      if (box) box.querySelectorAll('[data-pt]').forEach((el) => el.classList.toggle('reading', +el.dataset.pt === k));
      const el = box && box.querySelector(`[data-pt="${k}"]`);
      if (el && box.scrollHeight > box.clientHeight + 1) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      this.figTour(false);
      this.setFigPt(k);
      this.setTheoryPoint(k);
      if (this.settings.narrSlides) this.speakSlide(s, k);
      return;
    }
    const j = i + (d > 0 ? 1 : -1);
    if (j < 0 || j >= THEORY.length) return;
    this.showTheorySlide(j, d > 0 ? 0 : -1);
  }
  // D3 : l'illustration suit la voix ; k = partie lue (0 = introduction, 1… = points)
  setFigPt(k) {
    const f = $('#sec-slide .th-fig');
    if (!f) return;
    const pt = k >= 0 && f.querySelector(`.hl-${k}`) ? String(k) : null;
    if ((f.dataset.pt || null) === pt) return;
    if (pt) f.dataset.pt = pt; else delete f.dataset.pt;
    // retour au dessin entier (fin du tour) : les animations du dessin au repos ne rejouent pas
    this.runIllus(f, false, !pt);
  }
  // Animations des illustrations (comme le chariot, demandes 162 et 168) : la scène du point lu joue UNE fois (deux au plus),
  // après un temps d'arrêt (3 s à l'ouverture de la fiche, 0,8 s à un nouveau point), finit son cycle et s'arrête.
  // Toucher l'image rejoue tout (force). rest : les nouvelles animations vont directement à leur fin (dessin au repos).
  runIllus(fig, force = false, rest = false) {
    if (!fig || !fig.getAnimations) return;
    const known = this.illusIt || (this.illusIt = new WeakMap());
    requestAnimationFrame(() => {
      const first = !fig.illusAnims, mine = fig.illusAnims || (fig.illusAnims = new Set());
      const all = fig.getAnimations({ subtree: true });
      const an = force ? [...new Set([...all, ...[...mine].filter((a) => a.playState !== 'idle' && a.effect && fig.contains(a.effect.target))])] : all.filter((a) => !known.has(a));
      all.forEach((a) => mine.add(a));
      if (rest) {
        for (const a of an) {
          if (!known.has(a)) known.set(a, a.effect.getTiming().iterations);
          if (known.get(a) === Infinity) a.effect.updateTiming({ iterations: 1 });
          try { a.finish(); } catch (e) { a.cancel(); }
        }
        return;
      }
      for (const a of this.illusPend || []) if (a.playState === 'paused' && a.effect && fig.contains(a.effect.target) && !an.includes(a)) an.push(a);
      if (!an.length) return;
      this.illusPend = an;
      clearTimeout(this.illusT); clearTimeout(this.illusGo);
      const sinceOpen = performance.now() - (fig.illusOpen || 0);
      const wait = force ? 0 : Math.max(first ? 3000 : 800, 3000 - sinceOpen);
      let T = 0;
      for (const a of an) {
        if (!known.has(a)) known.set(a, a.effect.getTiming().iterations);
        const it = known.get(a), t = a.effect.getTiming();
        a.effect.updateTiming({ iterations: it });
        a.currentTime = 0;
        if (wait) a.pause(); else a.play();
        T = Math.max(T, (t.delay || 0) + (+t.duration || 0) * (it === Infinity ? 1 : it));
      }
      const loops = an.some((a) => known.get(a) === Infinity);
      this.illusEnd = performance.now() + wait + (loops ? Math.max(T, 5000) : T);
      const go = () => {
        if (wait) an.forEach((a) => { if (a.playState === 'paused') a.play(); });
        // boucles : après le temps prévu, chacune termine le cycle en cours et s'arrête
        this.illusT = setTimeout(() => {
          for (const a of fig.getAnimations({ subtree: true })) {
            if (known.get(a) !== Infinity || a.playState !== 'running') continue;
            a.effect.updateTiming({ iterations: (a.effect.getComputedTiming().currentIteration || 0) + 1 });
          }
        }, Math.max(T, 5000));
      };
      if (wait) this.illusGo = setTimeout(go, wait); else go();
    });
  }
  // sans narration, les parties du dessin s'éclairent à tour de rôle (une fois), comme pendant la lecture
  figTour(on) {
    clearTimeout(this.figT);
    if (!on) return;
    const f = $('#sec-slide .th-fig');
    if (!f) return;
    const ks = [...new Set([...f.querySelectorAll('.hl')].flatMap((g) => [...g.classList].filter((c) => /^hl-\d+$/.test(c)).map((c) => +c.slice(3))))].sort((a, b) => a - b);
    let i = 0;
    const next = () => {
      if (this.narrator.speaking || $('#sec-slide .th-fig') !== f) return;
      this.illusEnd = 0;
      this.setFigPt(i < ks.length ? ks[i] : -1);
      if (i++ < ks.length) this.figT = setTimeout(() => { this.figT = setTimeout(next, Math.max(2450, (this.illusEnd || 0) - performance.now() + 900)); }, 150);
    };
    this.figT = setTimeout(next, 0);
  }
  // Texte de la fiche aussi gros que possible sans défiler (comme le chariot) : image dans le tiers de gauche,
  // texte dans les deux tiers de droite ; même taille de texte sur toutes les fiches (celle de la plus longue)
  fitSlideText() {
    const t = $('#sec-slide .sec-text');
    if (!t || t.offsetParent === null) return;
    const sl = $('#sec-slide');
    // barre du bas : hauteur du point le plus long de toutes les fiches (elle ne saute pas d'un point à l'autre)
    const ft = $('#sec-foot .sf-text');
    const footFit = () => {
      if (!ft) return;
      if (ft.offsetParent === null) { ft.style.minHeight = ''; return; }
      const fk = `${innerWidth}x${innerHeight}@${this.uiScale || 1}:${document.body.className}`;
      if (!this.secFoot || this.secFoot.key !== fk) {
        const keep = ft.innerHTML;
        ft.style.minHeight = '';
        let h = 0;
        for (const x of THEORY) for (const p of (x.r ? [x.r] : theoryPoints(x))) { ft.innerHTML = strong(p); h = Math.max(h, ft.scrollHeight); }
        ft.innerHTML = keep;
        this.secFoot = { key: fk, h };
      }
      const mx = parseFloat(getComputedStyle(ft).maxHeight);
      ft.style.minHeight = (mx > 0 ? Math.min(this.secFoot.h, mx) : this.secFoot.h) + 'px';
    };
    footFit();
    const unfit = () => { $('#tab-theory').classList.remove('sec-tight', 'sec-tight2'); t.style.fontSize = ''; t.style.removeProperty('--read'); sl.style.gridTemplateColumns = ''; sl.classList.remove('fit-fig'); const c = sl.querySelector('figcaption'); if (c) c.style.fontSize = ''; const g = sl.querySelector('.th-svg'); if (g) g.style.maxHeight = ''; };
    if (innerWidth <= 1000) { document.body.classList.remove('sec-stack'); unfit(); return; }
    const k = this.uiScale || 1;
    document.body.classList.remove('sec-stack');
    sl.classList.remove('sec-hug');
    if (innerWidth / k <= 700) { document.body.classList.add('sec-stack'); unfit(); return; }
    const sig = sl.classList.contains('sig-slide');
    const fig = sl.querySelector('.th-fig'), cap = fig && !sig && fig.querySelector('figcaption'), svg = fig && !sig && fig.querySelector('.th-svg');
    sl.style.gridTemplateColumns = '';
    sl.classList.toggle('fit-fig', !sig);
    const room = () => { const cs = getComputedStyle(sl); return sl.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom); };
    const fitFig = () => {
      if (!svg) return;
      svg.style.maxHeight = '';
      const over = fig.scrollHeight - room();
      if (over > 0) svg.style.maxHeight = Math.max(80, svg.getBoundingClientRect().height / (sl.getBoundingClientRect().height / (sl.offsetHeight || 1) || 1) - over) + 'px';
    };
    const fits = () => t.scrollHeight <= t.clientHeight + 1;
    const setAll = (z) => { t.style.fontSize = z.toFixed(2) + 'em'; t.style.setProperty('--read', (18 * z).toFixed(1) + 'px'); if (cap) cap.style.fontSize = (18 * 0.88 * Math.min(1, z + 0.1)).toFixed(1) + 'px'; fitFig(); };
    const tab = $('#tab-theory');
    const key = `${innerWidth}x${innerHeight}@${k}`;
    if (!sig && (!this.secFit || this.secFit.key !== key)) {
      const keep = t.innerHTML, slides = THEORY.filter((x) => x.w !== 'Signaux' && THEORY_ILLUS[x.t]);
      const need = () => { let z = 1; setAll(1); while (!fits() && z - 0.04 >= this.slideZMin()) { z -= 0.04; setAll(z); } return z; };
      const each = () => Math.min(...slides.map((x) => { t.innerHTML = theoryTextHtml(x, x.w === 'Élingage' ? '<p class="th-more"><button class="sec-link">Calculateur</button></p>' : ''); return need(); }));
      // fenêtre basse, par paliers (comme le chariot) : 1) en-tête et vignettes aplatis ; 2) si la fiche garde
      // moins de la moitié de la hauteur, la barre du bas garde seulement la navigation et la position
      const deck = sl.parentElement;
      let tight = 0, z = 1;
      for (; tight <= 2; tight++) {
        tab.classList.toggle('sec-tight', tight >= 1); tab.classList.toggle('sec-tight2', tight >= 2);
        footFit(); z = each();
        if (z >= 1 || (tight === 1 && sl.offsetHeight >= deck.clientHeight * 0.5)) break;
      }
      tight = Math.min(tight, 2);
      t.innerHTML = keep;
      this.secFit = { key, z, tight };
    }
    if (this.secFit) { tab.classList.toggle('sec-tight', this.secFit.tight >= 1); tab.classList.toggle('sec-tight2', this.secFit.tight >= 2); }
    footFit();
    let z = sig ? 1 : (this.secFit ? this.secFit.z : 1);
    setAll(z);
    while (!fits() && z - 0.04 >= this.slideZMin()) { z -= 0.04; setAll(z); }
    // la fiche tient : le cadre se resserre sur son contenu ; sinon la liste défile (la barre du bas reste visible)
    sl.classList.toggle('sec-hug', !sig && fits());
  }
  markTheoryRead(s) {
    const before = THEORY.every((x) => this.theoryRead[x.t]);
    this.theoryRead[s.t] = true;
    this.todoClear('theory:' + s.t);
    store.set('theoryRead', this.theoryRead);
    const th = $(`#theory .sec-thumb[data-slide="${THEORY.indexOf(s)}"]`);
    if (th) th.classList.add('read');
    if (this.settings.student) this.syncSteps();
    if (!before && THEORY.every((x) => this.theoryRead[x.t])) this.inviteQuiz($('#sec-slide .th-fig') || $('#sec-slide'), 'quiz-rules', 'theory');
  }
  inviteQuiz(host, act, from) {
    if (!host) return;
    this.closeQuizInvite();
    const el = document.createElement('div');
    el.className = 'quiz-invite';
    el.setAttribute('role', 'dialog');
    el.innerHTML = `<div class="qi-card"><p class="qi-t">✔ Vous avez tout consulté.</p><p class="qi-q">${esc(QUIZ_INVITE)}</p>
      <div class="qi-acts"><button class="primary" data-act="${act}" data-from="${from}">Commencer le quiz</button><button class="qi-later">Plus tard</button></div></div>`;
    el.addEventListener('click', (e) => {
      const a = e.target.closest('[data-act]');
      if (a && a.dataset.act === 'xq-start') { this.closeQuizInvite(); this.explorer.startQuiz(); return; }
      if (a || e.target.closest('.qi-later')) this.closeQuizInvite();
    });
    host.appendChild(el);
    // image trop petite (téléphone) : la carte s'affiche au centre de l'écran, entière
    const card = el.querySelector('.qi-card');
    if (card && card.scrollHeight + 24 > el.clientHeight) el.classList.add('qi-fixed');
    this.speakPage(QUIZ_INVITE);
  }
  closeQuizInvite() { $$('.quiz-invite').forEach((e) => e.parentNode.removeChild(e)); }

  // Section 4, Signaux (demande 279, comme le camion-grue) : même gabarit que la Sécurité. Vignettes en haut (les signaux
  // à bras, le rôle du signaleur, le quiz), fiche dessous (le geste à gauche, la description à droite). Une vignette vue
  // est cochée.
  buildSignals() {
    this.sigSeen = store.get('sigSeen', {}) || {};
    this.sigCards = [
      // mot sous la vignette : court (le titre complet est dans la fiche)
      ...SIGNALS.map((g) => ({ id: g.id, w: { pont: 'Pont', chariot: 'Chariot' }[g.id] || g.t, art: signalArt(g.id), g })),
      // rôle du signaleur : planche des signaux, avec le même personnage
      { id: 'role', w: SIGNAL_ROLE.w, art: signalPlanche(), role: SIGNAL_ROLE },
    ];
    $('#signals').innerHTML = `<div class="sec-deck">
      <div class="sec-strip pr-sigstrip" role="tablist">${this.sigCards.map((c) => `<button class="sec-thumb${this.sigSeen[c.id] ? ' read' : ''}" role="tab" data-sig="${c.id}" title="${esc(c.w)}"><span class="th-mini">${c.art}</span><span class="th-word">${esc(c.w)}</span><i class="seen">✔</i></button>`).join('')}
        <button class="sec-thumb sec-quiz${this.progress.signalsQuiz ? ' read' : ''}" data-act="quiz-signals" data-from="signals" title="Quiz des signaux"><span class="th-mini"><svg class="sec-ico" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="th-word">Quiz</span><i class="seen">✔</i></button></div>
      <div class="sec-slide pr-sig-slide" id="sig-slide"></div></div>`;
    $$('#signals [data-sig]').forEach((b) => b.addEventListener('click', () => this.showSignal(b.dataset.sig, true)));
    this.showSignal(SIGNALS[0].id);
  }
  showSignal(id, user = false) {
    const c = this.sigCards.find((x) => x.id === id), g = c.g;
    $$('#signals [data-sig]').forEach((x) => { const on = x.dataset.sig === id; x.classList.toggle('on', on); x.setAttribute('aria-selected', String(on)); });
    $('#sig-slide').innerHTML = `<figure class="th-fig${g ? ' sig-big' : ''}">${c.art}</figure><div class="sec-text">${g ? `<h3>${esc(g.t)}</h3><p>${esc(g.d)}</p>` : theoryTextHtml(c.role)}</div>`;
    if (user || this.currentTab === 'signals') { this.sigSeen[id] = true; store.set('sigSeen', this.sigSeen); }
    const th = $(`#signals [data-sig="${id}"]`); if (th && this.sigSeen[id]) th.classList.add('read');
    if (this.settings.student) this.syncSteps();
    if (user) this.speakPage(g ? `${g.t}. ${g.d}` : slideVoice(c.role).slice(0, -1));
  }

  // Calculateur d'élingage : force dans chaque brin selon l'angle (2 brins porteurs)
  buildCalc() {
    const box = this.calcBox = document.createElement('div');
    box.className = 'calc sling-calc';
    box.innerHTML = `<div class="sc-in">
        <label>Poids de la charge et des accessoires <span><input type="range" id="c-m" min="200" max="5000" step="100" value="2000"> <b id="c-m-t"></b></span></label>
        <label>Angle des élingues avec l'horizontale <span><input type="range" id="c-a" min="20" max="90" step="5" value="60"> <b id="c-a-t"></b></span></label>
        <label>Charge nominale de chaque élingue (levage vertical) <span><select id="c-wll"><option value="1000">1 000 kg</option><option value="1600">1 600 kg</option><option value="2000" selected>2 000 kg</option><option value="3200">3 200 kg</option></select></span></label>
        <p class="note">Le calcul vaut pour 2 brins porteurs. Avec 3 ou 4 brins sur une charge rigide, comptez seulement 2 brins. La charge peut se répartir de façon inégale.</p>
        <p class="note">Cette valeur vaut pour un <b>levage vertical</b>. En nœud coulant, la charge nominale de l'élingue est plus basse : lisez l'étiquette.</p>
      </div><div class="sc-out"><svg id="c-svg" viewBox="0 0 240 150"></svg><div id="c-res"></div></div>`;
    const upd = () => {
      const m = +$('#c-m').value, a = +$('#c-a').value, wll = +$('#c-wll').value;
      const f = 1 / Math.sin(a * Math.PI / 180), leg = (m / 2) * f;
      $('#c-m-t').textContent = `${m.toLocaleString('fr-CA')} kg`; $('#c-a-t').textContent = `${a}°`;
      const ok = leg <= wll && a >= 45, warn = a < 60;   // D1 : au moins 45°, idéal 60°
      const h = Math.tan(a * Math.PI / 180) * 70, yb = 128, yh = Math.max(10, yb - Math.min(h, 110));
      const col = !ok ? '#c62828' : warn ? '#b07800' : '#2e7d32';
      $('#c-svg').innerHTML = `<path d="M120 0 V${yh}" stroke="#4a4f55" stroke-width="2"/><path d="M120 ${yh} L50 ${yb} M120 ${yh} L190 ${yb}" stroke="${col}" stroke-width="3"/>`
        + `<rect x="36" y="${yb}" width="168" height="18" fill="#e2cfa8" stroke="#23272b"/><path d="M76 ${yb} A26 26 0 0 0 ${50 + 26 * Math.cos(a * Math.PI / 180)} ${yb - 26 * Math.sin(a * Math.PI / 180)}" fill="none" stroke="#23272b"/>`
        + `<text x="82" y="${yb - 6}" font-size="11" font-weight="700" fill="#23272b">${a}°</text><text x="120" y="${yb + 13}" font-size="11" font-weight="700" text-anchor="middle" fill="#23272b">${m.toLocaleString('fr-CA')} kg</text>`;
      $('#c-res').innerHTML = `<div class="calc-key"><span>Facteur d'angle</span><b>× ${fr(f, 2)}</b></div><div class="calc-key"><span>Force dans chaque élingue</span><b class="${ok ? '' : 'bad'}">${Math.round(leg).toLocaleString('fr-CA')} kg</b></div>
        <p class="${ok ? (warn ? 'warn-t' : 'good') : 'bad'}"><b>${!ok ? (a < 45 ? '✖ Angle sous 45° : prenez des élingues plus longues ou une poutre d\'écartement.' : '✖ Élingues trop faibles : la force dépasse leur charge nominale.') : warn ? '⚠ Angle acceptable : visez 60° ou plus.' : '✔ Élingage conforme.'}</b></p>`;
    };
    $('#calc-slot-tools').appendChild(box);
    box.addEventListener('input', upd);
    upd();
  }

  buildDemoCards() {
    this.demosSeen = store.get('demosSeen', {}) || {};
    $('#demo-list').innerHTML = DEMOS.map((d, i) => `<button class="card vcard${this.demosSeen[d.id] ? ' seen' : ''}" data-demo="${i}" title="${esc(d.summary + (d.source ? ' ' + d.source + '.' : ''))}">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/demo-${i}.jpg" alt="" loading="lazy"><i class="vcard-play">▶</i><i class="seen" aria-hidden="true">✔</i></span>
      <h3>${i + 1}. ${esc(d.title)}</h3>${d.risk ? `<p class="vcard-risk"><b>Risque :</b> ${esc(d.risk)}</p>` : ''}</button>`).join('')
      + `<button class="card vcard demo-quiz-card" data-act="quiz-demos" data-from="demo"><span class="vcard-pic vcard-ico"><svg class="sec-ico big" aria-hidden="true"><use href="#ic-quiz"/></svg></span><h3>Quiz de prévention</h3></button>`;
    // page Prévention (grand écran) : les mêmes situations en bandeau, comme les catégories des pièces
    // en-tête de la section (numéro, titre, objectif), comme les autres sections (demande 263)
    const dst = stepOf('demo');
    $('#demo-strip').innerHTML = `<header class="sec-head mode-head"><svg class="sec-ico" aria-hidden="true"><use href="#ic-${dst.icon}"/></svg><span class="step-num" aria-hidden="true">${String(dst.n).padStart(2, '0')}</span><div><h2 class="tab-title">${esc(dst.title)}</h2><p class="lead">${esc(dst.lead)}</p></div></header>` + DEMOS.map((d, i) => `<button class="ds-card${this.demosSeen[d.id] ? ' read' : ''}" data-demo="${i}" title="${esc(d.summary + (d.source ? ' ' + d.source + '.' : ''))}">
      <span class="ds-pic"><img src="assets/cartes/demo-${i}.jpg" alt="" loading="lazy"><i class="seen" aria-hidden="true">✔</i></span>
      <span class="ds-word"><b>${i + 1}</b> ${esc(d.title)}</span>${d.risk ? `<span class="ds-risk">Risque : ${esc(d.risk)}</span>` : ''}</button>`).join('')
      + `<button class="ds-card ds-quiz demo-quiz-card" data-act="quiz-demos" data-from="demo" title="Quiz de prévention">
      <span class="ds-pic ds-ico"><svg class="sec-ico big" aria-hidden="true"><use href="#ic-quiz"/></svg></span>
      <span class="ds-word">Quiz</span></button>`;
    $$('[data-demo]').forEach((b) => b.addEventListener('click', () => { this.sfx.init(); this.startDemo(DEMOS[+b.dataset.demo]); }));
  }

  // Page Simulateur (demande 266, modèle du chariot) : 4 cartes à image (Regarder d'abord, Découvrir, Apprendre,
  // Pratiquer), puis les défis regroupés par niveau, avec leurs étoiles (0 à 3, même barème que le chariot).
  // Aucun long texte : les règles d'arrêt se lisent dans la fiche de départ. Évaluation formative (demande 275) : aucun
  // seuil de réussite. Étoiles et points : seulement en mode Individuel (demande 276) ; en classe, rien n'est compté.
  defiGroups() {
    const pick = (f) => EXERCISES.map((ex, i) => [ex, i]).filter(([ex]) => !ex.hidden && !ex.free && f(ex));
    return ['Débutant', 'Intermédiaire', 'Avancé'].map((lv, k) => ({ t: lv, k: k + 1, items: pick((ex) => ex.level === lv) })).filter((g) => g.items.length);
  }
  firstDefi() { return this.defiGroups()[0].items[0][1]; }
  // étoiles d'un défi (mode Individuel) : meilleure note d'un défi terminé (95 et plus : 3 ; 75 et plus : 2 ; sinon 1) ;
  // jamais terminé : 0
  defiStars(ex) { const b = this.best[ex.id]; return b !== undefined ? starsFor(b) : 0; }
  buildExerciseCards() {
    const solo = !!this.settings.student, won = (ex) => (solo ? this.defiStars(ex) : 0);
    const card = (ex, i) => `<button class="card vcard defi-card${won(ex) ? ' seen' : ''}" data-ex="${i}">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/ex-${ex.img ?? i}.jpg" alt="" loading="lazy">${solo ? `<span class="defi-stars" aria-label="${won(ex)} étoile${won(ex) > 1 ? 's' : ''} sur 3">${starRow(won(ex))}</span>` : ''}</span>
      <h3>${esc(ex.title)}</h3>
      <span class="meta"><span class="tag">${esc(ex.duration)}</span></span></button>`;
    const fi = EXERCISES.findIndex((e) => e.free);
    const choice = (attrs, img, kick, title, d, go, cls = '') => `<button class="card vcard choice-card ${cls}" ${attrs}>
        <span class="vcard-pic"><img class="vcard-img" src="${img}" alt="" loading="lazy"><span class="seen-mark" aria-label="Visite faite">✓</span></span>
        <span class="free-txt"><span class="free-kick">${kick}</span><h3>${title}</h3>
        <span class="free-d">${d}</span><span class="free-go">${go} ${icon('forward')}</span></span></button>`;
    const cx = (k) => `assets/cartes/ex-${(EXERCISES[k] || {}).img ?? k}.jpg`;
    const ai = EXERCISES.findIndex((e) => e.id === 'caisse');
    $('#ex-free').innerHTML = `<div class="choice3 choice4">
      ${choice('data-act="auto-start"', cx(ai), 'Regarder d\'abord', 'Démonstration d\'une mission', 'Le pilote automatique manœuvre. La voix explique chaque geste.', 'Regarder', 'auto-card')}
      ${choice('data-discover', `assets/cartes/commandes.svg?v=${VERSION}`, '1 · Découvrir', 'Découverte du simulateur', "L'écran et les commandes.", 'Faire la visite', `discover-card${store.get('tourSeen', false) ? ' seen' : ''}`)}
      ${choice('data-goto-defis', cx(this.firstDefi()), '2 · Apprendre', 'Défis', 'Du plus simple au plus difficile.', 'Voir les défis')}
      ${fi >= 0 ? choice(`data-ex="${fi}"`, cx(fi), '3 · Pratiquer', esc(EXERCISES[fi].title), 'Sans consigne. Bilan à la fin.', 'Simulateur') : ''}
    </div>`;
    $('[data-goto-defis]').onclick = () => {
      const f = $('#ex-list [data-ex="' + this.firstDefi() + '"]') || $('#ex-list button');
      (f ? f.closest('.lvl-group') : $('#ex-defis')).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      if (f) setTimeout(() => f.focus({ preventScroll: true }), 400);
    };
    const group = (cls, t, n, w, html) => `<div class="lvl-group${n && solo && w === n ? ' lvl-full' : ''}"><h4 class="lvl-t ${cls}">${t}${n && solo ? `<span>★ ${w} / ${n}</span>` : ''}</h4><div class="cards">${html}</div></div>`;
    $('#ex-list').innerHTML = this.defiGroups().map((g) => group(`lvl-${g.k}`, g.t, g.items.length * 3, g.items.reduce((t, [ex]) => t + won(ex), 0), g.items.map(([ex, i]) => card(ex, i)).join(''))).join('');
    $$('[data-discover]').forEach((b) => { b.onclick = () => { this.sfx.init(); this.startDiscovery(); }; });
    $$('#tab-ex [data-ex]').forEach((b) => { b.onclick = () => { this.sfx.init(); this.prepareExercise(EXERCISES[+b.dataset.ex]); }; });
  }

  buildSynth() {
    const art = (a) => (a.gold !== undefined ? GOLD_ILLUS[a.gold] || '' : a.th === SIGNAL_ROLE.t ? signalPlanche() : a.th ? THEORY_ILLUS[a.th] || '' : '');
    $('#gold-grid').innerHTML = GOLDEN_RULES.map((g, i) => `<button class="gold" data-gold="${i}"><span class="gold-pic">${art(g.art)}</span><span class="gold-n">${i + 1}</span><span class="gold-r">${esc(g.r)}</span></button>`).join('');
    $$('#gold-grid .gold').forEach((b) => b.addEventListener('click', () => {
      $$('#gold-grid .gold').forEach((x) => x.classList.toggle('on', x === b));
      this.speakPage(GOLDEN_RULES[+b.dataset.gold].v);
    }));
    const ready = store.get('ready', {}) || {};
    $('#ready-list').innerHTML = READY.map((r, i) => `<li><button class="ready${ready[i] ? ' yes' : ''}" data-ready="${i}" aria-pressed="${!!ready[i]}"><span class="box"></span>${esc(r.s)}</button><button class="ready-back" data-goto-step="${r.tab}">Revoir</button></li>`).join('');
    $$('#ready-list .ready').forEach((b) => b.addEventListener('click', () => {
      const i = +b.dataset.ready; ready[i] = !ready[i];
      b.classList.toggle('yes', ready[i]); b.setAttribute('aria-pressed', String(ready[i])); store.set('ready', ready);
    }));
    $$('#ready-list [data-goto-step]').forEach((b) => b.addEventListener('click', () => this.selectTab(b.dataset.gotoStep)));
    $('#next-path').innerHTML = NEXT_PATH.map((n) => `<li><b>${esc(n.t)}</b><span>${esc(n.d)}</span></li>`).join('');
    // Remettre les étapes en ordre : une carte par procédure (comme le chariot), image de la scène 3D (tools/cartes.js)
    $('#proc-list').innerHTML = PROCEDURES.map((pr, i) => `<button class="card vcard" data-proc="${i}">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/proc-${i}.jpg?v=${VERSION}" alt="" loading="lazy"></span>
      <h3>${esc(pr.title)}</h3>
      <span class="meta"><span class="tag">${esc(pr.duration)}</span><span class="tag">${pr.steps.length} étapes</span></span></button>`).join('');
    $$('[data-proc]').forEach((b) => b.addEventListener('click', () => { this.sfx.init(); this.startProcedure(PROCEDURES[+b.dataset.proc]); }));
  }

  // ------------------------------------------------------------- liaisons
  bindUI() {
    document.addEventListener('click', (e) => {
      const g = e.target.closest('[data-goto]');
      if (g) { this.selectTab(g.dataset.goto); return; }
      const t = e.target.closest('.tabs button[data-tab]');
      if (t) { this.selectTab(t.dataset.tab); return; }
      const a = e.target.closest('[data-act]');
      if (a && !a.closest('#xp-side') && !a.closest('#xp-foot') && !a.closest('.quiz-invite #xq')) this.uiAct(a.dataset.act, a);
    });
    $('#nav-toggle').addEventListener('click', () => this.setNavOpen(!document.body.classList.contains('nav-open')));
    this.narrator.onchange = () => this.syncNarrCtl();
    $('#nc-toggle').addEventListener('click', () => { if (this.narrator.paused) this.narrator.resume(); else this.narrator.pause(); });
    $('#nc-stop').addEventListener('click', () => this.narrator.stop());
    const nci = $('#nc-inline');
    if (nci) {
      nci.querySelector('.nci-toggle').addEventListener('click', () => {
        const n = this.narrator;
        if (n.paused) n.resume(); else if (n.speaking) n.pause(); else this.speakCurrent();
      });
      nci.querySelector('.nci-stop').addEventListener('click', () => this.narrator.stop());
      const rate = nci.querySelector('.nci-rate');
      if (rate) rate.addEventListener('click', () => { const i = NARR_RATES.indexOf(this.settings.narrRate || 1); this.setNarrRate(NARR_RATES[(i + 1) % NARR_RATES.length]); });
    }
    // réglages
    $('#cheat-slot').innerHTML = cheatSheetHTML();
    $('#pad-slot').innerHTML = padIconsSVG() + padCardHTML();
    const S = this.settings, save = () => store.set('settings', S);
    $('#opt-inspection').checked = S.inspection; $('#opt-inspection').onchange = (e) => { S.inspection = e.target.checked; save(); };
    $('#opt-sound').checked = S.sound; $('#opt-sound').onchange = (e) => { S.sound = e.target.checked; this.sfx.setMuted(!S.sound); save(); };
    $('#opt-look').value = S.look;
    $('#opt-look').onchange = (e) => { S.look = e.target.value; S.lookChosen = true; save(); this.applyLook(); };
    $('#nav-fold').addEventListener('click', () => this.setNavRail(!document.body.classList.contains('nav-rail')));
    this.setNavRail(!!store.get('navRail', false), false);
    $('#opt-scale').value = S.scale; $('#opt-scale').onchange = (e) => { S.scale = e.target.value; this.applyLook(); save(); };
    $('#opt-still').checked = !!S.stillIllus; document.body.classList.toggle('still-illus', !!S.stillIllus);
    $('#opt-still').onchange = (e) => { S.stillIllus = e.target.checked; document.body.classList.toggle('still-illus', S.stillIllus); save(); };
    $('#opt-focus').checked = S.readFocus !== false;
    $('#opt-focus').onchange = (e) => { S.readFocus = e.target.checked; save(); const t = $('#sec-slide .sec-text'); if (t) t.classList.toggle('reading', e.target.checked && !!this.theoryFocus); };
    $('#opt-quality').value = S.quality; $('#opt-quality').onchange = (e) => { S.quality = e.target.value; if (this.renderer) this.renderer.shadowMap.enabled = S.quality !== 'low'; save(); };
    $('#opt-drive').value = S.drive; $('#opt-drive').onchange = (e) => this.setDrive(e.target.value);
    $('#opt-narr-rate').onchange = (e) => this.setNarrRate(+e.target.value);
    // voix du narrateur (demande 243, comme le chariot) : femme, homme, neutre (enregistrements du dépôt) ou voix de l'ordinateur
    $('#opt-voix').value = this.narrator.kind;
    $('#opt-voix').onchange = (e) => { S.voix = e.target.value; S.voixChosen = true; save(); this.narrator.setVoice(S.voix); this.syncVoiceInfo(); this.narrator.say(VOICE_ESSAI, true); };
    $('#opt-voix-test').onclick = () => this.narrator.say(VOICE_ESSAI, true);
    $('#opt-narration').checked = S.narration; $('#opt-narration').onchange = (e) => { S.narration = e.target.checked; save(); };
    $('#opt-narr-slides').checked = S.narrSlides; $('#opt-narr-slides').onchange = (e) => { S.narrSlides = e.target.checked; this.syncVoiceBtn(); save(); };
    $$('input[name="opt-mode"]').forEach((r) => { r.checked = (r.value === 'student') === !!S.student; r.onchange = () => this.setStudent(r.value === 'student'); });
    $('#narr-sheet').addEventListener('click', (e) => { if (e.target.id === 'narr-sheet') this.closeNarrSheet(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#narr-sheet').classList.contains('hidden')) { e.stopPropagation(); this.closeNarrSheet(); } }, true);
    this.syncVoiceInfo();
    this.syncMode();
    this.setNarrRate(S.narrRate || 1);
    // fenêtres
    $('#insp-cancel').onclick = () => this.backInspection();
    $('#insp-submit').onclick = () => this.submitInspection();
    $('#brief-back').onclick = () => this.backToMenu('ex');
    $('#brief-go').onclick = () => this.startPlay();
    $('#brief-demo').onclick = () => this.startAuto();
    this.syncFullscreenBtn();
    document.addEventListener('fullscreenchange', () => this.syncFullscreenBtn());
    document.addEventListener('pleinecran', () => this.syncFullscreenBtn());   // app/plein-ecran.js (iPhone, écran d'accueil)
  }
  syncVoiceInfo() {
    const n = this.narrator;
    $('#voice-info').textContent = n.kind === 'appareil' ? "La voix de l'ordinateur lit toutes les phrases."
      : n.recordedCount ? `${n.recordedCount} phrases enregistrées par une voix québécoise. La voix de l'ordinateur lit les autres phrases.` : "La voix de l'ordinateur lit les phrases. Les enregistrements de la voix québécoise se font à la publication.";
  }
  setNarrRate(r) {
    this.settings.narrRate = r;
    store.set('settings', this.settings);
    this.narrator.setRate(r);
    const txt = `${String(r).replace('.', ',')}×`;
    const sel = $('#opt-narr-rate'); if (sel) sel.value = String(r);
    $$('.nci-rate').forEach((b) => { b.textContent = txt; b.title = `Vitesse de la narration : ${txt}. Cliquez pour changer la vitesse.`; });
  }
  syncMode() {
    const b = $('#mode-badge');
    if (b) {
      const ico = this.settings.student
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.5" r="3"/><circle cx="5" cy="10" r="2.3"/><circle cx="19" cy="10" r="2.3"/><path d="M7 20c0-3.3 2.2-5.6 5-5.6s5 2.3 5 5.6M1.5 19c0-2.6 1.5-4.4 3.5-4.4 1 0 1.8.3 2.5.9M22.5 19c0-2.6-1.5-4.4-3.5-4.4-1 0-1.8.3-2.5.9"/></svg>';
      b.innerHTML = `${ico}<span>${this.settings.student ? 'Individuel' : 'En classe'}</span>`;
      b.title = this.settings.student ? "Mode individuel : le participant ouvre les sections dans l'ordre. Cliquez pour passer en mode en classe." : 'Mode en classe : toutes les sections sont ouvertes. Cliquez pour passer en mode individuel.';
      b.classList.toggle('student', !!this.settings.student);
    }
    this.syncSteps();
  }
  syncNarrCtl() {
    const n = this.narrator, demo = this.mode === 'demo' || this.mode === 'demo-end';
    const on = !demo && (n.speaking || (this.mode === 'menu' && !!this.settings.narrSlides));
    const playing = n.speaking && !n.paused;
    document.body.classList.toggle('narr-explore', this.mode === 'explore');
    $('#narr-ctl').classList.add('hidden');
    $$('.voice-btn, .ab-voice').forEach((b) => b.classList.toggle('speaking', playing));
    const inl = $('#nc-inline');
    if (inl) { inl.classList.toggle('hidden', !on); inl.classList.toggle('paused', !playing); }
    $$('.nci-toggle, #nc-toggle').forEach((t) => { t.title = n.paused ? 'Reprendre la voix' : n.speaking ? 'Mettre la voix en pause' : 'Lire la page'; t.setAttribute('aria-label', n.paused ? 'Reprendre' : n.speaking ? 'Pause' : 'Lire'); });
  }
  syncFullscreenBtn() {
    const pe = window.pleinEcran, on = pe ? pe.actif : !!document.fullscreenElement;
    const svg = (paths) => `<svg class="fs-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square">${paths.map((d, i) => `<path class="c${i}" d="${d}"/>`).join('')}</svg>`;
    $$('.fs-btn').forEach((b) => {
      b.innerHTML = on ? svg(['M9 4v5H4', 'M20 9h-5V4', 'M15 20v-5h5', 'M4 15h5v5']) : svg(['M4 9V4h5', 'M15 4h5v5', 'M20 15v5h-5', 'M9 20H4v-5']);
      b.title = on ? 'Quitter le plein écran' : pe && pe.aideSeulement ? 'Plein écran : ajouter la formation à l\'écran d\'accueil' : 'Plein écran (F11)';
    });
  }
  // taille réelle (px à l'écran) des titres du menu de gauche : plancher du texte des pages
  navTextPx() {
    const b = $('#side-nav .tabs button[data-tab]');
    if (!b || b.offsetParent === null) return 0;
    return parseFloat(getComputedStyle(b).fontSize) * (b.currentCSSZoom || this.navScale || 1);
  }
  // plus petite réduction du texte d'une fiche : jamais sous la taille du menu (sinon, la fiche défile)
  slideZMin() { return Math.max(0.62, this.navTextPx() / (18 * (this.uiScale || 1))); }

  // Apparence : Nuit (par défaut), Classique ou Claire (app/theme-nuit.css, app/theme-clair.css), comme le chariot
  applyLook() {
    const look = this.settings.look;
    document.body.classList.add('theme-cahier');
    document.body.classList.toggle('theme-clair', look === 'clair');
    document.body.classList.toggle('theme-nuit', look === 'nuit');
    document.documentElement.style.colorScheme = look === 'nuit' ? 'dark' : '';
    let k = parseFloat(this.settings.scale);
    if (k > 1.5) { k = 1.5; this.settings.scale = '1.5'; }   // ancien palier 175 % retiré (comme le chariot)
    const coarse = matchMedia && matchMedia('(pointer: coarse)').matches;
    if (!(k > 0) && document.body.classList.contains('phone-ui')) k = 1;
    // téléviseur et grand écran (1800 px et plus) : 150 % ; petit écran ou tactile : 85 % ; sinon 90 %
    if (!(k > 0)) k = innerWidth >= 1800 ? 1.5 : (innerWidth < 1300 || coarse) ? 0.85 : 0.9;
    document.body.classList.toggle('compact', innerWidth < 1300 || coarse);
    const R = document.documentElement.style;
    R.setProperty('--ui-scale', k);
    R.setProperty('--hud-scale', Math.min(k, 1.15));   // conduite et démonstrations : tableau de bord plafonné à 115 %
    R.setProperty('--page-scale', k);                  // texte de la page Prévention (mode démonstration) ; le menu suit --nav-scale
    // menu de gauche : 100 % jusqu'à 115 % (plus petit si l'écran l'exige), puis une seule taille à 130 % et 150 %
    this.navScale = k < 1 ? k : k < 1.29 ? 1 : NAV_BIG;
    R.setProperty('--nav-scale', this.navScale);
    document.body.classList.toggle('big-ui', k > 1.01);
    document.body.classList.toggle('ui-xl', k >= 1.29);
    document.body.classList.toggle('ui-xxl', k >= 1.45);
    this.uiScale = k;
    requestAnimationFrame(() => this.fitNav());
    const pct = $('#nav-tools .tt-pct');
    if (pct) {
      pct.innerHTML = `${Math.round(k * 100)}&nbsp;%`;
      pct.classList.toggle('manual', parseFloat(this.settings.scale) > 0);
      $('#nav-tools .tt-a-down').disabled = k <= UI_STEPS[0] + 0.001;
      $('#nav-tools .tt-a-up').disabled = k >= UI_STEPS[UI_STEPS.length - 1] - 0.001;
    }
  }

  // Menu de gauche escamotable : rentré, il reste un rail étroit avec les dessins des sections (infobulle = nom).
  // Le même bouton, au même endroit (coin haut gauche), le ressort. Choix mémorisé sur le poste.
  setNavRail(on, save = true) {
    document.body.classList.toggle('nav-rail', on);
    const btn = $('#nav-fold'), lbl = on ? 'Ouvrir le menu' : 'Rentrer le menu';
    btn.setAttribute('aria-expanded', String(!on)); btn.setAttribute('aria-label', lbl); btn.title = lbl;
    $$('#side-nav .tabs button[data-tab]').forEach((t) => {
      const name = [...t.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
      if (on) t.title = name; else t.removeAttribute('title');
    });
    if (!save) return;
    store.set('navRail', on);
    clearTimeout(this.railT);
    this.railT = setTimeout(() => window.dispatchEvent(new Event('resize')), 200);
  }

  // Menu de gauche : s'il dépasse la hauteur de la fenêtre (texte agrandi), les cases se resserrent par paliers
  fitNav() {
    const nav = $('#side-nav'), B = document.body.classList, tiers = ['nav-tight', 'nav-tight1', 'nav-tight2b', 'nav-tight2', 'nav-tight3'];   // 1 et 2b : cases plus basses, le titre de la formation reste (choix F du propriétaire, 20 déc.) ; 2 : titre masqué
    tiers.forEach((c) => B.toggle(c, false));
    if (!nav || !nav.getClientRects().length) return;   // menu fixe : offsetParent vaut null quand le zoom est de 100 %
    // la commande de la narration compte toujours dans la hauteur : le menu ne change pas quand la voix démarre
    // (commande au même endroit sur toutes les pages, tests/narration-place.js)
    const inl = $('#nc-inline'), hid = inl && inl.classList.contains('hidden');
    if (hid) inl.classList.remove('hidden');
    for (const c of tiers) { if (nav.scrollHeight <= nav.clientHeight + 1) break; B.toggle(c, true); }
    if (hid) inl.classList.add('hidden');
    this.fitNavLabels();
  }

  // Menu de gauche : les noms des sections tiennent tous à gauche de la colonne des crochets (même taille
  // pour tous, réduite seulement si le plus long ne tient pas)
  fitNavLabels() {
    const L = $$('#side-nav .tabs button[data-tab]').filter((b) => b.offsetParent !== null);
    L.forEach((b) => { b.style.fontSize = ''; });
    document.body.classList.remove('nav-dur-off');
    if (!L.length || document.body.classList.contains('phone-ui')) return;
    let fs = parseFloat(getComputedStyle(L[0]).fontSize);
    const over = (dur) => L.some((b) => {
      const t = [...b.childNodes].reverse().find((n) => n.nodeType === 3 && n.textContent.trim());
      if (!t) return false;
      const rg = document.createRange(); rg.selectNodeContents(t);
      const br = b.getBoundingClientRect(), z = br.width / (b.offsetWidth || 1);
      // durée estimée affichée (accueil) : elle doit aussi tenir dans la ligne
      const d = dur && b.querySelector('.nav-dur'), dr = d && d.getClientRects().length ? d.getBoundingClientRect().right : 0;
      return Math.max(dr, rg.getBoundingClientRect().right) > br.right - parseFloat(getComputedStyle(b).paddingRight) * z + 1;
    });
    // les durées ne tiennent pas, les noms oui : les durées se retirent (le total reste à côté de « Débuter ») ; le texte du
    // menu garde sa taille (choix F du propriétaire, 20 déc. 2026)
    if (over(true) && !over(false)) { document.body.classList.add('nav-dur-off'); return; }
    for (let n = 0; n < 16 && over(true); n++) { fs -= 0.5; L.forEach((b) => { b.style.fontSize = fs + 'px'; }); }
  }

  // Accueil : tient dans la fenêtre sans ascenseur ; si le contenu dépasse, tout l'accueil est réduit juste assez
  fitHome() {
    this.fitNav();
    const main = $('.menu-main');
    const home = $('#tab-home.active');
    $$('#tab-home, #tab-demo, #tab-synth').forEach((t) => { if (t !== home) t.style.zoom = ''; });
    if (!home || !main || main.offsetParent === null) return;
    home.style.zoom = '';
    if (innerWidth <= 800 || innerHeight <= 500 || document.body.classList.contains('mobile')) return;
    const fits = () => main.scrollHeight <= main.clientHeight + 1;
    if (fits()) return;
    let lo = Math.min(1, (this.navScale || 1) / (this.uiScale || 1)), hi = 1;   // jamais plus petit que le menu
    for (let k = 0; k < 7; k++) { const z = (lo + hi) / 2; home.style.zoom = String(z); if (fits()) lo = z; else hi = z; }
    home.style.zoom = String(lo);
  }

  // Boutons A− / A+ de la barre du haut : taille du texte de toute l'interface, par paliers (comme le chariot).
  // dir = 0 : retour à la taille automatique (selon l'écran)
  stepScale(dir) {
    const k = this.uiScale || 1;
    let v = 'auto';
    if (dir > 0) v = String(UI_STEPS.find((x) => x > k + 0.001) ?? UI_STEPS[UI_STEPS.length - 1]);
    else if (dir < 0) v = String([...UI_STEPS].reverse().find((x) => x < k - 0.001) ?? UI_STEPS[0]);
    this.settings.scale = v;
    store.set('settings', this.settings);
    const sel = $('#opt-scale');
    if (sel) {
      if (![...sel.options].some((o) => o.value === v)) sel.add(new Option(`${Math.round(parseFloat(v) * 100)} %`, v));
      sel.value = v;
    }
    this.applyLook();
    this.fitHome();
    this.fitNav();
    requestAnimationFrame(() => this.fitSlideText());
  }

  // ------------------------------------------------------------- niveaux d'expérience (accueil)
  // Même contenu pour tous ; le niveau change le chemin (ordre, déverrouillage, quiz d'abord).
  setLevel(id) {
    if (!levelOf(id)) return;
    this.settings.level = id;
    this.settings.student = id !== 'enseignant';
    store.set('settings', this.settings);
    $$('input[name="opt-mode"]').forEach((r) => { r.checked = (r.value === 'student') === this.settings.student; });
    this.syncMode();
    this.syncLevel();
    if ($('#ex-list')) this.buildExerciseCards();   // étoiles : mode Individuel seulement (demande 276)
  }
  // bouton « En classe / Individuel » et choix des Outils : garde le niveau cohérent
  setStudent(on) {
    const lv = this.settings.level;
    if (!on) this.setLevel('enseignant');
    else this.setLevel(lv && lv !== 'enseignant' ? lv : 'decouvre');
  }
  syncLevel() {
    const lv = this.settings.level || (this.settings.student ? '' : 'enseignant'), l = levelOf(lv);
    $$('#level-row [data-level]').forEach((b) => { const on = b.dataset.level === lv; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
    const p = $('#level-path'), go = $('#level-go');
    // mode classe (demande 238) : les deux choix sont désactivés ; une mention dit comment passer au mode individuel
    const cls = !this.settings.student;
    $$('#level-row [data-level]').forEach((b) => { b.disabled = cls; b.setAttribute('aria-disabled', String(cls)); });
    $$('.level-pick').forEach((e) => e.classList.toggle('lv-class', cls));
    if (p && cls) p.innerHTML = '<b>Mode classe activé.</b> Toutes les sections sont ouvertes. Le mode individuel suit la progression de chaque participant. <button type="button" class="lv-link" data-act="mode-toggle" title="Aussi dans le menu : bouton En classe">Passer au mode individuel</button>';
    else if (p) p.textContent = l ? '' : 'Choisissez votre parcours.';  // le parcours choisi n'est pas répété sous les cartes (consigne du propriétaire, 14 déc.)
    // reprise (progression mémorisée sur le poste) : première section pas encore terminée
    const r = this.resumeStep();
    if (go) go.textContent = r ? `Reprendre la section ${r.n} : ${r.title}` : l ? l.start : 'Débuter';
    document.body.dataset.level = lv || '';
  }
  // narration de l'accueil : en mode classe, la fin dit que les sections sont ouvertes (demande 238)
  welcomeVoice() { return this.settings.student ? WELCOME_VOICE : WELCOME_VOICE_CLASSE; }
  resumeStep() {
    if (!this.settings.student) return null;
    const p = this.progress || {};
    // J'utilise déjà : le test d'abord
    if (['experimente', 'connais'].includes(this.settings.level) && !p.placement) return null;
    // la première fiche s'affiche à l'ouverture : la reprise commence après une deuxième fiche ou un quiz
    const started = Object.keys(p).some((k) => k !== 'todo') || Object.keys(this.theoryRead || {}).length > 1;
    if (!started) return null;
    return STEPS.find((st) => st.n && !st.practice && !this.stepReq(st.tab).done) || null;
  }
  levelGo() {
    const lv = this.settings.level, r = this.resumeStep();
    if (r) { this.selectTab(r.tab); return; }
    if (lv === 'experimente' || lv === 'connais') this.startQuiz('placement', 'home');
    else this.selectTab('theory');
  }

  // ------------------------------------------------------------- texte de la narration (lire à son rythme)
  narrSheet() {
    const t = this.mode === 'explore' ? 'discover' : (this.currentTab || 'home'), st = stepOf(t);
    const sec = [];
    if (t === 'home') sec.push({ h: 'Bienvenue', p: [this.welcomeVoice()] });
    else if (st && st.voice) sec.push({ h: st.title, p: [st.voice] });
    if (t === 'theory') {
      THEORY.forEach((s) => sec.push({ h: s.h || s.t, p: [s.d, ...s.p, s.img].filter(Boolean) }));
    }
    if (t === 'signals') {
      sec.push({ h: 'Signaux à bras', p: SIGNALS.map((g) => `**${g.t}** : ${g.d}`) });
      sec.push({ h: SIGNAL_ROLE.h, p: [SIGNAL_ROLE.d, ...SIGNAL_ROLE.p] });
    }
    if (t === 'discover') {
      sec.push({ h: 'Présentation', p: EXPLORE_INTRO });
      PARTS.filter((p) => p.s).forEach((p) => sec.push({ h: p.n, p: [partVoice(p).slice(partName(p).length + 2)] }));
    }
    if (t === 'demo') DEMOS.forEach((d, i) => sec.push({ h: `${i + 1}. ${d.title} (risque : ${d.risk})`, p: [...(d.source ? [d.source] : []), d.predict, ...d.bad.caps.map((c) => c[1]), ...((d.reprise && d.reprise.arrets) || []).map((a) => a.say), ...d.good.caps.map((c) => c[1]), ...d.lesson] }));
    if (t === 'synth') sec.push({ h: "Les 10 règles d'or", p: GOLDEN_RULES.map((g) => g.v) });
    if (t === 'ex') EXERCISES.forEach((ex) => sec.push({ h: ex.title, p: [ex.text] }));
    return { title: !st || t === 'home' ? 'Accueil' : st.practice ? st.title : `${st.n}. ${st.title}`, sections: sec };
  }
  openNarrSheet() {
    const { title, sections } = this.narrSheet();
    const fmt = (x) => esc(String(x)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    $('#ns-sub').textContent = title;
    const html = sections.length ? sections.map((sc) => `<section class="ns-sec"><h3>${esc(sc.h)}</h3>${sc.p.map((x) => `<p>${fmt(x)}</p>`).join('')}</section>`).join('')
      : "<p>Cette page est sans narration.</p>";
    const body = $('#ns-body');
    const len = html.replace(/<[^>]+>/g, '').length, wide = innerWidth > 800;
    const grid = wide && sections.length > 2;
    body.className = 'ns-body' + (grid ? ' ns-grid' : '');
    body.innerHTML = grid ? html : `<div class="ns-flow">${html}</div>`;
    const flow = body.querySelector('.ns-flow');
    if (flow) flow.style.columnCount = !wide ? '1' : len > 2600 ? '3' : len > 900 ? '2' : '1';
    $('#narr-sheet').classList.remove('hidden');
    body.scrollTop = 0;
    $('#narr-sheet .ns-close').focus();
  }
  closeNarrSheet() { $('#narr-sheet').classList.add('hidden'); }
  applyTouch() {
    const coarse = matchMedia && matchMedia('(pointer: coarse)').matches;
    document.body.classList.toggle('touch', coarse);
    const ua = navigator.userAgent || '';
    document.body.classList.toggle('mobile', /Android.+Mobile|iPhone|iPod|Windows Phone|Mobile Safari|Opera Mini/i.test(ua) || (coarse && Math.min(screen.width, screen.height) <= 600));
  }

  uiAct(act, el) {
    this.sfx.init();
    switch (act) {
      case 'quiz-rules': this.startQuiz(el.dataset.grp ? 'rules-' + el.dataset.grp : 'rules', el.dataset.from); break;
      case 'quiz-demos': this.startQuiz('demos', el.dataset.from); break;
      case 'quiz-review': this.startQuiz('review', el.dataset.from); break;
      case 'quiz-signals': this.startQuiz('signals', el.dataset.from); break;
      case 'calc': this.selectTab('help'); requestAnimationFrame(() => { const d = $('#calc-slot-tools').closest('details'); d.open = true; d.scrollIntoView({ block: 'start' }); }); break;
      case 'voice': this.settings.narrSlides = !this.settings.narrSlides; store.set('settings', this.settings); $('#opt-narr-slides').checked = this.settings.narrSlides; this.syncVoiceBtn(); if (!this.settings.narrSlides) this.narrator.stop(); else { const st = stepOf(this.currentTab || 'home'); this.speakPage(this.currentTab === 'home' ? this.welcomeVoice() : st && st.voice); } break;
      case 'fullscreen': if (window.pleinEcran) window.pleinEcran.basculer(); else if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); break;
      case 'tools': this.selectTab('help'); break;
      case 'help-back': {
        const f = this.helpFrom || { tab: 'home' };
        this.selectTab(f.tab === 'help' ? 'home' : f.tab);
        if (f.tab === 'discover' && f.xpIdx >= 0 && this.explorer.select) this.explorer.select(f.xpIdx);
        break;
      }
      case 'reset-all':
        // bouton à côté d'Accueil : le formateur (nouveau groupe) ou le participant recommence la formation au début
        if (window.confirm('Recommencer la formation ?\n\nToute la progression est remise à zéro : sections consultées, pièces vues, résultats des quiz et liste « Suis-je prêt ? ».')) {
          this.resetProgress();
          store.set('ready', {});
          $$('#ready-list .ready').forEach((c) => { c.classList.remove('yes'); c.setAttribute('aria-pressed', 'false'); });
          this.setNavOpen(false); this.selectTab('home');
        }
        break;
      case 'level-go': this.levelGo(); break;
      case 'font-up': this.stepScale(1); break;
      case 'font-down': this.stepScale(-1); break;
      case 'font-reset': this.stepScale(0); break;
      case 'narr-text': this.openNarrSheet(); break;
      case 'narr-text-close': this.closeNarrSheet(); break;
      case 'mode-toggle': this.setStudent(!this.settings.student); break;
      case 'reset-progress': this.resetProgress(); break;
      case 'camera': this.action('camera'); break;
      case 'mute': this.settings.sound = !this.settings.sound; this.sfx.setMuted(!this.settings.sound); $('#mute-btn').textContent = this.settings.sound ? '🔊' : '🔇'; store.set('settings', this.settings); break;
      case 'pause': this.action('pause'); break;
      case 'resume': this.resume(); break;
      case 'restart': if (this.auto) this.startAuto(); else this.startPlay(); break;   // démonstration : elle recommence
      case 'drive-normal': this.setDrive('normal'); this.flash('Niveau Normal choisi. Il s\'applique au prochain exercice.'); el.disabled = true; break;
      case 'tour-open': this.tour.open(); break;
      case 'auto-start': this.startAuto(); break;
      case 'auto-stop': if (this.auto) { this.stopAuto(); this.narrator.stop(); this.backToMenu('ex'); } break;
      case 'cheat-open': $('#cheat-box').innerHTML = cheatSheetHTML(); $('#pause').classList.add('hidden'); $('#cheat').classList.remove('hidden'); break;
      case 'cheat-close': $('#cheat').classList.add('hidden'); if (this.mode === 'pause') $('#pause').classList.remove('hidden'); break;
      case 'drive-toggle': this.setDrive(this.settings.drive === 'initiation' ? 'normal' : 'initiation'); if (this.mode === 'pause' || this.mode === 'play') this.flash(`Niveau ${this.settings.drive === 'initiation' ? 'Initiation' : 'Normal'}.`); break;
      case 'finish': this.finish(false, true); break;
      case 'menu': this.backToMenu('ex'); break;
      case 'demo-go': this.setDemoPaused(false); break;
      case 'demo-log': this.demoLogToggle(); break;
      case 'demo-quit': this.quitDemo(); break;
      case 'demo-replay': this.startDemo(this.demo); break;
      case 'demo-menu': this.quitDemo(); break;
      case 'demo-next': { const i = DEMOS.indexOf(this.demo); if (i + 1 < DEMOS.length) this.startDemo(DEMOS[i + 1]); else this.quitDemo(); break; }
      case 'review-th': { const i = THEORY.findIndex((s) => s.t === el.dataset.th); this.backToMenu('theory'); this.theoryUser = true; this.showTheorySlide(i); break; }
      default: break;
    }
  }

  // ------------------------------------------------------------- quiz en classe
  startQuiz(kind, from) {
    this.narrator.stop();
    this.quizFrom = from; this.quizKind = kind;
    let base;
    // prévention : « Quel geste prévient… ? » (src/demos.js, champ quiz ; la bonne réponse est la première)
    const demoQ = () => DEMOS.map((d) => ({ ...d.quiz, c: 0, r: 'demo:' + d.id }));
    const sigQ = () => SIGNALS.map((g) => ({ q: 'Quel est ce signal ?', svg: signalArt(g.id), a: [g.t, ...shuffle(SIGNALS.filter((x) => x !== g)).slice(0, 3).map((x) => x.t)], c: 0, e: g.d }));
    // quiz de l'étape Sécurité : 8 questions de sécurité et 2 signaux à bras (le quiz des signaux y est fusionné)
    if (kind === 'rules') base = shuffle(QUIZ.filter((q) => q.s === 'theory')).slice(0, 10);
    // court quiz d'un groupe de la Sécurité : les questions de ses fiches, 4 au plus
    else if (/^rules-\d$/.test(kind)) { const ts = new Set(THEORY.filter((t) => t.g === +kind.slice(6)).map((t) => t.t)); base = shuffle(QUIZ.filter((q) => q.s === 'theory' && ts.has(q.r))).slice(0, 4); }
    else if (kind === 'demos') base = demoQ();
    else if (kind === 'signals') base = [...QUIZ.filter((q) => q.s === 'signals'), ...shuffle(sigQ())];
    else if (kind === 'placement') {
      // test de classement (J'utilise déjà) : toute la matière ; 2 questions par fiche de sécurité (3 pour le cadre légal)
      // et 1 par film, puis 2 sur les signaux ; les pièces suivent (quiz 3D)
      const per = { 'Cadre légal (Québec)': 3 }, bySheet = {};
      QUIZ.filter((q) => q.r).forEach((q) => { (bySheet[q.r] = bySheet[q.r] || []).push(q); });
      base = [...Object.entries(bySheet).flatMap(([r, qs]) => shuffle(qs).slice(0, per[r] || 2)), ...demoQ(), ...shuffle(QUIZ.filter((q) => q.s === 'signals')).slice(0, 1), ...shuffle(sigQ()).slice(0, 1)];
    }
    else base = [...shuffle(QUIZ).slice(0, 6), ...shuffle(demoQ()).slice(0, 2), ...shuffle(sigQ()).slice(0, 2)];
    const qs = shuffle(base).slice(0, kind === 'placement' ? base.length : 10).map((q) => ({ ...q, order: shuffle(q.a.map((_, i) => i)) }));
    this.quiz = { qs, i: 0, good: 0, missed: [] };
    if (this.mode === 'explore') this.explorer.exit(null);
    this.mode = 'quiz';
    this.showScreen('#quiz');
    this.renderQuiz();
  }
  renderQuiz() {
    const Q = this.quiz, body = $('#quiz-body');
    if (Q.i >= Q.qs.length) {
      // évaluation formative (demandes 275 et 276) : aucun seuil ni verdict ; le score ne s'affiche qu'en mode Individuel
      const pct = Math.round((Q.good / Q.qs.length) * 100), solo = !!this.settings.student, all = !Q.missed.length;
      // un quiz ne bloque jamais (A4) : fait = étape franchie ; une question manquée ajoute la notion à revoir
      this.progressSet({ rules: 'theoryQuiz', review: 'review', demos: 'demosQuiz', signals: 'signalsQuiz', placement: 'placement' }[this.quizKind]);
      const keys = [...new Set(Q.missed.map((m) => m.r && (m.r.startsWith('demo:') ? m.r : 'theory:' + m.r)).filter(Boolean))];
      if (keys.length) { this.progress.todo = this.progress.todo || {}; keys.forEach((k) => { this.progress.todo[k] = true; }); store.set('progress', this.progress); this.syncTodo(); this.syncSteps(); }
      const place = this.quizKind === 'placement';
      if (place) { this.placementResult(Q, keys); return; }
      const nextSt = place ? null : this.nextSection({ rules: 'theory', demos: 'demo', signals: 'signals', review: 'synth' }[this.quizKind]);
      body.innerHTML = `<h2>Quiz terminé</h2>${solo ? `<div class="rep-score">${Q.good}<small> / ${Q.qs.length}</small></div><p class="meta">${pct} % de bonnes réponses.</p>` : ''}
        <p>${all ? 'Félicitations : chaque réponse est bonne.' : 'Les notions à revoir sont présentées ci-dessous. Vous pourrez ensuite refaire le quiz.'}</p>
        ${Q.missed.length ? `<h4>À revoir</h4><ul class="quiz-missed">${Q.missed.map((m) => `<li><b>${esc(m.q === 'Quel est ce signal ?' ? 'Signal : ' + m.a[m.c] : m.q)}</b><br>${esc(m.e || '')}</li>`).join('')}</ul>` : ''}
        <div class="modal-actions"><button id="qz-again">Recommencer</button>${nextSt ? `<button id="qz-close">Terminer</button><button id="qz-nextsec" class="primary">Section suivante : ${esc(nextSt.title)} ▶</button>` : '<button id="qz-close" class="primary">Terminer</button>'}</div>`;
      if ($('#qz-nextsec')) $('#qz-nextsec').onclick = () => this.backToMenu(nextSt.tab);
      $('#qz-again').onclick = () => this.startQuiz(this.quizKind, this.quizFrom);
      $('#qz-close').onclick = () => this.backToMenu(this.quizFrom || 'synth');
      return;
    }
    const q = Q.qs[Q.i];
    body.innerHTML = `<div class="note">Question ${Q.i + 1} sur ${Q.qs.length}</div>${q.svg ? `<div class="quiz-sig">${q.svg}</div>` : ''}<div class="quiz-q">${esc(q.q)}</div>
      <div class="quiz-a">${q.order.map((k) => `<button data-k="${k}">${esc(q.a[k])}</button>`).join('')}</div>
      <div id="qz-e"></div>
      <div class="modal-actions"><button id="qz-quit">Quitter</button><button id="qz-next" class="primary hidden">Suivante ▶</button></div>`;
    $('#qz-quit').onclick = () => this.backToMenu(this.quizFrom || 'synth');
    body.querySelectorAll('.quiz-a button').forEach((b) => b.addEventListener('click', () => {
      if (Q.answered === Q.i) return;
      Q.answered = Q.i;
      const k = +b.dataset.k, ok = k === q.c;
      if (ok) Q.good++; else Q.missed.push(q);
      body.querySelectorAll('.quiz-a button').forEach((x) => { if (+x.dataset.k === q.c) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      body.querySelector('.quiz-a').classList.add('answered');
      $('#qz-e').innerHTML = `<div class="quiz-e">${ok ? '<b class="good">Bonne réponse.</b> ' : '<b class="bad">Ce n\'est pas la bonne réponse.</b> '}${esc(q.e)}</div>`;
      $('#qz-next').classList.remove('hidden');
    }));
    $('#qz-next').onclick = () => { Q.i++; this.renderQuiz(); };
  }
  // Résultat du test de classement : pas d'échec ; la liste des notions à revoir, puis la partie 2 (les pièces)
  placementResult(Q, keys) {
    const body = $('#quiz-body');
    const name = (k) => k.startsWith('demo:') ? (DEMOS.find((d) => 'demo:' + d.id === k) || {}).title || '' : ((THEORY.find((s) => s.t === k.slice(7)) || {}).h || k.slice(7));
    const open = (k) => {
      if (k.startsWith('demo:')) { this.backToMenu('demo'); return; }
      const i = THEORY.findIndex((s) => s.t === k.slice(7));
      this.backToMenu('theory'); this.theoryUser = true; if (i >= 0) this.showTheorySlide(i);
    };
    const parts = () => { this.backToMenu('discover'); requestAnimationFrame(() => this.explorer.startQuiz()); };
    body.innerHTML = `<h2>Résultat du test</h2><div class="rep-score">${Q.good}<small> / ${Q.qs.length}</small></div>
      <p>${keys.length ? `Notions à revoir : ${keys.length}. Elles sont marquées « À revoir » dans les sections.` : 'Toutes vos réponses sont bonnes.'}</p>
      ${keys.length ? `<div class="quiz-todo"><b>À revoir</b><div class="qt-row">${keys.map((k) => `<button data-todo="${esc(k)}">${esc(name(k))}</button>`).join('')}</div></div>` : ''}
      <div class="modal-actions"><button id="qz-close">Accueil</button><button id="qz-parts" class="primary">Partie 2 : les pièces ▶</button></div>`;
    body.querySelectorAll('[data-todo]').forEach((b) => b.addEventListener('click', () => open(b.dataset.todo)));
    $('#qz-close').onclick = () => this.backToMenu('home');
    $('#qz-parts').onclick = parts;
    this.speakPage(keys.length ? `${Q.good} sur ${Q.qs.length}. Notions à revoir : ${keys.length}.` : `${Q.good} sur ${Q.qs.length}. Toutes vos réponses sont bonnes.`);
  }
  // notions à revoir (questions manquées) : clés « theory:<titre> » et « demo:<id> »
  todoList(prefix) {
    const T = (this.progress && this.progress.todo) || {};
    return Object.keys(T).filter((k) => T[k] && (!prefix || k.startsWith(prefix)));
  }
  todoClear(key) {
    const T = this.progress && this.progress.todo;
    if (!T || !T[key]) return;
    delete T[key];
    store.set('progress', this.progress);
    if (['experimente', 'connais'].includes(this.settings.level) && this.progress.placement && !this.todoList().length) this.toast('Vous avez revu toutes les notions : le simulateur est maintenant ouvert.', 'good');
    this.syncTodo();
    this.syncSteps();
  }
  syncTodo() {
    const T = (this.progress && this.progress.todo) || {};
    $$('#theory .sec-thumb[data-slide]').forEach((b) => { const sl = THEORY[+b.dataset.slide]; b.classList.toggle('todo', !!(sl && T['theory:' + sl.t])); });
    $$('#demo-list [data-demo]').forEach((c) => { const d = DEMOS[+c.dataset.demo]; c.classList.toggle('todo', !!(d && T['demo:' + d.id])); });
  }
  // Texte complet de la situation (Prévention, grand écran) : ouvert au-dessus de la bande, ou fermé
  demoLogToggle(on = !document.body.classList.contains('demo-logopen')) {
    document.body.classList.toggle('demo-logopen', on);
    const b = $('#ds-more');
    if (b) b.setAttribute('aria-expanded', String(on));
  }
  // section qui suit (bouton « Section suivante » à la fin d'un quiz)
  nextSection(tab) {
    const i = STEPS.findIndex((s) => s.tab === tab);
    return i >= 0 && STEPS[i + 1] ? STEPS[i + 1] : null;
  }
  backToMenu(tab) {
    this.ensure3D();
    if (this.auto) { this.stopAuto(); this.narrator.stop(); }   // Pause › Menu pendant une démonstration de mission
    if (this.mode === 'demo' || this.mode === 'demo-end') this.quitDemo(true);
    this.mode = 'menu';
    this.world.clear(); this.sim.reset();
    $('#hud').classList.add('hidden');
    this.showScreen('#menu');
    this.selectTab(tab);
  }


  // ------------------------------------------------------------- Remettre les étapes en ordre (page Révision, comme le chariot)
  // Scène 3D derrière le panneau : la caisse prête à lever, le crochet près de la boîte de commande ou le sectionneur.
  procScene(pr) {
    this.ensure3D();
    if (this.mode === 'explore') this.explorer.exit(null);
    this.world.clear();
    if (pr.scene === 'caisse') {
      const ex = EXERCISES.find((e) => e.id === 'caisse');
      this.ex = ex; ex.setup(this);
      const l = this.world.loads[0];
      this.sim.reset({ x: l ? l.x : 0, z: l ? l.z : 0, hookY: 1.35 });
      this.ex = null;
    } else if (pr.scene === 'crochet') this.sim.reset({ x: 0, z: 0, hookY: 2.2 });
    else this.sim.reset({ x: 14, z: -4, hookY: 4.5 });
    this.crane.rig.visible = false;
    this.crane.pendant.visible = true;
    if (this.pontier) this.pontier.hide();
    this.crane.update(this.simState(), 0);
  }
  startProcedure(pr) {
    this.narrator.stop();
    this.procScene(pr);
    const opts = shuffle([...pr.steps.map((s, i) => ({ ...s, i, kind: 'step' })), ...pr.traps.map((s, i) => ({ ...s, i, kind: 'trap' }))]);
    this.proc = { pr, cam: pr.cam, opts, done: [], traps: new Set(), order: 0, trapErr: 0, fb: { cls: 'info', html: esc(pr.intro) } };
    this.procLook = null;
    this.mode = 'proc';
    this.showScreen('#proc');
    this.renderProcedure();
  }
  procCamera(dt) {
    const cam = this.camera, c = this.proc.cam, k = this.procLook ? Math.min(1, dt * 2.5) : 1;
    cam.position.lerp(new THREE.Vector3(...c.pos), k);
    this.procLook = (this.procLook || new THREE.Vector3(...c.look)).lerp(new THREE.Vector3(...c.look), k);
    cam.lookAt(this.procLook);
    cam.fov = 55;
    // la scène est centrée dans la zone libre à côté du panneau (à droite sur ordinateur, à gauche sur téléphone couché)
    const W = innerWidth, H = innerHeight, panel = $('#proc .proc-panel'), r = panel && W > 760 ? panel.getBoundingClientRect() : null;
    let off = 0;
    if (r) {
      const L = this.navWidth(), gapL = r.left - L, gapR = W - r.right;
      off = gapL >= gapR ? W / 2 - (L + r.left) / 2 : W / 2 - (r.right + W) / 2;
    }
    if (off) cam.setViewOffset(W, H, off, 0, W, H); else cam.clearViewOffset();
    cam.updateProjectionMatrix();
  }
  renderProcedure() {
    const P = this.proc, pr = P.pr;
    const finished = P.done.length === pr.steps.length;
    const body = $('#proc-body');
    const seq = P.done.map((i) => `<li>${esc(pr.steps[i].t)}</li>`).join('');
    const head = `<div class="proc-head"><h2>${icon(pr.icon)} ${esc(pr.title)}</h2></div>`;
    if (finished) {
      // évaluation formative (demande 275) : aucun seuil ni verdict ; « À améliorer » dit ce qui reste à travailler
      this.progress.procs = Object.assign({}, this.progress.procs, { [pr.id]: true });
      store.set('progress', this.progress); this.syncSteps();
      const fix = [P.order ? `Étapes choisies hors séquence : ${P.order}. Suivez l'ordre de la procédure complète ci-dessous.` : '',
        P.trapErr ? `Gestes à risque choisis : ${P.trapErr}. Relisez les étapes : chacune protège contre un risque.` : ''].filter(Boolean);
      body.innerHTML = `${head}
        <div class="proc-sub">Procédure terminée</div>
        ${fix.length ? `<div class="proc-fix"><b>À améliorer</b><ul>${fix.map((t) => `<li>${t}</li>`).join('')}</ul></div>` : '<p class="good">Félicitations. Toutes les étapes sont dans l\'ordre, sans geste à risque.</p>'}
        <div class="proc-sub">Procédure complète</div><ol class="proc-seq">${seq}</ol>
        <div class="modal-actions"><button id="pr-again">Recommencer</button><button id="pr-close" class="primary">Menu</button></div>`;
      $('#pr-again').onclick = () => this.startProcedure(pr);
      $('#pr-close').onclick = () => this.closeProcedure();
      return;
    }
    const left = P.opts.filter((o) => !(o.kind === 'step' && P.done.includes(o.i)));
    body.innerHTML = `${head}
      <div class="proc-fb ${P.fb.cls}">${P.fb.html}</div>
      ${seq ? `<div class="proc-sub">Étapes réalisées (${P.done.length} sur ${pr.steps.length})</div><ol class="proc-seq">${seq}</ol>` : ''}
      <div class="proc-sub">Choisissez la prochaine étape</div>
      <div class="proc-opts">${left.map((o) => `<button data-k="${o.kind}" data-i="${o.i}" class="${o.kind === 'trap' && P.traps.has(o.i) ? 'trap-hit' : ''}" ${o.kind === 'trap' && P.traps.has(o.i) ? 'disabled' : ''}>${esc(o.t)}</button>`).join('')}</div>
      <div class="modal-actions"><button id="pr-quit">Quitter</button></div>`;
    $('#pr-quit').onclick = () => this.closeProcedure();
    body.querySelectorAll('.proc-opts button').forEach((b) => b.addEventListener('click', () => this.chooseProcedure(b.dataset.k, +b.dataset.i)));
  }
  chooseProcedure(kind, i) {
    const P = this.proc, pr = P.pr;
    if (kind === 'trap') {
      P.traps.add(i); P.trapErr++;
      this.sfx.thud(0.4);
      P.fb = { cls: 'bad', html: `<b class="bad">Geste à risque.</b> ${esc(pr.traps[i].why)}` };
    } else {
      const s = pr.steps[i];
      const minRank = Math.min(...pr.steps.filter((_, j) => !P.done.includes(j)).map((x) => x.r));
      if (s.r === minRank) {
        P.done.push(i);
        P.fb = { cls: 'good', html: `<b class="good">Bonne étape.</b>${s.why ? ' ' + esc(s.why) : ''}` };   // raison seulement si la source la donne
      } else {
        P.order++;
        P.fb = { cls: 'bad', html: '<b class="bad">Cette étape vient trop tôt.</b> Une autre étape la précède : relisez la situation et trouvez la première étape.' };
      }
    }
    this.renderProcedure();
  }
  closeProcedure() {
    this.proc = null;
    if (this.camera) { this.camera.clearViewOffset(); this.camera.updateProjectionMatrix(); }
    if (this.world) { this.world.clear(); this.sim.reset(); }
    this.mode = 'menu';
    this.showScreen('#menu');
    this.selectTab(this.currentTab || 'synth');
  }

  // ------------------------------------------------------------- exercices
  prepareExercise(ex) {
    this.ensure3D();
    this.narrator.stop();
    this.ex = ex;
    this.pendingFaults = [];
    if (this.settings.inspection) this.startInspection(); else this.showBrief();
  }
  // Inspection avant utilisation, en pages, comme le chariot : pourquoi inspecter → tour visuel → élingues et
  // essais → résultat. Cartes à dessin (src/inspection-art.js) qu'on retourne pour lire le constat. Pas de points
  // affichés (pas de score au simulateur, demande 271) : le résultat dit ce qui est juste et ce qui est à revoir.
  startInspection() {
    this.mode = 'inspection';
    this.showScreen('#inspection');
    const defect = Math.random() < 0.5 ? INSPECTION[Math.floor(Math.random() * INSPECTION.length)].k : null;
    // dessin de chaque carte : une des vérifications qu'elle réunit, tirée au hasard (conforme ou non)
    const view = Object.fromEntries(INSPECTION.map((c) => [c.k, Math.floor(Math.random() * inspectionViews(c.k))]));
    const cats = [...new Set(INSPECTION.map((c) => c.cat))];
    this.insp = { defect, view, answers: {}, page: 0, cats, done: false };
    if (!this.inspFitBound) { this.inspFitBound = true; addEventListener('resize', () => { if (this.mode === 'inspection') this.fitInsp(); if (this.mode === 'brief') this.fitBrief(); }); }
    this.renderInspection();
  }
  inspPages() { return ['Pourquoi inspecter ?', ...this.insp.cats, 'Résultat']; }
  // texte de la défectuosité tirée : celle du dessin affiché
  inspBad(it) { return it.bad[(this.insp.view[it.k] || 0) % it.bad.length]; }
  renderInspection() {
    const I = this.insp, pages = this.inspPages(), last = pages.length - 1;
    const icon = (id) => `<svg class="i" aria-hidden="true"><use href="#i-${id}"/></svg>`;
    const flip = '<svg class="flip-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 3v5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 21v-5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    $('#insp-steps').innerHTML = pages.map((t, k) => `<li class="${k === I.page ? 'on' : k < I.page ? 'done' : ''}"><span>${k + 1}</span>${esc(t)}</li>`).join('');
    $('#insp-result').classList.add('hidden');
    let html = '';
    if (I.page === 0) {
      html = `<div class="insp-why">
        <p class="insp-lead">Avant chaque quart de travail, <b>inspectez le pont roulant</b>.</p>
        <ul>
          <li>D'abord le <b>tour visuel</b>, pont arrêté. Ensuite, les <b>élingues</b> et les <b>essais à vide</b> à la boîte de commande.</li>
          <li>Un point <b>non conforme</b> : le pont reste <b>hors service</b>. Avisez votre superviseur.</li>
        </ul>
        <div class="insp-how"><b>Comment faire</b>
          <ol>
            <li>Regardez le <b>dessin</b> de chaque carte.</li>
            <li>Choisissez <b class="good">${icon('check')} Conforme</b> ou <b class="bad">${icon('x')} Non conforme</b>.</li>
            <li>Pour lire le constat, <b>cliquez sur la carte</b>.</li>
          </ol>
        </div>
        <p class="note insp-src">Sources : CNESST, Gréage et levage : guide de sécurité, p. 108 ; RSST, art. 254.1.</p>
      </div>`;
    } else if (I.page < last) {
      const cat = I.cats[I.page - 1], items = INSPECTION.filter((c) => c.cat === cat);
      html = `<p class="insp-lead">${I.page === 1 ? 'Faites le tour du pont, pont arrêté.' : 'Vérifiez les élingues. Ensuite, à vide, essayez chaque commande.'} Regardez chaque dessin. Ensuite, choisissez <b>Conforme</b> ou <b>Non conforme</b>.</p>
        <p class="flip-hint">${flip}<span><b>Cliquez sur une carte pour la retourner.</b> Le verso donne le constat.</span></p><div class="ic-grid pr-ic-grid${this.inspFlipped ? '' : ' hint'}" style="--ic-cols:${items.length > 4 ? Math.ceil(items.length / 2) : items.length}">`;
      for (const it of items) {
        const a = I.answers[it.k], bad = it.k === I.defect;
        html += `<div class="ic${a ? ' answered' : ''}" data-id="${it.k}">
          <div class="ic-flip" role="button" tabindex="0" title="Cliquez pour retourner la carte"><div class="ic-in">
            <div class="ic-face ic-front">${inspectionArt(it.k, bad, I.view[it.k])}<b>${esc(it.t)}</b><span class="ic-turn">${flip}Retourner</span></div>
            <div class="ic-face ic-back"><b>${esc(it.t)}</b><p>${esc(bad ? this.inspBad(it) : it.ok)}</p><span class="ic-turn">${flip}Voir le dessin</span></div>
          </div></div>
          <div class="choice"><button data-v="ok" class="${a === 'ok' ? 'sel-ok' : ''}">${icon('check')} Conforme</button><button data-v="bad" class="${a === 'bad' ? 'sel-bad' : ''}">${icon('x')} Non conforme</button></div></div>`;
      }
      html += '</div>';
    } else html = this.inspResultHtml();
    $('#insp-list').innerHTML = html;
    $$('#insp-list .ic').forEach((row) => {
      row.querySelectorAll('.choice button').forEach((b) => b.addEventListener('click', () => {
        if (I.done) return;
        I.answers[row.dataset.id] = b.dataset.v;
        row.classList.add('answered');
        row.querySelectorAll('.choice button').forEach((x) => x.classList.remove('sel-ok', 'sel-bad'));
        b.classList.add(b.dataset.v === 'ok' ? 'sel-ok' : 'sel-bad');
      }));
      const f = row.querySelector('.ic-flip');
      const turn = () => { row.classList.toggle('flipped'); this.inspFlipped = true; $$('#insp-list .ic-grid.hint').forEach((g) => g.classList.remove('hint')); };
      f.addEventListener('click', turn);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); turn(); } });
    });
    $('#inspection .insp-modal').classList.toggle('insp-intro', I.page === 0 || I.page === last);   // pages de lecture : moins larges
    $('#insp-submit').innerHTML = `${I.page === 0 ? 'Commencer l\'inspection' : I.page === last ? 'Continuer' : I.page === last - 1 ? 'Voir le résultat' : 'Suivant'} ${icon('forward')}`;
    $('#insp-cancel').innerHTML = I.page === 0 || I.page === last ? 'Menu' : `${icon('back')} Retour`;
    $('#insp-list').scrollTop = 0;
    this.fitInsp();
    requestAnimationFrame(() => this.fitInsp());   // après la mise en page finale (résultat, polices)
  }
  // chaque page tient dans la fenêtre (comme le chariot) : le contenu se réduit juste assez, au plus 15 % ;
  // sinon la fenêtre défile (les boutons restent visibles)
  fitInsp() {
    const m = $('#inspection .insp-modal'), list = $('#insp-list');
    if (!m || !list) return;
    list.style.zoom = '';
    if (m.offsetParent === null || window.innerWidth <= 800 || document.body.classList.contains('mobile')) return;
    const fits = () => m.scrollHeight <= m.clientHeight + 1;
    if (fits()) return;
    const FLOOR = 0.85;
    let lo = FLOOR, hi = 1;
    list.style.zoom = String(FLOOR);
    if (!fits()) return;
    for (let k = 0; k < 6; k++) { const z = (lo + hi) / 2; list.style.zoom = String(z); if (fits()) lo = z; else hi = z; }
    list.style.zoom = String(lo);
  }
  // bouton principal : page suivante, puis résultat, puis fiche de départ
  submitInspection() {
    const I = this.insp, last = this.inspPages().length - 1;
    if (I.page === last) { this.showBrief(); return; }
    I.page++;
    if (I.page === last) this.gradeInspection();
    this.renderInspection();
  }
  backInspection() {
    const I = this.insp;
    if (!I || I.page === 0 || I.page === this.inspPages().length - 1) { this.backToMenu('ex'); return; }
    I.page--;
    this.renderInspection();
  }
  // écarts transmis au bilan de l'exercice (sans points affichés)
  gradeInspection() {
    const I = this.insp;
    I.done = true;
    this.pendingFaults = [];
    let fp = 0;
    for (const c of INSPECTION) {
      const isBad = c.k === I.defect, said = I.answers[c.k];
      if (isBad && said !== 'bad') this.pendingFaults.push('inspection');
      else if (!isBad && said === 'bad') fp++;
    }
    for (let k = 0; k < Math.min(2, fp); k++) this.pendingFaults.push('inspection_false');
  }
  inspResultHtml() {
    const I = this.insp, def = INSPECTION.find((c) => c.k === I.defect);
    const icon = (id) => `<svg class="i" aria-hidden="true"><use href="#i-${id}"/></svg>`;
    let msg;
    if (def && I.answers[def.k] === 'bad') msg = `<div class="insp-verdict good"><b>${icon('check')} Bonne détection :</b> « ${esc(this.inspBad(def))} »<br>Le pontier <b>retire le pont du service</b>, met l'étiquette « HORS SERVICE » et avise son superviseur. Pour l'exercice, vous utilisez un pont conforme.</div>`;
    else if (def) msg = `<div class="insp-verdict bad"><b>${icon('x')} Défectuosité non détectée :</b> « ${esc(this.inspBad(def))} »<br>Ce pont doit être retiré du service. Pour l'exercice, vous utilisez un pont conforme.</div>`;
    else msg = `<div class="insp-verdict good"><b>${icon('check')} Aucune défectuosité aujourd'hui.</b> Vous pouvez utiliser le pont.</div>`;
    const fp = INSPECTION.filter((c) => c.k !== I.defect && I.answers[c.k] === 'bad').length;
    if (fp) msg += `<p class="note">${fp > 1 ? `${fp} points conformes sont signalés` : 'Un point conforme est signalé'} à tort.</p>`;
    let recap = '';
    for (const cat of I.cats) {
      recap += `<div class="insp-cat">${esc(cat)}</div><ul class="insp-recap">`;
      for (const c of INSPECTION.filter((x) => x.cat === cat)) {
        const isBad = c.k === I.defect, said = I.answers[c.k], right = (isBad && said === 'bad') || (!isBad && said === 'ok');
        recap += `<li class="${right ? 'ok' : 'ko'}"><span>${icon(right ? 'check' : 'x')}</span>${esc(c.t)}<em>${said === 'bad' ? 'non conforme' : said === 'ok' ? 'conforme' : 'non vérifié'}${isBad ? ' · défectuosité' : ''}</em></li>`;
      }
      recap += '</ul>';
    }
    return msg + `<div class="insp-recaps">${recap}</div>`;
  }
  // Fiche de départ (comme le chariot) : image du défi, consigne, À retenir, règles d'arrêt ; à droite, les commandes
  // de l'appareil en dessin et le niveau de conduite. Pas de score (demande 271).
  showBrief() {
    const ex = this.ex;
    this.mode = 'brief';
    this.showScreen('#brief');
    $('#brief-title').textContent = ex.title;
    $('#brief-meta').textContent = ex.free ? `${ex.level} · sans consigne · bilan à la fin` : `Niveau : ${ex.level} · Durée : ${ex.duration}`;
    $('#brief-img').src = `assets/cartes/ex-${ex.img ?? EXERCISES.indexOf(ex)}.jpg`;
    $('#brief-text').textContent = ex.text;
    $('#brief-goals').innerHTML = ex.goals.map((g) => `<li>${esc(g)}</li>`).join('');
    const cr = $('#brief-crit');
    cr.hidden = !!ex.free;
    cr.innerHTML = `<b>⚠ Règles d'arrêt :</b> ${Object.values(RULES).filter((r) => r.critical).map((r) => esc(r.label)).join(' · ')}. Un écart arrête l'exercice.`;
    $('#brief-demo').hidden = ex.id !== 'caisse';   // démonstration de la mission (pilote automatique)
    $('#brief-drive').innerHTML = `<h4>Niveau de conduite</h4><div class="bd-row">
      <button type="button" class="bd-btn" data-drive="initiation"><b>Initiation</b><span>Vitesse lente seulement, balancement amorti, ligne d'aplomb sous la charge.</span></button>
      <button type="button" class="bd-btn" data-drive="normal"><b>Normal</b><span>Comportement réel du pont, 2 vitesses.</span></button></div>`;
    $$('#brief-drive [data-drive]').forEach((b) => { b.onclick = () => this.setDrive(b.dataset.drive); });
    this.syncDrive();
    $('#brief-keys').innerHTML = this.controlsHelp();
    this.fitBrief();
    requestAnimationFrame(() => this.fitBrief());
  }
  // la fiche tient dans la fenêtre : le contenu se réduit un peu (15 % au plus), sinon la fiche défile
  fitBrief() {
    const m = $('#brief .modal'), body = $('#brief .pb-body');
    if (!m || !body) return;
    body.style.zoom = '';
    if (m.offsetParent === null || window.innerWidth <= 800 || document.body.classList.contains('mobile')) return;
    const fits = () => m.scrollHeight <= m.clientHeight + 1;
    if (fits()) return;
    let lo = 0.85, hi = 1;
    body.style.zoom = '0.85';
    if (!fits()) return;
    for (let k = 0; k < 6; k++) { const z = (lo + hi) / 2; body.style.zoom = String(z); if (fits()) lo = z; else hi = z; }
    body.style.zoom = String(lo);
  }
  // aide des commandes pour l'appareil utilisé (clavier, manette ou écran tactile)
  controlsHelp() {
    const dev = this.input.padWas ? 'pad' : this.input.device === 'touch' ? 'touch' : 'kb';
    return `${controlsArt(dev)}<p class="note pb-aim">La <b>tache bleue</b> au sol est sous le crochet.</p>`;
  }
  startPlay() {
    this.ensure3D();
    this.narrator.stop();
    if (this.auto) this.stopAuto();   // démonstration recommencée (startAuto crée un nouveau pilote ensuite)
    const ex = this.ex, assist = this.settings.drive === 'initiation';
    this.world.clear();
    this.sim.reset({ ...ex.pose, assist });
    TOL.extra = assist ? 0.3 : 0;
    this.safety.reset();
    this.safety.fdcAllowed = false;
    this.justDetached = null;
    $('#toasts').innerHTML = '';
    ex.setup.call(ex, this);
    for (const f of this.pendingFaults || []) { this.safety.cool = {}; this.safety.penalty(f); }
    this.stepIdx = 0; this.elapsed = 0; this.opPos = null; if (this.pontier) this.pontier.reset();
    this.setCam(3, true);   // Vue cinéma au départ
    // plan Objectif (demande 277) : au départ seulement (demande 281) ; les destinations suivantes : cueDest()
    this.destLast = this.destKey(); this.destCue = 0; this.objectiveShot();
    this.mode = 'play';
    this.showScreen(null);
    this.input.enabled = true;
    $('#hud').classList.remove('hidden');
    $('#ex-title').textContent = ex.title;
    this.syncDrive();
    this.showStep();
    if (!this.autoNext) this.tour.auto();   // premier exercice : visite guidée de l'écran
  }
  // Carte « Découverte du simulateur » (comme le chariot) : conduite libre, sans inspection, avec la visite guidée de
  // l'écran ; la fin de la visite ouvre la fiche de départ du premier défi
  startDiscovery() {
    const fi = EXERCISES.findIndex((e) => e.free);
    if (fi < 0) return;
    this.ensure3D();
    this.narrator.stop();
    this.ex = EXERCISES[fi]; this.pendingFaults = [];
    this.autoNext = true;
    this.startPlay();
    this.autoNext = false;
    this.discovery = true;
    this.tour.open();
  }
  afterDiscovery() {
    this.discovery = false;
    this.safety.reset();
    this.buildExerciseCards();   // carte « Découvrir » : visite faite (✓)
    this.prepareExercise(EXERCISES[this.firstDefi()]);
  }
  stopAuto() { if (this.auto) this.auto.close(); this.auto = null; document.body.classList.remove('auto-on'); }
  // Démonstration d'une mission (C5) : « Levage d'une caisse » joué par le pilote automatique, voix à chaque geste
  startAuto() {
    this.ensure3D();
    this.sfx.init();
    this.ex = EXERCISES.find((e) => e.id === 'caisse'); this.pendingFaults = [];
    this.autoNext = true;
    this.startPlay();
    this.autoNext = false;
    this.input.enabled = false;
    // démonstration courte (demande 272) : le pilote se sert des 2 vitesses, comme au niveau Normal
    this.sim.assist = false; TOL.extra = 0;
    document.body.classList.add('auto-on');
    this.auto = new AutoPilot(this);
  }
  // Plan « Objectif » (demande 277) : au départ du défi seulement (demande 281), en vue cinéma, la caméra montre
  // ensemble la charge à déplacer et sa destination pendant 3 s, puis revient derrière le crochet. Pendant la visite
  // guidée (pause), le plan attend : il se joue au retour.
  objectiveShot() {
    if (!this.cams || this.camIdx !== 3 || this.auto || !this.nextTarget(0)) return;
    this.cams.objective();
  }
  // signature de la destination en cours (au demi-mètre) ; null si l'étape n'en a pas
  destKey() {
    const t = this.nextTarget(0), r = (v) => Math.round(v * 2) / 2;
    return t ? `${r(t.x)},${r(t.z)}` : null;
  }
  // nom de la destination pour le message : cible n, la charge, la zone (son nom), sinon la cible du plan
  destLabel(t) {
    if (t.n) return `cible ${t.n}`;
    if (this.world.loads.includes(t)) return 'la charge';
    if (t.label) return t.label.charAt(0).toLowerCase() + t.label.slice(1);
    return 'la cible du plan';
  }
  // Nouvelle destination (demande 281, les quatre formations) : la caméra ne bouge pas. À la place : un court message
  // avec le pictogramme de la cible (toast, ico 'target') ; sur le plan, la cible pulse plus fort pendant 3 s (destCue,
  // drawMap) ; la consigne « À faire maintenant » s'allume une fois (#step-text.dest-new ; .dest-still, sans
  // mouvement, avec « Figer les animations » ou la préférence du système). Retourne vrai si la destination a changé.
  cueDest() {
    const k = this.destKey();
    if (!k || k === this.destLast) return false;
    this.destLast = k;
    if (this.auto) return false;   // démonstration d'une mission : la voix guide
    if (this.msg && this.msg.rank <= 1) this.msg = null;   // remplace un « Étape terminée » ; un avertissement garde sa place
    this.toast(`Prochaine destination : ${this.destLabel(this.nextTarget(0))}`, 'info', '', 'target');
    this.destCue = performance.now() + 3000;
    const el = $('#step-text');
    el.classList.remove('dest-new', 'dest-still');
    void el.offsetWidth;   // rejoue l'animation si deux destinations se suivent
    el.classList.add('dest-new');
    el.classList.toggle('dest-still', this.motionStill());
    clearTimeout(this.destCueT);
    this.destCueT = setTimeout(() => el.classList.remove('dest-new', 'dest-still'), 3000);
    return true;
  }
  // animations réduites : « Figer les animations » ou préférence du système
  motionStill() {
    return !!(this.settings.stillIllus || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches));
  }
  showStep() {
    const ex = this.ex, st = ex.steps[this.stepIdx];
    $('#step-count').textContent = ex.free ? 'Libre' : `${Math.min(this.stepIdx + 1, ex.steps.length)} / ${ex.steps.length}`;
    // démonstration d'une mission : la phrase dite remplace la consigne (demande 282)
    $('#step-text').textContent = this.auto ? this.auto.caption : st ? st.text : '';
    $('#step-hint').textContent = !this.auto && st && st.hint ? st.hint : '';
    $('#step-bar').style.width = `${(this.stepIdx / ex.steps.length) * 100}%`;
    this.safety.fdcAllowed = !!(st && st.fdc);
  }
  action(a) {
    if (a === 'pause') {
      // démonstration d'une mission : la voix s'arrête au même mot que la scène, et reprend avec elle (demande 282)
      if (this.mode === 'play') { this.mode = 'pause'; this.showScreen('#pause'); if (this.auto) this.narrator.pause(); }
      else if (this.mode === 'pause') this.resume();
      else if (this.mode === 'demo') {
        // situation prête (page Prévention) : Échap (ou Menu ☰) la lance, comme le bouton « Lancer la situation »
        this.setDemoPaused(!this.demoPaused);
      }
      return;
    }
    if (a === 'camera') { this.setCam(CYCLE[(CYCLE.indexOf(this.camIdx % CAM_NAMES.length) + 1) % CYCLE.length]); return; }
    if (this.mode !== 'play') return;
    this.cams.interrupt();
    const s = this.sim;
    if (a === 'horn') { s.horn(); this.sfx.horn(); }
    if (a === 'estop') { s.setEstop(true); this.toast(`Arrêt d'urgence : tous les mouvements s'arrêtent. Appuyez sur Marche pour réarmer le pont.`, 'warn', '', 'on'); }
    if (a === 'on') { if (s.estop) { s.setEstop(false); this.toast('Le pont est réarmé.', 'info'); } }
    if (a === 'rig') {
      if (s.load) {
        const l = s.load;
        if (s.detach()) { this.justDetached = { load: l, y: s.hookY }; this.toast("L'élingueur a retiré les élingues.", 'info'); }
        else this.toast('Déposez la charge et donnez du mou au câble avant de retirer les élingues.', 'warn');
      } else if (s.attach()) { this.justDetached = null; this.toast('La charge est élinguée : montez lentement pour tendre les élingues.', 'info'); }
      else this.toast(this.rigAdvice(), 'warn');
    }
  }
  // nom de la commande selon l'appareil utilisé (aucun nom de touche sur écran tactile)
  // crochet pas en place : dire de quel côté le déplacer (charge la plus proche)
  rigAdvice() {
    const s = this.sim, l = s.nearestLoad(2.5), h = s.hookPos;
    if (!l) return "Arrêtez le crochet au-dessus de la charge, puis descendez-le jusqu'à ce qu'il touche la charge.";
    const dx = l.x - h.x, dz = l.z - h.z, parts = [];
    if (Math.abs(dx) > 0.15) parts.push(`${fr(Math.abs(dx))} m vers le ${dx > 0 ? 'nord' : 'sud'}`);
    if (Math.abs(dz) > 0.15) parts.push(`${fr(Math.abs(dz))} m vers l'${dz > 0 ? 'est' : 'ouest'}`);
    if (parts.length) return `Centrez le crochet au-dessus de la charge : ${parts.join(' et ')}.`;
    return 'Descendez le crochet jusqu\'à ce qu\'il touche la charge, puis faites élinguer.';
  }
  // manette, hors conduite : bouton du bas (A) = bouton principal de la fenêtre affichée
  padPrimary() {
    const scr = ['#brief', '#pause', '#report', '#inspection', '#demo-end', '#quiz'].map((x) => $(x)).find((e) => e && !e.classList.contains('hidden'));
    const b = scr && [...scr.querySelectorAll('button.primary')].find((x) => x.offsetParent !== null);
    if (b) b.click();
  }
  // niveau de conduite : Initiation (vitesse 2 bloquée, balancement amorti, zone plus large, ligne d'aplomb) ou Normal
  setDrive(lv) {
    this.settings.drive = lv; store.set('settings', this.settings);
    if (this.sim) this.sim.assist = lv === 'initiation';
    TOL.extra = lv === 'initiation' ? 0.3 : 0;
    this.syncDrive();
  }
  syncDrive() {
    const ini = this.settings.drive === 'initiation';
    document.body.classList.toggle('drive-ini', ini);
    $$('.drive-chip').forEach((c) => { c.textContent = ini ? 'Initiation' : 'Normal'; c.title = ini ? 'Niveau Initiation : vitesse 2 bloquée, balancement amorti' : 'Niveau Normal'; });
    const od = $('#opt-drive'); if (od) od.value = this.settings.drive;
    $$('[data-drive]').forEach((b) => { b.classList.toggle('on', b.dataset.drive === this.settings.drive); b.setAttribute('aria-pressed', String(b.dataset.drive === this.settings.drive)); });
  }
  resume() { this.mode = 'play'; this.showScreen(null); this.input.enabled = !this.auto; $('#hud').classList.remove('hidden'); if (this.auto && this.narrator.paused) this.narrator.resume(); }

  updatePlay(dt) {
    this.elapsed += dt;
    if (this.auto) { this.input.read(); this.auto.tick(dt); } else {
      const c = this.input.read();
      Object.assign(this.sim.cmd, c);
      if (c.bridge || c.trolley || c.hoist) this.cams.interrupt();   // toute commande interrompt le plan Objectif
    }
    this.acc += dt;
    while (this.acc >= DT) { this.sim.step(DT); this.acc -= DT; }
    this.safety.check(dt);
    const ex = this.ex;
    if (ex.tick) ex.tick.call(ex, this, dt);
    const st = ex.steps[this.stepIdx];
    // démonstration d'une mission : le bilan attend la fin du pilote et de sa dernière phrase (demande 282)
    if (this.auto && this.auto.done) { this.finish(this.stepIdx >= ex.steps.length); return; }
    if (st && st.check.call(ex, this)) {
      this.stepIdx++;
      this.sfx.ding();
      if (this.stepIdx >= ex.steps.length) { if (this.auto) { this.updateHud(); return; } this.finish(true); return; }
      this.showStep();
      // nouvelle destination (demande 281) : message, plan et consigne ; sinon « Étape terminée »
      if (!this.cueDest()) this.toast('✔ Étape terminée.', 'good');
    }
    if (this.safety.failed) { this.finish(false); return; }
    this.updateHud();
  }

  // Conduite sur ordinateur (comme layoutDesk du chariot) : deux colonnes de même largeur (342 px au plus, 27 % de
  // l'écran) et le tableau du crochet en bas, au centre ; rien l'un sur l'autre.
  //  - gauche : « À faire maintenant » (#hud-steps) en haut, État du pont (#hud-tl) dessous, boîte de commande
  //    (#pendant) ancrée en bas ;
  //  - droite : Évaluation (#hud-tr) en haut, le plan (#map-panel) dessous s'il a la place (sinon il se retire) ;
  //  - bas : tableau du crochet (#crane-dash) entre les colonnes ; sur deux lignes s'il le faut ; sinon sous la
  //    colonne de droite, qui s'arrête au-dessus de lui.
  // À gauche, s'il manque de hauteur : la consigne rapetisse (elle défile), puis la boîte de commande défile (texte
  // jamais réduit), puis les panneaux se replient d'eux-mêmes (bouton +), État du pont d'abord. Le panneau que la
  // personne déplie reste ouvert, l'autre se replie (deskPref).
  // Tablette et téléphone : disposition tactile du chariot (pas de colonnes).
  deskOn() {
    const B = document.body.classList;
    return !B.contains('mobile') && !B.contains('touch') && !B.contains('demo') && (this.mode === 'play' || this.mode === 'pause');
  }
  deskSet(e, k, v) {
    if (!e || e.style.getPropertyValue(k) === v) return;
    e.style.setProperty(k, v, 'important');
    (this.deskTouched = this.deskTouched || new Set()).add(e);
  }
  clearDesk() {
    for (const e of this.deskTouched || []) {
      ['top', 'left', 'right', 'bottom', 'width', 'min-width', 'height', 'max-height', 'max-width', 'overflow-y', 'display', 'flex-wrap', 'transform'].forEach((k) => e.style.removeProperty(k));
      e.classList.remove('auto-fold');
      delete e.dataset.more;
      if (e.id === 'hud-tl' || e.id === 'pendant') e.classList.remove('collapsed');
    }
    this.deskTouched = new Set();
    this.deskKey = null;
  }
  // boutons − / + au bout du titre de l'État du pont et de la boîte de commande (repli mémorisé)
  deskDrawers() {
    if (this.drawersOn) return;
    this.drawersOn = true;
    const saved = store.get('drawers', {});
    for (const id of ['hud-tl', 'pendant']) {
      const panel = $('#' + id), title = panel && panel.querySelector('.ptitle');
      if (!title) continue;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'drawer-btn';
      btn.innerHTML = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path class="db-v" d="M6 2v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
      const sync = () => { const c = panel.classList.contains('collapsed'); btn.setAttribute('aria-expanded', String(!c)); btn.title = c ? 'Déplier ce panneau' : 'Replier ce panneau'; btn.setAttribute('aria-label', btn.title); };
      const toggle = () => {
        panel.classList.remove('auto-fold');
        panel.classList.toggle('collapsed');
        const open = !panel.classList.contains('collapsed');
        if (open) this.deskPref = id === 'pendant' ? 'pd' : 'tl';
        const d = store.get('drawers', {}); d[id] = !open; store.set('drawers', d);
        sync();
        this.deskKey = null;
        if (this.deskOn()) this.layoutDesk();
      };
      (this.drawerSync = this.drawerSync || {})[id] = sync;
      btn.addEventListener('click', (e) => { e.stopPropagation(); toggle(); });
      title.addEventListener('click', (e) => { if (!e.target.closest('button') && this.deskOn()) toggle(); });
      title.classList.add('drawer-head');
      title.appendChild(btn);
      panel.classList.toggle('collapsed', !!saved[id]);
      sync();
    }
  }
  // la visite guidée ouvre le panneau qu'elle présente (l'autre se replie au besoin)
  deskFocus(sels) {
    const id = (sels || []).join(' ').includes('#pendant') ? 'pendant' : (sels || []).join(' ').includes('#hud-tl') ? 'hud-tl' : null;
    if (!id || !this.deskOn()) return;
    const e = $('#' + id);
    if (e.classList.contains('collapsed')) { e.classList.remove('collapsed', 'auto-fold'); if (this.drawerSync && this.drawerSync[id]) this.drawerSync[id](); }
    this.deskPref = id === 'pendant' ? 'pd' : 'tl';
    this.deskKey = null;
    this.layoutDesk();
  }
  layoutDesk() {
    this.deskDrawers();
    if (!this.deskOn()) { if (this.deskTouched && this.deskTouched.size) this.clearDesk(); return; }
    const st = $('#hud-steps'), tl = $('#hud-tl'), pd = $('#pendant'), tr = $('#hud-tr'), map = $('#map-panel'), dash = $('#crane-dash');
    if (!st || !tl || !pd || !tr || !dash || st.offsetParent === null) return;
    const hudR = $('#hud').getBoundingClientRect(), H = innerHeight, g = 12, m = 12;
    const z = st.currentCSSZoom || parseFloat(getComputedStyle(st).zoom) || 1;   // panneaux du HUD : même zoom
    const key = [innerWidth, H, z, hudR.left, $('#step-text').textContent, $('#step-hint').textContent, $('#ex-title').textContent,
      tl.className, pd.className, this.deskPref || ''].join('|');
    if (key === this.deskKey) return;
    const set = (e, k, v) => this.deskSet(e, k, v);
    const px = (v) => `${Math.round(v)}px`;
    const col = Math.round(Math.min(COL_MAX * z, innerWidth * COL_PCT) / z), cw = col * z;   // largeur en unités du panneau, à l'écran
    const left0 = hudR.left + m, right0 = hudR.right - m, top0 = hudR.top + m;
    const colR = left0 + cw, colL = right0 - cw;
    [st, tl, pd, tr, map].forEach((e) => { if (e) { set(e, 'width', px(col)); set(e, 'min-width', '0'); set(e, 'max-width', 'none'); set(e, 'right', 'auto'); set(e, 'bottom', 'auto'); set(e, 'transform', 'none'); } });

    // ---- tableau du crochet : une ligne entre les colonnes, sinon deux lignes, sinon sous la colonne de droite
    set(dash, 'display', 'flex'); set(dash, 'transform', 'none'); set(dash, 'right', 'auto'); set(dash, 'top', 'auto'); set(dash, 'bottom', px(m / z));
    const Lc = colR + g, Rc = colL - g;
    set(dash, 'flex-wrap', 'nowrap'); set(dash, 'max-width', 'none'); set(dash, 'width', 'max-content');
    const w1 = dash.offsetWidth * z;
    let dx, under = false;
    if (w1 <= Rc - Lc) dx = Math.max(Lc, hudR.left + hudR.width / 2 - w1 / 2), dx = Math.min(dx, Rc - w1);
    else {
      set(dash, 'flex-wrap', 'wrap'); set(dash, 'width', px((Rc - Lc) / z));
      const fits2 = Rc - Lc > 0 && [...dash.children].every((c) => c.offsetWidth * z <= Rc - Lc) && dash.offsetHeight * z <= 0.34 * H;
      if (fits2) dx = Lc;
      else { set(dash, 'width', px(col)); dx = colL; under = true; }
    }
    set(dash, 'left', px((dx - hudR.left) / z));
    const dR = dash.getBoundingClientRect();
    const botL = H - m, botR = under ? dR.top - g : H - m;

    // ---- colonne de droite : Évaluation, puis le plan s'il a la place
    set(tr, 'top', px((top0 - hudR.top) / z)); set(tr, 'left', px((colL - hudR.left) / z));
    const trB = tr.getBoundingClientRect().bottom;
    if (map) {
      set(map, 'display', 'block');
      const mh = map.offsetHeight * z;
      if (trB + g + mh <= botR) { set(map, 'top', px((trB + g - hudR.top) / z)); set(map, 'left', px((colL - hudR.left) / z)); }
      else set(map, 'display', 'none');
    }
    // ---- messages (toast) et alerte : sous le plan s'il reste de la place, sinon en haut, entre les colonnes
    // (jamais sur le plan ni sur l'évaluation)
    const rB = map && map.style.getPropertyValue('display') !== 'none' ? map.getBoundingClientRect().bottom : trB;
    const msgAt = botR - (rB + g) >= 140 * z ? [rB + g, colL, col] : [top0, Lc, Math.max(160 * z, Math.min(520 * z, Rc - Lc)) / z];
    for (const e of [$('#toasts'), $('#warn')]) {
      set(e, 'top', px((msgAt[0] - hudR.top) / z)); set(e, 'right', 'auto'); set(e, 'transform', 'none');
      set(e, 'width', px(msgAt[2])); set(e, 'left', px((msgAt[1] + (msgAt[1] === Lc ? (Rc - Lc - msgAt[2] * z) / 2 : 0) - hudR.left) / z));
    }

    // ---- colonne de gauche : consigne, État du pont, boîte de commande
    const room = botL - top0;
    set(st, 'top', px((top0 - hudR.top) / z)); set(st, 'left', px((left0 - hudR.left) / z));
    ['height', 'max-height', 'overflow-y'].forEach((k) => st.style.removeProperty(k));
    ['height', 'max-height', 'overflow-y'].forEach((k) => pd.style.removeProperty(k));
    const stNat = st.offsetHeight * z;
    // la consigne en cours reste entière (titre, consigne, aide et barre), comme au chariot
    const stMin = stNat;
    // hauteurs ouvertes et repliées (mesurées en repliant un instant)
    const heights = (e) => {
      const was = e.classList.contains('collapsed');
      e.classList.remove('collapsed'); const full = e.offsetHeight * z;
      e.classList.add('collapsed'); const fold = e.offsetHeight * z;
      e.classList.toggle('collapsed', was);
      return [full, fold];
    };
    const [tlFull, tlFold] = heights(tl), [pdFull, pdFold] = heights(pd);
    // la boîte défile (ombre en bas) : au moins son titre et la rangée Arrêt / Marche
    const pdMin = Math.min(pdFull, 100 * z);
    const auto = (e) => e.classList.contains('auto-fold');
    const tCan = !(tl.classList.contains('collapsed') && !auto(tl)), pCan = !(pd.classList.contains('collapsed') && !auto(pd));
    // un panneau replié faute de place se rouvre seulement avec 24 px de marge (pas de va-et-vient)
    const spare = (e, open) => (open && auto(e) ? 24 : 0);
    const fits = (t, p) => stMin + g + (t ? tlFull + spare(tl, t) : tlFold) + g + (p ? pdMin + spare(pd, p) : pdFold) <= room;
    // le panneau que la personne a déplié reste ouvert (l'autre se replie ; s'il le faut, la consigne rapetisse
    // et défile) ; sinon : la boîte de commande d'abord, État du pont ensuite
    const pref = this.deskPref === 'tl' ? [tCan, false] : this.deskPref === 'pd' ? [false, pCan] : null;
    const tries = pref ? [[tCan, pCan], pref] : [[tCan, pCan], [false, pCan], [tCan, false], [false, false]];
    const pick = tries.find(([t, p]) => fits(t, p)) || pref || [false, false];
    const fold = (e, open, can) => {
      if (!can) return;
      const was = e.classList.contains('collapsed');
      if (open && was) e.classList.remove('collapsed', 'auto-fold');
      else if (!open && !was) e.classList.add('collapsed', 'auto-fold');
      else return;
      this.deskTouched.add(e);
      if (this.drawerSync && this.drawerSync[e.id]) this.drawerSync[e.id]();
    };
    fold(tl, pick[0], tCan); fold(pd, pick[1], pCan);
    const tlH = tl.classList.contains('collapsed') ? tlFold : tlFull;
    let pdH = pd.classList.contains('collapsed') ? pdFold : pdFull;
    let over = stNat + g + tlH + g + pdH - room;
    // d'abord la consigne (jusqu'à sa partie utile), puis la boîte de commande (elle défile)
    let stH = stNat;
    if (over > 0) { const d = Math.min(over, stNat - stMin); stH -= d; over -= d; }
    if (over > 0 && !pd.classList.contains('collapsed')) { const d = Math.min(over, pdFull - pdMin); pdH -= d; over -= d; }
    if (over > 0) stH = Math.max(60 * z, stH - over);
    if (stH < stNat - 1) { set(st, 'height', px(stH / z)); set(st, 'max-height', px(stH / z)); set(st, 'overflow-y', 'auto'); }
    set(tl, 'top', px((top0 + stH + g - hudR.top) / z)); set(tl, 'left', px((left0 - hudR.left) / z));
    set(pd, 'top', px((botL - pdH - hudR.top) / z)); set(pd, 'left', px((left0 - hudR.left) / z));
    if (pdH < pdFull - 1) { set(pd, 'height', px(pdH / z)); set(pd, 'max-height', px(pdH / z)); set(pd, 'overflow-y', 'auto'); }
    this.deskMore(st); this.deskMore(pd);
    this.deskKey = [innerWidth, H, z, hudR.left, $('#step-text').textContent, $('#step-hint').textContent, $('#ex-title').textContent,
      tl.className, pd.className, this.deskPref || ''].join('|');
  }
  // panneau qui défile : une ombre en bas indique la suite tant que la fin n'est pas visible
  deskMore(e) {
    if (!e.deskMoreOn) { e.deskMoreOn = true; e.addEventListener('scroll', () => this.deskMore(e), { passive: true }); }
    const more = e.scrollHeight > e.clientHeight + e.scrollTop + 2;
    if ((e.dataset.more === '1') !== more) { if (more) e.dataset.more = '1'; else delete e.dataset.more; }
  }
  updateHud() {
    const s = this.sim, now = performance.now();
    if (now - (this.lastHud || 0) < 80) return;
    this.lastHud = now;
    this.layoutDesk();
    // pas de chronomètre pendant la conduite (demande 244) : le temps reste au bilan
    $('#st-power').classList.toggle('on', s.powered && !s.estop);
    $('#st-estop').classList.toggle('bad', s.estop);
    const v2 = !!s.cmd.fast && !s.assist;
    $('#st-speed').classList.toggle('on', v2);
    $('#g-weight').textContent = `${s.weight.toLocaleString('fr-CA')} kg`;
    $('#cd-hook').textContent = `${fr(s.hookPos.y, 2)} m`;
    const ld = s.load;
    $('#cd-clear').textContent = ld && ld.lifted ? `${fr(Math.max(0, ld.g.position.y - this.world.supportY(ld.x, ld.z, 0.3)), 2)} m` : '—';
    const deg = s.swingDeg;
    $('#cd-swing').textContent = `${fr(deg)}°`;
    $('#cd-swing').classList.toggle('bad', deg > 6);
    const ang = clamp(Math.atan2(Math.sin(s.thx), 1) * 180 / Math.PI * 5, -60, 60);
    $('#cd-needle').setAttribute('transform', `rotate(${-ang} 60 2)`);
    const mv = [];
    if (Math.abs(s.vx) > 0.02) mv.push(s.vx > 0 ? 'N' : 'S');
    if (Math.abs(s.vz) > 0.02) mv.push(s.vz > 0 ? 'E' : 'O');
    if (Math.abs(s.vy) > 0.005) mv.push(s.vy > 0 ? '▲' : '▼');
    // la vitesse (1 ou 2) est dans État du pont : ici, seulement le sens du mouvement
    $('#cd-move').textContent = mv.length ? mv.join(' ') : '—';
    const rig = $('#pendant .pd-rig');
    rig.textContent = s.load ? 'Retirer les élingues' : 'Élinguer';
    const target = s.load ? null : s.canAttach();
    const rigReady = !!(s.load ? s.canDetach() : target);
    rig.classList.toggle('ready', rigReady);
    // la charge qu'on vient de déposer : pas d'invitation à l'élinguer tant que le crochet n'est pas remonté de 0,5 m
    const jd = this.justDetached;
    if (jd && (s.load || s.hookY > jd.y + 0.5 || target !== jd.load)) this.justDetached = null;
    // crochet en place : le pontier doit le savoir tout de suite
    if (!s.load && rigReady && !this.justDetached && !this.rigTold && now - (this.rigToldT || 0) > 8000) { this.rigTold = true; this.rigToldT = now; this.toast('✔ Le crochet est en place : appuyez sur Élinguer.', 'good', '', 'rig'); this.sfx.ding(); }
    if (s.load || !rigReady) this.rigTold = false;
    const w = $('#warn');
    const busy = $('#toasts').children.length > 0;
    if (this.safety.warn && !busy) { if (w.dataset.t !== this.safety.warn) { w.dataset.t = this.safety.warn; w.textContent = '⚠ ' + this.safety.warn; } w.classList.remove('hidden'); } else w.classList.add('hidden');
    this.drawMap();
  }

  drawMap() {
    const cv = $('#minimap'), g = cv.getContext('2d'), W = cv.width, H = cv.height;
    const k = Math.min(W / (2 * SPAN + 3), H / (2 * RUNWAY + 4));
    // nord (+x) en haut, est (+z) à droite : même orientation que la vue du pontier (au sud, face au nord)
    const P = (x, z) => [W / 2 + z * k, H / 2 - x * k];
    const rect = (x1, z1, x2, z2) => { const [a, b] = P(x1, z1), [c, d] = P(x2, z2); return [Math.min(a, c), Math.min(b, d), Math.abs(c - a), Math.abs(d - b)]; };
    g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(20,28,36,.6)'; g.fillRect(0, 0, W, H);
    // travée et rails
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2;
    for (const sz of [-1, 1]) { const [a, b] = P(-RUNWAY, sz * SPAN), [c2, d2] = P(RUNWAY, sz * SPAN); g.beginPath(); g.moveTo(a, b); g.lineTo(c2, d2); g.stroke(); }
    g.fillStyle = '#6b7884';
    for (const o of this.world.obstacles) g.fillRect(...rect(o.minX, o.minZ, o.maxX, o.maxZ));
    // zones interdites (rouge) et allées piétonnes (vert)
    for (const f of this.world.forbids || []) { g.fillStyle = f.kind === 'allée' ? 'rgba(127,191,138,.55)' : 'rgba(198,40,40,.6)'; g.fillRect(...rect(f.x - f.w / 2, f.z - f.d / 2, f.x + f.w / 2, f.z + f.d / 2)); }
    g.strokeStyle = '#2ecc71'; g.lineWidth = 2;
    for (const zn of this.world.zones) g.strokeRect(...rect(zn.x - zn.w / 2, zn.z - zn.d / 2, zn.x + zn.w / 2, zn.z + zn.d / 2));
    for (const l of this.world.loads) { g.fillStyle = l === this.sim.load ? '#f5b800' : '#c9a16a'; g.fillRect(...rect(l.x - l.size[0] / 2, l.z - l.size[2] / 2, l.x + l.size[0] / 2, l.z + l.size[2] / 2)); }
    for (const w of this.world.workers) { const [x, y] = P(w.x, w.z); g.fillStyle = '#ff7a00'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }
    // pont (poutre) et crochet
    const [bx1, by] = P(this.sim.x, -SPAN), [bx2] = P(this.sim.x, SPAN);
    g.strokeStyle = '#f5b800'; g.lineWidth = 4; g.beginPath(); g.moveTo(bx1, by); g.lineTo(bx2, by); g.stroke();
    const h = this.crane.hookPos, [hx, hy] = P(h.x, h.z);
    g.fillStyle = '#2a7bff'; g.beginPath(); g.arc(hx, hy, 6, 0, 7); g.fill();
    // prochaine destination
    const st = this.ex && this.ex.steps[this.stepIdx];
    const tg = st && st.target ? st.target.call(this.ex, this) : null;
    if (tg) {
      const [tx, ty] = P(tg.x, tg.z);
      g.strokeStyle = '#00e5ff'; g.setLineDash([6, 5]); g.lineWidth = 2; g.beginPath(); g.moveTo(hx, hy); g.lineTo(tx, ty); g.stroke(); g.setLineDash([]);
      // cible qui pulse, comme au chariot et au camion-grue : le prochain objectif ressort sur le plan
      const pulse = 0.5 + 0.5 * Math.sin(performance.now() / 220);
      g.fillStyle = 'rgba(0,229,255,.25)'; g.beginPath(); g.arc(tx, ty, 9, 0, 7); g.fill(); g.stroke();
      g.lineWidth = 2.5; g.beginPath(); g.arc(tx, ty, 11 + 6 * pulse, 0, 7); g.stroke(); g.lineWidth = 2;
      // nouvelle destination (demande 281) : 3 s d'un second anneau plus ample (période 0,75 s), puis la pulsation
      // normale ; animations réduites : un second anneau fixe
      const boost = this.destCue ? Math.max(0, (this.destCue - performance.now()) / 3000) : 0;
      if (boost > 0) {
        const still = this.motionStill(), wave = still ? 1 : (performance.now() % 750) / 750;
        g.globalAlpha = still ? 0.9 : Math.min(1, boost * 2) * (1 - wave * 0.8);
        g.lineWidth = 4; g.beginPath(); g.arc(tx, ty, still ? 26 : 12 + 30 * wave, 0, 7); g.stroke();
        g.globalAlpha = 1; g.lineWidth = 2;
      }
      // destination suivante : chemin plus pâle
      const tg2 = this.nextTarget(1);
      if (tg2) {
        const [ux, uy] = P(tg2.x, tg2.z);
        g.strokeStyle = 'rgba(0,229,255,.45)'; g.setLineDash([4, 6]); g.beginPath(); g.moveTo(tx, ty); g.lineTo(ux, uy); g.stroke(); g.setLineDash([]);
        g.beginPath(); g.arc(ux, uy, 6, 0, 7); g.stroke();
      }
    }
    g.fillStyle = 'rgba(255,255,255,.75)'; g.font = '700 30px Barlow Condensed, sans-serif';
    g.textAlign = 'center';
    g.fillText('N', W / 2, 28); g.fillText('S', W / 2, H - 6); g.fillText('E', W - 14, H / 2 + 10); g.fillText('O', 16, H / 2 + 10);
    g.textAlign = 'start';
  }

  // destination de l'étape courante + k (au plan et au sol) ; null si l'étape n'en a pas
  nextTarget(k = 0) {
    const st = this.ex && this.ex.steps[this.stepIdx + k];
    try { const t = st && st.target ? st.target.call(this.ex, this) : null; return t && Number.isFinite(t.x) ? t : null; } catch (e) { return null; }
  }
  // cibles au sol : les 2 prochaines destinations (anneau cyan, puis anneau pâle)
  updateGoalRings() {
    if (!this.goalRings) {
      this.goalRings = [0.85, 0.4].map((op) => {
        const m = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.7, 40), new THREE.MeshBasicMaterial({ color: 0x00b8d4, transparent: true, opacity: op, depthWrite: false }));
        m.rotation.x = -Math.PI / 2; m.renderOrder = 2; this.scene.add(m); return m;
      });
    }
    const on = this.mode === 'play' || this.mode === 'pause';
    this.goalRings.forEach((m, k) => {
      const t = on ? this.nextTarget(k) : null;
      m.visible = !!t;
      if (t) { m.position.set(t.x, 0.035, t.z); const pulse = k ? 1 : 1 + 0.08 * Math.sin(performance.now() / 260); m.scale.set(pulse, pulse, 1); }
    });
    this.updateDestArrows(on ? this.nextTarget(0) : null);
  }
  // Prochaine destination (demande 273, comme le chariot) : une flèche au-dessus de la destination, qui monte et
  // descend, et 3 chevrons au sol, près de la charge (ou du crochet), tournés vers elle (masqués tout près du but)
  updateDestArrows(t) {
    if (!this.destArrow) {
      const mat = new THREE.MeshBasicMaterial({ color: 0x00b8d4, transparent: true, opacity: 0.9, depthWrite: false });
      const g = this.destArrow = new THREE.Group();
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.55, 20), mat); cone.rotation.x = Math.PI; cone.position.y = 0.28;
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.6, 12), mat); shaft.position.y = 0.85;
      g.add(cone, shaft); g.renderOrder = 3; this.scene.add(g);
      const shape = new THREE.Shape();   // chevron : pointe vers +z
      shape.moveTo(0, 0.55); shape.lineTo(0.5, -0.05); shape.lineTo(0.25, -0.05); shape.lineTo(0, 0.25);
      shape.lineTo(-0.25, -0.05); shape.lineTo(-0.5, -0.05); shape.closePath();
      const geo = new THREE.ShapeGeometry(shape); geo.rotateX(-Math.PI / 2); geo.scale(1, 1, -1);
      const cg = this.floorChev = new THREE.Group();
      for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xf5b800, transparent: true, depthWrite: false, side: THREE.DoubleSide })); m.position.z = i * 0.55; cg.add(m); }
      cg.renderOrder = 2; this.scene.add(cg);
    }
    const g = this.destArrow, cg = this.floorChev, now = performance.now() / 1000;
    g.visible = !!t; cg.visible = false;
    if (!t) return;
    const hk = this.crane.hookPos;
    if (Math.hypot(hk.x - t.x, hk.z - t.z) < 1.2) g.visible = false;   // crochet arrivé : l'anneau au sol suffit
    const top = (t.h || (t.g ? t.g.position.y + (t.size ? t.size[1] : 1) : 0)) + 1.6;
    g.position.set(t.x, top + 0.15 * Math.sin(now * 3), t.z);
    const ld = this.sim.load, c = ld ? ld : this.crane.hookPos, r = ld ? (ld.radius || 1) + 0.9 : 1.2;
    const dx = t.x - c.x, dz = t.z - c.z, d = Math.hypot(dx, dz);
    if (d < r + 1.6) return;
    const a = Math.atan2(dx, dz);
    cg.visible = true;
    cg.position.set(c.x + Math.sin(a) * r, 0.04, c.z + Math.cos(a) * r);
    cg.rotation.y = a;
    cg.children.forEach((m, i) => { const ph = (now * 2.2 - i * 0.33) % 1; m.material.opacity = 0.9 * (0.25 + 0.75 * Math.max(0, Math.sin(ph * Math.PI))); });
  }

  finish(done, manual = false) {
    const ex = this.ex, S = this.safety;
    const demo = !!this.auto;
    if (demo) this.stopAuto();   // phrase de fin : dernière phase du pilote
    this.mode = 'report';
    this.input.enabled = false;
    const failed = S.failed;
    const score = failed ? 0 : S.score;
    const t = Math.floor(this.elapsed);
    const groups = {};
    for (const f of S.faults) groups[f.id] = (groups[f.id] || 0) + 1;
    // fautes graves d'abord, puis écarts, puis conseils (pas de points affichés : demande 271)
    const order = (id) => (RULES[id].critical ? 0 : RULES[id].advice ? 2 : 1);
    const rows = Object.entries(groups).sort((a, b) => order(a[0]) - order(b[0])).map(([id, n]) => {
      const r = RULES[id];
      return `<tr${r.advice ? ' class="advice"' : ''}><td><b>${esc(r.label)}</b>${n > 1 ? ` <span class="tag">× ${n}</span>` : ''}<div class="rep-why">${esc(r.why)}</div>${r.th ? `<button class="sec-link" data-act="review-th" data-th="${esc(r.th)}">Revoir la fiche « ${esc(THEORY.find((s) => s.t === r.th).w)} » ▸</button>` : ''}</td><td>${r.critical ? '<b class="bad">Règle d\'arrêt</b>' : r.advice ? 'Conseil' : 'Écart'}</td></tr>`;
    }).join('');
    // meilleur résultat (défi terminé, mode Individuel seulement : en classe, rien n'est compté, demande 276)
    // et proposition de passer au niveau Normal
    const prevBest = this.best[ex.id], solo = !!this.settings.student;
    if (solo && !demo && !ex.free && done && !failed && (prevBest === undefined || score > prevBest)) { this.best[ex.id] = score; store.set('best', this.best); this.buildExerciseCards(); }
    const ini = this.settings.drive === 'initiation';
    if (demo) { /* démonstration : rien n'est compté */ } else if (ini && !failed && (done || ex.free)) this.settings.cleanRuns = (this.settings.cleanRuns || 0) + 1;
    else if (failed) this.settings.cleanRuns = 0;
    store.set('settings', this.settings);
    const offer = ini && this.settings.cleanRuns >= 2 && !failed;
    $('#report-body').innerHTML = `<h2>${demo ? 'Démonstration' : 'Bilan'} · ${esc(ex.title)}</h2>${demo ? '<p class="meta">Le pilote automatique a suivi les règles notées, et son bilan s\'affiche ci-dessous. Faites maintenant l\'exercice vous-même.</p>' : ''}
      <p class="quiz-verdict ${failed ? 'bad' : ''}">${failed ? `✖ Exercice arrêté. Règle d'arrêt : ${esc(RULES[failed].label.toLowerCase())}.` : !done && !ex.free ? 'Exercice interrompu. Vous pouvez le recommencer.' : ex.free ? 'Conduite terminée.' : 'Défi terminé.'}${solo && !demo && !ex.free && done && !failed ? ` <span class="rep-stars" aria-label="${starsFor(score)} étoile${starsFor(score) > 1 ? 's' : ''} sur 3">${starRow(starsFor(score))}</span>` : ''}</p>
      <p class="meta">Durée : ${Math.floor(t / 60)} min ${t % 60} s${ex.free ? '' : ` · Étapes : ${Math.min(this.stepIdx, ex.steps.length)} / ${ex.steps.length}`}${ex.maxSwing !== undefined ? ` · Balancement maximal : ${fr(ex.maxSwing)}°` : ''} · Niveau ${ini ? 'Initiation' : 'Normal'}</p>
      ${offer ? '<div class="drive-offer"><b>Félicitations : vous avez respecté les règles d\'arrêt dans 2 exercices.</b> Vous pouvez passer au niveau Normal : le pont a ses 2 vitesses et la charge balance comme sur un vrai pont. <button class="primary" data-act="drive-normal">Passer au niveau Normal</button></div>' : ''}
      ${rows ? `<h4 class="rep-improve">À améliorer</h4><table class="rules-table rules-2col">${rows}</table>${Object.keys(groups).some((id) => RULES[id].advice) ? '<p class="meta">Un conseil n\'est pas un écart. Chaque conseil s\'affiche une seule fois pendant l\'exercice.</p>' : ''}` : '<p class="good"><b>Félicitations : vos manœuvres respectent toutes les règles.</b></p>'}`;
    this.showScreen('#report');
    this.sfx.setMotor(0);
  }

  // ------------------------------------------------------------- événements du simulateur
  onSimEvent(type, d) {
    if (this.mode === 'play') this.safety.onEvent(type, d);
    // charge déposée hors de la zone verte : le dire tout de suite (sinon le participant attend sans savoir quoi faire)
    if (type === 'setdown' && this.mode === 'play' && this.ex && this.ex.zone && d.load === this.ex.load && !inZone(d.load, this.ex.zone, this.ex.zoneTol)) {
      this.toast('La charge est hors de la zone verte. Remontez-la un peu, centrez-la au-dessus de la zone, puis déposez-la.', 'warn');
    }
    if (type === 'setdown' && this.mode === 'play' && this.ex && this.ex.zone && d.load === this.ex.load && inZone(d.load, this.ex.zone, this.ex.zoneTol)) {
      const e = Math.hypot(d.load.x - this.ex.zone.x, d.load.z - this.ex.zone.z);
      this.toast(`✔ La charge est déposée à ${Math.round(e * 100)} cm du centre de la zone.`, 'good');
    }
    if (type === 'horn' && this.mode === 'demo') this.sfx.horn();
    if (type === 'impact') { this.sfx.thud(Math.min(1, (d.speed || 3) / 6)); this.shake = 0.6; }
    if (type === 'collide') {
      this.sfx.thud(0.4);
      // ce qu'il faut faire : après le message de la faute
      if (this.mode === 'play' && d.what !== 'personne') setTimeout(() => { if (this.mode === 'play') this.toast('La charge est bloquée. Arrêtez, reculez, puis montez la charge au-dessus de l\'obstacle.', 'warn'); }, 1600);
    }
    if (type === 'drop' || type === 'twoblock') this.sfx.snap();
    if (type === 'hit_person' && d.worker) {
      const v = d.v || { x: 0, z: 0 };
      const away = d.load ? { x: d.worker.x - d.load.x, z: d.worker.z - d.load.z } : { x: 1, z: 0 };
      d.worker.fall(Math.hypot(v.x, v.z) > 0.05 ? v : away);
    }
    if (type === 'overload' && this.mode === 'play') this.sfx.buzz();
    if (type === 'fdc') this.sfx.tone(600, 0.15, 'square', 0.12);
  }

  // Un seul message à la fois, court. Un message plus important remplace le message affiché ; un message moins
  // important est ignoré si le message affiché est récent. L'explication (why) n'apparaît que pour une faute grave,
  // sur grand écran ; le bilan garde toutes les explications.
  // ico : pictogramme du bouton à presser (src/cheatsheet.js), dessiné devant le texte (aucun nom de touche à l'écran)
  toast(text, lvl = 'info', why = '', ico = '') {
    const box = $('#toasts'), now = performance.now();
    const rank = { info: 0, good: 1, warn: 2, bad: 3 }[lvl] ?? 0;
    const cur = this.msg;
    if (cur && cur.el.isConnected) {
      if (cur.text === text && now - cur.t < 3000) return;
      if (rank < cur.rank && now - cur.t < 2500) return;
    }
    box.innerHTML = '';
    const el = document.createElement('div');
    el.className = `toast ${lvl}`;
    const phone = document.body.classList.contains('mobile') || innerHeight < 500;
    el.innerHTML = (ico ? picto(ico, 22) + ' ' : '') + esc(text) + (why && lvl === 'bad' && !phone ? `<small>${esc(why)}</small>` : '');
    box.appendChild(el);
    this.msg = { el, text, rank, t: now };
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 400); }, lvl === 'bad' ? 6000 : 3500);
  }

  // ------------------------------------------------------------- démonstrations
  // Page Prévention (comme le chariot) : cartes des situations en haut, description à gauche (tout ce que la
  // situation a montré reste écrit), film à droite, lecteur dessous, bouton « Lancer la situation ».
  // Écran étroit : liste de cartes ; la situation s'ouvre dans la même disposition (film en haut, texte dessous).
  demoPageOn() {
    const b = document.body.classList;
    return !b.contains('mobile') && !b.contains('phone-ui') && innerWidth > 1000 && innerWidth - this.navWidth() >= innerHeight * 1.1;
  }
  // la page (grand écran) ou la liste de cartes (écran étroit) selon la forme actuelle de l'écran
  demoPageCheck() {
    const on = this.demoPageOn();
    if (this.mode === 'demo' && this.demoArmed && !on) this.quitDemo();
    else if (this.mode === 'menu' && this.currentTab === 'demo' && on) { this.quietIntro = true; this.selectTab('demo'); this.quietIntro = false; }
  }
  // ouvre la page Prévention : la situation choisie (sinon la première pas encore vue), prête à lancer
  openDemoPage() {
    const seen = this.demosSeen || {};
    const d = this.demoPick || DEMOS.find((x) => !seen[x.id]) || DEMOS[0];
    this.demoPick = null;
    this.startDemo(d, true);
  }

  startDemo(d, wait = false) {
    this.ensure3D();
    this.narrator.stop();
    if (this.mode === 'explore') this.explorer.exit(null);
    this.clearDesk();   // conduite sur ordinateur : positions des colonnes retirées
    this.demo = d;
    this.mode = 'demo';
    this.showScreen(null);
    $('#menu').classList.add('hidden');
    $('#hud').classList.remove('hidden');
    document.body.classList.add('demo');
    ['#demo-cap', '#demo-side', '#demo-film'].forEach((s) => $(s).classList.remove('hidden'));
    $$('#demo-strip [data-demo]').forEach((b) => b.classList.toggle('on', +b.dataset.demo === DEMOS.indexOf(d)));
    // comme le chariot : la situation à risque, la reprise des moments clés (seulement si le film en a une :
    // demo.reprise, demande 213), puis la méthode sécuritaire
    this.demoRuns = [{ kind: 'bad', speed: 1 }];
    if (d.reprise) this.demoRuns.push({ kind: 'replay', speed: d.reprise.vitesse || 1 });
    this.demoRuns.push({ kind: 'good', speed: 1 });
    this.demoRetenir = false;
    this.buildTimeline();
    this.demoLayoutKey = null;
    this.demoPaused = true;   // situation prête, en pause : rien n'est dit avant son lancement (sinon la voix repart au début)
    this.layoutDemo();
    if (document.fonts) document.fonts.ready.then(() => { this.demoLayoutKey = null; if (this.mode === 'demo') this.layoutDemo(); });
    this.startRun(0);
    this.demoTick();   // la scène est en place dès l'affichage
    // situation prête, en pause à son début : « Lancer la situation », Espace ou Échap la démarre
    this.demoArmed = true;
    document.body.classList.add('demo-wait');
    $('#demo-go').classList.remove('hidden');
    this.placeDemoGo(); requestAnimationFrame(() => this.placeDemoGo());
    this.demoPaused = true;
    this.syncDemoPlay();
    this.sideSync();
    if (!wait) this.setDemoPaused(false);
  }
  demoWaitOff() {
    this.demoArmed = false;
    document.body.classList.remove('demo-wait');
    $('#demo-go').classList.add('hidden');
  }
  phaseOf(run) { return run.kind === 'good' ? this.demo.good : this.demo.bad; }
  // fenêtre jouée d'un passage, en secondes de scène : la reprise commence 0,4 s avant son premier moment clé
  runWin(run) {
    const w = run.kind === 'replay' && this.demo.reprise;
    return w ? { from: Math.max(0, w.de - 0.4), to: w.a, arrets: w.arrets || [] } : { from: 0, to: this.phaseOf(run).dur, arrets: [] };
  }
  startRun(r) {
    this.runIdx = r;
    const run = this.demoRuns[r], ph = this.phaseOf(run);
    this.world.clear();
    this.sim.reset({ x: 0, z: 0, hookY: 5 });
    this.safety.reset();
    this.safety.enabled = false;
    this.demoT = 0; this.acc = 0;
    if (this.pontier) this.pontier.reset();
    this.fired = ph.script.map(() => false);
    ph.setup.call(ph, this);
    // reprise : la scène avance sans image jusqu'au début de sa fenêtre
    const w = this.runWin(run);
    while (this.demoT < w.from - 1e-6) this.demoTick();
    this.arretIdx = 0; this.arretsSeen = []; this.demoHold = null;
    document.body.classList.remove('demo-hold');
    this.camSnap = true;
    this.capIdx = -1;
    this.demoRetenir = false;
    $$('#demo-tl .dtl-seg').forEach((b, k) => b.classList.toggle('on', k === r));
    // la voix annonce chaque partie : la mise en situation, la reprise des moments clés, puis la méthode sécuritaire
    if (!this.demoPaused && this.settings.narration) this.narrator.sayNext(DEMO_VOICE[run.kind](this.demo));
    this.sideSync();
  }
  // un pas fixe de démonstration (1/120 s ; un ralenti ferait moins de pas par seconde, la physique resterait la même)
  demoTick() {
    const run = this.demoRuns[this.runIdx], ph = this.phaseOf(run);
    this.demoT += DT;
    ph.script.forEach((e, i) => {
      if (this.fired[i]) return;
      if ((e.t !== undefined && this.demoT >= e.t) || (e.when && e.when.call(ph, this))) { this.fired[i] = true; e.do.call(ph, this); }
    });
    this.sim.step(DT);
    if (ph.tick) ph.tick.call(ph, this);
    this.world.update(DT);
  }
  // arrêt sur image de la reprise : le film est figé le temps de la phrase (avec la voix : fin de la phrase ;
  // sans voix : le temps de la lire, 3 s au moins). Une phrase en cours (annonce de la reprise) se termine d'abord.
  holdStep(dt) {
    const h = this.demoHold, voice = this.settings.narration && this.narrator.enabled !== false;
    if (!h.started) {
      if (voice && this.narrator.busy) return;
      h.started = true; h.t = 0; h.quiet = 0;
      this.arretsSeen.push(h.arret);
      if (voice) this.narrator.sayNext(h.arret.say);
      this.sideSync();
      return;
    }
    h.t += dt;
    if (voice && this.narrator.busy) { h.quiet = 0; return; }
    h.quiet += dt;
    // après la phrase : 1 s pour voir le gros plan, sinon 0,6 s (demande 283 : droit au fait)
    if (voice ? h.quiet < (h.arret.shot ? 1 : 0.6) : h.t < Math.max(2.5, h.arret.say.length / 15)) return;
    this.demoHold = null;
    document.body.classList.remove('demo-hold');
    this.sideSync();
  }
  updateDemo(dt) {
    this.input.read();
    this.layoutDemo();
    if (this.demoRetenir) { this.retenirStep(dt); return; }
    const run = this.demoRuns[this.runIdx], ph = this.phaseOf(run), w = this.runWin(run);
    if (!this.demoPaused && this.demoHold) this.holdStep(dt);
    else if (!this.demoPaused) {
      this.acc += dt * run.speed;
      const caps0 = run.kind !== 'replay' ? (ph.caps || []) : [];
      while (this.acc >= DT) {
        // voix (comme le chariot) : la légende suivante attend la fin de la phrase en cours ; le film reste figé
        const nc = caps0[this.capIdx + 1];
        if (nc && this.demoT >= nc[0] && this.voiceBusy()) { this.acc = 0; this.voiceWaitT = (this.voiceWaitT || 0) + dt; break; }
        this.voiceWaitT = 0;
        const a = w.arrets[this.arretIdx];
        if (a && this.demoT >= a.t) {   // arrêt sur image dû : le film se fige ici
          this.arretIdx++; this.acc = 0;
          this.demoHold = { arret: a, started: false };
          document.body.classList.add('demo-hold');
          this.holdStep(0);
          break;
        }
        this.demoTick(); this.acc -= DT;
      }
    }
    // légende de la scène : elle s'ajoute à la description (colonne de gauche) et la voix la lit
    const caps = ph.caps || [];
    let ci = -1; caps.forEach((c, i) => { if (this.demoT >= c[0]) ci = i; });
    if (ci !== this.capIdx) {
      this.capIdx = ci;
      this.sideSync();
      if (ci >= 0 && this.settings.narration && !this.demoPaused && run.kind !== 'replay') this.narrator.sayNext(caps[ci][1]);
    }
    this.syncTimeline();
    if (this.demoT >= w.to && !this.demoPaused && this.voiceBusy()) this.voiceWaitT = (this.voiceWaitT || 0) + dt;   // fin du passage : la phrase se termine
    else if (this.demoT >= w.to && !this.demoHold && this.arretIdx >= w.arrets.length) {
      this.voiceWaitT = 0;
      if (this.runIdx + 1 < this.demoRuns.length) this.startRun(this.runIdx + 1);
      else this.startRetenir();
    }
  }
  // Le narrateur parle encore (phrase en cours ou en attente) : la démonstration attend la fin de la phrase
  // (demande 282 ; garde-fou si l'audio échoue sans prévenir : narrator.busy)
  voiceBusy() { return !!(this.settings.narration && this.narrator.enabled !== false && this.narrator.busy); }
  // À retenir : les leçons s'ajoutent à la description, sur l'image de la méthode sécuritaire, puis l'écran de fin
  startRetenir() {
    // la conclusion revient sur la méthode sécuritaire : image de la fin de la partie sécuritaire
    const gi = this.demoRuns.findIndex((x) => x.kind === 'good'), gp = this.phaseOf(this.demoRuns[gi]);
    this.startRun(gi);
    while (this.demoT < gp.dur - 0.05) this.demoTick();
    this.camSnap = true;
    this.demoRetenir = true;
    this.sideSync();
    const t = 'À retenir. ' + this.demo.lesson.join(' ');
    if (this.settings.narration) this.narrator.sayNext(t);
    // l'écran de fin attend la fin de la phrase (demande 282) ; sans voix : le temps de la lire
    this.retenirT = 0; this.retenirMin = Math.max(3.5, t.length * 0.065);
  }
  // À retenir : l'écran de fin s'ouvre quand la voix a fini (jamais pendant une phrase), en pause : il attend
  retenirStep(dt) {
    if (this.demoPaused) return;
    if (this.voiceBusy()) return;
    this.retenirT += dt;
    const voice = this.settings.narration && this.narrator.enabled !== false;
    if (this.retenirT >= (voice ? 1 : this.retenirMin)) this.endDemo();
  }

  // Description de la situation : tout ce que la situation a montré reste écrit, par partie
  // (situation dangereuse, moments clés, méthode sécuritaire, à retenir) ; la ligne en cours est en évidence.
  sideSync() {
    const d = this.demo;
    if (!d || !$('#demo-side')) return;
    const runs = this.demoRuns || [{ kind: 'bad' }], r0 = this.runIdx || 0, kind = runs[r0].kind;
    const k = DEMOS.indexOf(d), at = (x) => runs.findIndex((u) => u.kind === x);
    // passages déjà commencés (À retenir : toutes les parties restent écrites)
    const done = (x) => at(x) >= 0 && (this.demoRetenir || at(x) <= r0), past = (x) => this.demoRetenir || (at(x) >= 0 && at(x) < r0);
    let badge = 'Situation dangereuse', cls = 'bad';
    if (this.demoRetenir) { badge = 'À retenir'; cls = 'good'; } else if (kind === 'good') { badge = 'Méthode sécuritaire'; cls = 'good'; } else if (kind === 'replay') { badge = 'Les moments clés'; cls = 'key'; }
    $('#ds-num').textContent = `Situation ${k + 1} sur ${DEMOS.length}`;
    const b = $('#ds-badge');
    if (b.textContent !== badge) { b.textContent = badge; b.className = 'ds-tag ' + cls; }
    $('#ds-title').textContent = d.title;
    if ($('#ds-risk')) $('#ds-risk').innerHTML = d.risk ? `<b>Risque :</b> ${esc(d.risk)}` : '';
    if ($('#ds-src')) $('#ds-src').textContent = d.source || '';   // cas réel : rapport d'enquête de la CNESST
    const upto = (ph, cond) => (cond === Infinity ? ph.caps : ph.caps.filter((c, i) => i <= cond)).map((c) => ({ t: c[1] }));
    const cur = this.capIdx ?? -1;
    const parts = [];
    if (this.demoArmed) parts.push({ cls: 'key', h: 'Mise en situation', items: d.focus ? [{ t: d.focus }] : [{ t: d.predict }] });
    else {
      parts.push({ cls: 'bad', h: 'Situation dangereuse', items: [{ t: d.predict }, ...upto(d.bad, past('bad') ? Infinity : cur)] });
      if (done('replay')) {
        const seen = past('replay') ? (d.reprise.arrets || []) : (this.arretsSeen || []);
        parts.push({ cls: 'key', h: 'Les moments clés', items: seen.length ? seen.map((x) => ({ t: x.say })) : [{ t: d.focus }] });   // avant le premier arrêt : ce qu'il faut observer
      }
      if (done('good')) parts.push({ cls: 'good', h: 'Méthode sécuritaire', items: upto(d.good, past('good') ? Infinity : cur) });
      if (this.demoRetenir) parts.push({ cls: 'ret', h: 'À retenir', items: d.lesson.map((t) => ({ t })) });
    }
    const active = this.demoArmed ? 'key' : this.demoRetenir ? 'ret' : kind === 'good' ? 'good' : kind === 'replay' ? 'key' : 'bad';
    const html = parts.filter((p) => p.items.length).map((p) => `<section class="dl-part ${p.cls}${p.cls === active ? ' act' : ''}"><h4>${esc(p.h)}</h4><ul>${p.items.map((it, i) => `<li class="${p.cls === active && i === p.items.length - 1 ? 'on' : ''}">${esc(it.t)}</li>`).join('')}</ul></section>`).join('');
    const ap = parts.find((p) => p.cls === active && p.items.length);
    const lt = ap ? ap.items[ap.items.length - 1].t : d.summary || '';
    const line = $('#ds-line');
    if (line && line.textContent !== lt) line.textContent = lt;
    const log = $('#ds-log');
    if (log && log.dataset.h !== html) {
      log.innerHTML = html; log.dataset.h = html;
      const on = log.querySelector('li.on');
      if (on) on.scrollIntoView({ block: 'nearest' });
    }
  }

  // Mise en page (comme le chariot) : description à gauche, film à droite, lecteur sous le film ;
  // grand écran : cartes des situations en haut ; écran en hauteur : film en haut, lecteur, puis texte.
  layoutDemo() {
    const side = $('#demo-side'), film = $('#demo-film'), cap = $('#demo-cap');
    if (!side || !film || !cap) return;
    const W = innerWidth, H = innerHeight;
    const phone = document.body.classList.contains('phone-ui');
    const top = phone ? Math.round($('#side-nav').getBoundingClientRect().bottom) : 0;
    const nav = this.navWidth();
    const st0 = $('#demo-strip');
    const key = `${W}x${H}x${nav}x${top}x${this.uiScale || 1}x${cap.offsetHeight}x${this.demoPageOn()}x${st0 ? st0.offsetHeight : 0}`;
    if (key === this.demoLayoutKey) return;
    this.demoLayoutKey = key;
    const hr = $('#hud').getBoundingClientRect(), ox = hr.left, oy = hr.top;
    const put = (e, l, t, w, h) => Object.assign(e.style, { left: `${l - ox}px`, top: `${t - oy}px`, width: `${w}px`, height: h == null ? '' : `${h}px` });
    const g = W < 1000 ? 8 : 16, x0 = Math.max(nav, Math.round(hr.left)) + g, avail = W - x0 - g;
    const portrait = (W <= 800 && H > W) || avail < (H - top) * 0.95;
    document.body.classList.toggle('demo-portrait', portrait);
    const wrapCap = (w) => document.body.classList.toggle('demo-wrapcap', w < 1000);
    const strip = $('#demo-strip');
    if (portrait) {
      strip.classList.add('hidden');
      document.body.classList.remove('demo-wide');
      wrapCap(avail);
      const fw = avail, fh = Math.round(Math.min(fw * 0.9, (H - top) * 0.5));
      put(film, x0, top + g, fw, fh);
      put(cap, x0, top + g + fh + g, fw, null);
      const ct = top + g + fh + g + cap.offsetHeight + g;
      put(side, x0, ct, fw, Math.max(80, H - ct - g));
      this.placeDemoGo();
      return;
    }
    const wide = !phone && this.demoPageOn();
    strip.classList.toggle('hidden', !wide);
    document.body.classList.toggle('demo-wide', wide);
    let x = x0, aw = avail, y0 = top + g, bottom = H - g, gap = g;
    if (wide) {
      const k = this.uiScale || 1, mx = Math.round(48 * k), mt = Math.round(22 * k), mb = Math.round(18 * k);
      x = nav + mx; aw = W - x - mx; bottom = H - mb; gap = 12;
      const n = Math.max(DEMOS.length, 6) + 1, cw = (aw / k - (n - 1) * 8) / n;   // 6 colonnes au moins (app/style.css) : cartes petites
      const ph = Math.round(clamp(Math.min(cw / 2.2, H * 0.1 / k), 34, 100));
      strip.style.setProperty('--ds-ph', `${Math.round(ph * k)}px`);
      Object.assign(strip.style, { left: `${x - ox}px`, top: `${mt - oy}px`, width: `${aw}px` });
      y0 = mt + Math.round(strip.getBoundingClientRect().height) + gap;
    }
    // films en 1/3 – 2/3 (choix du propriétaire, 20 déc. 2026, les quatre formations) : à l'horizontale, le texte et
    // le lecteur dans le tiers de gauche (le lecteur en bas de la colonne), le film dans les deux tiers de droite, sur
    // toute la hauteur et sans rien par-dessus
    const sideW = Math.round(clamp(aw * (W < 1000 ? 0.36 : 0.33), 230, 760));
    const fl = x + sideW + gap, fw = x + aw - fl;
    wrapCap(0);   // colonne étroite : la barre du temps sur sa ligne, les boutons dessous
    put(cap, x, 0, sideW, null);
    const ch = cap.offsetHeight;
    const fh = bottom - y0;
    put(film, fl, y0, fw, fh);
    put(side, x, y0, sideW, Math.max(80, fh - ch - gap));
    cap.style.top = `${y0 + fh - ch - oy}px`;
    this.placeDemoGo();
  }
  // bouton « Lancer la situation » : au centre du film
  placeDemoGo() {
    const go = $('#demo-go'), f = $('#demo-film');
    if (!go || !f) return;
    // cadre du film (variables CSS du chariot) : #demo-go-wrap le couvre et centre le bouton
    const b = f.getBoundingClientRect(), hr = $('#hud').getBoundingClientRect(), st = document.body.style;
    st.setProperty('--film-l', `${Math.round(b.left - hr.left)}px`); st.setProperty('--film-t', `${Math.round(b.top - hr.top)}px`);
    st.setProperty('--film-w', `${Math.round(b.width)}px`); st.setProperty('--film-h', `${Math.round(b.height)}px`);
  }
  // rectangle du film à l'écran (la caméra prend ses proportions)
  demoFrame() {
    const f = $('#demo-film');
    if (!f || f.classList.contains('hidden')) return null;
    const b = f.getBoundingClientRect();
    if (b.width < 20 || b.height < 20) return null;
    this.camera.aspect = b.width / b.height;
    this.camera.updateProjectionMatrix();
    return b;
  }
  // film dessiné seulement dans son cadre ; le reste de l'écran est effacé (gris bleuté SAE)
  renderDemoFrame(b) {
    const r = this.renderer, H = innerHeight;
    r.setScissorTest(false);
    r.setViewport(0, 0, innerWidth, H);
    r.setClearColor(document.body.classList.contains('theme-nuit') ? 0x12161c : 0xe9eef2, 1);
    r.clear();
    const x = Math.round(b.left), y = Math.round(H - b.bottom), w = Math.round(b.width), h = Math.round(b.height);
    r.setViewport(x, y, w, h); r.setScissor(x, y, w, h); r.setScissorTest(true);
    // films en 1/3 – 2/3 : le cadre est plus étroit que 16:9 ; le champ vertical s'élargit pour garder le champ
    // horizontal d'un écran 16:9 (plafonné à 75°), sinon l'action et l'élément nommé sortent des côtés
    const cam = this.camera, f0 = cam.fov, k = (16 / 9) / cam.aspect;
    const fw = k > 1 ? Math.max(f0, Math.min(75, THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(f0) / 2) * k)))) : f0;
    if (fw !== f0) { cam.fov = fw; cam.updateProjectionMatrix(); }
    r.render(this.scene, cam);
    if (fw !== f0) { cam.fov = f0; cam.updateProjectionMatrix(); }
    r.setScissorTest(false);
    r.setViewport(0, 0, innerWidth, H);
  }

  setDemoPaused(p) {
    if (!p && this.demoArmed) {
      // premier lancement depuis la page : la voix de la page s'arrête, la situation commence
      this.demoWaitOff();
      this.narrator.stop();
      this.demoPaused = false;
      this.startRun(0);   // la voix annonce la situation et sa mise en situation
      this.syncDemoPlay();
      return;
    }
    this.demoPaused = p;
    this.syncDemoPlay();
    if (p) this.narrator.pause(); else if (this.narrator.paused) this.narrator.resume();
  }
  syncDemoPlay() {
    const b = $('#demo-tl .dtl-play');
    if (b) { b.classList.toggle('paused', !!this.demoPaused); b.title = this.demoPaused ? 'Lecture (Échap)' : 'Pause (Échap)'; }
    const tl = $('#demo-tl'); if (tl) tl.classList.toggle('paused', !!this.demoPaused);
  }
  // durée et position dans le lecteur : la fenêtre jouée de chaque passage (arrêts sur image non comptés)
  demoDur(r) { const run = this.demoRuns[r], w = this.runWin(run); return (w.to - w.from) / run.speed; }
  demoPos() {
    let p = 0; for (let r = 0; r < this.runIdx; r++) p += this.demoDur(r);
    const run = this.demoRuns[this.runIdx], w = this.runWin(run);
    return p + Math.min(this.demoDur(this.runIdx), Math.max(0, this.demoT - w.from) / run.speed);
  }
  seekGlobal(pos) {
    if (this.demoArmed) this.demoWaitOff();
    let r = 0;
    pos = Math.max(0, pos);
    while (r < this.demoRuns.length - 1 && pos > this.demoDur(r)) { pos -= this.demoDur(r); r++; }
    this.startRun(r);
    const w = this.runWin(this.demoRuns[r]);
    const target = Math.min(w.to - 0.05, w.from + pos * this.demoRuns[r].speed);
    while (this.demoT < target) this.demoTick();
    // arrêts sur image d'avant cet instant : passés ; ceux d'après se refont quand le film les atteint
    while (w.arrets[this.arretIdx] && w.arrets[this.arretIdx].t < target - 0.02) this.arretsSeen.push(w.arrets[this.arretIdx++]);
    this.camSnap = true;
    this.narrator.stop();
    this.sideSync();
  }
  buildTimeline() {
    const el = $('#demo-tl'), k = DEMOS.indexOf(this.demo), n = DEMOS.length;
    const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="currentColor"/></svg>`;
    const label = { bad: 'Situation dangereuse', replay: 'Les moments clés', good: 'Méthode sécuritaire' };
    // moments clés : les arrêts sur image de la reprise (points rouges)
    const ticks = (run) => { const w = this.runWin(run); return w.arrets.map((a) => `<b class="dtl-stop" style="left:clamp(5px, ${(100 * Math.min(1, (a.t - w.from) / (w.to - w.from))).toFixed(1)}%, calc(100% - 5px))"></b>`).join(''); };
    el.innerHTML = `<div class="dtl-trans" role="group" aria-label="Lecture">
        <button class="dtl-btn" data-tl="prev" title="Début de la situation" aria-label="Début de la situation">${svg('M6 5h2v14H6zM20 5v14L9 12z')}</button>
        <button class="dtl-btn" data-tl="back" title="Reculer de 5 s" aria-label="Reculer de 5 secondes">${svg('M11 6v12L3 12zM21 6v12l-8-6z')}</button>
        <button class="dtl-btn dtl-play" data-tl="play" title="Lecture ou pause (Échap)" aria-label="Lecture ou pause"><svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg><svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z" fill="currentColor"/></svg></button>
        <button class="dtl-btn" data-tl="fwd" title="Avancer de 5 s" aria-label="Avancer de 5 secondes">${svg('M13 6v12l8-6zM3 6v12l8-6z')}</button>
        <button class="dtl-btn" data-tl="next" title="${k + 1 < n ? 'Situation suivante' : 'Terminer'}" aria-label="Situation suivante">${svg('M16 5h2v14h-2zM4 5v14l11-7z')}</button>
      </div>
      <div class="dtl-track"><div class="dtl-segs">${this.demoRuns.map((run, r) => `<button class="dtl-seg ${run.kind}" data-run="${r}" style="flex:${this.demoDur(r).toFixed(2)}" title="${r + 1}. ${label[run.kind]}"><i>${ticks(run)}</i><span>${label[run.kind]}</span></button>`).join('')}</div>
        <input type="range" id="dtl-range" min="0" max="100" step="0.05" value="0" aria-label="Position dans la situation"></div>
      <span id="dtl-time" class="dtl-time">0:00</span><span class="dtl-dn" title="${esc(this.demo.title)}">Situation ${k + 1} / ${n}</span>`;
    const at = (sel, f) => el.querySelector(sel).addEventListener('click', f);
    at('[data-tl="prev"]', () => { this.seekGlobal(0); this.setDemoPaused(false); });
    at('[data-tl="back"]', () => this.seekGlobal(this.demoPos() - 5));
    at('[data-tl="fwd"]', () => this.seekGlobal(this.demoPos() + 5));
    at('[data-tl="play"]', () => this.setDemoPaused(!this.demoPaused));
    at('[data-tl="next"]', () => { this.narrator.stop(); if (k + 1 < n) this.startDemo(DEMOS[k + 1]); else this.endDemo(); });
    el.querySelectorAll('[data-run]').forEach((b) => b.addEventListener('click', () => { if (this.demoArmed) this.demoWaitOff(); this.narrator.stop(); this.startRun(+b.dataset.run); this.setDemoPaused(false); }));
    const rg = $('#dtl-range');
    rg.addEventListener('input', () => { const tot = this.demoRuns.reduce((s, _, r) => s + this.demoDur(r), 0); this.seekGlobal(rg.value / 100 * tot); });
  }
  syncTimeline() {
    const tot = this.demoRuns.reduce((s, _, r) => s + this.demoDur(r), 0), p = this.demoPos();
    const rg = $('#dtl-range');
    if (rg && document.activeElement !== rg) rg.value = (p / tot) * 100;
    const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
    const tt = `${mmss(p)} / ${mmss(tot)}`;
    const te = $('#dtl-time');
    if (te.textContent !== tt) te.textContent = tt;
  }
  // sortie de la situation : panneaux masqués, caméra rendue à tout l'écran
  demoHide() {
    this.retenirT = 0;
    ['#demo-side', '#demo-film', '#demo-cap', '#demo-strip', '#demo-go'].forEach((s) => $(s).classList.add('hidden'));
    document.body.classList.remove('demo-portrait', 'demo-wrapcap', 'demo-wait', 'demo-wide', 'demo-logopen', 'demo-hold');
    this.demoArmed = false; this.demoRetenir = false; this.demoHold = null;
    if (this.camera) { this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix(); }
  }
  endDemo() {
    const d = this.demo, di = DEMOS.indexOf(d), next = DEMOS[di + 1];
    this.demosSeen[d.id] = true; store.set('demosSeen', this.demosSeen);
    this.todoClear('demo:' + d.id);
    $$(`#demo-list [data-demo="${di}"]`).forEach((c) => c.classList.add('seen'));
    $$(`#demo-strip [data-demo="${di}"]`).forEach((c) => c.classList.add('read'));
    this.narrator.stop();
    this.demoHide();
    this.mode = 'demo-end';
    $('#hud').classList.add('hidden');
    this.sfx.setMotor(0);
    $('#demo-end-body').innerHTML = `<p class="de-num">Situation ${di + 1} sur ${DEMOS.length}</p><h2>${esc(d.title)}</h2>${d.source ? `<p class="de-src">${esc(d.source)}</p>` : ''}${next ? `<p class="de-next">Prochaine : ${di + 2}. ${esc(next.title)}</p>` : '<p class="de-next">Cette situation est la dernière.</p>'}<h4>À retenir</h4><ul>${d.lesson.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>`;
    $('#demo-next-btn').textContent = next ? 'Situation suivante ▶' : 'Quiz de prévention ▶';
    $('#demo-next-btn').dataset.act = next ? 'demo-next' : 'quiz-demos';
    $('#demo-next-btn').dataset.from = 'demo';
    this.showScreen('#demo-end');
    this.syncSteps();
  }
  // retour à la page Prévention (la même situation, prête à relancer, sur grand écran) ; silent : sans y retourner
  quitDemo(silent = false) {
    this.narrator.stop();
    if (!silent) this.demoPick = this.demo;
    this.demoHide();
    document.body.classList.remove('demo');
    this.world.clear(); this.sim.reset();
    this.mode = 'menu';
    this.sfx.setMotor(0);
    $('#hud').classList.add('hidden');
    if (!silent) { this.showScreen('#menu'); this.quietIntro = true; this.selectTab('demo'); this.quietIntro = false; }
  }
}

// Étoiles des défis (barème du chariot, mode Individuel) : 95 et plus = 3, 75 et plus = 2, terminé = 1
function starsFor(score) { return score >= 95 ? 3 : score >= 75 ? 2 : 1; }
function starRow(k) { return [0, 1, 2].map((i) => `<i class="${i < k ? 'on' : 'off'}">★</i>`).join(''); }

addEventListener('DOMContentLoaded', () => {
  try {
    window.app = new App();
    startTypo();
  } catch (e) {
    console.error(e);
    document.getElementById('loading').textContent = 'Erreur : la formation ne démarre pas. Elle a besoin de WebGL, l\'affichage 3D du navigateur. ' + e.message;
  }
});

void CAPACITY; void PARTS;
