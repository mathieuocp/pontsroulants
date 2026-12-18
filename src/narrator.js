// Narration de la formation, en français.
//   1. Voix préenregistrée (MP3 dans assets/voix/, voix neuronale fr-CA, vitesse 1,1) : générée par
//      GitHub Actions (tools/narration-texts.mjs + tools/gen-voices.py) à chaque changement de contenu.
//      La liste des enregistrements est dans assets/voix/index.js (window.VOIX : clé -> 1).
//   2. Sinon (texte nouveau pas encore enregistré, fichier introuvable) : voix de l'ordinateur.
// Une phrase à la fois ; si une nouvelle légende arrive pendant qu'on parle, elle attend la fin de la
// phrase en cours (seule la plus récente est gardée en attente).

import { clean, forVoice, voiceKey } from './voice-text.js';
import { alignVoice, charAt } from './voice-align.js';

export const VOICE_RATE = 1.1;
export const NARR_RATES = [0.8, 0.9, 1, 1.15, 1.3, 1.5];   // vitesses offertes (1 = vitesse normale)
// Voix offertes (comme le chariot) : enregistrements (dossier, liste dans la page) ; « appareil » = voix de l'ordinateur seulement
export const VOICES = {
  femme: { dir: 'assets/voix/', list: 'VOIX', label: 'Femme' },
  homme: { dir: 'assets/voix/homme/', list: 'VOIX_HOMME', label: 'Homme' },
  neutre: { dir: 'assets/voix/neutre/', list: 'VOIX_NEUTRE', label: 'Neutre' },
  appareil: { dir: '', list: null, label: "Voix de l'ordinateur" },
};
const MALE = /antoine|jean|thierry|claude|paul|henri|guillaume|thomas|nicolas|daniel|r[ée]my|j[ée]r[ôo]me|fabrice|male\b|homme/i;
const FEMALE = /sylvie|am[ée]lie|caroline|julie|denise|hortense|[ée]lo[iï]se|vivienne|audrey|aur[ée]lie|marie|chantal|female|femme/i;

// Note d'une voix du navigateur : français du Québec, puis voix neuronale / en ligne, puis voix locale
function score(v, kind) {
  if (!/^fr/i.test(v.lang)) return -1;
  let s = 0;
  // voix de l'ordinateur du même genre que la voix choisie, si possible
  if (kind === 'homme' && MALE.test(v.name)) s += 40;
  if ((kind === 'femme' || kind === 'neutre') && FEMALE.test(v.name)) s += 40;
  if (/natural|neural|online/i.test(v.name)) s += 20;
  else if (/google/i.test(v.name)) s += 10;
  if (/fr[-_]CA/i.test(v.lang)) s += 5;
  if (v.localService) s += 1;
  return s;
}

export class Narrator {
  constructor() {
    this.synth = typeof window !== 'undefined' && window.speechSynthesis ? window.speechSynthesis : null;
    this.enabled = true;
    this.voice = null;
    this.kind = 'femme';  // voix choisie (VOICES)
    this.current = null;
    this.pending = null;
    this.queue = [];      // suite du texte de la page, lue phrase après phrase
    this.rate = 1;        // vitesse choisie par l'utilisateur
    this.paused = false;
    this.onchange = null; // appelé quand la voix commence, s'arrête, est mise en pause ou reprend
    this.audio = typeof Audio !== 'undefined' ? new Audio() : null;
    if (this.audio) this.audio.preload = 'auto';
    if (this.synth) {
      this.pickWeb = () => {
        const vs = this.synth.getVoices().filter((v) => score(v, this.kind) >= 0).sort((a, b) => score(b, this.kind) - score(a, this.kind));
        this.voice = vs[0] || null;
      };
      this.pickWeb();
      this.synth.addEventListener?.('voiceschanged', this.pickWeb);
    }
  }

  // Choix de la voix (Réglages) : femme, homme, neutre ou voix de l'ordinateur (« enregistree » = ancien choix = femme)
  setVoice(kind) { this.kind = VOICES[kind] ? kind : 'femme'; if (this.pickWeb) this.pickWeb(); this.stop(); }
  get recordings() { const v = VOICES[this.kind] || VOICES.femme; return (v.list && typeof window !== 'undefined' && window[v.list]) || {}; }
  get dir() { return (VOICES[this.kind] || VOICES.femme).dir; }
  get recordedCount() { return Object.keys(this.recordings).length; }
  hasRecording(t) { return !!this.recordings[voiceKey(t)]; }

  get available() { return !!this.audio || !!this.synth; }
  get speaking() { return !!(this.current || this.pending || this.queue.length); }
  // La voix parle encore, et pour de vrai (demande 282 : la suite attend toujours la fin de la phrase).
  // Garde-fou si l'audio échoue sans prévenir : une phrase qui dure plus de deux fois son temps de lecture
  // estimé (13 caractères par seconde à vitesse 1), plus 10 s (comme le chariot), n'est plus attendue (elle n'est pas coupée). La pause ne compte pas.
  get busy() {
    if (!this.speaking) return false;
    if (!this.current || this.paused) return true;
    const len = (this.curText || '').length;   // phrase en cours ; la suivante remet le compteur à zéro
    return Date.now() - this.startT - (this.pausedMs || 0) < (2 * len / (13 * (this.rate || 1)) + 10) * 1000;
  }

  clean(t) { return clean(t); }

  // Précharge les enregistrements des phrases à venir (le navigateur les met en cache)
  prepare(texts = []) {
    if (!this.enabled || typeof Audio === 'undefined') return;
    for (const t of texts) {
      const k = voiceKey(t);
      if (this.recordings[k]) { const a = new Audio(); a.preload = 'auto'; a.src = this.dir + k + '.mp3'; }
    }
  }

  // interrupt : coupe ce qui se dit (changement de scène) ; sinon la phrase attend la fin de la précédente
  say(text, interrupt = false) {
    if (!this.enabled) return;
    const t = clean(text);
    if (!t) return;
    if (interrupt) this.stop();
    if (this.current) { this.pending = t; return; }
    this.start(t);
  }

  // Phrase d'une démonstration, dite après la précédente (demande 282) : la suite n'est appelée qu'une fois la
  // voix libre (busy) ; une phrase restée bloquée (audio en panne, garde-fou de busy) est alors remplacée.
  sayNext(text) { this.say(text, this.speaking && !this.busy); }

  // Lit plusieurs textes à la suite (intro de la page, puis son contenu) ; coupe ce qui se disait
  // onitem(i) : appelé quand la voix commence la partie i (surbrillance du point lu) ; -1 à la fin
  sayAll(texts, onitem = null) {
    if (!this.enabled) return;
    const list = texts.map((x) => clean(x)).filter(Boolean);
    if (!list.length) return;
    this.stop();
    this.queue = list.slice(1);
    this.itemCb = onitem; this.itemIdx = 0;
    if (onitem) onitem(0);
    this.start(list[0]);
  }
  itemEnd() { const cb = this.itemCb; this.itemCb = null; if (cb) cb(-1); }

  // Vitesse de lecture (enregistrements et voix de l'ordinateur), appliquée aussi à la phrase en cours
  setRate(r) {
    this.rate = r;
    if (this.audio) this.audio.playbackRate = r;
  }

  changed() { if (this.onchange) this.onchange(); }

  // Avancement de la partie en cours (0 à 1) : temps de l'enregistrement, ou caractères déjà dits par la voix
  // de l'ordinateur ; sert à éclairer ce que le narrateur nomme (sections de l'accueil, comme le chariot)
  progress() {
    if (!this.current) return 0;
    if (this.webLen) return Math.min(1, (this.webPos || 0) / this.webLen);
    const a = this.audio;
    // enregistrement aligné sur son texte (pauses de la voix = ponctuation) : position exacte dans le texte
    if (a && this.curUrl && !(this.aligns && this.curUrl in this.aligns)) this.alignRecording(this.curUrl, this.curText || '');
    const al = this.aligns && this.aligns[this.curUrl];
    if (a && al && al.marks) return Math.min(1, charAt(al.marks, a.currentTime) / al.len);
    return a && a.duration > 0 && isFinite(a.duration) ? a.currentTime / a.duration : 0;
  }

  // Analyse d'un enregistrement (une seule fois) : repères temps ↔ caractères
  alignRecording(url, txt) {
    this.aligns = this.aligns || {};
    if (url in this.aligns || typeof fetch === 'undefined' || typeof OfflineAudioContext === 'undefined') return;
    this.aligns[url] = null;
    fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error('voix'))))
      .then((buf) => new OfflineAudioContext(1, 1, 22050).decodeAudioData(buf))
      .then((ab) => { this.aligns[url] = { marks: alignVoice(ab.getChannelData(0), ab.sampleRate, txt), len: txt.length || 1 }; })
      .catch(() => {});
  }

  start(t) {
    const token = {};
    this.current = token;
    this.paused = false;
    this.startT = Date.now(); this.pausedMs = 0; this.pausedAt = 0;
    this.changed();
    const done = () => {
      if (this.current !== token) return;
      this.current = null;
      if (this.pending) { const n = this.pending; this.pending = null; this.itemEnd(); this.start(n); } else if (this.queue.length) { this.itemIdx++; if (this.itemCb) this.itemCb(this.itemIdx); this.start(this.queue.shift()); } else { this.itemEnd(); this.changed(); }
    };
    const k = voiceKey(t);
    this.webLen = 0; this.curUrl = null; this.curText = forVoice(t); this.curClean = t;
    if (this.audio && this.recordings[k]) {
      const fallback = () => { if (this.current === token) this.speakWeb(t, done); };
      this.audio.onended = done;
      this.audio.onerror = fallback;
      this.audio.src = this.dir + k + '.mp3';
      this.curUrl = this.audio.src;
      this.audio.playbackRate = this.rate;
      this.audio.defaultPlaybackRate = this.rate;
      this.audio.play().catch(fallback);
      return;
    }
    this.speakWeb(t, done);
  }

  // Voix de l'ordinateur : une phrase par énoncé (Chrome interrompt les énoncés de plus de ≈ 15 s,
  // ce qui coupait la lecture au milieu du texte d'une page)
  speakWeb(t, done) {
    if (!this.synth) { done(); return; }
    const token = this.current;
    const parts = forVoice(t).match(/[^.!?…:;]+[.!?…:;]*\s*/g) || [forVoice(t)];
    this.webLen = forVoice(t).length; this.webPos = 0;
    let base = 0;
    const next = () => {
      if (this.current !== token) return;
      const p = parts.shift();
      if (p) { this.webPos = base; base += p.length; }
      if (!p || !p.trim()) { if (!parts.length) done(); else next(); return; }
      const u = new SpeechSynthesisUtterance(p.trim());
      u.lang = this.voice ? this.voice.lang : 'fr-CA';
      if (this.voice) u.voice = this.voice;
      u.rate = VOICE_RATE * this.rate;
      const from = this.webPos;
      u.onboundary = (e) => { if (this.current === token) this.webPos = from + (e.charIndex || 0); };
      u.onend = () => (parts.length ? next() : done());
      u.onerror = done;
      this.synth.speak(u);
    };
    next();
  }

  stop() {
    const was = !!this.current;
    this.pending = null;
    this.queue = [];
    this.current = null;
    this.paused = false;
    this.itemEnd();
    if (this.synth) this.synth.cancel();
    if (this.audio) { this.audio.onended = null; this.audio.onerror = null; this.audio.pause(); }
    if (was) this.changed();
  }

  // Pause : la phrase en cours s'arrête là où elle est et reprend au même endroit
  pause() {
    if (!this.current || this.paused) return;
    this.paused = true; this.pausedAt = Date.now();
    if (this.audio && !this.audio.paused) this.audio.pause();
    if (this.synth && this.synth.speaking) this.synth.pause();
    this.changed();
  }

  resume() {
    if (!this.paused) return;
    this.paused = false;
    if (this.pausedAt) { this.pausedMs = (this.pausedMs || 0) + Date.now() - this.pausedAt; this.pausedAt = 0; }
    if (this.audio && this.audio.src && this.audio.paused && this.current) this.audio.play().catch(() => {});
    if (this.synth) this.synth.resume();
    this.changed();
  }

  setEnabled(on) {
    this.enabled = on;
    if (!on) this.stop();
  }
}
