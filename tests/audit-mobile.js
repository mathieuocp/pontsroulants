// Audit mobile : chaque page de la formation sur téléphone (iPhone 13, portrait et paysage) et sur iPad.
// Vérifie qu'aucun élément ne dépasse de l'écran à l'horizontale et qu'il n'y a pas d'erreur JavaScript ;
// enregistre une capture de chaque page (dossier en argument, par défaut tests/captures).
// Même principe que l'audit du simulateur de chariot élévateur (tests/audit-mobile.js).
// Usage : npm run build, puis npm run test:mobile (Playwright requis).
const fs = require('fs');
const path = require('path');
const { chromium, devices } = require('playwright');

const out = path.resolve(process.argv[2] || path.join(__dirname, 'captures'));
fs.mkdirSync(out, { recursive: true });
const url = 'file://' + path.resolve(__dirname, '..', 'index.html');

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const report = [];
  let fail = 0;
  const DEV = [
    ['iphone-portrait', devices['iPhone 13']],
    ['iphone-paysage', devices['iPhone 13 landscape']],
    ['ipad-paysage', devices['iPad (gen 7) landscape']],
  ];
  for (const [name, dev] of DEV) {
    const c = await b.newContext({ ...dev, deviceScaleFactor: 1 });
    const p = await c.newPage();
    await p.addInitScript(() => localStorage.setItem("pont-tourSeen", "true"));   // visite guidée : testée à part
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    p.on('console', (m) => { if (m.type() === 'error' && !/favicon|ERR_FILE_NOT_FOUND|fonts\.g/.test(m.text())) errs.push(m.text()); });
    await p.goto(url);
    await p.waitForFunction(() => window.app && window.app.mode && window.app.ready3D, null, { timeout: 90000 });
    const pages = {
      accueil: () => p.evaluate(() => window.app.selectTab('home')),
      securite: () => p.evaluate(() => { window.app.selectTab('theory'); window.app.showTheorySlide(2); }),
      signaux: () => p.evaluate(() => { const t = [...document.querySelectorAll('#theory .sec-thumb[data-slide]')].find((x) => /Signaux/.test(x.textContent)); t.click(); }),
      pont: () => p.evaluate(() => window.app.selectTab('discover')),
      piece: () => p.evaluate(() => { window.app.explorer.step(1); }),
      quizPieces: () => p.evaluate(() => { window.app.explorer.startQuiz(); }),
      demos: () => p.evaluate(() => { window.app.explorer.exit('demo'); }),
      demoFilm: () => p.evaluate(() => { document.querySelector('[data-demo="1"]').click(); }),
      demoFin: () => p.evaluate(() => { const a = window.app; a.setDemoPaused(false); a.endDemo(); }),
      revision: () => p.evaluate(() => { const a = window.app; a.quitDemo(); a.selectTab('synth'); }),
      quiz: () => p.evaluate(() => { document.querySelector('#tab-synth [data-act="quiz-review"]').click(); }),
      texte: () => p.evaluate(() => { const a = window.app; a.backToMenu('theory'); a.openNarrSheet(); }),
      conduiteListe: () => p.evaluate(() => { window.app.closeNarrSheet(); window.app.selectTab('ex'); }),
      inspection: () => p.evaluate(() => { window.app.settings.inspection = true; document.querySelector('[data-ex="1"]').click(); }),
      fiche: () => p.evaluate(() => { const a = window.app; a.showBrief(); }),
      conduite: () => p.evaluate(() => { document.querySelector('#brief-go').click(); }),
      outils: () => p.evaluate(() => { window.app.backToMenu('help'); }),
    };
    for (const [k, go] of Object.entries(pages)) {
      try { await go(); } catch (e) { report.push(`${name} ${k} : ERREUR ${e.message.split('\n')[0]}`); fail++; continue; }
      await p.waitForTimeout(700);
      const info = await p.evaluate(() => {
        const W = window.innerWidth;
        const rh = document.querySelector('#rotate-hint');
        if (rh && getComputedStyle(rh).display !== 'none') return { wide: [], covered: true };
        const wide = [];
        for (const el of document.querySelectorAll('body *')) {
          if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') continue;
          const r = el.getBoundingClientRect();
          if (r.width < 4 || r.height < 4) continue;
          if (r.right > W + 2 || r.left < -2) {
            let q = el.parentElement, clipped = false;
            while (q) { const cs = getComputedStyle(q); if (/(auto|scroll|hidden)/.test(cs.overflowX) && q.scrollWidth > q.clientWidth + 2) { clipped = true; break; } q = q.parentElement; }
            if (!clipped) wide.push((el.id ? '#' + el.id : el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : el.tagName) + `[${Math.round(r.left)}..${Math.round(r.right)}]`);
          }
        }
        return { wide: [...new Set(wide)].slice(0, 6) };
      });
      if (info.wide.length) { fail++; report.push(`${name} ${k} : DÉPASSE ${info.wide.join(' ')}`); }
      else report.push(`${name} ${k} : ok${info.covered ? ' (avis de rotation)' : ''}`);
      await p.screenshot({ path: path.join(out, `${name}-${k}.png`) });
    }
    if (errs.length) { fail++; report.push(`${name} erreurs JavaScript : ${errs.slice(0, 3).join(' | ')}`); }
    await c.close();
  }
  console.log(report.join('\n'));
  console.log(fail ? `\n${fail} problème(s) — captures : ${out}` : `\nAucun problème — captures : ${out}`);
  await b.close();
  process.exit(fail ? 1 : 0);
})();
