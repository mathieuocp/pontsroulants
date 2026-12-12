// npm run test:orientation — vérifie l'orientation : vues 3D, caméras de conduite, textes 3D, commandes, plan, accueil.
// Repère : x = pont (nord = +x), z = chariot (est = +z), y = hauteur. L'opérateur est au sud et regarde vers le nord :
// l'est est à DROITE de l'écran. Le plan et la vue de dessus : nord en haut, est à droite.
// Chaque vérification est une assertion (code de sortie 1 en cas d'échec). Les captures (tests/captures/orientation/)
// servent à la vérification visuelle : lettres lisibles, flèches dans le bon sens.
// Méthode : on lit les axes de la caméra (droite = colonne 0, haut = colonne 1 de matrixWorld) et les axes des textes
// 3D (droite du texte = +x local, haut = +y local, face = +z local), puis on les compare aux directions du monde.
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const OUT = process.argv[2] || path.join(__dirname, 'captures', 'orientation');
fs.mkdirSync(OUT, { recursive: true });
const log = [];
const results = [];
const r2 = (v) => (Array.isArray(v) ? v.map((n) => +(+n).toFixed(2)) : +(+v).toFixed(2));
const check = (name, ok, detail = '') => {
  results.push({ name, ok: !!ok });
  const m = `${ok ? 'OK   ' : 'ÉCHEC'} ${name}${detail ? ' — ' + detail : ''}`;
  log.push(m); console.log(m);
};

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
  await p.addInitScript(() => localStorage.setItem("pont-tourSeen", "true"));   // visite guidée : testée à part
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  // manette simulée : navigator.getGamepads renvoie window.__pad
  await p.addInitScript(() => {
    window.__pad = null;
    navigator.getGamepads = () => (window.__pad ? [window.__pad] : []);
  });
  await p.emulateMedia({ reducedMotion: 'reduce' });   // l'accueil 3D ne tourne pas : angle fixé par le test
  await p.goto('file://' + path.join(ROOT, 'index.html'));
  await p.waitForFunction(() => window.app && window.app.mode && window.app.ready3D);
  await p.evaluate(() => {
    // axes de la caméra dans le monde : droite de l'écran, haut de l'écran, direction du regard
    window.__axes = (cam) => {
      cam = cam || app.camera; cam.updateMatrixWorld();
      const e = cam.matrixWorld.elements;
      return { right: [e[0], e[1], e[2]], up: [e[4], e[5], e[6]], fwd: [-e[8], -e[9], -e[10]], pos: cam.position.toArray() };
    };
  });

  // ------------------------------------------------------------------ 1. Vue 3D des pièces : angles de vue
  await p.evaluate(() => app.selectTab('discover'));
  await p.waitForTimeout(400);
  const VIEWS = {
    face: [(a) => a.right[2] > 0.95 && a.fwd[0] > 0.9 && a.up[1] > 0.9, 'du sud : regarde vers le nord, est à droite'],
    cote: [(a) => a.right[0] > 0.95 && a.fwd[2] < -0.9 && a.up[1] > 0.9, "de l'est : regarde vers l'ouest, nord à droite"],
    iso: [(a) => a.right[2] > 0.5 && a.fwd[0] > 0.4 && a.fwd[2] < -0.4 && a.fwd[1] < 0 && a.up[1] > 0.5, 'du sud-est, en hauteur : est à droite'],
    dessous: [(a) => a.right[2] > 0.5 && a.fwd[0] > 0.4 && a.fwd[2] < -0.4 && a.fwd[1] > 0 && a.up[1] > 0.5, 'du sud-est, sous le pont : est à droite'],
  };
  for (const [v, [ok, why]] of Object.entries(VIEWS)) {
    await p.evaluate((v) => { app.explorer.overview(); app.explorer.setView(v); app.explorer.snap = true; }, v);
    await p.waitForTimeout(500);
    const a = await p.evaluate(() => __axes());
    check(`Pièces · vue ${v} : ${why}`, ok(a), `droite ${JSON.stringify(r2(a.right))}, regard ${JSON.stringify(r2(a.fwd))}`);
    await p.screenshot({ path: path.join(OUT, `piece-vue-${v}.png`) });
  }
  // gros plans : de face (du sud, un peu à l'est)
  for (const id of ['boite', 'plaque', 'marques', 'sectionneur', 'klaxon', 'collecteur']) {
    await p.evaluate((id) => { app.explorer.setFilter('all'); app.explorer.select(app.PARTS.findIndex((x) => x.id === id)); app.explorer.setView('proche'); app.explorer.snap = true; }, id);
    await p.waitForTimeout(600);
    const a = await p.evaluate(() => __axes());
    check(`Pièces · gros plan ${id} : vu du sud, est à droite`, a.right[2] > 0.85 && a.fwd[0] / Math.hypot(a.fwd[0], a.fwd[2]) > 0.8, `droite ${JSON.stringify(r2(a.right))}`);
    await p.screenshot({ path: path.join(OUT, `piece-gros-plan-${id}.png`) });
  }
  // boîte de commande en 3D : boutons face au sud, E à droite de O, lettres lisibles de face
  await p.evaluate(() => { app.explorer.select(app.PARTS.findIndex((x) => x.id === 'boite')); app.explorer.snap = true; });
  await p.waitForTimeout(500);
  const pb = await p.evaluate(() => {
    const B = app.crane.pendantButtons, out = {};
    app.scene.updateMatrixWorld(true);
    for (const [k, m] of Object.entries(B)) {
      const w = m.getWorldPosition(m.position.clone()); const s = w.clone().project(app.camera);
      out[k] = { w: w.toArray(), s: [s.x, s.y] };
    }
    return out;
  });
  check('Boîte de commande 3D : bouton E à l\'est (droite) du bouton O', pb.e.w[2] > pb.o.w[2] && pb.e.s[0] > pb.o.s[0], `z E=${r2(pb.e.w[2])} O=${r2(pb.o.w[2])}`);
  check('Boîte de commande 3D : Monter et Descendre au-dessus des boutons N et S', pb.up.s[1] > pb.n.s[1] && pb.down.s[1] > pb.s.s[1]);
  await p.screenshot({ path: path.join(OUT, 'piece-boite-boutons.png') });

  await p.evaluate(() => app.explorer.exit('ex'));
  // marques du pont vues de près (captures pour lecture visuelle) : rendu direct, caméra posée à 4 m
  const shot = async (file, pos, look) => {
    const url = await p.evaluate(([pos, look]) => {
      const r = app.renderer, cam = app.camera.clone();
      cam.aspect = 16 / 9; cam.updateProjectionMatrix(); cam.position.set(...pos); cam.up.set(0, 1, 0); cam.lookAt(...look);
      const w = r.domElement.width, h = r.domElement.height;
      r.setViewport(0, 0, w / r.getPixelRatio(), h / r.getPixelRatio()); r.render(app.scene, cam);
      return r.domElement.toDataURL('image/png');
    }, [pos, look]);
    fs.writeFileSync(path.join(OUT, file), Buffer.from(url.split(',')[1], 'base64'));
  };
  await p.evaluate(() => { app.crane.highlight(null); app.sim.x = 0; app.sim.z = 0; app.crane.update(app.simState(), 0); });
  await shot('marque-sud-est.png', [-4, 8.8, 6.5], [0, 8.8, 6.5]);
  await shot('marque-sud-ouest.png', [-4, 8.8, -6.5], [0, 8.8, -6.5]);
  await shot('marque-nord-est.png', [4, 8.8, 6.5], [0, 8.8, 6.5]);
  await shot('marque-sommier-sud.png', [-4, 8.4, 9], [0, 8.4, 9]);
  await shot('lettres-sol-vues-du-sud.png', [-14, 7, 0], [4, 0, 0]);


  // ------------------------------------------------------------------ 2. Textes 3D (pont, sol, charges) : lisibles, flèches justes
  const nEx = await p.evaluate(() => app.EXERCISES.length);
  const seen = new Set();
  for (let i = 0; i < nEx; i++) {
    const texts = await p.evaluate((i) => {
      app.ex = app.EXERCISES[i]; app.pendingFaults = []; app.startPlay(); app.scene.updateMatrixWorld(true);
      const out = [];
      app.scene.traverse((o) => {
        if (!o.isMesh || !o.visible) return;
        const mats = [].concat(o.material); const mi = mats.findIndex((m) => m && m.map && m.map.userData && m.map.userData.lines);
        if (mi < 0) return;
        // matériau unique : face avant = +z local ; boîte à 6 matériaux : le texte doit être sur la face +z (index 4)
        const e = o.matrixWorld.elements, n = (x, y, z) => { const l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; };
        out.push({ t: mats[mi].map.userData.lines.join(' / '), multi: mats.length > 1, mi, right: n(e[0], e[1], e[2]), up: n(e[4], e[5], e[6]), face: n(e[8], e[9], e[10]), pos: [e[12], e[13], e[14]] });
      });
      return out;
    }, i);
    for (const t of texts) {
      const key = `${t.t}|${t.pos.map((v) => v.toFixed(1)).join(',')}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const floor = t.face[1] > 0.9;
      let ok, why;
      if (t.multi && t.mi !== 4) { check(`Texte 3D « ${t.t} » : sur la face avant de la boîte`, false, `face ${t.mi}`); continue; }
      if (floor) {
        // au sol : le haut des lettres vers le nord, la droite vers l'est (se lit du sud et en vue de dessus)
        ok = t.up[0] > 0.9 && t.right[2] > 0.9; why = 'au sol, se lit du sud (haut = nord, droite = est)';
      } else {
        // vertical : droit (haut = +y) et non inversé : la droite du texte = droite du lecteur placé devant la face
        const rx = t.face[2], rz = -t.face[0];   // droite du lecteur = (−face) × (0, 1, 0)
        ok = t.up[1] > 0.9 && t.right[0] * rx + t.right[2] * rz > 0.9; why = 'vertical, droit et non inversé pour qui le regarde de face';
      }
      // flèches : « E → » et « ← E » pointent vers l'est ; « O → » et « ← O » vers l'ouest
      const arrow = /→/.test(t.t) ? 1 : /←/.test(t.t) ? -1 : 0;
      if (arrow) {
        const want = /E/.test(t.t) ? 1 : -1;
        ok = ok && arrow * t.right[2] * want > 0.9 && Math.sign(t.pos[2]) === want;
        why += ` ; flèche vers l'${want > 0 ? 'est' : 'ouest'}, placée de ce côté`;
      }
      // lettres de direction seules : au sol, du bon côté ; sur les sommiers, N tourné vers le nord et S vers le sud
      if (/^[NSEO]$/.test(t.t)) {
        const [ax, sg] = { N: [0, 1], S: [0, -1], E: [2, 1], O: [2, -1] }[t.t];
        if (floor) { ok = ok && Math.sign(t.pos[ax]) === sg; why += ` ; placée côté ${t.t}`; }
        else if (ax === 0 && !t.multi) { ok = ok && Math.sign(t.face[0]) === sg; why += ` ; tournée vers le ${t.t === 'N' ? 'nord' : 'sud'}`; }
      }
      check(`Texte 3D « ${t.t} » (${t.pos.map((v) => v.toFixed(1)).join(', ')}) : ${why}`, ok, `droite ${JSON.stringify(r2(t.right))}, haut ${JSON.stringify(r2(t.up))}, face ${JSON.stringify(r2(t.face))}`);
    }
  }

  // ------------------------------------------------------------------ 3. Caméras de conduite
  const CAMS = [
    ['opérateur', (a) => a.right[2] > 0.9 && a.fwd[0] > 0.8 && a.up[1] > 0.8, 'regarde vers le nord, est à droite'],
    ["vue d'ensemble", (a) => a.right[2] > 0.85 && a.fwd[0] > 0.5 && a.up[1] > 0.5, "derrière l'opérateur (sud), est à droite"],
    ['dessus', (a) => a.right[2] > 0.99 && a.up[0] > 0.99 && a.fwd[1] < -0.99, 'nord en haut, est à droite (comme le plan)'],
    ['Caméraman', (a) => a.right[2] > 0.5 && a.fwd[0] > 0.5 && a.up[1] > 0.5, "du côté sud, l'est reste à droite"],
    ['crochet', (a) => a.right[2] > 0.5 && a.fwd[0] > 0.5 && a.up[1] > 0.5, "de trois quarts sud-ouest, l'est reste à droite"],
  ];
  for (let cam = 0; cam < CAMS.length; cam++) {
    const r = await p.evaluate((cam) => {
      app.ex = app.EXERCISES[6]; app.pendingFaults = []; app.startPlay(); app.input.enabled = false;
      app.camIdx = cam; app.opPos = null;
      app.sim.x = 0; app.sim.z = 0; app.sim.hookY = 4;
      app.crane.update(app.simState(), 0); app.updateCamera(1);
      const a = __axes();
      // crochet déplacé de 2 m vers l'est puis vers le nord, caméra fixe : sens à l'écran
      const pr = () => { app.crane.update(app.simState(), 0); app.scene.updateMatrixWorld(true); const h = app.crane.hookPos.clone().project(app.camera); return [h.x, h.y]; };
      const c0 = pr(); app.sim.z = 2; const ce = pr(); app.sim.z = 0; app.sim.x = 2; const cn = pr(); app.sim.x = 0;
      return { a, east: [ce[0] - c0[0], ce[1] - c0[1]], north: [cn[0] - c0[0], cn[1] - c0[1]] };
    }, cam);
    const [name, ok, why] = CAMS[cam];
    check(`Caméra ${name} : ${why}`, ok(r.a), `droite ${JSON.stringify(r2(r.a.right))}, haut ${JSON.stringify(r2(r.a.up))}, regard ${JSON.stringify(r2(r.a.fwd))}`);
    check(`Caméra ${name} : crochet vers l'est = vers la droite de l'écran`, r.east[0] > 0.01 && Math.abs(r.east[0]) > Math.abs(r.north[0]), `écran ${JSON.stringify(r2(r.east))}`);
    if (cam === 2) check("Caméra dessus : crochet vers le nord = vers le haut de l'écran", r.north[1] > 0.01 && Math.abs(r.north[0]) < 0.01, `écran ${JSON.stringify(r2(r.north))}`);
    await p.evaluate(() => { app.input.enabled = true; app.sim.x = -4; app.sim.z = 3; app.lastHud = 0; });
    await p.waitForTimeout(700);
    await p.screenshot({ path: path.join(OUT, `conduite-camera-${cam}.png`) });
  }
  // touche C : les 5 caméras de conduite, Caméraman au départ ; Caméraman, opérateur et crochet restent dans l'atelier
  const cyc = await p.evaluate(async () => {
    app.ex = app.EXERCISES[0]; app.pendingFaults = []; app.startPlay();
    const seen = [document.querySelector('#cam-label').textContent], pos = [];
    for (let i = 0; i < 5; i++) { app.action('camera'); for (let k = 0; k < 40; k++) app.updateCamera(0.05); seen.push(document.querySelector('#cam-label').textContent); const c = app.camera.position; pos.push([c.x, c.y, c.z]); }
    return { seen, pos };
  });
  check(`Touche C : 5 caméras (${cyc.seen.join(' → ')})`, cyc.seen[0] === 'Vue cinéma' && new Set(cyc.seen).size === 5 && cyc.seen[5] === 'Vue cinéma');
  check('Caméraman, opérateur et crochet : dans l\'atelier, au-dessus du plancher', [0, 1, 4].map((i) => cyc.pos[i]).every(([x, y, z]) => Math.abs(x) < 25 && Math.abs(z) < 12 && y > 0.5), JSON.stringify(cyc.pos.map((v) => v.map((n) => +n.toFixed(1)))));
  // lettres au sol vues par l'opérateur (N au fond, E à droite)
  await p.evaluate(() => { app.ex = app.EXERCISES[6]; app.pendingFaults = []; app.startPlay(); app.camIdx = 0; app.opPos = null; app.sim.x = 8; app.sim.z = 0; app.sim.hookY = 6; });
  await p.waitForTimeout(1200);
  await p.screenshot({ path: path.join(OUT, 'conduite-operateur-lettres-sol.png') });

  // ------------------------------------------------------------------ 4. Commandes : clavier, manette, boîte à l'écran
  const MOVES = { N: [0, 1], S: [0, -1], E: [1, 1], O: [1, -1], Monter: [2, 1], Descendre: [2, -1] };
  const drive = async (press, release) => {
    await p.evaluate(() => { app.ex = app.EXERCISES[6]; app.pendingFaults = []; app.startPlay(); app.world.workers.forEach((w) => { w.g.position.set(30, 0, 30); }); app.sim.x = 0; app.sim.z = 0; app.sim.hookY = 4; });
    const a = await p.evaluate(() => [app.sim.x, app.sim.z, app.sim.hookY]);
    await press();
    // machine chargée : attendre que le pont bouge (au plus 15 s) plutôt qu'un délai fixe
    await p.waitForFunction((a) => Math.abs(app.sim.x - a[0]) + Math.abs(app.sim.z - a[1]) + Math.abs(app.sim.hookY - a[2]) > 0.008, a, { timeout: 15000 }).catch(() => {});
    await p.waitForTimeout(200); await release();
    const c = await p.evaluate(() => [app.sim.x, app.sim.z, app.sim.hookY]);
    return c.map((v, i) => v - a[i]);
  };
  const judge = (src, dir, d) => {
    const [ax, sg] = MOVES[dir];
    const ok = Math.sign(d[ax]) === sg && Math.abs(d[ax]) > 0.005 && d.every((v, i) => i === ax || Math.abs(v) < 0.005);
    check(`${src} ${dir} : ${['pont (nord, sud)', 'chariot (est, ouest)', 'levage'][ax]} dans le bon sens`, ok, `Δnord ${r2(d[0])}, Δest ${r2(d[1])}, Δhaut ${r2(d[2])}`);
  };
  for (const [keys, dir] of [[['ArrowUp', 'w'], 'N'], [['ArrowDown', 's'], 'S'], [['ArrowRight', 'd'], 'E'], [['ArrowLeft', 'a'], 'O'], [['r'], 'Monter'], [['f'], 'Descendre']]) {
    for (const k of keys) judge(`Clavier ${k} →`, dir, await drive(() => p.keyboard.down(k), () => p.keyboard.up(k)));
  }
  // manette : manche gauche (axes 0, 1) = pont et chariot ; manche droit vertical (axe 3) = levage
  for (const [axes, dir, lab] of [[[0, -1, 0, 0], 'N', 'manche gauche vers le haut'], [[0, 1, 0, 0], 'S', 'manche gauche vers le bas'], [[1, 0, 0, 0], 'E', 'manche gauche à droite'], [[-1, 0, 0, 0], 'O', 'manche gauche à gauche'], [[0, 0, 0, -1], 'Monter', 'manche droit vers le haut'], [[0, 0, 0, 1], 'Descendre', 'manche droit vers le bas']]) {
    const d = await drive(() => p.evaluate((axes) => { window.__pad = { connected: true, id: 'test', axes, buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })) }; }, axes), () => p.evaluate(() => { window.__pad = null; }));
    judge(`Manette ${lab} →`, dir, d);
  }
  // boîte de commande à l'écran : disposition (N en haut, S en bas, O à gauche, E à droite) et effet
  const bx = {};
  for (const k of ['n', 's', 'e', 'o']) bx[k] = await p.locator(`#pendant [data-pd="${k}"]`).boundingBox();
  check("Boîte de commande à l'écran : N au-dessus de S, O à gauche de E", bx.n.y < bx.s.y && bx.o.x < bx.e.x && Math.abs(bx.n.x - bx.s.x) < 2 && Math.abs(bx.o.y - bx.e.y) < 2);
  for (const [pd, dir] of [['n', 'N'], ['s', 'S'], ['e', 'E'], ['o', 'O'], ['up', 'Monter'], ['down', 'Descendre']]) {
    const d = await drive(async () => { const bb = await p.locator(`#pendant [data-pd="${pd}"]`).boundingBox(); await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down(); }, () => p.mouse.up());
    judge(`Boîte à l'écran ${dir} →`, dir, d);
  }

  // ------------------------------------------------------------------ 5. Plan : nord en haut, est à droite
  for (const [x, z, want, lab] of [[15, 6, [1, -1], 'nord-est : en haut à droite'], [-15, -6, [-1, 1], 'sud-ouest : en bas à gauche']]) {
    const c = await p.evaluate(([x, z]) => {
      app.input.enabled = false; app.sim.x = x; app.sim.z = z; app.crane.update(app.simState(), 0); app.drawMap();
      const cv = document.querySelector('#minimap'), g = cv.getContext('2d'), d = g.getImageData(0, 0, cv.width, cv.height).data;
      let sx = 0, sy = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - 42) < 12 && Math.abs(d[i + 1] - 123) < 12 && d[i + 2] > 235) { const k = i / 4; sx += k % cv.width; sy += Math.floor(k / cv.width); n++; }
      return { x: sx / n / cv.width - 0.5, y: sy / n / cv.height - 0.5, n };
    }, [x, z]);
    check(`Plan : crochet au ${lab}`, c.n > 10 && Math.sign(c.x) === want[0] && Math.sign(c.y) === want[1], `point bleu à (${r2(c.x)}, ${r2(c.y)}) du centre`);
    if (x > 0) await p.locator('#map-panel').screenshot({ path: path.join(OUT, 'plan-crochet-nord-est.png') });
  }

  // ------------------------------------------------------------------ 6. Accueil : pont 3D qui tourne (image non inversée)
  await p.evaluate(() => { app.backToMenu('home'); });
  await p.waitForTimeout(500);
  for (const [lab, ang] of [['sud', -Math.PI / 2], ['est', 0]]) {
    await p.evaluate((ang) => { app.home3d.angle = ang; }, ang);
    await p.waitForTimeout(600);
    const a = await p.evaluate(() => __axes(app.home3d.cam));
    const ok = lab === 'sud' ? a.right[2] > 0.95 : a.right[0] > 0.95;
    check(`Accueil : caméra placée au ${lab}, ${lab === 'sud' ? "l'est" : 'le nord'} à droite`, ok && a.up[1] > 0.8, `droite ${JSON.stringify(r2(a.right))}`);
    const fig = p.locator('.home-fig');
    if (await fig.isVisible()) await fig.screenshot({ path: path.join(OUT, `accueil-vu-du-${lab}.png`) });
  }
  // l'image copiée dans la toile n'est pas retournée : les pixels jaunes (poutres) sont là où la caméra projette le pont,
  // pas à la position symétrique (haut ↔ bas)
  const flip = await p.evaluate(() => {
    const cv = document.querySelector('#home-3d'); if (!cv || !cv.width) return null;
    const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
    let sy = 0, n = 0;
    for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x += 2) { const i = (y * cv.width + x) * 4; if (d[i] > 170 && d[i + 1] > 120 && d[i + 2] < 90) { sy += y; n++; } }
    const cr = app.crane, v = cr.bridge.getWorldPosition(cr.bridge.position.clone()); v.y += 8.8 - v.y;
    v.project(app.home3d.cam);
    const want = (1 - v.y) / 2 * cv.height, got = sy / n;
    return { want: Math.round(want), got: Math.round(got), flipped: Math.round(cv.height - want), n };
  });
  check("Accueil : image du pont à l'endroit (poutres là où la caméra les place)", flip && flip.n > 50 && Math.abs(flip.got - flip.want) < Math.abs(flip.got - flip.flipped), JSON.stringify(flip));

  await b.close();
  if (errs.length) check('Aucune erreur JavaScript', false, errs.join(' | '));
  const bad = results.filter((r) => !r.ok);
  log.push(`\n${results.length - bad.length} / ${results.length} vérifications réussies.`);
  console.log(log[log.length - 1]);
  fs.writeFileSync(path.join(OUT, 'log.txt'), log.join('\n'));
  if (bad.length) process.exit(1);
})();
