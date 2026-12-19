// Génère les images des cartes (démonstrations, exercices) et l'image d'accueil à partir de la scène 3D.
// Usage : npm run build && node tools/cartes.js   (Playwright requis : npm i --no-save playwright)
// Les images sont écrites dans assets/cartes/ et assets/pont-roulant.png.
const path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const URL = 'file://' + path.join(ROOT, 'index.html');
// moment de la démonstration (s, phase « pratique à risque ») choisi pour la carte
const DEMO_T = [5.6, 4.25, 9.5];   // personne (pile au-dessus du poste), biais (élingueur coincé), entretien (pont poussé)

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 1 });
  p.on('pageerror', (e) => console.error('Erreur de la page :', e.message));
  await p.goto(URL);
  await p.waitForFunction(() => window.app && window.app.mode && window.app.ready3D);
  // tout masquer sauf la scène 3D
  await p.addStyleTag({ content: '#hud, #side-nav, #menu, #narr-ctl, .screen, #xp-label, #menu-flash { display: none !important; }' });
  const shot = async (file, type = 'jpeg') => {
    await p.waitForTimeout(400);
    await p.screenshot({ path: path.join(ROOT, file), type, ...(type === 'jpeg' ? { quality: 82 } : {}) });
    console.log('✔', file);
  };
  const n = await p.evaluate(() => app.DEMOS.length);
  for (let i = 0; i < n; i++) {
    await p.evaluate(([i, t]) => {
      app.narrator.setEnabled(false);
      app.startDemo(app.DEMOS[i]);
      app.demoWaitOff(); app.demoPaused = false;
      app.seekGlobal(t);
      app.setDemoPaused(true);
    }, [i, DEMO_T[i] || 4]);
    await shot(`assets/cartes/demo-${i}.jpg`);
    await p.evaluate(() => app.quitDemo(true));
  }
  const m = await p.evaluate(() => app.EXERCISES.length);
  for (let i = 0; i < m; i++) {
    await p.evaluate((i) => {
      app.ex = app.EXERCISES[i]; app.pendingFaults = [];
      if (app.pontier) app.pontier.hide();
      app.startPlay();
      // caméra fixe, à l'intérieur de la travée, centrée sur les charges et les zones de l'exercice
      app.mode = 'shot';
      const pts = [...app.world.loads, ...app.world.zones, { x: app.sim.x, z: app.sim.z }];
      const cx = pts.reduce((s, q) => s + q.x, 0) / pts.length, cz = pts.reduce((s, q) => s + q.z, 0) / pts.length;
      app.camera.position.set(cx - 10.5, 6.4, Math.min(7.8, cz + 6.5));
      app.camera.lookAt(cx, 1.2, cz);
    }, i);
    await shot(`assets/cartes/ex-${i}.jpg`);
    await p.evaluate(() => { app.mode = 'menu'; app.world.clear(); app.sim.reset(); app.camIdx = 0; });
  }
  // Remettre les étapes en ordre (Révision) : la scène de chaque procédure, vue par sa caméra (src/procedures.js, cam)
  const np = await p.evaluate(() => app.PROCEDURES.length);
  for (let i = 0; i < np; i++) {
    await p.evaluate((i) => {
      const pr = app.PROCEDURES[i];
      app.startProcedure(pr);
      app.mode = 'shot';
      app.camera.clearViewOffset();
      app.camera.fov = 34; app.camera.updateProjectionMatrix();   // plus serré que derrière le panneau : la carte est petite
      app.camera.position.set(...pr.cam.pos); app.camera.lookAt(...pr.cam.look);
    }, i);
    await shot(`assets/cartes/proc-${i}.jpg`);
    await p.evaluate(() => { app.proc = null; app.mode = 'menu'; app.world.clear(); app.sim.reset(); });
  }
  // image d'accueil : le pont seul, vue en plongée
  await p.setViewportSize({ width: 900, height: 700 });
  await p.evaluate(() => {
    app.mode = 'shot';
    app.camera.aspect = 900 / 700; app.camera.updateProjectionMatrix();
    app.sim.reset({ x: 0, z: -2, hookY: 4.2 });
    app.camera.position.set(-8.5, 6.6, 7.2); app.camera.lookAt(0, 5.6, -1.2);
  });
  await shot('assets/pont-roulant.png', 'png');
  await b.close();
})();
