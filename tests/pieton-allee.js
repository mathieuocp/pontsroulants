// Piéton d'allée et charge suspendue immobile (Node, sans navigateur).
// Le piéton ne doit pas marcher sous une charge suspendue arrêtée : il attend, puis fait demi-tour.
const path = require('path');
const esbuild = require('esbuild');
const root = path.join(__dirname, '..');
const out = esbuild.buildSync({
  stdin: { contents: "export { World, Worker, loadFootDist, PED_LOAD_CLEAR } from './src/world.js';", resolveDir: root, loader: 'js' },
  bundle: true, write: false, format: 'cjs', platform: 'node', logLevel: 'silent',
  loader: { '.webp': 'dataurl', '.png': 'dataurl', '.jpg': 'dataurl' },
});
const mod = { exports: {} };
new Function('module', 'exports', 'require', out.outputFiles[0].text)(mod, mod.exports, require);
const { World, Worker, loadFootDist, PED_LOAD_CLEAR } = mod.exports;

let fails = 0;
const ok = (c, m) => { console.log((c ? '✔ ' : '✘ ') + m); if (!c) fails++; };
const scene = { add() {}, remove() {} };

function run(load, secs) {
  const w = new Worker(scene, -17, 5.6, { ry: 0 });
  w.walkLoop = [[-17, 5.6], [17, 5.6]]; w.pedestrian = true; w.leg = false;
  const world = { workers: [w], ambient: [], loads: load ? [load] : [] };
  let dmin = Infinity, maxX = -Infinity, blocked = false;
  for (let t = 0; t < secs; t += 1 / 30) {
    World.prototype.update.call(world, 1 / 30);
    if (load) dmin = Math.min(dmin, loadFootDist(load, w.x, w.z));
    maxX = Math.max(maxX, w.x); blocked = blocked || !!w.blocked;
  }
  return { w, dmin, maxX, blocked };
}

// charge suspendue arrêtée au-dessus de l'allée, au milieu
const load = { x: 0, z: 5.4, size: [1.2, 1.2, 1.0], lifted: true };
let r = run(load, 40);
ok(r.blocked, "charge sur l'allée : le piéton s'arrête");
ok(r.dmin >= PED_LOAD_CLEAR - 0.05, `il reste à ${r.dmin.toFixed(2)} m de la charge (aucune faute « Contournez les personnes »)`);
ok(r.w.x < -1, `il a fait demi-tour (x = ${r.w.x.toFixed(1)})`);

// charge posée (non suspendue) : il passe
r = run({ ...load, lifted: false }, 40);
ok(r.maxX > 10, 'charge posée : il passe');

// charge suspendue à côté de l'allée : il passe sans s'arrêter
r = run({ x: 0, z: 3.0, size: [1.2, 1.2, 1.0], lifted: true }, 40);
ok(!r.blocked && r.maxX > 10, "charge à côté de l'allée : il passe");

if (fails) { console.error(`Piéton de l'allée : ${fails} échec(s).`); process.exit(1); }
console.log("Piéton de l'allée : tout est conforme.");
