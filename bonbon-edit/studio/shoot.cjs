// Lance le rendu des scènes 3D en images JPEG.
// Usage : node studio/shoot.cjs <dossier> scene:w:h[:t] ...
const { chromium } = require("playwright");
const http = require("http");
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const types = { ".html": "text/html", ".js": "text/javascript" };
const server = http.createServer((req, res) => {
  const f = path.join(root, decodeURIComponent(req.url.split("?")[0]));
  if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": types[path.extname(f)] ?? "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
}).listen(0);
(async () => {
  const port = server.address().port;
  const [outDir, ...jobs] = process.argv.slice(2);
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  for (const job of jobs) {
    const [scene, w, h, t = "0", name = scene] = job.split(":");
    const page = await browser.newPage({ viewport: { width: +w, height: +h } });
    page.on("console", (m) => m.type() === "error" && console.error(scene, m.text()));
    page.on("pageerror", (e) => console.error(scene, e.message));
    const t0 = Date.now();
    await page.goto(`http://localhost:${port}/studio/render.html?scene=${scene}&w=${w}&h=${h}&t=${t}`);
    await page.waitForFunction(() => window.__done === true, null, { timeout: 300000 });
    await page.locator("canvas").screenshot({ path: path.join(outDir, `${name}.jpg`), type: "jpeg", quality: 90 });
    console.log(name, ((Date.now() - t0) / 1000).toFixed(1) + "s");
    await page.close();
  }
  await browser.close();
  server.close();
})();
