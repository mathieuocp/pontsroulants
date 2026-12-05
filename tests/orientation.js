// Vérification de l'orientation : vues 3D des pièces, caméras de conduite, boîte de commande, plan.
// Usage : npm run build, puis npm run test:orientation. Lire le rapport (log.txt) et les captures dans tests/captures/orientation.
// Attendu : vue Face = du sud, est à droite ; Côté = de l'est, nord à droite ; caméras : E = droite, N = haut (dessus) ;
// boîte de commande : boutons vers le sud (vers l'opérateur) ; plan : nord en haut, est à droite.
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const OUT = process.argv[2] || path.join(__dirname, 'captures', 'orientation');
fs.mkdirSync(OUT, { recursive: true });
const log = [];
const say = (m) => { log.push(m); console.log(m); };

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file://' + path.join(ROOT, 'index.html'));
  await p.waitForFunction(() => window.app && window.app.mode);
  // projection d'un point du monde dans la vue (coordonnées normalisées -1..1 ; x vers la droite, y vers le haut)
  await p.evaluate(() => { window.__pr = (x, y, z) => { const v = app.camera.position.clone().set(x, y, z); app.camera.updateMatrixWorld(); v.project(app.camera); return [+v.x.toFixed(2), +v.y.toFixed(2)]; }; });

  // ---- vue 3D des pièces
  await p.evaluate(() => app.selectTab('discover'));
  await p.waitForTimeout(400);
  for (const v of ['iso', 'face', 'cote', 'dessous']) {
    await p.evaluate((v) => { app.explorer.overview(); app.explorer.setView(v); app.explorer.snap = true; }, v);
    await p.waitForTimeout(600);
    const r = await p.evaluate(() => ({ cam: app.camera.position.toArray().map((n) => +n.toFixed(1)), c: __pr(0, 8.8, 0), est: __pr(0, 8.8, 8), nord: __pr(8, 8.8, 0) }));
    const dx = (a) => +(a[0] - r.c[0]).toFixed(2);
    say(`vue ${v} : caméra ${JSON.stringify(r.cam)} ; à l'écran, l'est (+z) est à ${dx(r.est) > 0 ? 'DROITE' : 'GAUCHE'} (${dx(r.est)}), le nord (+x) à ${dx(r.nord) > 0.05 ? 'DROITE' : dx(r.nord) < -0.05 ? 'GAUCHE' : 'devant/derrière'} (${dx(r.nord)})`);
    await p.screenshot({ path: path.join(OUT, `piece-vue-${v}.png`) });
  }
  for (const id of ['boite', 'plaque', 'marques', 'sectionneur', 'klaxon', 'collecteur']) {
    await p.evaluate((id) => { app.explorer.setFilter('all'); app.explorer.select(app.PARTS.findIndex((x) => x.id === id)); app.explorer.setView('proche'); app.explorer.snap = true; }, id);
    await p.waitForTimeout(700);
    await p.screenshot({ path: path.join(OUT, `piece-gros-plan-${id}.png`) });
  }
  // boîte de commande : face des boutons vers la caméra ?
  const pend = await p.evaluate(() => {
    app.explorer.select(app.PARTS.findIndex((x) => x.id === 'boite'));
    const g = app.crane.pendant; g.updateMatrixWorld();
    const n = app.camera.position.clone().set(0, 0, 1).transformDirection(g.matrixWorld);   // normale de la face avant (boutons)
    return n.toArray().map((v) => +v.toFixed(2));
  });
  say(`boîte de commande : normale de la face des boutons (monde) = ${JSON.stringify(pend)} (attendu [-1,0,0] : vers le sud, vers l'opérateur)`);
  await p.evaluate(() => app.explorer.exit('ex'));

  // ---- conduite : caméras et commandes
  const keyTest = async (cam, key, label) => {
    await p.evaluate((cam) => { app.ex = app.EXERCISES[6]; app.pendingFaults = []; app.startPlay(); app.world.workers.forEach((w) => { w.g.position.set(30, 0, 30); }); app.sim.x = 0; app.sim.z = 0; app.sim.hookY = 4; app.camIdx = cam; app.action('camera'); app.camIdx = cam; app.opPos = null; }, cam);
    await p.waitForTimeout(900);
    const before = await p.evaluate(() => ({ s: [app.sim.x, app.sim.z], h: __pr(app.crane.hookPos.x, app.crane.hookPos.y, app.crane.hookPos.z), ref: __pr(0, 0, 0) }));
    await p.keyboard.down(key); await p.waitForTimeout(1500); await p.keyboard.up(key);
    const after = await p.evaluate(() => ({ s: [app.sim.x, app.sim.z], h: __pr(app.crane.hookPos.x, app.crane.hookPos.y, app.crane.hookPos.z), ref: __pr(0, 0, 0), cam: app.camera.position.toArray().map((n) => +n.toFixed(1)) }));
    // déplacement du crochet par rapport au plancher (repère fixe : origine), à l'écran
    const rel = (o) => [o.h[0] - o.ref[0], o.h[1] - o.ref[1]];
    const d = [+(rel(after)[0] - rel(before)[0]).toFixed(2), +(rel(after)[1] - rel(before)[1]).toFixed(2)];
    const dm = [+(after.s[0] - before.s[0]).toFixed(2), +(after.s[1] - before.s[1]).toFixed(2)];
    say(`caméra ${['opérateur', "vue d'ensemble", 'dessus'][cam]} · ${label} : monde Δx(nord)=${dm[0]} Δz(est)=${dm[1]} ; écran (crochet / plancher) Δ=${JSON.stringify(d)}`);
    await p.screenshot({ path: path.join(OUT, `conduite-cam${cam}-${label.replace(/\W+/g, '')}.png`) });
  };
  // caméras : on déplace le pont ou le chariot de 2 m, puis on compare la position du crochet au plancher, à l'écran
  for (const cam of [0, 2]) {
    for (const [dxw, dzw, lab] of [[0, 2, 'est (E, fleche droite)'], [2, 0, 'nord (N, fleche haut)']]) {
      const r = await p.evaluate(([cam, dxw, dzw]) => {
        app.ex = app.EXERCISES[6]; app.pendingFaults = []; app.startPlay(); app.input.enabled = false;
        app.camIdx = cam; app.opPos = null;
        // caméra placée une fois (crochet au centre), puis fixe : on regarde où va le crochet à l'écran
        const snap = (move) => { app.crane.update(app.simState(), 0); if (move) { app.opPos = null; app.updateCamera(1); } app.camera.updateMatrixWorld(); const h = app.crane.hookPos; return __pr(h.x, h.y, h.z); };
        app.sim.x = 0; app.sim.z = 0; app.sim.hookY = 4; const b0 = snap(true);
        app.sim.x = dxw; app.sim.z = dzw; const b1 = snap(false);
        return [+(b1[0] - b0[0]).toFixed(3), +(b1[1] - b0[1]).toFixed(3)];
      }, [cam, dxw, dzw]);
      const hor = r[0] > 0.01 ? 'vers la DROITE' : r[0] < -0.01 ? 'vers la GAUCHE' : 'pas de côté';
      const ver = r[1] > 0.01 ? 'vers le HAUT' : r[1] < -0.01 ? 'vers le BAS' : 'pas en hauteur';
      say(`caméra ${['opérateur', "vue d'ensemble", 'dessus'][cam]} · crochet déplacé de 2 m vers le ${lab} : à l'écran, il va ${hor}, ${ver} (${r})`);
    }
    await p.evaluate(() => { app.sim.x = -4; app.sim.z = 3; app.lastHud = 0; });
    await p.waitForTimeout(800);
    await p.screenshot({ path: path.join(OUT, `conduite-camera-${cam}.png`) });
  }
  // boîte de commande à l'écran
  for (const [pd, lab] of [['n', 'N'], ['s', 'S'], ['e', 'E'], ['o', 'O'], ['up', 'Monter'], ['down', 'Descendre']]) {
    await p.evaluate(() => { app.ex = app.EXERCISES[6]; app.pendingFaults = []; app.startPlay(); app.sim.x = 0; app.sim.z = 0; app.sim.hookY = 4; });
    const a = await p.evaluate(() => [app.sim.x, app.sim.z, app.sim.hookY]);
    const bb = await p.locator(`#pendant [data-pd="${pd}"]`).boundingBox();
    await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down(); await p.waitForTimeout(1200); await p.mouse.up();
    const c = await p.evaluate(() => [app.sim.x, app.sim.z, app.sim.hookY]);
    say(`boîte de commande ${lab} : Δx(nord)=${(c[0] - a[0]).toFixed(2)} Δz(est)=${(c[1] - a[1]).toFixed(2)} Δy=${(c[2] - a[2]).toFixed(2)}`);
  }
  // plan : position du crochet sur le plan quand il est au nord-est
  await p.evaluate(() => { app.sim.x = 15; app.sim.z = 6; app.camIdx = 0; app.lastHud = 0; app.updateHud(); });
  await p.waitForTimeout(300);
  await p.locator('#map-panel').screenshot({ path: path.join(OUT, 'plan-crochet-nord-est.png') });
  say('plan : capture avec le crochet au nord-est (x = 15, z = 6) : le point bleu doit être en haut à droite');
  await b.close();
  if (errs.length) say('ERREURS : ' + errs.join(' | '));
  fs.writeFileSync(path.join(OUT, 'log.txt'), log.join('\n'));
})();
