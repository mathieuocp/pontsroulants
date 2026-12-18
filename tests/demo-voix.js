// Démonstrations et voix (demande 282, les quatre formations) :
//  (a) la fenêtre de fin (bilan de la mission, écran de fin d'une situation) ne s'ouvre jamais pendant une phrase :
//      voix simulée très lente, chaque phrase doit être dite jusqu'au bout, dans l'ordre, sans en sauter une ;
//  (b) aucun arrêt de la voix (stop) pendant une phrase sans action du participant ;
//  (c) sur téléphone couché, la légende ne couvre pas le centre de la scène ;
//  (d) la pause puis la reprise (Continuer, Lecture) ne font pas reculer le temps de la démonstration.
// Usage : npm run build, puis node tests/demo-voix.js [dossier des captures] (Playwright requis). Code 1 en cas d'échec.
const fs = require('fs');
const path = require('path');
const { chromium, devices } = require('playwright');

const out = path.resolve(process.argv[2] || path.join(__dirname, 'captures', 'demo-voix'));
fs.mkdirSync(out, { recursive: true });
const url = 'file://' + path.resolve(__dirname, '..', 'index.html');
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); console.log(`${c ? '✔' : '✖'} ${m}`); };

// Voix simulée : chaque phrase dure (longueur / cps) secondes de démonstration ; avance avec voice.tick(dt).
// stop() pendant une phrase sans action du participant = phrase coupée.
function fakeVoice(cps) {
  const a = window.app, N = a.narrator, log = [];
  a.settings.sound = true; a.settings.narration = true; N.enabled = true;
  const V = window.__voice = { log, cuts: [], user: false, left: 0 };
  N.start = function (t) {
    this.current = {}; this.paused = false; this.curText = t; this.startT = Date.now(); this.pausedMs = 0;
    V.left = t.length / cps; log.push({ t, done: false });
  };
  const stop0 = N.stop.bind(N);
  N.stop = function () {
    if (this.current && log.length) { if (V.user) log[log.length - 1].user = true; else V.cuts.push(log[log.length - 1].t); }
    stop0();
  };
  V.tick = (dt) => {
    if (!N.current || N.paused) return;
    V.left -= dt;
    if (V.left > 0) return;
    log[log.length - 1].done = true; N.current = null;
    if (N.pending) { const n = N.pending; N.pending = null; N.start(n); } else if (N.queue.length) N.start(N.queue.shift());
  };
}

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });

  // ---------------------------------------------------------------- (a, b, d) démonstration d'une mission
  {
    const c = await b.newContext({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 });
    const p = await c.newPage();
    await p.addInitScript(() => localStorage.setItem('pont-tourSeen', 'true'));
    const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(url);
    await p.waitForFunction(() => window.app && window.app.ready3D, null, { timeout: 90000 });
    await p.evaluate(fakeVoice.toString().replace(/^function fakeVoice/, 'window.__fv = function') + ';');
    const r = await p.evaluate(() => {
      window.__fv(6);   // 6 caractères par seconde : beaucoup plus lent que la vraie voix
      const a = window.app, V = window.__voice;
      V.user = true; a.startAuto(); V.user = false;
      const res = { openedWhileSpeaking: false, back: false, paused: false, n: 0 };
      let t0 = -1;
      for (let i = 0; i < 60 * 900 && a.mode === 'play'; i++) {
        // (d) pause, puis reprise, au milieu de la démonstration
        if (i === 60 * 40) {
          const e = a.elapsed, x = a.sim.x;
          a.action('pause'); for (let k = 0; k < 120; k++) V.tick(1 / 60);
          res.paused = a.mode === 'pause' && a.narrator.paused;
          a.action('pause');
          res.back = a.elapsed < e || Math.abs(a.sim.x - x) > 1e-6;
        }
        V.tick(1 / 60);
        if (a.elapsed < t0) res.back = true;
        t0 = a.elapsed;
        a.updatePlay(1 / 60);
        if (a.mode === 'report' && a.narrator.current) res.openedWhileSpeaking = true;
        res.n = i;
      }
      res.mode = a.mode;
      res.report = !document.getElementById('report').classList.contains('hidden');
      res.log = V.log; res.cuts = V.cuts;
      return res;
    });
    const { missionTexts } = await import('../src/pilote.js');
    const said = r.log.map((x) => x.t), want = missionTexts();
    ok(r.mode === 'report' && r.report, `mission : le bilan s'ouvre à la fin (${r.mode}, ${Math.round(r.n / 60)} s)`);
    ok(!r.openedWhileSpeaking, 'mission : le bilan ne s\'ouvre pas pendant une phrase');
    ok(r.log.every((x) => x.done), `mission : chaque phrase est dite jusqu'au bout (${r.log.filter((x) => !x.done).map((x) => x.t).join(' | ') || 'toutes'})`);
    ok(want.every((t, i) => said[i] && said[i].startsWith(t.slice(0, 20))) && said.length === want.length, `mission : ${want.length} phrases dites dans l'ordre, aucune sautée (${said.length} dites)`);
    ok(!r.cuts.length, `mission : aucune phrase coupée sans action du participant (${r.cuts.join(' | ') || 'aucune'})`);
    ok(r.paused && !r.back, 'mission : la pause fige la scène et la voix ; la reprise ne recule pas');
    ok(!errs.length, `mission : aucune erreur JavaScript ${errs.join(' ; ')}`);

    // ---------------------------------------------------------------- (a, b, d) films de la section Prévention
    const n = await p.evaluate(() => window.app.DEMOS.length);
    for (let k = 0; k < n; k++) {
      const f = await p.evaluate((k) => {
        const a = window.app, V = window.__voice;
        V.log.length = 0; V.cuts.length = 0;
        V.user = true; a.startDemo(a.DEMOS[k]); a.setDemoPaused(false); V.user = false;
        const res = { openedWhileSpeaking: false, back: false, n: 0 };
        let pos = 0;
        for (let i = 0; i < 60 * 600 && a.mode === 'demo'; i++) {
          if (i === 60 * 12) {   // (d) pause puis lecture : le film reprend au même instant
            const q = a.demoPos();
            a.setDemoPaused(true); for (let j = 0; j < 90; j++) { V.tick(1 / 60); a.updateDemo(1 / 60); }
            a.setDemoPaused(false);
            if (a.demoPos() < q - 1e-6) res.back = true;
          }
          V.tick(1 / 60);
          a.updateDemo(1 / 60);
          const run = a.demoRuns[a.runIdx];
          // le passage suivant recommence au début de sa scène : on ne compare que dans un même passage
          const q = a.mode === 'demo' ? a.demoPos() : pos;
          if (a.mode === 'demo' && !a.demoRetenir && q < pos - 1e-6 && run) res.back = true;
          pos = q;
          if (a.mode === 'demo-end' && a.narrator.current) res.openedWhileSpeaking = true;
          res.n = i;
        }
        res.mode = a.mode; res.log = V.log.map((x) => ({ ...x })); res.cuts = V.cuts.slice();
        return res;
      }, k);
      ok(f.mode === 'demo-end', `film ${k + 1} : l'écran de fin s'ouvre (${f.mode}, ${Math.round(f.n / 60)} s)`);
      ok(!f.openedWhileSpeaking && f.log.every((x) => x.done || x.user), `film ${k + 1} : chaque phrase est dite jusqu'au bout avant l'écran de fin (${f.log.filter((x) => !x.done).map((x) => x.t).join(' | ') || 'toutes'})`);
      ok(f.log.length && f.log[f.log.length - 1].t.startsWith('À retenir'), `film ${k + 1} : « À retenir » est la dernière phrase`);
      ok(!f.cuts.length, `film ${k + 1} : aucune phrase coupée sans action du participant (${f.cuts.join(' | ') || 'aucune'})`);
      ok(!f.back, `film ${k + 1} : la pause puis la lecture ne font pas reculer le film`);
    }
    await c.close();
  }

  // ---------------------------------------------------------------- (c) légende sur téléphone et à l'ordinateur
  const DEV = [
    ['iphone-paysage-844', { ...devices['iPhone 13 landscape'], viewport: { width: 844, height: 390 } }],
    ['iphone-paysage', devices['iPhone 13 landscape']],
    ['iphone-portrait', devices['iPhone 13']],
    ['ipad-paysage', devices['iPad (gen 7) landscape']],
    ['portable-1366', { viewport: { width: 1366, height: 768 } }],
  ];
  for (const [name, dev] of DEV) {
    const c = await b.newContext({ ...dev, deviceScaleFactor: 1 });
    const p = await c.newPage();
    await p.addInitScript(() => localStorage.setItem('pont-tourSeen', 'true'));
    await p.goto(url);
    await p.waitForFunction(() => window.app && window.app.ready3D, null, { timeout: 90000 });
    await p.evaluate(() => { const a = window.app; a.narrator.setEnabled(false); a.startAuto(); for (let i = 0; i < 240; i++) a.updatePlay(1 / 60); });
    await p.waitForTimeout(600);
    const m = await p.evaluate(() => {
      const W = innerWidth, H = innerHeight, rh = document.querySelector('#rotate-hint');
      if (rh && getComputedStyle(rh).display !== 'none') return { rotate: true };
      const e = document.getElementById('hud-steps').getBoundingClientRect();
      const stop = document.getElementById('auto-stop'), sr = stop && stop.getBoundingClientRect();
      const card = [...document.querySelectorAll('.auto-cap')].some((x) => !x.classList.contains('hidden') && x.getBoundingClientRect().width > 0);
      const hit = e.left < W * 2 / 3 && e.right > W / 3 && e.top < H * 2 / 3 && e.bottom > H / 3;
      return { W, H, h: e.height, hit, text: document.getElementById('step-text').textContent, stop: !!(sr && sr.width > 10 && sr.height > 10), card };
    });
    await p.screenshot({ path: path.join(out, `mission-${name}.png`) });
    if (m.rotate) console.log(`· ${name} : mission au simulateur en paysage seulement (écran « Tournez votre appareil »)`);
    else {
      ok(!m.card, `${name} : aucune carte de démonstration sur la scène`);
      ok(!m.hit || m.h < m.H * 0.25, `${name} : la légende ne couvre pas le centre de la scène (hauteur ${Math.round(m.h)} px sur ${m.H})`);
      ok(/crochet/.test(m.text), `${name} : la phrase dite est écrite dans « À faire maintenant »`);
      ok(m.stop, `${name} : le bouton Arrêter est visible`);
    }
    // film de Prévention : la description reste hors du film
    await p.evaluate(() => { const a = window.app; a.backToMenu('demo'); a.startDemo(a.DEMOS[0]); a.setDemoPaused(false); for (let i = 0; i < 300; i++) a.updateDemo(1 / 60); });
    await p.waitForTimeout(600);
    const f = await p.evaluate(() => {
      const r = (s) => { const e = document.querySelector(s); return e && !e.classList.contains('hidden') ? e.getBoundingClientRect() : null; };
      const film = r('#demo-film'), over = ['#demo-side', '#demo-cap'].map(r).filter(Boolean).some((x) => x.left < film.right - 2 && x.right > film.left + 2 && x.top < film.bottom - 2 && x.bottom > film.top + 2);
      return { over, film: !!film };
    });
    await p.screenshot({ path: path.join(out, `film-${name}.png`) });
    ok(f.film && !f.over, `${name} : la légende du film ne couvre pas le film`);
    await c.close();
  }
  await b.close();
  console.log(fails.length ? `\n${fails.length} échec(s). Captures : ${out}` : `\nDémonstrations et voix : tout est correct. Captures : ${out}`);
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
