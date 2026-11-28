// Captures "ordinateur" du site pour la vitrine The Noblesse : une image par section + sachet ouvert.
// Usage : node scripts/capture-desktop.cjs ../bonbon-site
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const http = require("http");

(async () => {
  const dir = path.resolve(process.argv[2]);
  const html = '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="margin:0">' + fs.readFileSync(path.join(dir, "index.html"), "utf8") + "</body></html>";
  const server = http.createServer((req, res) => {
    const u = req.url.split("?")[0];
    if (u === "/") { res.writeHead(200, { "Content-Type": "text/html" }); return res.end(html); }
    const f = path.join(dir, decodeURIComponent(u));
    if (!f.startsWith(dir) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "Content-Type": "image/jpeg" }); fs.createReadStream(f).pipe(res);
  }).listen(0);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 });
  await page.goto(`http://localhost:${server.address().port}/`);
  await page.evaluate(() => document.querySelectorAll("img").forEach((i) => (i.loading = "eager")));
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 30000 });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: ".marquee .track { animation-play-state: paused !important; }" });
  const out = "public/desktop";
  fs.mkdirSync(out, { recursive: true });
  const top = (sel, off = 0) => page.evaluate(([s, o]) => Math.max(0, document.querySelector(s).getBoundingClientRect().top + scrollY - 70 + o), [sel, off]);
  const shots = [
    ["hero", 0],
    ["bonbons", await top("#bonbons")],
    ["bonbons-cartes", await top("#grid-bonbons", -10)],
    ["gateaux", await top("#gateaux")],
    ["gateaux-cartes", await top("#grid-gateaux", 420)],
    ["pourquoi", await top(".why")],
  ];
  for (const [name, y] of shots) {
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${out}/${name}.jpg`, type: "jpeg", quality: 88 });
  }
  // sachet rempli et ouvert
  await page.evaluate((y) => window.scrollTo(0, y), shots[2][1]);
  for (const id of ["add-oursons", "add-macarons", "add-fraisier"]) await page.click("#" + id);
  await page.waitForTimeout(2200);
  await page.click("#open-bag");
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${out}/sachet.jpg`, type: "jpeg", quality: 88 });
  await browser.close();
  server.close();
  console.log("ok", shots.map((s) => s[0]).join(", "), "+ sachet");
})();
