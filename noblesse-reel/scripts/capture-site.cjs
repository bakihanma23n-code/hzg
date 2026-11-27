// Capture le site en vue mobile pour la scène "site" de la vidéo.
// Usage : node scripts/capture-site.cjs ../site/index.html
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

(async () => {
  const src = path.resolve(process.argv[2]);
  const tmp = path.join(path.dirname(src), ".capture.html");
  fs.writeFileSync(tmp, '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="margin:0">' + fs.readFileSync(src, "utf8") + "</body></html>");
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 430, height: 932 }, deviceScaleFactor: 2 });
  await page.goto("file://" + tmp);
  await page.evaluate(() => { try { localStorage.clear(); } catch (e) {} });
  await page.reload();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);

  const target = await page.evaluate(() => {
    const b = document.getElementById("add-N-01").getBoundingClientRect();
    return Math.round(window.scrollY + b.top - 932 * 0.62);
  });
  const STEPS = 36;
  for (let i = 0; i < STEPS; i++) {
    const y = Math.round((target * i) / (STEPS - 1));
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.screenshot({ path: `public/site/scroll-${String(i).padStart(2, "0")}.jpg`, type: "jpeg", quality: 88 });
  }
  const btn = await page.evaluate(() => {
    const b = document.getElementById("add-N-01").getBoundingClientRect();
    return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
  });
  await page.click("#add-N-01");
  await page.waitForTimeout(150);
  await page.screenshot({ path: "public/site/after.jpg", type: "jpeg", quality: 88 });
  fs.writeFileSync("src/site-capture.json", JSON.stringify({ viewport: { width: 430, height: 932 }, steps: STEPS, button: btn }, null, 1));
  fs.unlinkSync(tmp);
  await browser.close();
  console.log("ok", target, btn);
})();
