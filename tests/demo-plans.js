// Plans de caméra des films de la section Prévention (demande 283, les quatre formations) :
//  (a) chaque légende (version à risque et bonne version) a son gros plan, qui commence dans sa fenêtre
//      (au plus 1,5 s avant la légende, avant la légende suivante) ; chaque plan nomme l'élément montré (el) ;
//  (b) chaque arrêt sur image de la reprise a son gros plan ; la reprise dure 5 s au plus ;
//  (c) pas de longue fin morte : la dernière légende commence au plus 9 s avant la fin de la phase ;
//  (d) dans le film, le plan est vraiment en place 1 s après son début (caméra au point prévu, regard vers sa cible).
// Les phrases jamais coupées : tests/demo-voix.js. Usage : npm run build, puis node tests/demo-plans.js. Code 1 en cas d'échec.
const path = require('path');
const { chromium } = require('playwright');

const url = 'file://' + path.resolve(__dirname, '..', 'index.html');
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); else if (process.env.VERBOSE) console.log(`✔ ${m}`); };

(async () => {
  const { DEMOS } = await import('../src/demos.js');
  // ---------------------------------------------------------------- (a, b, c) données
  DEMOS.forEach((d, k) => {
    const tag = `film ${k + 1} (${d.id})`;
    for (const kind of ['bad', 'good']) {
      const ph = d[kind], caps = ph.caps || [], shots = (ph.shots || []).filter((s) => s[1]);
      caps.forEach((c, i) => {
        const end = i + 1 < caps.length ? caps[i + 1][0] : ph.dur;
        ok(shots.some(([t]) => t >= c[0] - 1.5 && t < end), `${tag}, ${kind} : la légende « ${c[1].slice(0, 50)} » a son gros plan`);
      });
      shots.forEach(([t, p]) => ok(typeof p.el === 'string' && p.el.length > 5 && p.pos && p.look, `${tag}, ${kind} : le plan de ${t} s nomme son élément`));
      const last = caps.length ? caps[caps.length - 1][0] : 0;
      ok(ph.dur - last <= 9, `${tag}, ${kind} : fin de phase courte (${(ph.dur - last).toFixed(1)} s après la dernière légende)`);
    }
    if (d.reprise) {
      const r = d.reprise;
      ok(r.a - Math.max(0, r.de - 0.4) <= 5, `${tag} : reprise de 5 s au plus (${(r.a - r.de + 0.4).toFixed(1)} s)`);
      (r.arrets || []).forEach((a) => ok(a.shot && a.shot.el, `${tag} : l'arrêt « ${a.say.slice(0, 40)} » a son gros plan`));
    }
  });

  // ---------------------------------------------------------------- (d) le plan est en place dans le film
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
  await p.addInitScript(() => localStorage.setItem('pont-tourSeen', 'true'));
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(url);
  await p.waitForFunction(() => window.app && window.app.ready3D, null, { timeout: 90000 });
  const res = await p.evaluate(() => {
    const a = window.app, out = [], DT = 1 / 120;
    a.settings.narration = false;
    const check = (tag, plan, ph) => {
      const at = (q) => (typeof q === 'function' ? q(a, ph) : q);
      const P = at(plan.pos), L = at(plan.look), c = a.camera;
      if (!P || !L) { out.push({ tag, ok: false, why: 'plan sans position (personnage absent)' }); return; }
      const d = Math.hypot(c.position.x - P[0], c.position.y - P[1], c.position.z - P[2]);
      const dir = [L[0] - P[0], L[1] - P[1], L[2] - P[2]], n = Math.hypot(...dir);
      const f = c.getWorldDirection(c.position.clone());
      const cos = (f.x * dir[0] + f.y * dir[1] + f.z * dir[2]) / n;
      out.push({ tag, ok: a.demoShot === plan && d < 0.15 && cos > 0.995, why: `écart ${d.toFixed(3)} m, cos ${cos.toFixed(4)}, plan ${a.demoShot ? a.demoShot.el : 'aucun'}` });
    };
    a.DEMOS.forEach((d, k) => {
      for (const kind of ['bad', 'good', 'replay']) {
        a.startDemo(d, true); a.demoWaitOff();
        const idx = a.demoRuns.findIndex((r) => r.kind === kind);
        if (idx < 0) continue;
        a.demoPaused = false; a.startRun(idx);
        const ph = a.phaseOf(a.demoRuns[idx]);
        if (kind === 'replay') {
          for (const ar of d.reprise.arrets) {
            while (a.demoT < ar.t) { a.demoTick(); a.updateCamera(DT); }
            a.demoHold = { arret: ar, started: true, t: 0, quiet: 0 };
            for (let i = 0; i < 120; i++) a.updateCamera(DT);
            check(`film ${k + 1}, arrêt « ${ar.say.slice(0, 40)} »`, ar.shot, ph);
            a.demoHold = null;
          }
          continue;
        }
        const shots = (ph.shots || []).filter((s) => s[1]);
        for (const [t, plan] of shots) {
          const t1 = t + 1.0;
          while (a.demoT < t1) { a.demoTick(); a.updateCamera(DT); }
          const cur = shots.filter((s) => s[0] <= a.demoT).pop();
          if (cur && cur[1] !== plan) continue;   // plan suivant déjà commencé
          check(`film ${k + 1}, ${kind}, plan « ${plan.el} »`, plan, ph);
        }
      }
    });
    a.quitDemo && a.quitDemo(true);
    return out;
  });
  res.forEach((r) => ok(r.ok, `${r.tag} : en place (${r.why})`));
  ok(!errs.length, `aucune erreur JavaScript ${errs.join(' ; ')}`);
  await b.close();
  console.log(`Plans des films : ${res.length} plans vérifiés dans le film, ${fails.length} échec(s).`);
  fails.forEach((m) => console.log('✖ ' + m));
  process.exit(fails.length ? 1 : 0);
})();
