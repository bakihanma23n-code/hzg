// Capture les 4 sites du portfolio pour la vidéo : vues ordinateur (accueil, rayons, panier)
// et vue mobile image par image (défilement, clic sur "Ajouter", confirmation).
// Usage : node scripts/capture-projects.cjs
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const http = require("http");

const cart = (adds, btn) => ({ still: true, scroll: "body", pre: async (d) => {
  for (const a of adds) { await d.evaluate((id) => document.getElementById(id).scrollIntoView({ block: "center" }), a); await d.click("#" + a); await d.clock.runFor(300); }
  await d.clock.runFor(1600); await d.click(btn); await d.clock.runFor(400); } });
const PROJECTS = {
  "paradis-sucre": { dir: "../bonbon-site", mobile: "add-macarons", views: [
    { scroll: "body", each: async (d, i) => d.evaluate((y) => window.scrollTo(0, y), i * 6) },
    { scroll: "#grid-bonbons", hover: "#grid-bonbons .jar" },
    { scroll: "#grid-gateaux", hover: "#grid-gateaux .jar" },
    cart(["add-oursons", "add-macarons", "add-fraisier"], "#open-bag") ] },
  "atelier-nord": { dir: "../demos/atelier-nord", mobile: "add-an-lv-denim", views: [
    { scroll: "body", hover: ".hero3d" },
    { scroll: ".row-item", off: 90, hover: ".row-item .ph" },
    { scroll: "#rail", off: 260, each: async (d, i) => d.evaluate((k) => { const r = document.getElementById("rail"); r.scrollLeft = 368 + k * 26; }, i) },
    cart(["add-an-lv-denim", "add-an-gucci-tophandle", "add-an-lv-alma"], "#open-cart") ] },
  "pas-de-cote": { dir: "../demos/pas-de-cote", mobile: "add-pdc-jordan4", views: [
    { scroll: "body", hover: ".stage" },
    { scroll: "#drop", off: 70, pre: async (d) => { await d.click("#ring-next"); } },
    { scroll: "#stock", off: 60, hover: '[data-grid="sneakers"] .card' },
    cart(["add-pdc-jordan4", "add-pdc-airmax"], "#open-cart") ] },
  "grill-dor": { dir: "../demos/grill-dor", mobile: "add-gd-kebab", views: [
    { scroll: "body", hover: ".plate-wrap" },
    { scroll: "#menu", off: 80, hover: ".item .thumb" },
    { scroll: "#menu", off: 80, each: async (d, i) => { if (i === 1) await d.click("#add-gd-kebab"); if (i === 6) await d.click("#add-gd-frites"); } },
    cart(["add-gd-durum"], "#open-cart") ] },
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
    // --- ordinateur : 4 vues de 12 images, horloge contrôlée pour animer les effets 3D
    const d = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    await d.clock.install();
    await d.goto(url);
    await d.evaluate(() => document.querySelectorAll("img").forEach((i) => (i.loading = "eager")));
    await d.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 30000 });
    await d.waitForFunction(() => document.fonts.status === "loaded", null, { timeout: 30000 });
    await d.addStyleTag({ content: ".marquee .track, .ticker .t, .steam i { animation-play-state: paused !important; }" });
    await d.clock.runFor(600);
    const FR = 12;
    const box = (sel) => d.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; }, sel);
    const scrollTo = async (sel, off = 140) => { await d.evaluate(([s, o]) => window.scrollTo(0, Math.max(0, document.querySelector(s).getBoundingClientRect().top + scrollY - o)), [sel, off]); await d.clock.runFor(100); };
    const sweep = (sel) => async (i) => { const b = await box(sel); await d.mouse.move(b.x + b.w * (0.15 + 0.7 * i / (FR - 1)), b.y + b.h * (0.25 + 0.4 * Math.sin(i / 3))); };
    const views = [];
    for (const v of p.views) views.push(v);
    let vi = 0;
    for (const v of views) {
      await d.mouse.move(5, 5);
      if (v.scroll) await scrollTo(v.scroll, v.off ?? 140);
      if (v.pre) await v.pre(d);
      for (let i = 0; i < (v.still ? 1 : FR); i++) {
        if (v.hover) await sweep(v.hover)(i);
        if (v.each) await v.each(d, i);
        await d.clock.runFor(33);
        await d.screenshot({ path: `${out}/d${vi}-${String(i).padStart(2, "0")}.jpg`, type: "jpeg", quality: 82 });
      }
      vi++;
    }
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
    meta[id] = { scrollSteps: STEPS, afterSteps: AFTER, button: btn, viewport: { width: 430, height: 932 }, desk: p.views.map((v) => (v.still ? 1 : 12)) };
    console.log("ok", id);
  }
  fs.writeFileSync("src/projects-capture.json", JSON.stringify(meta, null, 1));
  await browser.close();
})();
