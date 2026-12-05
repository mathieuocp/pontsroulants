// Formation : utilisation sécuritaire du pont roulant (Pavillon de l'Avenir).
// Application : menus et étapes de la formation, diapositives de sécurité, signaux, calculateur
// d'élingage, quiz, démonstrations scénarisées, exercices notés au simulateur, bilans.
// Même interface que la formation chariot élévateur (app/style-chariot.css, copie synchronisée).
import * as THREE from 'three';
import { installPhoneUI } from './phone-ui.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { VERSION } from './version.js';
import { Crane, RUNWAY, SPAN } from './crane.js';
import { World } from './world.js';
import { CraneSim, CAPACITY } from './sim.js';
import { Safety, RULES } from './rules.js';
import { TOL, inZone } from './exercises.js';
import { EXERCISES } from './exercises.js';
import { DEMOS } from './demos.js';
import { Explorer, partVoice, EXPLORE_INTRO } from './explore.js';
import { Narrator } from './narrator.js';
import { HomeTurntable } from './home3d.js';
import { startTypo } from './typo.js';
import { THEORY_ILLUS, signalSVG } from './illustrations.js';
import {
  STEPS, THEORY_STEPS, stepOf, THEORY, QUIZ, QUIZ_INVITE, GOLDEN_RULES, READY, NEXT_PATH, SIGNALS, INSPECTION, WELCOME_VOICE, PARTS, LEVELS, levelOf,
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
const slideVoice = (s) => [s.t + '.', s.d, ...s.p].join(' ');
const DT = 1 / 120;   // pas fixe de la simulation
// événements qui terminent la préparation de la 3D avant d'être traités (voir step3D)
const EV_3D = ['pointerdown', 'mousedown', 'touchstart', 'keydown', 'click', 'wheel'];
const V1 = new THREE.Vector3(), V2 = new THREE.Vector3();   // vecteurs réutilisés (caméra) : pas d'allocation par image
const UI_STEPS = [0.8, 0.9, 1, 1.15, 1.3, 1.5, 1.75];   // paliers des boutons A− / A+ (comme le chariot)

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
    // nord = +x, est = +z : l'opérateur regarde vers le nord, → déplace le chariot vers l'est (à droite)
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
    this.settings = Object.assign({ inspection: true, sound: true, quality: 'high', pass: 75, scale: 'auto', narration: true, narrSlides: false, student: false }, store.get('settings', {}));
    this.store = store;
    this.EXERCISES = EXERCISES; this.DEMOS = DEMOS; this.PARTS = PARTS;   // accès pour les outils (tools/cartes.js) et les tests
    this.mode = 'menu';
    this.camIdx = 0;
    this.progress = store.get('progress', {}) || {};
    this.best = store.get('best', {}) || {};
    if (!this.settings.drive) this.settings.drive = 'initiation';   // première fois : niveau Initiation
    this.sfx = new Sfx();
    this.sfx.setMuted(!this.settings.sound);
    this.narrator = new Narrator();
    this.narrator.setEnabled(true);
    this.input = new Input();
    this.input.onAction = (a) => this.action(a);
    this.input.onPad = (on) => this.flash(on ? 'Manette connectée. Bouton Menu ☰ : pause. Aide : Outils, Manette.' : 'Manette débranchée.');
    this.input.onMenuA = () => this.padPrimary();
    this.input.bindPendant($('#pendant'), (a) => this.action(a));
    this.explorer = new Explorer(this);
    this.home3d = new HomeTurntable(this);   // accueil : le pont en 3D qui tourne
    // vue d'ensemble : derrière l'opérateur, du sud un peu à l'est (nord au fond, est à droite, comme le plan)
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
      l.textContent = 'Erreur : impossible de démarrer la formation. La formation exige WebGL. ' + e.message;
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

  // ------------------------------------------------------------- rendu 3D
  initRenderer() {
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: false });
    r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    r.setSize(innerWidth, innerHeight);
    r.shadowMap.enabled = this.settings.quality !== 'low';
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.05;
    $('#app').appendChild(r.domElement);
    const s = this.scene = new THREE.Scene();
    s.background = new THREE.Color(0xc9d3dd);
    s.fog = new THREE.Fog(0xc9d3dd, 45, 110);
    const pm = new THREE.PMREMGenerator(r);
    s.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    s.environmentIntensity = 0.6;
    s.add(new THREE.HemisphereLight(0xffffff, 0x80848a, 1.0));
    const sun = new THREE.DirectionalLight(0xffffff, 1.6);
    sun.position.set(10, 26, 8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 14, bottom: -14, near: 1, far: 70 });
    sun.shadow.bias = -0.0006;
    s.add(sun);
    this.camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.05, 200);
    this.camera.position.set(-18, 6, 12);
    this.camera.lookAt(0, 4, 0);
    addEventListener('resize', () => {
      r.setSize(innerWidth, innerHeight);
      this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix();
      if (this.settings.scale === 'auto') this.applyLook();
      this.fitSlideText();
    });
    // vue d'ensemble : glisser pour tourner, molette pour zoomer
    let drag = null;
    r.domElement.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY }; });
    addEventListener('pointerup', () => { drag = null; });
    addEventListener('pointermove', (e) => {
      if (!drag || this.mode === 'explore') return;
      const o = this.overview;
      o.yaw -= (e.clientX - drag.x) * 0.006; o.pitch = clamp(o.pitch + (e.clientY - drag.y) * 0.004, 0.1, 1.4);
      drag = { x: e.clientX, y: e.clientY };
    });
    r.domElement.addEventListener('wheel', (e) => { if (this.mode !== 'explore') this.overview.dist = clamp(this.overview.dist * (e.deltaY > 0 ? 1.1 : 0.9), 8, 60); }, { passive: true });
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
    if (this.mode === 'menu') this.home3d.update(dt, t);
    if (this.mode === 'explore') this.explorer.update(dt);
    else if (['play', 'demo', 'pause'].includes(this.mode)) this.updateCamera(dt);
    else if (this.mode !== 'shot') this.idleCamera(t);
    this.render();
    if (this.mode === 'play' || this.mode === 'demo') {
      const lvl = Math.max(Math.abs(this.sim.vx) / 0.9, Math.abs(this.sim.vz) / 0.6, Math.abs(this.sim.vy) / 0.22);
      this.sfx.setMotor(Math.min(1, lvl), Math.abs(this.sim.vy) > 0.01);
    } else this.sfx.setMotor(0);
  }

  // niveau Initiation : ligne pointillée verticale sous la charge suspendue (ou sous le crochet) jusqu'au sol
  updatePlumb() {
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
      r.setClearColor(0xdfe6ec, 1); r.clear();
      // projection réglée par la vue des pièces (centre de la zone visible, src/cadrage.js)
      r.setViewport(el.left, H - el.bottom, el.width, el.height); r.setScissor(el.left, H - el.bottom, el.width, el.height); r.setScissorTest(true);
      r.render(this.scene, this.camera);
      r.setScissorTest(false); r.setViewport(0, 0, innerWidth, H);
      return;
    }
    if (this.mode !== 'explore' && this.camera.aspect !== innerWidth / innerHeight) { this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix(); }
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
      const c = this.demo.cam;
      pos = V2.set(...c.pos);
      const look = (this.camLook || (this.camLook = new THREE.Vector3())).set(...c.look).lerp(focus, 0.35);
      if (this.shake > 0) { this.shake = Math.max(0, this.shake - dt); pos.y += (Math.random() - 0.5) * this.shake * 0.4; }
      cam.position.lerp(pos, this.camSnap ? 1 : Math.min(1, dt * 2)); this.camSnap = false;
      cam.lookAt(look);
      return;
    }
    const mode = this.camIdx % 3;
    if (mode === 0) {
      // opérateur : au sol, au sud de la charge, à distance sécuritaire ; regarde vers le nord
      pos = V2.set(clamp(h.x - 8.5, -RUNWAY - 2, RUNWAY), 1.7, clamp(h.z + 2.5, -SPAN + 0.5, SPAN + 1.5));
      this.opPos = this.opPos || pos.clone();
      this.opPos.lerp(pos, Math.min(1, dt * 1.2));
      cam.position.copy(this.opPos);
      cam.lookAt(focus);
    } else if (mode === 1) {
      const o = this.overview;
      cam.position.set(h.x - Math.cos(o.yaw) * Math.cos(o.pitch) * o.dist, 1 + Math.sin(o.pitch) * o.dist, h.z + Math.sin(o.yaw) * Math.cos(o.pitch) * o.dist);
      cam.lookAt(h.x, 2.5, h.z);
    } else {
      // dessus : nord (+x) en haut de l'écran, est (+z) à droite, comme devant l'opérateur et sur le plan
      cam.position.set(s.x - 0.01, 22, s.z);
      cam.up.set(1, 0, 0);
      cam.lookAt(s.x, 0, s.z);
      cam.up.set(0, 1, 0);
      return;
    }
    cam.up.set(0, 1, 0);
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
    const driving = ['inspection', 'brief', 'play', 'pause', 'report', 'demo', 'demo-end'].includes(this.mode);
    document.body.classList.toggle('with-nav', !driving);
    document.body.classList.toggle('in-play', this.mode === 'play' || this.mode === 'pause');
    document.body.classList.toggle('demo', this.mode === 'demo' || this.mode === 'demo-end');
  }
  navWidth() {
    if (!document.body.classList.contains('with-nav') || document.body.classList.contains('phone-ui')) return 0;
    return $('#side-nav').getBoundingClientRect().right;
  }

  selectTab(t) {
    if (!this.unlocked(t)) {
      const i = STEPS.findIndex((s) => s.tab === t);
      const prev = STEPS.slice(1, i).find((s) => !this.stepReq(s.tab).done);
      if (prev) { this.flash(`Étape verrouillée. Terminez d'abord l'étape ${prev.n}, ${prev.title} : ${this.stepReq(prev.tab).text}.`); return; }
    }
    this.setNavOpen(false);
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
    this.enterStep(t);
    if (t === 'theory') requestAnimationFrame(() => this.fitSlideText());
  }
  enterStep(t) {
    const st = stepOf(t);
    this.stepsSeen = this.stepsSeen || store.get('stepsSeen', {});
    if (st && st.n) { this.stepsSeen[t] = true; store.set('stepsSeen', this.stepsSeen); }
    this.syncSteps();
    if (st) this.speakPage(t === 'home' ? WELCOME_VOICE : st.voice);
  }
  setNavOpen(on) {
    document.body.classList.toggle('nav-open', on);
    const tg = $('#nav-toggle'); if (tg) tg.setAttribute('aria-expanded', String(on));
  }
  syncNavToggle() { const cur = $('#nav-toggle .nt-cur'), act = $('.tabs button.active'); if (cur && act) cur.innerHTML = act.innerHTML; }

  // Mode individuel : chaque étape s'ouvre quand la précédente est terminée
  stepReq(tab) {
    const p = this.progress;
    const lv = this.settings.level, place = lv === 'experimente' && !!p.placement;
    // « Je connais déjà » : le quiz réussi remplace la lecture complète de l'étape
    if (lv === 'connais' || place) {
      if (tab === 'theory') return { done: !!p.theoryQuiz || place, text: `réussir le quiz de sécurité (80 %)${p.theoryQuiz || place ? ' ✔' : ''}` };
      if (tab === 'discover') return { done: !!p.partsQuiz || place, text: `réussir le quiz des pièces (80 %)${p.partsQuiz || place ? ' ✔' : ''}` };
      if (tab === 'demo') return { done: !!p.demosQuiz || place || DEMOS.every((d) => (this.demosSeen || {})[d.id]), text: `réussir le quiz de prévention ou voir toutes les démonstrations${p.demosQuiz || place ? ' ✔' : ''}` };
      if (tab === 'synth') return { done: !!p.review || place, text: `réussir le quiz de révision (80 %)${p.review || place ? ' ✔' : ''}` };
    }
    if (tab === 'theory') return { done: THEORY.every((s) => this.theoryRead && this.theoryRead[s.t]) && !!p.theoryQuiz, text: 'voir toutes les vignettes et réussir le quiz de sécurité' };
    if (tab === 'discover') return { done: this.explorer && this.explorer.allKeySeen() && !!p.partsQuiz, text: 'voir les pièces essentielles et réussir le quiz des pièces' };
    if (tab === 'demo') return { done: DEMOS.every((d) => (this.demosSeen || {})[d.id]), text: 'voir toutes les démonstrations' };
    if (tab === 'synth') return { done: !!p.review, text: 'réussir le quiz de révision' };
    if (tab === 'ex') return { done: false, text: '' };
    return { done: true, text: '' };
  }
  unlocked(tab) {
    if (!this.settings.student) return true;
    // expérimenté : la théorie est ouverte ; la conduite s'ouvre après le test de positionnement réussi
    if (this.settings.level === 'experimente') return tab !== 'ex' || !!this.progress.placement;
    const i = STEPS.findIndex((s) => s.tab === tab);
    return STEPS.slice(1, i).every((s) => this.stepReq(s.tab).done);
  }
  progressSet(k) { this.progress[k] = true; store.set('progress', this.progress); this.syncSteps(); }
  syncSteps() {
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
        req.innerHTML = r.done ? "<b>✔ Étape terminée.</b> L'étape suivante est ouverte dans le menu des sections." : `<b>Pour terminer cette étape :</b> ${esc(r.text)}.`;
      }
    }
    document.body.classList.toggle('student', !!this.settings.student);
  }

  // petit message temporaire (étape verrouillée, etc.) : même élément #flash que le chariot
  flash(t) {
    let el = $('#flash');
    if (!el) { el = document.createElement('div'); el.id = 'flash'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = t; el.classList.add('on');
    clearTimeout(this.flashT); this.flashT = setTimeout(() => el.classList.remove('on'), 4200);
  }

  // narration des pages (option) : la voix lit la page affichée
  speakPage(text) {
    if (!this.settings.narrSlides || !text) return;
    this.narrator.sayAll([text]);
  }
  syncVoiceBtn() {
    const b = $('#voice-btn');
    if (!b) return;
    b.classList.toggle('off', !this.settings.narrSlides);
    b.setAttribute('aria-pressed', String(!!this.settings.narrSlides));
  }

  // ------------------------------------------------------------- construction du menu
  buildMenu() {
    $$('.app-version').forEach((e) => { e.textContent = `v${VERSION}`; });
    const ico = (id) => `<svg class="sec-ico" aria-hidden="true"><use href="#ic-${id}"/></svg>`;
    $('#home-fig').innerHTML = `<img src="assets/pont-roulant.webp?v=${VERSION}" width="900" height="700" decoding="async" alt="Le pont roulant bipoutre de 5 t utilisé dans la formation"><canvas id="home-3d" aria-hidden="true"></canvas>`;
    $('#course-path').innerHTML = STEPS.filter((s) => s.tab !== 'home').map((st) => `<li data-step="${st.tab}"${st.practice ? ' class="practice"' : ''}><button data-goto="${st.tab}">${ico(st.icon)}${st.practice ? '<span class="p-tag">Pratique</span>' : ''}<span class="p-step">${st.practice ? '' : st.n + '. '}${st.title}</span><span class="p-goal">${st.goal}</span></button></li>`).join('');
    for (const st of STEPS) {
      const head = $(`#tab-${st.tab} .sec-head`);
      if (!head) continue;
      const num = st.practice ? '' : `<span class="step-num" aria-hidden="true">${String(st.n).padStart(2, '0')}</span>`;
      const kicker = st.practice ? '' : `Étape ${st.n} sur ${THEORY_STEPS}`;
      const extra = st.tab === 'theory' ? `<div class="sec-tools"><button class="sec-reset" id="sec-reset" title="Pour un nouveau groupe, remettre toutes les vignettes à « non consultée »"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3 4v5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Tout décocher</button></div>` : '';
      head.classList.toggle('teal', !!st.n && st.n % 2 === 0);
      head.classList.toggle('slim', !!st.practice);
      head.innerHTML = `${ico(st.icon)}${num}<div>${kicker ? `<span class="kicker">${kicker}</span>` : ''}<h2 class="tab-title">${st.title}</h2><p class="lead">${st.lead}</p><p class="req" data-req="${st.tab}" hidden></p></div>${extra}`;
    }
    const rs = $('#sec-reset'); if (rs) rs.addEventListener('click', () => this.resetTheory());
    $('#level-row').innerHTML = LEVELS.map((l) => `<button type="button" class="level-btn" role="radio" aria-checked="false" data-level="${l.id}"><b>${esc(l.t)}</b><span>${esc(l.d)}</span></button>`).join('');
    $$('#level-row [data-level]').forEach((b) => b.addEventListener('click', () => this.setLevel(b.dataset.level)));
    this.syncLevel();
    this.buildTheoryDeck();
    this.buildCalc();
    this.buildDemoCards();
    this.buildExerciseCards();
    this.buildSynth();
    this.syncSteps();
    this.syncVoiceBtn();
    this.selectTab('home');
  }

  buildTheoryDeck() {
    this.theoryRead = store.get('theoryRead', {}) || {};
    $('#theory').innerHTML = `<div class="sec-deck">
      <div class="sec-strip" role="tablist">${THEORY.map((s, i) => `<button class="sec-thumb${this.theoryRead[s.t] ? ' read' : ''}" role="tab" data-slide="${i}" title="${esc(s.t)}">
        <span class="th-mini">${THEORY_ILLUS[s.t] || ''}</span><span class="th-word">${esc(s.w)}</span><i class="seen">✔</i></button>`).join('')}
        <button class="sec-thumb sec-quiz" data-act="quiz-rules" data-from="theory" title="Quiz de l'étape : réviser les règles de sécurité"><span class="th-mini"><svg class="sec-ico" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="th-word">Quiz</span><i class="seen">✔</i></button></div>
      <div class="sec-slide" id="sec-slide"></div>
    </div>`;
    $$('#theory .sec-thumb[data-slide]').forEach((b) => b.addEventListener('click', () => { this.theoryUser = true; this.showTheorySlide(+b.dataset.slide); }));
    this.resetTheory = () => {
      this.theoryRead = {}; store.set('theoryRead', {});
      $$('#theory .sec-thumb[data-slide]').forEach((x) => x.classList.remove('read'));
      this.markTheoryRead(THEORY[this.theoryIdx]);
    };
    this.showTheorySlide(0);
  }
  showTheorySlide(i) {
    const n = THEORY.length;
    i = (i + n) % n;
    this.theoryIdx = i;
    const s = THEORY[i], box = $('#sec-slide');
    const extra = s.w === 'Élingage' ? '<p class="th-more"><button class="sec-link" data-act="calc">Calculateur d\'élingage ▸</button></p>'
      : '';
    const sig = s.w === 'Signaux';
    box.classList.toggle('sig-slide', sig);
    box.innerHTML = `${sig ? this.signalsHTML() : `<figure class="th-fig">${THEORY_ILLUS[s.t] || ''}${s.img ? `<figcaption>${esc(s.img)}</figcaption>` : ''}</figure>`}
      <div class="sec-text"><h3>${esc(s.t)}</h3><p class="th-danger"><span class="th-warn" aria-label="Important">⚠</span> <span>${strong(s.d)}</span></p><ul>${s.p.map((p) => `<li>${strong(p)}</li>`).join('')}</ul>${extra}</div>`;
    $$('#theory .sec-thumb[data-slide]').forEach((b) => { const on = +b.dataset.slide === i; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    if (sig) this.bindSignals();
    this.markTheoryRead(s);
    requestAnimationFrame(() => this.fitSlideText());
    if (this.theoryUser) this.speakPage(slideVoice(s));
  }
  fitSlideText() {
    const t = $('#sec-slide .sec-text');
    if (!t || t.offsetParent === null) return;
    if (innerWidth <= 1000) { t.style.fontSize = ''; return; }
    let size = 1.25;
    t.style.fontSize = size + 'em';
    while (t.scrollHeight > t.clientHeight + 1 && size > 0.68) { size -= 0.03; t.style.fontSize = size.toFixed(2) + 'em'; }
  }
  markTheoryRead(s) {
    const before = THEORY.every((x) => this.theoryRead[x.t]);
    this.theoryRead[s.t] = true;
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
    this.speakPage(QUIZ_INVITE);
  }
  closeQuizInvite() { $$('.quiz-invite').forEach((e) => e.parentNode.removeChild(e)); }

  // Signaux à bras : cartes (illustration, nom, description) dans la vignette « Signaux » (leur quiz est dans le quiz de l'étape)
  signalsHTML() {
    return `<div class="th-fig sig-fig"><div class="sig-grid">${SIGNALS.map((g) => `<button class="gold sig" data-sig="${g.id}" title="${esc(g.d)}"><span class="gold-pic">${signalSVG(g.id)}</span><span class="gold-r">${esc(g.t)}</span></button>`).join('')}</div><p class="sig-desc" id="sig-desc">Touchez un signal pour lire sa description.</p></div>`;
  }
  bindSignals() {
    $$('#sec-slide [data-sig]').forEach((b) => b.addEventListener('click', () => {
      $$('#sec-slide [data-sig]').forEach((x) => x.classList.toggle('on', x === b));
      const g = SIGNALS.find((x) => x.id === b.dataset.sig);
      $('#sig-desc').innerHTML = `<b>${esc(g.t)} :</b> ${esc(g.d)}`;
      this.speakPage(`${g.t}. ${g.d}`);
    }));
  }

  // Calculateur d'élingage : force dans chaque brin selon l'angle (2 brins porteurs)
  buildCalc() {
    const box = this.calcBox = document.createElement('div');
    box.className = 'calc sling-calc';
    box.innerHTML = `<div class="sc-in">
        <label>Poids de la charge et des accessoires <span><input type="range" id="c-m" min="200" max="5000" step="100" value="2000"> <b id="c-m-t"></b></span></label>
        <label>Angle des élingues avec l'horizontale <span><input type="range" id="c-a" min="20" max="90" step="5" value="60"> <b id="c-a-t"></b></span></label>
        <label>Charge nominale de chaque élingue (levage vertical) <span><select id="c-wll"><option value="1000">1 000 kg</option><option value="1600">1 600 kg</option><option value="2000" selected>2 000 kg</option><option value="3200">3 200 kg</option></select></span></label>
        <p class="note">Calcul pour 2 brins porteurs. Pour 3 ou 4 brins, comptez seulement 2 brins : la charge n'est jamais répartie de façon égale.</p>
        <p class="note">Valeur pour un <b>levage vertical</b>. En nœud coulant, la charge nominale de l'élingue est plus basse : lisez l'étiquette.</p>
      </div><div class="sc-out"><svg id="c-svg" viewBox="0 0 240 150"></svg><div id="c-res"></div></div>`;
    const upd = () => {
      const m = +$('#c-m').value, a = +$('#c-a').value, wll = +$('#c-wll').value;
      const f = 1 / Math.sin(a * Math.PI / 180), leg = (m / 2) * f;
      $('#c-m-t').textContent = `${m.toLocaleString('fr-CA')} kg`; $('#c-a-t').textContent = `${a}°`;
      const ok = leg <= wll && a >= 30, warn = a < 60;
      const h = Math.tan(a * Math.PI / 180) * 70, yb = 128, yh = Math.max(10, yb - Math.min(h, 110));
      const col = !ok ? '#c62828' : warn ? '#b07800' : '#2e7d32';
      $('#c-svg').innerHTML = `<path d="M120 0 V${yh}" stroke="#4a4f55" stroke-width="2"/><path d="M120 ${yh} L50 ${yb} M120 ${yh} L190 ${yb}" stroke="${col}" stroke-width="3"/>`
        + `<rect x="36" y="${yb}" width="168" height="18" fill="#e2cfa8" stroke="#23272b"/><path d="M76 ${yb} A26 26 0 0 0 ${50 + 26 * Math.cos(a * Math.PI / 180)} ${yb - 26 * Math.sin(a * Math.PI / 180)}" fill="none" stroke="#23272b"/>`
        + `<text x="82" y="${yb - 6}" font-size="11" font-weight="700" fill="#23272b">${a}°</text><text x="120" y="${yb + 13}" font-size="11" font-weight="700" text-anchor="middle" fill="#23272b">${m.toLocaleString('fr-CA')} kg</text>`;
      $('#c-res').innerHTML = `<div class="calc-key"><span>Facteur d'angle</span><b>× ${fr(f, 2)}</b></div><div class="calc-key"><span>Force dans chaque élingue</span><b class="${ok ? '' : 'bad'}">${Math.round(leg).toLocaleString('fr-CA')} kg</b></div>
        <p class="${ok ? (warn ? 'warn-t' : 'good') : 'bad'}"><b>${!ok ? (a < 30 ? '✖ Angle sous 30° : ne levez pas.' : '✖ Élingues trop faibles : la force dépasse leur charge nominale.') : warn ? '⚠ Acceptable, mais visez 60° ou plus.' : '✔ Élingage conforme.'}</b></p>`;
    };
    $('#calc-slot-tools').appendChild(box);
    box.addEventListener('input', upd);
    upd();
  }

  buildDemoCards() {
    this.demosSeen = store.get('demosSeen', {}) || {};
    $('#demo-list').innerHTML = DEMOS.map((d, i) => `<button class="card vcard${this.demosSeen[d.id] ? ' seen' : ''}" data-demo="${i}" title="${esc(d.summary)}">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/demo-${i}.jpg" alt="" loading="lazy"><i class="vcard-play">▶</i><i class="seen" aria-hidden="true">✔</i></span>
      <h3>${i + 1}. ${esc(d.title)}</h3></button>`).join('')
      + `<button class="card vcard demo-quiz-card" data-act="quiz-demos" data-from="demo"><span class="vcard-pic vcard-ico"><svg class="sec-ico big" aria-hidden="true"><use href="#ic-quiz"/></svg></span><h3>Quiz de prévention</h3></button>`;
    $$('[data-demo]').forEach((b) => b.addEventListener('click', () => { this.sfx.init(); this.startDemo(DEMOS[+b.dataset.demo]); }));
  }

  buildExerciseCards() {
    const card = (ex, i) => `<button class="card vcard" data-ex="${i}">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/ex-${ex.img ?? i}.jpg" alt="" loading="lazy"></span>
      <h3>${esc(ex.title)}</h3><span class="meta"><span class="tag">${ex.steps.length} étape${ex.steps.length > 1 ? 's' : ''}</span>${this.best[ex.id] !== undefined ? ` <span class="tag best">Meilleur : ${this.best[ex.id]}</span>` : ''}</span></button>`;
    const fi = EXERCISES.findIndex((e) => e.free);
    $('#ex-free').innerHTML = `<button class="card vcard free-card" data-ex="0">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/ex-0.jpg" alt="" loading="lazy"></span>
      <span class="free-txt"><span class="free-kick">Recommandé pour commencer</span><h3>${esc(EXERCISES[0].title)}</h3>
      <span class="free-d">${esc(EXERCISES[0].text)}</span><span class="free-go">Prendre les commandes ▶</span></span></button>`;
    $('#ex-welcome').innerHTML = `<h3>Manœuvres dans l'atelier</h3>
      <p>Les exercices reproduisent des levages courants. Le simulateur observe vos manœuvres et présente un bilan à la fin. Chaque exercice est noté sur 100. Le seuil de réussite est de ${this.settings.pass}.</p>
      <p>Commencez au niveau <b>Initiation</b> : la vitesse 2 est bloquée et la charge balance moins. Après 2 exercices sans faute grave, passez au niveau <b>Normal</b>. Vous choisissez le niveau avant chaque exercice.</p>
      <details class="fold"><summary>Les fautes qui retirent des points (${Object.values(RULES).filter((r) => !r.critical && !r.advice).length})</summary>
      <table class="rules-table rules-2col">${Object.values(RULES).filter((r) => !r.critical && !r.advice).map((r) => `<tr><td><b>${esc(r.label)}</b><div class="rep-why">${esc(r.why)}</div></td><td>−${r.pts}</td></tr>`).join('')}</table></details>
      <details class="fold"><summary>Les conseils, sans points (${Object.values(RULES).filter((r) => r.advice).length})</summary>
      <table class="rules-table rules-2col">${Object.values(RULES).filter((r) => r.advice).map((r) => `<tr><td><b>${esc(r.label)}</b><div class="rep-why">${esc(r.why)}</div></td><td>Conseil</td></tr>`).join('')}</table></details>
      <p class="crit"><b>⚠ Fautes graves :</b> ${Object.values(RULES).filter((r) => r.critical).map((r) => esc(r.label.toLowerCase())).join(' · ')}. Une faute grave met fin à l'exercice, comme lors d'une vraie évaluation.</p>
      ${document.body.classList.contains('touch') ? "<p><b>Commandes :</b> touchez la boîte de commande à l'écran. Pouce gauche : la croix (pont et chariot). Pouce droit : Monter et Descendre.</p>" : "<p><b>Commandes :</b> flèches (pont et chariot), R et F (levage), Maj (vitesse 2), H (klaxon), Entrée (élinguer), Espace (arrêt d'urgence). La boîte de commande à l'écran se touche aussi. Une manette fonctionne aussi (Outils, Manette).</p>"}`;
    $('#ex-list').innerHTML = ['Débutant', 'Intermédiaire', 'Avancé', 'Libre'].map((lv) => {
      const items = EXERCISES.map((ex, i) => [ex, i]).filter(([ex], k) => ex.level === lv && k !== 0);
      return items.length ? `<div class="lvl-group"><h4 class="lvl-t lvl-${{ Débutant: 1, Intermédiaire: 2, Avancé: 3, Libre: 1 }[lv]}">${lv}<span>${items.length} exercice${items.length > 1 ? 's' : ''}</span></h4>
        <div class="cards">${items.map(([ex, i]) => card(ex, i)).join('')}</div></div>` : '';
    }).join('');
    $$('[data-ex]').forEach((b) => { b.onclick = () => { this.sfx.init(); this.prepareExercise(EXERCISES[+b.dataset.ex]); }; });
    void fi;
  }

  buildSynth() {
    const art = (a) => (a.th ? THEORY_ILLUS[a.th] || '' : '');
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
      nci.querySelector('.nci-toggle').addEventListener('click', () => { if (this.narrator.paused) this.narrator.resume(); else this.narrator.pause(); });
      nci.querySelector('.nci-stop').addEventListener('click', () => this.narrator.stop());
      const rate = nci.querySelector('.nci-rate'); if (rate) rate.style.display = 'none';
    }
    // réglages
    const S = this.settings, save = () => store.set('settings', S);
    $('#opt-inspection').checked = S.inspection; $('#opt-inspection').onchange = (e) => { S.inspection = e.target.checked; save(); };
    $('#opt-sound').checked = S.sound; $('#opt-sound').onchange = (e) => { S.sound = e.target.checked; this.sfx.setMuted(!S.sound); save(); };
    $('#opt-scale').value = S.scale; $('#opt-scale').onchange = (e) => { S.scale = e.target.value; this.applyLook(); save(); };
    $('#opt-quality').value = S.quality; $('#opt-quality').onchange = (e) => { S.quality = e.target.value; if (this.renderer) this.renderer.shadowMap.enabled = S.quality !== 'low'; save(); };
    $('#opt-pass').value = S.pass; $('#opt-pass').onchange = (e) => { S.pass = clamp(+e.target.value || 75, 0, 100); save(); };
    $('#opt-narration').checked = S.narration; $('#opt-narration').onchange = (e) => { S.narration = e.target.checked; save(); };
    $('#opt-narr-slides').checked = S.narrSlides; $('#opt-narr-slides').onchange = (e) => { S.narrSlides = e.target.checked; this.syncVoiceBtn(); save(); };
    $$('input[name="opt-mode"]').forEach((r) => { r.checked = (r.value === 'student') === !!S.student; r.onchange = () => this.setStudent(r.value === 'student'); });
    $('#narr-sheet').addEventListener('click', (e) => { if (e.target.id === 'narr-sheet') this.closeNarrSheet(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#narr-sheet').classList.contains('hidden')) { e.stopPropagation(); this.closeNarrSheet(); } }, true);
    $('#voice-info').textContent = this.narrator.recordedCount ? `${this.narrator.recordedCount} phrases préenregistrées (voix fr-CA). Les autres phrases sont lues par la voix de l'ordinateur.` : "Les phrases sont lues par la voix de l'ordinateur. Les enregistrements fr-CA sont générés à la publication.";
    this.syncMode();
    // fenêtres
    $('#insp-cancel').onclick = () => this.backToMenu('ex');
    $('#insp-submit').onclick = () => this.submitInspection();
    $('#brief-back').onclick = () => this.backToMenu('ex');
    $('#brief-go').onclick = () => this.startPlay();
    this.syncFullscreenBtn();
    document.addEventListener('fullscreenchange', () => this.syncFullscreenBtn());
  }
  syncMode() {
    const b = $('#mode-badge');
    if (b) b.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/>${this.settings.student ? '' : '<circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2c3 .2 5.5 2.6 5.5 5.8"/>'}</svg><span>${this.settings.student ? 'Individuel' : 'En classe'}</span>`;
    this.syncSteps();
  }
  syncNarrCtl() {
    const n = this.narrator, demo = this.mode === 'demo' || this.mode === 'demo-end';
    const on = n.speaking && !demo;
    const inMenu = this.mode === 'menu';
    document.body.classList.toggle('narr-explore', this.mode === 'explore');
    $('#narr-ctl').classList.toggle('hidden', !on || inMenu);
    $('#narr-ctl').classList.toggle('paused', !!n.paused);
    const inl = $('#nc-inline');
    if (inl) { inl.classList.toggle('hidden', !on); inl.classList.toggle('paused', !!n.paused); }
  }
  syncFullscreenBtn() {
    const on = !!document.fullscreenElement;
    const svg = (paths) => `<svg class="fs-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square">${paths.map((d, i) => `<path class="c${i}" d="${d}"/>`).join('')}</svg>`;
    $$('.fs-btn').forEach((b) => {
      b.innerHTML = on ? svg(['M9 4v5H4', 'M20 9h-5V4', 'M15 20v-5h5', 'M4 15h5v5']) : svg(['M4 9V4h5', 'M15 4h5v5', 'M20 15v5h-5', 'M9 20H4v-5']);
      b.title = on ? 'Quitter le plein écran' : 'Plein écran (F11)';
    });
  }
  applyLook() {
    document.body.classList.add('theme-cahier');
    let k = parseFloat(this.settings.scale);
    const coarse = matchMedia && matchMedia('(pointer: coarse)').matches;
    if (!(k > 0) && document.body.classList.contains('phone-ui')) k = 1;
    if (!(k > 0)) k = innerWidth >= 2400 ? 1.3 : innerWidth >= 1800 ? 1 : (innerWidth < 1300 || coarse) ? 0.85 : 0.9;
    document.body.classList.toggle('compact', innerWidth < 1300 || coarse);
    document.documentElement.style.setProperty('--ui-scale', k);
    document.body.classList.toggle('big-ui', k > 1.01);
    this.uiScale = k;
    const pct = $('#menu .tt-pct');
    if (pct) {
      pct.innerHTML = `${Math.round(k * 100)}&nbsp;%`;
      pct.classList.toggle('manual', parseFloat(this.settings.scale) > 0);
      $('#menu .tt-a-down').disabled = k <= UI_STEPS[0] + 0.001;
      $('#menu .tt-a-up').disabled = k >= UI_STEPS[UI_STEPS.length - 1] - 0.001;
    }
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
    this.fitSlideText();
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
    if (p) p.textContent = l ? l.path : "Choisissez votre niveau. Le parcours s'adapte à votre choix. Le contenu reste complet pour tous.";
    if (go) go.textContent = l ? l.start : "Commencer l'étape 1";
    document.body.dataset.level = lv || '';
  }
  levelGo() {
    const lv = this.settings.level;
    if (lv === 'connais') this.startQuiz('rules', 'theory');
    else if (lv === 'experimente') this.startQuiz('placement', 'synth');
    else this.selectTab('theory');
  }

  // ------------------------------------------------------------- texte de la narration (lire à son rythme)
  narrSheet() {
    const t = this.mode === 'explore' ? 'discover' : (this.currentTab || 'home'), st = stepOf(t);
    const sec = [];
    if (t === 'home') sec.push({ h: 'Bienvenue', p: [WELCOME_VOICE] });
    else if (st && st.voice) sec.push({ h: st.title, p: [st.voice] });
    if (t === 'theory') {
      THEORY.forEach((s) => sec.push({ h: s.t, p: [s.d, ...s.p, s.img].filter(Boolean) }));
      sec.push({ h: 'Signaux à bras', p: SIGNALS.map((g) => `**${g.t}** : ${g.d}`) });
    }
    if (t === 'discover') {
      sec.push({ h: 'Présentation', p: EXPLORE_INTRO });
      PARTS.filter((p) => p.s).forEach((p) => sec.push({ h: p.n, p: [partVoice(p).slice(p.n.length + 2)] }));
    }
    if (t === 'demo') DEMOS.forEach((d, i) => sec.push({ h: `${i + 1}. ${d.title}`, p: [d.predict, ...d.bad.caps.map((c) => c[1]), ...d.good.caps.map((c) => c[1]), ...d.lesson] }));
    if (t === 'synth') sec.push({ h: "Les 10 règles d'or", p: GOLDEN_RULES.map((g) => g.v) });
    if (t === 'ex') EXERCISES.forEach((ex) => sec.push({ h: ex.title, p: [ex.text] }));
    return { title: !st || t === 'home' ? 'Accueil' : st.practice ? st.title : `${st.n}. ${st.title}`, sections: sec };
  }
  openNarrSheet() {
    const { title, sections } = this.narrSheet();
    const fmt = (x) => esc(String(x)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    $('#ns-sub').textContent = title;
    const html = sections.length ? sections.map((sc) => `<section class="ns-sec"><h3>${esc(sc.h)}</h3>${sc.p.map((x) => `<p>${fmt(x)}</p>`).join('')}</section>`).join('')
      : "<p>Cette page n'a pas de narration.</p>";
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
      case 'quiz-rules': this.startQuiz('rules', el.dataset.from); break;
      case 'quiz-demos': this.startQuiz('demos', el.dataset.from); break;
      case 'quiz-review': this.startQuiz('review', el.dataset.from); break;
      case 'quiz-signals': this.startQuiz('signals', el.dataset.from); break;
      case 'calc': this.selectTab('help'); requestAnimationFrame(() => { const d = $('#calc-slot-tools').closest('details'); d.open = true; d.scrollIntoView({ block: 'start' }); }); break;
      case 'voice': this.settings.narrSlides = !this.settings.narrSlides; store.set('settings', this.settings); $('#opt-narr-slides').checked = this.settings.narrSlides; this.syncVoiceBtn(); if (!this.settings.narrSlides) this.narrator.stop(); else { const st = stepOf(this.currentTab || 'home'); this.speakPage(this.currentTab === 'home' ? WELCOME_VOICE : st && st.voice); } break;
      case 'fullscreen': if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); break;
      case 'tools': this.selectTab('help'); break;
      case 'level-go': this.levelGo(); break;
      case 'font-up': this.stepScale(1); break;
      case 'font-down': this.stepScale(-1); break;
      case 'font-reset': this.stepScale(0); break;
      case 'narr-text': this.openNarrSheet(); break;
      case 'narr-text-close': this.closeNarrSheet(); break;
      case 'mode-toggle': this.setStudent(!this.settings.student); break;
      case 'reset-progress': this.progress = {}; store.set('progress', {}); this.stepsSeen = {}; store.set('stepsSeen', {}); this.syncSteps(); this.flash('Progression effacée.'); break;
      case 'camera': this.action('camera'); break;
      case 'mute': this.settings.sound = !this.settings.sound; this.sfx.setMuted(!this.settings.sound); $('#mute-btn').textContent = this.settings.sound ? '🔊' : '🔇'; store.set('settings', this.settings); break;
      case 'pause': this.action('pause'); break;
      case 'resume': this.resume(); break;
      case 'restart': this.startPlay(); break;
      case 'drive-normal': this.setDrive('normal'); this.flash('Niveau Normal choisi. Il s\'applique au prochain exercice.'); el.disabled = true; break;
      case 'drive-toggle': this.setDrive(this.settings.drive === 'initiation' ? 'normal' : 'initiation'); if (this.mode === 'pause' || this.mode === 'play') this.flash(`Niveau ${this.settings.drive === 'initiation' ? 'Initiation' : 'Normal'}.`); break;
      case 'finish': this.finish(false, true); break;
      case 'menu': this.backToMenu('ex'); break;
      case 'predict-go': this.endPrediction(); break;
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
    const demoQ = () => DEMOS.map((d) => ({ ...d.quiz, c: 0 }));
    const sigQ = () => SIGNALS.map((g) => ({ q: 'Quel est ce signal ?', svg: signalSVG(g.id), a: [g.t, ...shuffle(SIGNALS.filter((x) => x !== g)).slice(0, 3).map((x) => x.t)], c: 0, e: g.d }));
    // quiz de l'étape Sécurité : 8 questions de sécurité et 2 signaux à bras (le quiz des signaux y est fusionné)
    if (kind === 'rules') base = [...shuffle(QUIZ.filter((q) => q.s === 'theory')).slice(0, 8), ...shuffle(sigQ()).slice(0, 2)];
    else if (kind === 'demos') base = demoQ();
    else if (kind === 'signals') base = sigQ();
    else if (kind === 'placement') base = [...shuffle(QUIZ).slice(0, 10), ...shuffle(demoQ()).slice(0, 3), ...shuffle(sigQ()).slice(0, 2)];
    else base = [...shuffle(QUIZ).slice(0, 6), ...shuffle(demoQ()).slice(0, 2), ...shuffle(sigQ()).slice(0, 2)];
    const qs = shuffle(base).slice(0, kind === 'placement' ? 15 : 10).map((q) => ({ ...q, order: shuffle(q.a.map((_, i) => i)) }));
    this.quiz = { qs, i: 0, good: 0, missed: [] };
    if (this.mode === 'explore') this.explorer.exit(null);
    this.mode = 'quiz';
    this.showScreen('#quiz');
    this.renderQuiz();
  }
  renderQuiz() {
    const Q = this.quiz, body = $('#quiz-body');
    if (Q.i >= Q.qs.length) {
      const pct = Math.round((Q.good / Q.qs.length) * 100), ok = pct >= 80;
      if (ok) this.progressSet({ rules: 'theoryQuiz', review: 'review', demos: 'demosQuiz', signals: 'signalsQuiz', placement: 'placement' }[this.quizKind]);
      const place = this.quizKind === 'placement';
      body.innerHTML = `<h2>${place ? 'Résultat du test de positionnement' : this.settings.student ? 'Votre résultat' : 'Résultat de la classe'}</h2><div class="rep-score">${Q.good}<small> / ${Q.qs.length}</small></div>
        <p class="quiz-verdict ${ok ? 'good' : 'bad'}">${ok ? '✔ Objectif atteint' : '↺ Objectif pas encore atteint'} (${pct} %).</p>
        <p>${place ? (ok ? 'Test réussi. Toutes les étapes et la conduite sont ouvertes. Revoyez les sections où vous avez manqué des questions.' : 'Lisez les sections de la formation. Ensuite, refaites le test.') : ok ? (this.quizKind === 'signals' ? 'Objectif atteint.' : "Objectif atteint. Passez à l'étape suivante dans le menu des sections.") : 'Revoyez ensemble les points ci-dessous. Ensuite, refaites le quiz.'}</p>
        ${Q.missed.length ? `<h4>À revoir</h4><ul class="quiz-missed">${Q.missed.map((m) => `<li><b>${esc(m.q === 'Quel est ce signal ?' ? 'Signal : ' + m.a[m.c] : m.q)}</b><br>${esc(m.e || '')}</li>`).join('')}</ul>` : ''}
        <div class="modal-actions"><button id="qz-again">Recommencer</button><button id="qz-close" class="primary">Terminer</button></div>`;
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
      $('#qz-e').innerHTML = `<div class="quiz-e">${ok ? '<b class="good">Bonne réponse.</b> ' : '<b class="bad">Réponse inexacte.</b> '}${esc(q.e)}</div>`;
      $('#qz-next').classList.remove('hidden');
    }));
    $('#qz-next').onclick = () => { Q.i++; this.renderQuiz(); };
  }
  backToMenu(tab) {
    this.ensure3D();
    if (this.mode === 'demo' || this.mode === 'demo-end') this.quitDemo(true);
    this.mode = 'menu';
    this.world.clear(); this.sim.reset();
    $('#hud').classList.add('hidden');
    this.showScreen('#menu');
    this.selectTab(tab);
  }

  // ------------------------------------------------------------- exercices
  prepareExercise(ex) {
    this.ensure3D();
    this.narrator.stop();
    this.ex = ex;
    this.pendingFaults = [];
    if (this.settings.inspection) this.startInspection(); else this.showBrief();
  }
  startInspection() {
    this.mode = 'inspection';
    this.showScreen('#inspection');
    const defect = Math.random() < 0.5 ? Math.floor(Math.random() * INSPECTION.length) : -1;
    this.insp = { defect, ans: {} };
    $('#insp-list').classList.remove('locked');
    $('#insp-result').classList.add('hidden');
    $('#insp-submit').textContent = "Valider l'inspection ▶";
    $('#insp-submit').onclick = () => this.submitInspection();
    $('#insp-list').innerHTML = `<div class="insp-grid">${INSPECTION.map((p, i) => `<div class="insp-card" data-i="${i}"><b>${i + 1}. ${esc(p.t)}</b><p>${esc(i === defect ? p.bad : p.ok)}</p>
      <div class="insp-btns"><button data-v="ok">✔ Conforme</button><button data-v="bad">✖ Défectueux</button></div></div>`).join('')}</div>`;
    $$('#insp-list .insp-card').forEach((c) => c.addEventListener('click', (e) => {
      const b = e.target.closest('[data-v]'); if (!b || $('#insp-list').classList.contains('locked')) return;
      this.insp.ans[c.dataset.i] = b.dataset.v;
      c.querySelectorAll('[data-v]').forEach((x) => x.classList.toggle('on', x === b));
      c.classList.toggle('marked-bad', b.dataset.v === 'bad');
    }));
  }
  submitInspection() {
    const I = this.insp, missing = INSPECTION.filter((_, i) => !I.ans[i]).length;
    const res = $('#insp-result');
    res.classList.remove('hidden');
    // incomplète : un avis, puis on peut continuer (les points non vérifiés comptent comme « conformes »)
    if (missing && !I.warned) {
      I.warned = true;
      res.innerHTML = `<b class="warn-t">Inspection incomplète :</b> ${missing} point${missing > 1 ? 's' : ''} non vérifié${missing > 1 ? 's' : ''}. Vérifiez-${missing > 1 ? 'les' : 'le'}, ou validez de nouveau pour continuer.`;
      return;
    }
    $('#insp-list').classList.add('locked');
    const falsePos = INSPECTION.filter((_, i) => i !== I.defect && I.ans[i] === 'bad').length;
    const found = I.defect >= 0 && I.ans[I.defect] === 'bad';
    $$('#insp-list .insp-card').forEach((c) => { const i = +c.dataset.i; c.classList.toggle('truth-bad', i === I.defect); c.classList.toggle('truth-ok', i !== I.defect); });
    let html;
    if (I.defect < 0) html = falsePos ? `<b class="warn-t">Le pont était conforme.</b> ${falsePos} point(s) signalé(s) à tort.` : '<b class="good">✔ Inspection juste : le pont est conforme.</b>';
    else if (found) html = `<b class="good">✔ Défectuosité détectée : ${esc(INSPECTION[I.defect].t)}.</b> Le pont est étiqueté et retiré du service. Votre superviseur vous assigne un pont conforme pour l'exercice.`;
    else html = `<b class="bad">✖ Défectuosité non détectée : ${esc(INSPECTION[I.defect].t)}.</b> ${esc(INSPECTION[I.defect].bad)} Ce pont ne devait pas être utilisé (−${RULES.inspection.pts}).`;
    res.innerHTML = html;
    this.pendingFaults = [];
    if (I.defect >= 0 && !found) this.pendingFaults.push('inspection');
    for (let k = 0; k < Math.min(2, falsePos); k++) this.pendingFaults.push('inspection_false');
    $('#insp-submit').textContent = 'Continuer ▶';
    $('#insp-submit').onclick = () => this.showBrief();
  }
  showBrief() {
    const ex = this.ex;
    this.mode = 'brief';
    this.showScreen('#brief');
    $('#brief-title').textContent = ex.title;
    $('#brief-meta').textContent = `${ex.level} · ${ex.steps.length} étape${ex.steps.length > 1 ? 's' : ''} · noté sur 100${this.best[ex.id] !== undefined ? ` · meilleur résultat : ${this.best[ex.id]}` : ''}`;
    $('#brief-text').textContent = ex.text;
    $('#brief-goals').innerHTML = ex.goals.map((g) => `<li>${esc(g)}</li>`).join('');
    let k = $('#brief-keys');
    if (!k) { $('#brief-goals').insertAdjacentHTML('afterend', '<div class="brief-extra"><div id="brief-drive"></div><div id="brief-keys" class="brief-keys"></div></div>'); k = $('#brief-keys'); }
    $('#brief-drive').innerHTML = `<h4>Niveau de conduite</h4><div class="drive-seg" role="group" aria-label="Niveau de conduite">
      <button type="button" data-drive="initiation"><b>Initiation</b><small>Vitesse 2 bloquée, balancement amorti, ligne d'aplomb sous la charge</small></button>
      <button type="button" data-drive="normal"><b>Normal</b><small>Comportement réel du pont, 2 vitesses</small></button></div>`;
    $$('#brief-drive [data-drive]').forEach((b) => { b.onclick = () => this.setDrive(b.dataset.drive); });
    this.syncDrive();
    k.innerHTML = this.controlsHelp();
  }
  // aide des commandes pour l'appareil utilisé (clavier, manette ou écran tactile)
  controlsHelp() {
    const dev = this.input.padWas ? 'pad' : this.input.device;
    const aim = "<li>La <b>tache bleue</b> au sol montre l'aplomb du crochet : visez avec elle.</li>";
    if (dev === 'pad') return `<h4>Manette</h4><ul><li><b>Manche gauche</b> : pont (nord, sud) et chariot (est, ouest). Poussez peu = lent.</li><li><b>Manche droit</b> : monter, descendre. <b>Gâchette droite (RT)</b> : vitesse 2.</li><li><b>Bouton du bas (A)</b> : klaxon · <b>bouton de gauche (X)</b> : élinguer · <b>bouton de droite (B)</b> : arrêt d'urgence.</li><li><b>Bouton Menu ☰</b> : pause.</li>${aim}</ul>`;
    if (dev === 'touch') return `<h4>Boîte de commande</h4><ul><li><b>Pouce gauche</b> : la croix déplace le pont (N, S) et le chariot (E, O). Glissez le pouce d'une flèche à l'autre.</li><li><b>Pouce droit</b> : Monter et Descendre. Arrêt d'urgence en haut, à droite.</li><li>Niveau Normal : glissez le pouce vers l'extérieur pour la vitesse 2.</li>${aim}</ul>`;
    return `<h4>Clavier</h4><ul><li><kbd>↑</kbd> <kbd>↓</kbd> : pont (nord, sud) · <kbd>←</kbd> <kbd>→</kbd> : chariot (ouest, est)</li><li><kbd>R</kbd> <kbd>F</kbd> : monter, descendre · <kbd>Maj</kbd> (maintenir) : vitesse 2</li><li><kbd>H</kbd> : klaxon · <kbd>Entrée</kbd> : élinguer · <kbd>Espace</kbd> : arrêt d'urgence · <kbd>Échap</kbd> : pause</li>${aim}</ul>`;
  }
  startPlay() {
    this.ensure3D();
    this.narrator.stop();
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
    this.stepIdx = 0; this.elapsed = 0; this.camIdx = 0; this.opPos = null;
    this.mode = 'play';
    this.showScreen(null);
    this.input.enabled = true;
    $('#hud').classList.remove('hidden');
    $('#ex-title').textContent = ex.title;
    this.syncDrive();
    this.showStep();
  }
  showStep() {
    const ex = this.ex, st = ex.steps[this.stepIdx];
    $('#step-count').textContent = ex.free ? 'Libre' : `${Math.min(this.stepIdx + 1, ex.steps.length)} / ${ex.steps.length}`;
    $('#step-text').textContent = st ? st.text : '';
    $('#step-hint').textContent = st && st.hint ? st.hint : '';
    $('#step-bar').style.width = `${(this.stepIdx / ex.steps.length) * 100}%`;
    this.safety.fdcAllowed = !!(st && st.fdc);
  }
  action(a) {
    if (a === 'pause') {
      if (this.mode === 'play') { this.mode = 'pause'; this.showScreen('#pause'); }
      else if (this.mode === 'pause') this.resume();
      else if (this.mode === 'demo') {
        // carte « Que va-t-il se passer ? » affichée : Échap (ou Menu ☰) lance le film, comme le bouton « Voir le film »
        if (!$('#demo-predict').classList.contains('hidden')) this.endPrediction();
        else this.setDemoPaused(!this.demoPaused);
      }
      return;
    }
    if (a === 'camera') { this.camIdx++; this.opPos = null; $('#cam-label').textContent = ['Opérateur', "Vue d'ensemble", 'Dessus'][this.camIdx % 3]; return; }
    if (this.mode !== 'play') return;
    const s = this.sim;
    if (a === 'horn') { s.horn(); this.sfx.horn(); }
    if (a === 'estop') { s.setEstop(true); this.toast(`Arrêt d'urgence : tous les mouvements sont coupés. Appuyez sur Marche${this.key('on')} pour réarmer.`, 'warn'); }
    if (a === 'on') { if (s.estop) { s.setEstop(false); this.toast('Pont réarmé.', 'info'); } }
    if (a === 'rig') {
      if (s.load) {
        const l = s.load;
        if (s.detach()) { this.justDetached = { load: l, y: s.hookY }; this.toast("Élingues retirées par l'élingueur.", 'info'); }
        else this.toast('Déposez la charge et donnez du mou au câble avant de retirer les élingues.', 'warn');
      } else if (s.attach()) { this.justDetached = null; this.toast('Charge élinguée. Montez lentement pour tendre les élingues.', 'info'); }
      else this.toast(this.rigAdvice(), 'warn');
    }
  }
  // nom de la commande selon l'appareil utilisé (aucun nom de touche sur écran tactile)
  key(act) {
    const dev = this.input.device;
    const K = {
      kbd: { rig: 'Entrée', on: 'E', horn: 'H', estop: 'Espace', fast: 'Maj', pause: 'Échap', camera: 'C' },
      pad: { rig: 'bouton de gauche (X)', on: 'bouton Affichage ⧉', horn: 'bouton du bas (A)', estop: 'bouton de droite (B)', fast: 'gâchette droite (RT)', pause: 'bouton Menu ☰', camera: 'bouton du haut (Y)' },
    }[dev];
    return K && K[act] ? ` (${K[act]})` : '';
  }
  // crochet pas en place : dire de quel côté le déplacer (charge la plus proche)
  rigAdvice() {
    const s = this.sim, l = s.nearestLoad(2.5), h = s.hookPos;
    if (!l) return "Le crochet n'est pas en place. Arrêtez le crochet au-dessus de la charge, puis descendez-le jusqu'au dessus de la charge.";
    const dx = l.x - h.x, dz = l.z - h.z, parts = [];
    if (Math.abs(dx) > 0.15) parts.push(`${fr(Math.abs(dx))} m vers le ${dx > 0 ? 'nord' : 'sud'}`);
    if (Math.abs(dz) > 0.15) parts.push(`${fr(Math.abs(dz))} m vers l'${dz > 0 ? 'est' : 'ouest'}`);
    if (parts.length) return `Centrez le crochet au-dessus de la charge : ${parts.join(' et ')}.`;
    return 'Descendez le crochet jusqu\'au dessus de la charge, puis faites élinguer.';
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
    $$('[data-drive]').forEach((b) => { b.classList.toggle('on', b.dataset.drive === this.settings.drive); b.setAttribute('aria-pressed', String(b.dataset.drive === this.settings.drive)); });
  }
  resume() { this.mode = 'play'; this.showScreen(null); this.input.enabled = true; $('#hud').classList.remove('hidden'); }

  updatePlay(dt) {
    this.elapsed += dt;
    const c = this.input.read();
    Object.assign(this.sim.cmd, c);
    this.acc += dt;
    while (this.acc >= DT) { this.sim.step(DT); this.acc -= DT; }
    this.safety.check(dt);
    const ex = this.ex;
    if (ex.tick) ex.tick.call(ex, this, dt);
    const st = ex.steps[this.stepIdx];
    if (st && st.check.call(ex, this)) {
      this.stepIdx++;
      this.sfx.ding();
      if (this.stepIdx >= ex.steps.length) { this.finish(true); return; }
      this.toast('✔ Étape réussie.', 'good');
      this.showStep();
    }
    if (this.safety.failed) { this.finish(false); return; }
    this.updateHud();
  }

  updateHud() {
    const s = this.sim, now = performance.now();
    if (now - (this.lastHud || 0) < 80) return;
    this.lastHud = now;
    $('#score').textContent = this.safety.score;
    const t = Math.floor(this.elapsed);
    $('#timer').textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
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
    $('#cd-move').textContent = mv.length ? mv.join(' ') + (v2 ? ' · V2' : ' · V1') : '—';
    const rig = $('#pendant .pd-rig');
    rig.textContent = s.load ? 'Retirer les élingues' : 'Élinguer';
    const target = s.load ? null : s.canAttach();
    const rigReady = !!(s.load ? s.canDetach() : target);
    rig.classList.toggle('ready', rigReady);
    // la charge qu'on vient de déposer : pas d'invitation à l'élinguer tant que le crochet n'est pas remonté de 0,5 m
    const jd = this.justDetached;
    if (jd && (s.load || s.hookY > jd.y + 0.5 || target !== jd.load)) this.justDetached = null;
    // crochet en place : l'opérateur doit le savoir tout de suite
    if (!s.load && rigReady && !this.justDetached && !this.rigTold && now - (this.rigToldT || 0) > 8000) { this.rigTold = true; this.rigToldT = now; this.toast(`✔ Crochet en place. Appuyez sur Élinguer${this.key('rig')}.`, 'good'); this.sfx.ding(); }
    if (s.load || !rigReady) this.rigTold = false;
    const w = $('#warn');
    const busy = $('#toasts').children.length > 0;
    if (this.safety.warn && !busy) { if (w.dataset.t !== this.safety.warn) { w.dataset.t = this.safety.warn; w.textContent = '⚠ ' + this.safety.warn; } w.classList.remove('hidden'); } else w.classList.add('hidden');
    this.drawMap();
  }

  drawMap() {
    const cv = $('#minimap'), g = cv.getContext('2d'), W = cv.width, H = cv.height;
    const k = Math.min(W / (2 * SPAN + 3), H / (2 * RUNWAY + 4));
    // nord (+x) en haut, est (+z) à droite : même orientation que la vue de l'opérateur (au sud, face au nord)
    const P = (x, z) => [W / 2 + z * k, H / 2 - x * k];
    const rect = (x1, z1, x2, z2) => { const [a, b] = P(x1, z1), [c, d] = P(x2, z2); return [Math.min(a, c), Math.min(b, d), Math.abs(c - a), Math.abs(d - b)]; };
    g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(20,28,36,.6)'; g.fillRect(0, 0, W, H);
    // travée et rails
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2;
    for (const sz of [-1, 1]) { const [a, b] = P(-RUNWAY, sz * SPAN), [c2, d2] = P(RUNWAY, sz * SPAN); g.beginPath(); g.moveTo(a, b); g.lineTo(c2, d2); g.stroke(); }
    g.fillStyle = '#6b7884';
    for (const o of this.world.obstacles) g.fillRect(...rect(o.minX, o.minZ, o.maxX, o.maxZ));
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
      g.beginPath(); g.arc(tx, ty, 9, 0, 7); g.stroke();
    }
    g.fillStyle = 'rgba(255,255,255,.75)'; g.font = '700 30px Barlow Condensed, sans-serif';
    g.textAlign = 'center';
    g.fillText('N', W / 2, 28); g.fillText('S', W / 2, H - 6); g.fillText('E', W - 14, H / 2 + 10); g.fillText('O', 16, H / 2 + 10);
    g.textAlign = 'start';
  }

  finish(done, manual = false) {
    const ex = this.ex, S = this.safety;
    this.mode = 'report';
    this.input.enabled = false;
    const failed = S.failed;
    const score = failed ? 0 : S.score;
    const pass = !failed && (done || ex.free || manual && ex.free) && score >= this.settings.pass;
    const t = Math.floor(this.elapsed);
    const groups = {};
    for (const f of S.faults) groups[f.id] = (groups[f.id] || 0) + 1;
    // fautes graves d'abord, puis fautes qui retirent des points, puis conseils
    const order = (id) => (RULES[id].critical ? 0 : RULES[id].advice ? 2 : 1);
    const rows = Object.entries(groups).sort((a, b) => order(a[0]) - order(b[0])).map(([id, n]) => {
      const r = RULES[id];
      return `<tr${r.advice ? ' class="advice"' : ''}><td><b>${esc(r.label)}</b>${n > 1 ? ` <span class="tag">× ${n}</span>` : ''}<div class="rep-why">${esc(r.why)}</div>${r.th ? `<button class="sec-link" data-act="review-th" data-th="${esc(r.th)}">Revoir la fiche « ${esc(THEORY.find((s) => s.t === r.th).w)} » ▸</button>` : ''}</td><td>${r.critical ? '<b class="bad">Échec</b>' : r.advice ? 'Conseil' : `−${r.pts * n}`}</td></tr>`;
    }).join('');
    // meilleur résultat (exercice terminé) et proposition de passer au niveau Normal
    const prevBest = this.best[ex.id];
    if (!ex.free && done && !failed && (prevBest === undefined || score > prevBest)) { this.best[ex.id] = score; store.set('best', this.best); this.buildExerciseCards(); }
    const ini = this.settings.drive === 'initiation';
    if (ini && !failed && (done || ex.free)) this.settings.cleanRuns = (this.settings.cleanRuns || 0) + 1;
    else if (failed) this.settings.cleanRuns = 0;
    store.set('settings', this.settings);
    const offer = ini && this.settings.cleanRuns >= 2 && !failed;
    $('#report-body').innerHTML = `<h2>Bilan · ${esc(ex.title)}</h2>
      <div class="rep-score ${pass ? 'good' : 'bad'}">${score}<small> / 100</small></div>
      <p class="quiz-verdict ${pass ? 'good' : 'bad'}">${failed ? `✖ Faute grave : ${esc(RULES[failed].label.toLowerCase())}.` : !done && !ex.free ? '↺ Exercice interrompu.' : pass ? '✔ Exercice réussi.' : `↺ Seuil de réussite non atteint (${this.settings.pass}).`}</p>
      <p class="meta">Durée : ${Math.floor(t / 60)} min ${t % 60} s${ex.free ? '' : ` · Étapes : ${Math.min(this.stepIdx, ex.steps.length)} / ${ex.steps.length}`}${ex.maxSwing !== undefined ? ` · Balancement maximal : ${fr(ex.maxSwing)}°` : ''} · Niveau ${ini ? 'Initiation' : 'Normal'}${!ex.free && this.best[ex.id] !== undefined ? ` · Meilleur résultat : ${this.best[ex.id]}` : ''}</p>
      ${offer ? '<div class="drive-offer"><b>Bravo : 2 exercices sans faute grave.</b> Passez au niveau Normal : le pont a ses 2 vitesses et la charge balance comme sur un vrai pont. <button class="primary" data-act="drive-normal">Passer au niveau Normal</button></div>' : ''}
      ${rows ? `<table class="rules-table rules-2col">${rows}</table>${Object.keys(groups).some((id) => RULES[id].advice) ? '<p class="meta">Les conseils ne retirent aucun point. Chaque conseil s\'affiche une seule fois pendant l\'exercice.</p>' : ''}` : '<p class="good"><b>Aucune faute : manœuvres sécuritaires.</b></p>'}`;
    this.showScreen('#report');
    this.sfx.setMotor(0);
  }

  // ------------------------------------------------------------- événements du simulateur
  onSimEvent(type, d) {
    if (this.mode === 'play') this.safety.onEvent(type, d);
    // charge déposée hors de la zone verte : le dire tout de suite (sinon l'apprenant attend sans savoir quoi faire)
    if (type === 'setdown' && this.mode === 'play' && this.ex && this.ex.zone && d.load === this.ex.load && !inZone(d.load, this.ex.zone, this.ex.zoneTol)) {
      this.toast('Charge hors de la zone verte. Remontez-la un peu, centrez-la au-dessus de la zone, puis déposez-la.', 'warn');
    }
    if (type === 'setdown' && this.mode === 'play' && this.ex && this.ex.zone && d.load === this.ex.load && inZone(d.load, this.ex.zone, this.ex.zoneTol)) {
      const e = Math.hypot(d.load.x - this.ex.zone.x, d.load.z - this.ex.zone.z);
      this.toast(`✔ Charge déposée à ${Math.round(e * 100)} cm du centre de la zone.`, 'good');
    }
    if (type === 'horn' && this.mode === 'demo') this.sfx.horn();
    if (type === 'impact') { this.sfx.thud(Math.min(1, (d.speed || 3) / 6)); this.shake = 0.6; }
    if (type === 'collide') this.sfx.thud(0.4);
    if (type === 'drop' || type === 'twoblock') this.sfx.snap();
    if (type === 'hit_person' && d.worker) d.worker.fall(d.load && d.load.x > d.worker.x ? -1 : 1);
    if (type === 'overload' && this.mode === 'play') this.sfx.buzz();
    if (type === 'fdc') this.sfx.tone(600, 0.15, 'square', 0.12);
  }

  // Un seul message à la fois, court. Un message plus important remplace le message affiché ; un message moins
  // important est ignoré si le message affiché est récent. L'explication (why) n'apparaît que pour une faute grave,
  // sur grand écran ; le bilan garde toutes les explications.
  toast(text, lvl = 'info', why = '') {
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
    el.innerHTML = esc(text) + (why && lvl === 'bad' && !phone ? `<small>${esc(why)}</small>` : '');
    box.appendChild(el);
    this.msg = { el, text, rank, t: now };
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 400); }, lvl === 'bad' ? 6000 : 3500);
  }

  // ------------------------------------------------------------- démonstrations
  startDemo(d) {
    this.ensure3D();
    if (this.mode === 'explore') this.explorer.exit(null);
    this.demo = d;
    this.mode = 'demo';
    this.showScreen(null);
    $('#menu').classList.add('hidden');
    $('#hud').classList.remove('hidden');
    document.body.classList.add('demo');
    this.demoRuns = [{ kind: 'bad', speed: 1 }, { kind: 'replay', speed: 0.4 }, { kind: 'good', speed: 1 }];
    this.buildTimeline();
    this.startRun(0);
    // carte de situation : la question avant le film
    const i = DEMOS.indexOf(d);
    $('#sc-num').textContent = String(i + 1).padStart(2, '0');
    $('#sc-of').textContent = `Démonstration ${i + 1} sur ${DEMOS.length}`;
    $('#sc-title').textContent = d.title;
    $('#demo-predict .dp-sub').textContent = d.predict;
    $('#dp-focus').textContent = d.focus || '';
    $('#demo-predict').classList.remove('hidden');
    this.demoPaused = true;
    this.syncDemoPlay();
    if (this.settings.narration) this.narrator.say(d.predict, true);
  }
  endPrediction() {
    if ($('#demo-predict').classList.contains('hidden')) return;
    $('#demo-predict').classList.add('hidden');
    this.setDemoPaused(false);
  }
  phaseOf(run) { return run.kind === 'good' ? this.demo.good : this.demo.bad; }
  startRun(r) {
    this.runIdx = r;
    const run = this.demoRuns[r], ph = this.phaseOf(run);
    this.world.clear();
    this.sim.reset({ x: 0, z: 0, hookY: 5 });
    this.safety.reset();
    this.safety.enabled = false;
    this.demoT = 0; this.acc = 0;
    this.fired = ph.script.map(() => false);
    ph.setup.call(ph, this);
    this.camSnap = true;
    this.capIdx = -1;
    const banner = $('#demo-phase');
    banner.className = run.kind === 'good' ? 'good' : run.kind === 'replay' ? 'bad replay' : 'bad';
    banner.innerHTML = `<span class="dp-title">Démonstration ${DEMOS.indexOf(this.demo) + 1} · ${esc(this.demo.title)}</span>`
      + (run.kind === 'replay' ? '🔁 Reprise au ralenti <small>pratique à risque</small>' : run.kind === 'bad' ? '⚠ Pratique à risque' : '✔ Bonne pratique');
    $('#demo-slowmo').classList.toggle('hidden', run.kind !== 'replay');
    $('#demo-cap').classList.remove('hidden');
    $('#dtl-kind').textContent = { bad: 'Pratique à risque', replay: 'Ralenti', good: 'Bonne pratique' }[run.kind];
    $('#dtl-kind').className = `dtl-kind ${run.kind}`;
    $$('#demo-tl .dtl-seg').forEach((b, k) => b.classList.toggle('on', k === r));
  }
  // un pas fixe de démonstration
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
  updateDemo(dt) {
    this.input.read();
    const run = this.demoRuns[this.runIdx], ph = this.phaseOf(run);
    if (!this.demoPaused) {
      this.acc += dt * run.speed;
      while (this.acc >= DT) { this.demoTick(); this.acc -= DT; }
    }
    // légende de la scène
    const caps = ph.caps || [];
    let ci = -1; caps.forEach((c, i) => { if (this.demoT >= c[0]) ci = i; });
    if (ci !== this.capIdx) {
      this.capIdx = ci;
      $('#demo-text').textContent = ci >= 0 ? caps[ci][1] : '';
      if (ci >= 0 && this.settings.narration && !this.demoPaused) this.narrator.say(caps[ci][1], run.kind !== 'replay');
    }
    this.syncTimeline();
    if (this.demoT >= ph.dur) {
      if (this.runIdx + 1 < this.demoRuns.length) this.startRun(this.runIdx + 1);
      else this.endDemo();
    }
  }
  setDemoPaused(p) { this.demoPaused = p; this.syncDemoPlay(); if (p) this.narrator.pause(); else if (this.narrator.paused) this.narrator.resume(); }
  syncDemoPlay() { const b = $('#demo-tl .dtl-play'); if (b) b.classList.toggle('paused', !!this.demoPaused); }
  demoDur(r) { const run = this.demoRuns[r]; return this.phaseOf(run).dur / run.speed; }
  demoPos() { let p = 0; for (let r = 0; r < this.runIdx; r++) p += this.demoDur(r); return p + this.demoT / this.demoRuns[this.runIdx].speed; }
  seekGlobal(pos) {
    let r = 0;
    pos = Math.max(0, pos);
    while (r < this.demoRuns.length - 1 && pos > this.demoDur(r)) { pos -= this.demoDur(r); r++; }
    this.startRun(r);
    const target = Math.min(this.phaseOf(this.demoRuns[r]).dur - 0.05, pos * this.demoRuns[r].speed);
    while (this.demoT < target) this.demoTick();
    this.camSnap = true;
    this.narrator.stop();
  }
  buildTimeline() {
    const el = $('#demo-tl'), k = DEMOS.indexOf(this.demo), n = DEMOS.length;
    const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="currentColor"/></svg>`;
    const label = { bad: 'Pratique à risque', replay: 'Ralenti', good: 'Bonne pratique' };
    el.innerHTML = `<div class="dtl-trans" role="group" aria-label="Lecture">
        <button class="dtl-btn" data-tl="prev" title="Début de la démonstration">${svg('M6 5h2v14H6zM20 5v14L9 12z')}</button>
        <button class="dtl-btn" data-tl="back" title="Reculer de 5 s">${svg('M11 6v12L3 12zM21 6v12l-8-6z')}</button>
        <button class="dtl-btn dtl-play" data-tl="play" title="Lecture ou pause (Échap)"><svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg><svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z" fill="currentColor"/></svg></button>
        <button class="dtl-btn" data-tl="fwd" title="Avancer de 5 s">${svg('M13 6v12l8-6zM3 6v12l8-6z')}</button>
        <button class="dtl-btn" data-tl="next" title="${k + 1 < n ? 'Démonstration suivante' : 'Terminer'}">${svg('M16 5h2v14h-2zM4 5v14l11-7z')}</button>
      </div>
      <div class="dtl-track"><div class="dtl-segs">${this.demoRuns.map((run, r) => `<button class="dtl-seg ${run.kind}" data-run="${r}" style="flex:${this.demoDur(r).toFixed(2)}" title="${label[run.kind]}"><i></i><span>${label[run.kind]}</span></button>`).join('')}</div>
        <input type="range" id="dtl-range" min="0" max="100" step="0.05" value="0" aria-label="Position dans la démonstration"></div>
      <span id="dtl-time" class="dtl-time">0:00</span><span class="dtl-dn">Démo ${k + 1} / ${n}</span>`;
    const at = (sel, f) => el.querySelector(sel).addEventListener('click', () => { this.endPrediction(); f(); });
    at('[data-tl="prev"]', () => { this.seekGlobal(0); this.setDemoPaused(false); });
    at('[data-tl="back"]', () => this.seekGlobal(this.demoPos() - 5));
    at('[data-tl="fwd"]', () => this.seekGlobal(this.demoPos() + 5));
    at('[data-tl="play"]', () => this.setDemoPaused(!this.demoPaused));
    at('[data-tl="next"]', () => { if (k + 1 < n) this.startDemo(DEMOS[k + 1]); else this.endDemo(); });
    el.querySelectorAll('[data-run]').forEach((b) => b.addEventListener('click', () => { this.endPrediction(); this.startRun(+b.dataset.run); this.setDemoPaused(false); }));
    const rg = $('#dtl-range');
    rg.addEventListener('input', () => { const tot = this.demoRuns.reduce((s, _, r) => s + this.demoDur(r), 0); this.endPrediction(); this.seekGlobal(rg.value / 100 * tot); });
  }
  syncTimeline() {
    const tot = this.demoRuns.reduce((s, _, r) => s + this.demoDur(r), 0), p = this.demoPos();
    const rg = $('#dtl-range');
    if (rg && document.activeElement !== rg) rg.value = (p / tot) * 100;
    const t = Math.floor(p);
    $('#dtl-time').textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  }
  endDemo() {
    const d = this.demo, di = DEMOS.indexOf(d), next = DEMOS[di + 1];
    this.demosSeen[d.id] = true; store.set('demosSeen', this.demosSeen);
    const card = $(`[data-demo="${di}"]`); if (card) card.classList.add('seen');
    this.mode = 'demo-end';
    $('#demo-cap').classList.add('hidden'); $('#demo-phase').classList.add('hidden'); $('#demo-slowmo').classList.add('hidden');
    $('#demo-end-body').innerHTML = `<p class="de-num">Démonstration ${di + 1} sur ${DEMOS.length}</p><h2>${d.icon} ${esc(d.title)}</h2>${next ? `<p class="de-next">Prochaine : ${di + 2}. ${esc(next.title)}</p>` : '<p class="de-next">Cette démonstration est la dernière.</p>'}<h4>À retenir</h4><ul>${d.lesson.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>`;
    $('#demo-next-btn').textContent = next ? 'Démonstration suivante ▶' : 'Quiz de prévention ▶';
    $('#demo-next-btn').dataset.act = next ? 'demo-next' : 'quiz-demos';
    $('#demo-next-btn').dataset.from = 'demo';
    this.showScreen('#demo-end');
    if (this.settings.narration) this.narrator.say('À retenir. ' + d.lesson.join(' '), true);
    this.syncSteps();
  }
  quitDemo(silent = false) {
    this.narrator.stop();
    ['#demo-cap', '#demo-phase', '#demo-slowmo', '#demo-predict'].forEach((s) => $(s).classList.add('hidden'));
    document.body.classList.remove('demo');
    this.world.clear(); this.sim.reset();
    this.mode = 'menu';
    $('#hud').classList.add('hidden');
    if (!silent) { this.showScreen('#menu'); this.selectTab('demo'); }
  }
}

addEventListener('DOMContentLoaded', () => {
  try {
    window.app = new App();
    startTypo();
  } catch (e) {
    console.error(e);
    document.getElementById('loading').textContent = 'Erreur : impossible de démarrer la formation. La formation exige WebGL. ' + e.message;
  }
});

void CAPACITY; void PARTS;
