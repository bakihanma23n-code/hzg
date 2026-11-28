// Capture les 4 sites du portfolio pour la vidéo : vues ordinateur (accueil, rayons, panier)
// et vue mobile image par image (défilement, clic sur "Ajouter", confirmation).
// Usage : node scripts/capture-projects.cjs
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const http = require("http");

const PROJECTS = {
  "paradis-sucre": { dir: "../bonbon-site", grids: ["#grid-bonbons", "#grid-gateaux"], adds: ["add-oursons", "add-macarons", "add-fraisier"], cart: "#open-bag", mobile: "add-macarons" },
  "atelier-nord": { dir: "../demos/atelier-nord", grids: ['[data-grid="main"]', '[data-grid="sacs"]'], adds: ["add-an-lv-denim", "add-an-gucci-tophandle", "add-an-lv-alma"], cart: "#open-cart", mobile: "add-an-lv-denim", off2: 520 },
  "pas-de-cote": { dir: "../demos/pas-de-cote", grids: ['[data-grid="sneakers"]', '[data-grid="luxe"]'], adds: ["add-pdc-jordan4", "add-pdc-airmax"], cart: "#open-cart", mobile: "add-pdc-jordan4" },
  "grill-dor": { dir: "../demos/grill-dor", grids: ['[data-grid="menu"]', ".hours"], adds: ["add-gd-kebab", "add-gd-frites", "add-gd-durum"], cart: "#open-cart", mobile: "add-gd-kebab" },
};

function serve(dir) {
  const html = '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="margin:0">' + fs.readFileSync(path.join(dir, "index.html"), "utf8") + "</body></html>";
  return http.createServer((req, res) => {
    const u = req.url.split("?")[0];
    if (u === "/") { res.writeHead(200, { "Content-Type": "text/html" }); return res.end(html); }
    const f = path.join(dir, decodeURIComponent(u));
    if (!f.startsWith(dir) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "Content-Type": "image/jpeg" }); fs.createReadStream(f).pipe(res);
  }).listen(0);
}

async function ready(page) {
  await page.evaluate(() => document.querySelectorAll("img").forEach((i) => (i.loading = "eager")));
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 30000 });
  await page.waitForFunction(() => document.fonts.status === "loaded", null, { timeout: 30000 });
  await page.addStyleTag({ content: ".marquee .track, .ticker .t { animation-play-state: paused !important; }" });
}

(async () => {
  const browser = await chromium.launch();
  const meta = {};
  const only = process.env.ONLY ? process.env.ONLY.split(",") : null;
  const prev = fs.existsSync("src/projects-capture.json") ? JSON.parse(fs.readFileSync("src/projects-capture.json", "utf8")) : {};
  Object.assign(meta, prev);
  for (const [id, p] of Object.entries(PROJECTS)) {
    if (only && !only.includes(id)) continue;
    const dir = path.resolve(p.dir);
    const server = serve(dir);
    const url = `http://localhost:${server.address().port}/`;
    const out = `public/projects/${id}`;
    // on garde cover.jpg (image de couverture préparée à part)
    for (const f of fs.existsSync(out) ? fs.readdirSync(out) : []) if (f !== "cover.jpg") fs.rmSync(path.join(out, f));
    fs.mkdirSync(out, { recursive: true });
    // --- ordinateur
    const d = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 });
    await d.goto(url); await ready(d);
    const top = (sel) => d.evaluate((s) => Math.max(0, document.querySelector(s).getBoundingClientRect().top + scrollY - 140), sel);
    const shots = [["desk-hero", 0], ["desk-grid1", await top(p.grids[0])], ["desk-grid2", (await top(p.grids[1])) + (p.off2 || 0)]];
    for (const [name, y] of shots) {
      await d.evaluate((y) => window.scrollTo(0, y), y); await d.waitForTimeout(250);
      await d.screenshot({ path: `${out}/${name}.jpg`, type: "jpeg", quality: 86 });
    }
    await d.evaluate((y) => window.scrollTo(0, y), shots[1][1]);
    for (const a of p.adds) await d.click("#" + a);
    await d.waitForTimeout(2000);
    await d.click(p.cart); await d.waitForTimeout(400);
    await d.screenshot({ path: `${out}/desk-cart.jpg`, type: "jpeg", quality: 86 });
    await d.close();
    // --- mobile, horloge contrôlée
    const m = await browser.newPage({ viewport: { width: 430, height: 932 }, deviceScaleFactor: 2 });
    await m.clock.install();
    await m.goto(url);
    await m.evaluate(() => document.querySelectorAll("img").forEach((i) => (i.loading = "eager")));
    await m.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 30000 });
    await m.waitForFunction(() => document.fonts.status === "loaded", null, { timeout: 30000 });
    await m.clock.runFor(400);
    const target = await m.evaluate((t) => Math.round(document.getElementById(t).getBoundingClientRect().top + scrollY - 932 * 0.68), p.mobile);
    const STEPS = 20;
    for (let i = 0; i < STEPS; i++) {
      await m.evaluate((y) => window.scrollTo(0, y), Math.round((target * i) / (STEPS - 1)));
      await m.clock.runFor(33);
      await m.screenshot({ path: `${out}/mob-scroll-${String(i).padStart(2, "0")}.jpg`, type: "jpeg", quality: 85 });
    }
    const btn = await m.evaluate((t) => { const b = document.getElementById(t).getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; }, p.mobile);
    await m.click("#" + p.mobile);
    const AFTER = 16;
    for (let i = 0; i < AFTER; i++) {
      await m.clock.runFor(33);
      await m.screenshot({ path: `${out}/mob-after-${String(i).padStart(2, "0")}.jpg`, type: "jpeg", quality: 85 });
    }
    await m.close();
    server.close();
    meta[id] = { scrollSteps: STEPS, afterSteps: AFTER, button: btn, viewport: { width: 430, height: 932 } };
    console.log("ok", id);
  }
  fs.writeFileSync("src/projects-capture.json", JSON.stringify(meta, null, 1));
  await browser.close();
})();
