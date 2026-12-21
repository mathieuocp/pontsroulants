// Test de l'interface (Playwright) : la formation démarre sans erreur, chaque section s'affiche,
// chaque exercice et chaque démonstration démarrent, et les panneaux de conduite ne se chevauchent pas.
// Usage : npm test   (Playwright requis : npm i --no-save playwright)
// Les captures d'écran vont dans tests/captures/ (ignoré par git).
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const URL = 'file://' + path.join(ROOT, 'index.html');
const OUT = path.join(__dirname, 'captures');
const SIZES = [[1920, 1080], [1366, 768], [1024, 768]];
fs.mkdirSync(OUT, { recursive: true });

let fails = 0;
const fail = (m) => { fails++; console.error('✖ ' + m); };
const ok = (m) => console.log('✔ ' + m);

// rectangles visibles des éléments donnés ; signale chaque paire qui se chevauche
async function overlaps(p, sels) {
  return p.evaluate((sels) => {
    const r = sels.map((s) => [s, document.querySelector(s)]).filter(([, e]) => e && e.offsetParent !== null && getComputedStyle(e).display !== 'none')
      .map(([s, e]) => [s, e.getBoundingClientRect()]).filter(([, b]) => b.width > 0 && b.height > 0);
    const out = [];
    for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) {
      const [a, A] = r[i], [b, B] = r[j];
      const w = Math.min(A.right, B.right) - Math.max(A.left, B.left), h = Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top);
      if (w > 2 && h > 2) out.push(`${a} / ${b}`);
    }
    return out;
  }, sels);
}

(async () => {
  const b = await chromium.launch();
  for (const [W, H] of SIZES) {
    const p = await b.newPage({ viewport: { width: W, height: H } });
    await p.addInitScript(() => localStorage.setItem("pont-tourSeen", "true"));   // visite guidée : testée à part
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    p.on('console', (m) => { if (m.type() === 'error' && !/favicon|ERR_FILE_NOT_FOUND.*voix/.test(m.text())) errs.push(m.text()); });
    await p.goto(URL);
    await p.waitForFunction(() => window.app && window.app.mode && window.app.ready3D, null, { timeout: 90000 });
    const tag = `${W}×${H}`;
    // accueil : la visite guidée bouge, et le pont (avec la charge) reste dans le cadre en plan d'ensemble
    await p.evaluate(() => app.selectTab('home'));
    await p.waitForTimeout(1200);
    const tour = await p.evaluate(async () => {
      const H = app.home3d;
      if (!H.ready || !H.box) return { skip: true };
      const p0 = H.cam.position.clone();
      await new Promise((r) => setTimeout(r, 1500));
      const moved = H.cam.position.distanceTo(p0);
      // plan d'ensemble : coins des boîtes du pont et de la charge projetés dans le cadre
      H.shot = 0; H.st = 1; H.userT = 0;
      await new Promise((r) => setTimeout(r, 400));
      H.cam.updateMatrixWorld();
      let out = 0;
      for (const q of H.pts.ov) {   // coins du pont, du bloc-crochet et de la charge
        const v = q.clone().project(H.cam);
        out = Math.max(out, Math.abs(v.x), Math.abs(v.y));
      }
      return { moved, out };
    });
    if (tour.skip) ok(`${tag} : accueil 3D non prêt (visite non vérifiée)`);
    else if (!(tour.moved > 0.01)) fail(`${tag} : la visite de l'accueil ne bouge pas`);
    else if (tour.out > 1.02) fail(`${tag} : le pont sort du cadre de l'accueil (${tour.out.toFixed(2)})`);
    else ok(`${tag} : visite de l'accueil (la caméra bouge, le pont reste dans le cadre)`);
    for (const t of ['home', 'theory', 'discover', 'demo', 'signals', 'synth', 'ex', 'help']) {
      await p.evaluate((t) => app.selectTab(t), t);
      await p.waitForTimeout(250);
      await p.screenshot({ path: path.join(OUT, `${tag}-${t}.png`) });
      // la barre d'outils du haut ne cache pas le titre de la page
      // (rectangle du texte du titre, pas de toute la ligne)
      const ovT = await p.evaluate((t) => {
        const tb = document.querySelector('#menu .top-tools'), h = document.querySelector(`#tab-${t}.active .home-title, #tab-${t}.active .sec-head .tab-title, #tab-${t}.active > .tab-title`);
        if (!tb || !h || h.offsetParent === null) return false;
        const rg = document.createRange(); rg.selectNodeContents(h);
        const A = tb.getBoundingClientRect();
        return [...rg.getClientRects()].some((B) => Math.min(A.right, B.right) - Math.max(A.left, B.left) > 2 && Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top) > 2);
      }, t);
      if (ovT) fail(`${tag} ${t} : la barre d'outils cache le titre`);
    }
    // vue 3D des pièces : les boutons d'angle de vue restent dans le cadre
    await p.evaluate(() => app.selectTab('discover'));
    await p.waitForTimeout(300);
    const xv = await p.evaluate(() => { const v = document.querySelector('#xp-view'), b = document.querySelector('#xp-view .xv-views'); if (!v || v.offsetParent === null) return true; const A = v.getBoundingClientRect(), B = b.getBoundingClientRect(); return B.left >= A.left - 1 && B.right <= A.right + 1; });
    if (!xv) fail(`${tag} : boutons d'angle de vue hors du cadre`);
    // Sécurité en quatre groupes (20 déc. 2026) : titres, 8 fiches, un court quiz par groupe
    const grp = await p.evaluate(() => {
      app.selectTab('theory');
      const r = { h: document.querySelectorAll('#theory .sec-grp-h').length, t: document.querySelectorAll('#theory .sec-thumb[data-slide]').length, q: [] };
      for (const g of [1, 2, 3, 4]) { document.querySelector(`#theory .sec-grp-quiz[data-grp="${g}"]`).click(); r.q.push(app.quiz ? app.quiz.qs.length : 0); app.backToMenu('theory'); }
      return r;
    });
    if (grp.h !== 4 || grp.t !== 8 || grp.q.some((n) => n < 1 || n > 4)) fail(`${tag} : Sécurité en groupes : ${JSON.stringify(grp)}`);
    ok(`${tag} : sections affichées`);
    // A+ à 150 % : la largeur du menu et la taille réelle de son texte (taille × zoom) sont identiques sur toutes
    // les sections, y compris Prévention (mode démonstration), un film et l'écran « À retenir »
    const navSize = () => p.evaluate(() => {
      const nav = document.querySelector('#side-nav'), bt = [...document.querySelectorAll('#side-nav .tabs button[data-tab]')].find((x) => x.offsetParent !== null);
      if (!nav || !bt || getComputedStyle(nav).display === 'none') return null;
      return `${Math.round(nav.getBoundingClientRect().width)} px, texte ${(parseFloat(getComputedStyle(bt).fontSize) * (bt.currentCSSZoom || 1)).toFixed(2)} px`;
    });
    const scale0 = await p.evaluate(() => { const s = app.settings.scale; app.settings.scale = '1.5'; app.applyLook(); return s; });
    await p.waitForTimeout(500);   // largeur du menu : transition de 0,16 s, plus lente quand la 3D occupe la page
    const sizes = {};
    for (const t of ['home', 'theory', 'discover', 'demo', 'signals', 'synth', 'ex', 'help']) {
      await p.evaluate((t) => app.selectTab(t), t);
      await p.waitForTimeout(t === 'discover' ? 600 : 250);
      sizes[t] = await navSize();
    }
    await p.evaluate(() => { app.narrator.setEnabled(false); app.startDemo(app.DEMOS[0]); app.setDemoPaused(true); });
    await p.waitForTimeout(250);
    sizes.film = await navSize();
    await p.evaluate(() => app.endDemo());
    await p.waitForTimeout(250);
    sizes['à retenir'] = await navSize();
    await p.evaluate(() => app.quitDemo(true));
    await p.evaluate((s) => { app.settings.scale = s; app.applyLook(); }, scale0);
    const seen = Object.entries(sizes).filter(([, v]) => v);
    if (new Set(seen.map(([, v]) => v)).size > 1) fail(`${tag} : à 150 %, le menu change de taille selon la page : ${seen.map(([t, v]) => `${t} ${v}`).join(' ; ')}`);
    else ok(`${tag} : à 150 %, menu identique sur ${seen.length} pages (${seen.length ? seen[0][1] : '—'})`);
    // exercices : chaque exercice démarre ; le HUD ne se chevauche pas
    const nEx = await p.evaluate(() => app.EXERCISES.length);
    await p.evaluate(() => app.selectTab('ex'));   // comme l'apprenant : quitter la vue des pièces avant de conduire
    for (let i = 0; i < nEx; i++) {
      await p.evaluate((i) => { app.ex = app.EXERCISES[i]; app.pendingFaults = []; app.startPlay(); }, i);
      await p.waitForTimeout(300);
      if (i === 1) await p.screenshot({ path: path.join(OUT, `${tag}-conduite.png`) });
      const ov = await overlaps(p, ['#hud-tl', '#hud-steps', '#hud-tr', '#pendant', '#crane-dash', '#map-panel']);
      if (ov.length) fail(`${tag} exercice ${i} : panneaux superposés : ${ov.join(', ')}`);
      // panneaux du pont visibles (le style du chariot en masque parfois : ex. #hud-tl en 1.83.4)
      const hidden = await p.evaluate((W) => ['#hud-tl', '#hud-steps', '#hud-tr', '#pendant', '#crane-dash'].concat(W > 1200 ? ['#map-panel'] : [])
        .filter((s) => { const e = document.querySelector(s); const b = e && e.getBoundingClientRect(); return !b || b.width < 20 || b.height < 20 || getComputedStyle(e).visibility === 'hidden'; }), W);
      if (hidden.length) fail(`${tag} exercice ${i} : panneaux masqués : ${hidden.join(', ')}`);
      const mode = await p.evaluate(() => app.mode);
      if (mode !== 'play') fail(`${tag} exercice ${i} : mode ${mode}`);
    }
    // conduite : la flèche ↑ déplace le pont vers le nord, → le chariot vers l'est (+z)
    await p.evaluate(() => { app.ex = app.EXERCISES[0]; app.pendingFaults = []; app.startPlay(); });
    const a = await p.evaluate(() => ({ x: app.sim.x, z: app.sim.z }));
    await p.keyboard.down('ArrowUp'); await p.keyboard.down('ArrowRight');
    // machine chargée : attendre le mouvement (au plus 15 s) plutôt qu'un délai fixe
    await p.waitForFunction((a) => app.sim.x > a.x + 0.02 && app.sim.z > a.z + 0.02, a, { timeout: 15000 }).catch(() => {});
    await p.keyboard.up('ArrowUp'); await p.keyboard.up('ArrowRight');
    const c = await p.evaluate(() => ({ x: app.sim.x, z: app.sim.z }));
    if (!(c.x > a.x + 0.01 && c.z > a.z + 0.01)) fail(`${tag} : commandes : départ ${JSON.stringify(a)}, arrivée ${JSON.stringify(c)}`); else ok(`${tag} : commandes du pont et du chariot`);
    await p.evaluate(() => app.backToMenu('ex'));
    // démonstrations : chaque démonstration se lit jusqu'à la fin de sa première phase
    const nD = await p.evaluate(() => app.DEMOS.length);
    for (let i = 0; i < nD; i++) {
      const r = await p.evaluate((i) => {
        app.narrator.setEnabled(false);
        app.startDemo(app.DEMOS[i]); app.setDemoPaused(false);
        app.seekGlobal(app.demoDur(0) - 0.1);
        const st = { run: app.runIdx, mode: app.mode };
        app.quitDemo(true);
        return st;
      }, i);
      if (r.mode !== 'demo') fail(`${tag} démonstration ${i} : mode ${r.mode}`);
    }
    ok(`${tag} : ${nEx} exercices et ${nD} démonstrations`);
    if (errs.length) fail(`${tag} : erreurs de la page :\n  ${errs.join('\n  ')}`);
    await p.close();
  }
  // Conduite sur ordinateur (layoutDesk, comme le chariot) : portable 1366 × 768 à 150 % (911 × 512) et grand écran,
  // à 100 % et 150 % (A+), dans les trois apparences : aucun panneau de conduite sur un autre ni hors de l'écran
  const PANELS = ['#hud-tl', '#hud-steps', '#hud-tr', '#pendant', '#crane-dash', '#map-panel'];
  for (const [W, H, dsf] of [[911, 512, 1.5], [1920, 1080, 1]]) {
    const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: dsf });
    const p = await ctx.newPage();
    await p.addInitScript(() => localStorage.setItem('pont-tourSeen', 'true'));
    await p.goto(URL);
    await p.waitForFunction(() => window.app && window.app.ready3D, null, { timeout: 90000 });
    let n = 0;
    for (const look of ['nuit', 'classique', 'clair']) for (const scale of ['1', '1.5']) {
      await p.evaluate(([look, scale]) => { app.settings.look = look; app.settings.lookChosen = true; app.settings.scale = scale; app.applyLook(); app.selectTab('ex'); }, [look, scale]);
      for (const i of [0, await p.evaluate(() => app.EXERCISES.length - 1)]) {
        await p.evaluate((i) => { app.ex = app.EXERCISES[i]; app.pendingFaults = []; app.startPlay(); }, i);
        await p.waitForTimeout(300);
        const tag = `${W}×${H} ${look} ${Math.round(scale * 100)} % exercice ${i}`;
        const ov = await overlaps(p, PANELS);
        if (ov.length) fail(`${tag} : panneaux de conduite superposés : ${ov.join(', ')}`);
        const out = await p.evaluate((S) => S.filter((s) => { const e = document.querySelector(s); if (!e || e.offsetParent === null || getComputedStyle(e).display === 'none') return false;
          const r = e.getBoundingClientRect(); return r.width > 0 && (r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1); }), PANELS);
        if (out.length) fail(`${tag} : panneaux hors de l'écran : ${out.join(', ')}`);
        // deux colonnes de même largeur (consigne, État du pont, boîte de commande, Évaluation)
        const ws = await p.evaluate(() => ['#hud-steps', '#hud-tl', '#pendant', '#hud-tr'].map((s) => Math.round(document.querySelector(s).getBoundingClientRect().width)));
        if (Math.max(...ws) - Math.min(...ws) > 1) fail(`${tag} : colonnes de largeurs inégales : ${ws.join(', ')} px`);
        n++;
        await p.evaluate(() => app.backToMenu('ex'));
      }
    }
    ok(`${W}×${H} : conduite sans panneau superposé (${n} cas : 3 apparences, 100 % et 150 %)`);
    // demande 281 : à une nouvelle destination, la caméra ne bouge pas (pas de plan « Objectif ») ; message avec
    // pictogramme, cible du plan qui pulse plus fort (destCue), consigne en cours mise en évidence (.dest-new)
    const nd = await p.evaluate(() => { const a = app; a.ex = a.EXERCISES[0]; a.pendingFaults = []; a.startPlay();
      const bad = [];
      if (a.nextTarget(0)) { if (!a.cams.objActive) bad.push('pas de plan « Objectif » au départ'); }
      a.cams.obj = null; document.querySelector('#toasts').innerHTML = ''; a.msg = null;
      const k0 = a.destKey(); let n = 0;
      while ((!a.destKey() || a.destKey() === k0) && n++ < 10 && a.ex.steps[a.stepIdx]) { a.ex.steps[a.stepIdx].check = () => true; a.updatePlay(1 / 60); }
      const t = [...document.querySelectorAll('#toasts .toast')].find((e) => /Prochaine destination/.test(e.textContent));
      if (!a.destKey() || a.destKey() === k0) bad.push('aucune nouvelle destination');
      if (a.cams.objActive) bad.push('plan de caméra à la nouvelle destination');
      if (!t || !t.querySelector('svg.picto')) bad.push('message « Prochaine destination » sans pictogramme');
      if (!document.querySelector('#step-text.dest-new')) bad.push('consigne non mise en évidence');
      if (!(a.destCue > performance.now())) bad.push('cible du plan sans pulsation renforcée');
      return { bad, text: t ? t.textContent.trim() : '' }; });
    if (nd.bad.length) fail(`${W}×${H} nouvelle destination : ${nd.bad.join(' ; ')}`); else ok(`${W}×${H} : nouvelle destination sans plan de caméra (${nd.text})`);
    await p.evaluate(() => app.backToMenu('ex'));
    await ctx.close();
  }
  // Fiche de départ d'un exercice : le bouton Commencer se voit sans défiler (portable à 150 %, grand écran, iPhone
  // paysage ; 100 % et 150 %) ; la liste du clavier garde une commande par ligne
  const { devices } = require('playwright');
  for (const [name, opt] of [['911×512', { viewport: { width: 911, height: 512 }, deviceScaleFactor: 1.5 }], ['1920×1080', { viewport: { width: 1920, height: 1080 } }], ['iPhone paysage', { ...devices['iPhone 13 landscape'] }]]) {
    const ctx = await b.newContext(opt);
    const p = await ctx.newPage();
    await p.addInitScript(() => localStorage.setItem('pont-tourSeen', 'true'));
    await p.goto(URL);
    await p.waitForFunction(() => window.app && window.app.mode, null, { timeout: 90000 });
    for (const scale of ['1', '1.5']) {
      const r = await p.evaluate(async (scale) => {
        app.settings.scale = scale; app.applyLook(); app.selectTab('ex'); app.ex = app.EXERCISES[0]; app.showBrief();
        await new Promise((res) => setTimeout(res, 400));
        const g = document.querySelector('#brief-go').getBoundingClientRect();
        const kb = [...document.querySelectorAll('#brief-keys ul.kb li')].filter((li) => li.getClientRects().length > 1 || li.getBoundingClientRect().height > 2.6 * parseFloat(getComputedStyle(li).lineHeight) * (li.currentCSSZoom || 1)).length;
        return { vis: g.height > 10 && g.top >= 0 && g.bottom <= innerHeight + 1 && g.left >= 0 && g.right <= innerWidth + 1, y: Math.round(g.top), kb };
      }, scale);
      const tag = `${name} ${Math.round(scale * 100)} %`;
      if (!r.vis) fail(`${tag} : bouton Commencer de la fiche de départ hors de l'écran (y = ${r.y})`); else ok(`${tag} : bouton Commencer visible sans défiler`);
      if (r.kb) fail(`${tag} : liste du clavier coupée mot par mot (${r.kb} lignes)`);
    }
    await ctx.close();
  }
  // Mode participant (téléphone à la verticale, comme le chariot) : un seul point de la fiche visible, le dessin au-dessus du texte
  {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
    const p = await c.newPage();
    await p.goto(URL, { timeout: 180000 }); await p.waitForTimeout(1500);
    const r = await p.evaluate(() => {
      const a = window.app; a.mode = 'menu'; a.showScreen('#menu'); a.selectTab('theory'); a.showTheorySlide(1);
      const box = document.querySelector('#sec-slide');
      const vis = () => [...box.querySelectorAll('.sec-text [data-pt]')].filter((e) => e.offsetParent !== null).map((e) => +e.dataset.pt);
      const fig = box.querySelector('.th-fig'), txt = box.querySelector('.sec-text');
      const o = { v0: vis(), above: !!fig && fig.getBoundingClientRect().bottom <= txt.getBoundingClientRect().top + 1 };
      a.theoryStep(1); o.v1 = vis(); return o;
    });
    if (r.v0.join() !== '0' || r.v1.join() !== '1' || !r.above) fail(`iPhone à la verticale : mode participant (${JSON.stringify(r)})`); else ok('iPhone à la verticale : mode participant, un point par écran, dessin au-dessus');
    await c.close();
  }
  await b.close();
  if (fails) { console.error(`${fails} problème(s).`); process.exit(1); }
  console.log('Interface conforme.');
})();
