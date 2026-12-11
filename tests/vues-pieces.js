// npm run test:vues — vue 3D des pièces : pour chaque pièce, sur ordinateur (catalogue) et sur iPhone (paysage),
// le centre de la pièce tombe au centre de la zone 3D visible (pas sous un panneau), la pièce a une taille
// raisonnable et elle n'est pas cachée par une autre pièce (lancer de rayon : au moins le quart des points de la
// pièce sont vus directement ; les petites pièces voisines, comme les lettres ou les butoirs, en cachent une partie). Après une rotation et un zoom,
// la pièce reste au centre (centre de rotation = la pièce).
const path = require('path');
const { chromium, devices } = require('playwright');
const ROOT = path.resolve(__dirname, '..');

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  let fail = 0;
  const DEV = [['bureau 1366×768', { viewport: { width: 1366, height: 768 } }], ['iPhone paysage', { ...devices['iPhone 13 landscape'], deviceScaleFactor: 1 }]];
  for (const [name, dev] of DEV) {
    const c = await b.newContext({ ...dev, reducedMotion: 'reduce' });
    const p = await c.newPage();
    await p.addInitScript(() => localStorage.setItem("pont-tourSeen", "true"));   // visite guidée : testée à part
    p.on('pageerror', (e) => { console.log('ÉCHEC erreur JS', e.message); fail++; });
    await p.goto('file://' + path.join(ROOT, 'index.html'));
    await p.waitForFunction(() => window.app && window.app.mode && window.app.ready3D, null, { timeout: 120000 });
    await p.evaluate(() => { app.selectTab('discover'); app.explorer.setFilter('all'); });
    await p.waitForTimeout(500);
    const frames = () => p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
    const ids = await p.evaluate(() => app.PARTS.map((x) => x.id));
    for (const id of ['(vue d\'ensemble)', ...ids]) {
      await p.evaluate((id) => { const e = app.explorer; if (id[0] === '(') e.overview(); else e.select(app.PARTS.findIndex((x) => x.id === id)); e.snap = true; }, id);
      await frames();
      const r = await p.evaluate(() => app.explorer.probe());
      const [zx, zy, zw, zh] = r.zone;
      const dx = Math.abs(r.center[0] - (zx + zw / 2)) / zw, dy = Math.abs(r.center[1] - (zy + zh / 2)) / zh;
      const ok = dx < 0.06 && dy < 0.06 && r.share > 0.2 && r.share < 0.98 && r.visible >= 0.25;
      if (!ok) fail++;
      console.log(`${ok ? 'OK   ' : 'ÉCHEC'} ${name} · ${id} — centre à ${(dx * 100).toFixed(0)} % / ${(dy * 100).toFixed(0)} % du milieu, taille ${Math.round(r.share * 100)} %, visible ${Math.round(r.visible * 100)} %`);
    }
    // rotation et zoom : la pièce reste au centre
    await p.evaluate(() => { const e = app.explorer; e.select(app.PARTS.findIndex((x) => x.id === 'palan')); e.snap = true; });
    await frames();
    await p.evaluate(() => { const e = app.explorer; e.orbit.yaw += 0.8; e.orbit.pitch -= 0.2; e.orbit.dist *= 0.7; e.snap = true; });
    await frames();
    const r = await p.evaluate(() => app.explorer.probe());
    const [zx, zy, zw, zh] = r.zone;
    const ok = Math.abs(r.center[0] - (zx + zw / 2)) < zw * 0.06 && Math.abs(r.center[1] - (zy + zh / 2)) < zh * 0.06;
    if (!ok) fail++;
    console.log(`${ok ? 'OK   ' : 'ÉCHEC'} ${name} · après rotation et zoom, la pièce reste au centre`);
    await c.close();
  }
  await b.close();
  console.log(fail ? `${fail} échec(s)` : 'Vues des pièces : tout est correct.');
  process.exit(fail ? 1 : 0);
})();
