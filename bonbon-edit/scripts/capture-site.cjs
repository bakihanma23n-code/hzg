// Capture le site Paradis Sucré en vue mobile : défilement, puis clic "Ajouter au sachet" avec confettis.
// L'horloge de la page est contrôlée (page.clock) pour des confettis image par image.
// Usage : node scripts/capture-site.cjs ../bonbon-site
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const http = require("http");

(async () => {
  const dir = path.resolve(process.argv[2]);
  const TARGET = process.argv[3] ?? "add-oursons";
  const page_html = '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="margin:0">' + fs.readFileSync(path.join(dir, "index.html"), "utf8") + "</body></html>";
  const server = http.createServer((req, res) => {
    const u = req.url.split("?")[0];
    if (u === "/") { res.writeHead(200, { "Content-Type": "text/html" }); return res.end(page_html); }
    const f = path.join(dir, decodeURIComponent(u));
    if (!f.startsWith(dir) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "Content-Type": "image/jpeg" }); fs.createReadStream(f).pipe(res);
  }).listen(0);
  const VW = 430, VH = 932;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: VW, height: VH }, deviceScaleFactor: 2 });
  await page.clock.install();
  await page.goto(`http://localhost:${server.address().port}/`);
  await page.evaluate(() => document.querySelectorAll("img").forEach((i) => (i.loading = "eager")));
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 30000 });
  await page.waitForFunction(() => document.fonts.status === "loaded", null, { timeout: 30000 });
  await page.clock.runFor(500);

  const out = "public/site";
  fs.mkdirSync(out, { recursive: true });
  const target = await page.evaluate(([VH, T]) => {
    const b = document.getElementById(T).getBoundingClientRect();
    return Math.round(window.scrollY + b.top - VH * 0.7);
  }, [VH, TARGET]);
  const STEPS = 30;
  for (let i = 0; i < STEPS; i++) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.round((target * i) / (STEPS - 1)));
    await page.clock.runFor(33);
    await page.screenshot({ path: `${out}/scroll-${String(i).padStart(2, "0")}.jpg`, type: "jpeg", quality: 88 });
  }
  const btn = await page.evaluate((T) => {
    const b = document.getElementById(T).getBoundingClientRect();
    return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
  }, TARGET);
  await page.click("#" + TARGET);
  const BURST = 30;
  for (let i = 0; i < BURST; i++) {
    await page.clock.runFor(33);
    await page.screenshot({ path: `${out}/burst-${String(i).padStart(2, "0")}.jpg`, type: "jpeg", quality: 88 });
  }
  fs.writeFileSync("src/site-capture.json", JSON.stringify({ viewport: { width: VW, height: VH }, scrollSteps: STEPS, burstSteps: BURST, button: btn }, null, 1));
  await browser.close();
  server.close();
  console.log("ok", target, btn);
})();
