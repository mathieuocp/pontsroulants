// Images des signaux à bras : le personnage commun (src/personnage.js) posé dans chaque signal, vu de face
// (le pontier ou le grutier regarde le signaleur), fond transparent, mouvement dessiné en flèches de couleur.
// Usage : npm run build && node tools/signaux.js [configuration] [--seul id] [--apercu dossier]
//   configuration : fichier des poses (par défaut tools/signaux-poses.js) ; il donne le dossier de sortie, la taille
//   et la pose de chaque signal (voir ce fichier). Le même outil sert au camion-grue : copier tools/signaux.js et
//   tools/signaux-scene.js, puis écrire un tools/signaux-poses.js propre aux signaux de grue mobile.
//   --apercu : écrit aussi une planche PNG (fond clair) de toutes les poses dans ce dossier, pour vérifier les bras.
// Playwright requis : npm i --no-save playwright (ou NODE_PATH=$(npm root -g)).
const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args.splice(i, 2)[1] : null; };
const only = opt('--seul'), preview = opt('--apercu');
const cfgFile = path.resolve(args[0] || path.join(__dirname, 'signaux-poses.js'));
const cfg = require(cfgFile);

(async () => {
  const bundle = await esbuild.build({ entryPoints: [path.join(__dirname, 'signaux-scene.js')], bundle: true, write: false, format: 'iife', target: 'es2019', absWorkingDir: ROOT });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage();
  p.on('pageerror', (e) => console.error('Erreur de la page :', e.message));
  p.on('console', (m) => { if (m.type() === 'error') console.error(m.text()); });
  await p.setContent('<!doctype html><meta charset="utf-8"><body style="margin:0;background:#eef3f7"></body>');
  await p.addScriptTag({ content: bundle.outputFiles[0].text });
  const out = path.resolve(ROOT, cfg.out);
  fs.mkdirSync(out, { recursive: true });
  const size = cfg.size || { W: 1200, H: 800 };
  const done = [];
  for (const [id, pose] of Object.entries(cfg.signaux)) {
    if (only && id !== only) continue;
    const url = await p.evaluate(([pose, base, size]) => window.renderPose({ ...base, ...pose, camera: { ...base.camera, ...(pose.camera || {}) } }, size), [pose, cfg.base || {}, size]);
    const file = path.join(out, `${id}.webp`);
    fs.writeFileSync(file, Buffer.from(url.split(',')[1], 'base64'));
    done.push({ id, file });
    console.log('✔', path.relative(ROOT, file), Math.round(fs.statSync(file).size / 1024) + ' ko');
  }
  if (preview) {
    fs.mkdirSync(preview, { recursive: true });
    for (const d of done) {
      // aperçu sur fond clair (comme les vignettes)
      const png = await p.evaluate(async (src) => {
        const img = new Image(); img.src = src; await img.decode();
        const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
        const x = c.getContext('2d'); x.fillStyle = '#eef3f7'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0);
        return c.toDataURL('image/png');
      }, 'data:image/webp;base64,' + fs.readFileSync(d.file).toString('base64'));
      fs.writeFileSync(path.join(preview, `${d.id}.png`), Buffer.from(png.split(',')[1], 'base64'));
    }
    // planche de contrôle : toutes les poses, 4 par rangée
    const sheet = await p.evaluate(async (srcs) => {
      const imgs = await Promise.all(srcs.map(async (s) => { const i = new Image(); i.src = s; await i.decode(); return i; }));
      const w = 600, h = 400, n = 4, c = document.createElement('canvas');
      c.width = w * n; c.height = h * Math.ceil(imgs.length / n);
      const x = c.getContext('2d'); x.fillStyle = '#eef3f7'; x.fillRect(0, 0, c.width, c.height);
      imgs.forEach((im, k) => { x.drawImage(im, (k % n) * w, Math.floor(k / n) * h, w, h); x.strokeStyle = '#999'; x.strokeRect((k % n) * w, Math.floor(k / n) * h, w, h); });
      return c.toDataURL('image/png');
    }, done.map((d) => 'data:image/webp;base64,' + fs.readFileSync(d.file).toString('base64')));
    fs.writeFileSync(path.join(preview, 'planche.png'), Buffer.from(sheet.split(',')[1], 'base64'));
    console.log('Aperçus :', preview);
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
