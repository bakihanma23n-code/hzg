"""Génère les sites de démonstration The Noblesse (vêtements, chaussures, kebab).

Chaque site a son identité (CSS, textes, produits) et partage le même moteur de panier.
Usage : python3 build.py   → écrit <site>/index.html
Les photos (Wikimedia Commons, licences libres) sont dans <site>/images/, crédits dans <site>/credits.json.
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
PRODUCTS = json.load(open(os.path.join(HERE, "products.json")))

# ------------------------------------------------------------------ moteur commun (panier)
CART_JS = r"""
const euro = (n) => n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const pick = Object.fromEntries(PRODUCTS.map((p) => [p.id, p.options ? p.def ?? 0 : 0]));
const extra = Object.fromEntries(PRODUCTS.map((p) => [p.id, false]));
let cart = {};
try { cart = JSON.parse(localStorage.getItem(STORE) || "{}"); } catch (e) { cart = {}; }
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(cart)); } catch (e) {} };
const unitPrice = (p, withExtra) => p.price + (withExtra && p.extra ? p.extra.price : 0);

function defaultCard(p) {
  const opts = p.options ? `<div class="opts" role="group" aria-label="${p.optLabel}">${p.options.map((o, i) =>
    `<button type="button" data-p="${p.id}" data-o="${i}" aria-pressed="${pick[p.id] === i}">${o}</button>`).join("")}</div>` : "";
  const ex = p.extra ? `<label class="extra"><input type="checkbox" data-x="${p.id}" ${extra[p.id] ? "checked" : ""}> ${p.extra.label} <b>+${euro(p.extra.price)}</b></label>` : "";
  return `<article class="card">
    <div class="ph"><img src="images/${p.id}.jpg" alt="${p.name}" loading="lazy">${p.badge ? `<span class="badge">${p.badge}</span>` : ""}</div>
    <div class="info">
      <div class="row"><h3>${p.name}</h3><span class="price">${p.was ? `<s>${euro(p.was)}</s> ` : ""}${euro(p.price)}</span></div>
      <p class="desc">${p.desc}</p>
      ${opts}${ex}
      <button class="add" type="button" id="add-${p.id}" data-add="${p.id}">${ADD_LABEL}</button>
    </div>
  </article>`;
}
const cardHTML = typeof CARD === "function" ? CARD : defaultCard;
function renderGrids() {
  document.querySelectorAll("[data-grid]").forEach((g) => {
    g.innerHTML = PRODUCTS.filter((p) => p.group === g.dataset.grid).map(cardHTML).join("");
  });
  if (typeof AFTER_GRIDS === "function") AFTER_GRIDS();
}
function lines() {
  return Object.keys(cart).filter((k) => cart[k] > 0).map((k) => {
    const [id, o, x] = k.split("|"); const p = byId(id);
    const label = [p.options ? p.options[+o] : "", x === "1" ? p.extra.label : ""].filter(Boolean).join(" · ");
    return { k, p, label, n: cart[k], total: unitPrice(p, x === "1") * cart[k] };
  });
}
function renderCart() {
  const L = lines();
  const count = L.reduce((s, l) => s + l.n, 0);
  const total = L.reduce((s, l) => s + l.total, 0);
  document.getElementById("cart-n").textContent = count;
  document.getElementById("cart-total").textContent = euro(total);
  document.getElementById("cart-lines").innerHTML = L.length ? L.map((l) => `
    <div class="line"><img src="images/${l.p.id}.jpg" alt="">
      <div><div class="nm">${l.p.name}</div><div class="lb">${l.label}${l.n > 1 ? " · ×" + l.n : ""}</div><button type="button" class="rm" data-rm="${l.k}">Retirer</button></div>
      <span class="lp">${euro(l.total)}</span></div>`).join("") : `<p class="empty">${EMPTY}</p>`;
  document.getElementById("order").value = L.length
    ? `Bonjour ${SHOP} ! Je voudrais :\n` + L.map((l) => `- ${l.p.name}${l.label ? " (" + l.label + ")" : ""}${l.n > 1 ? " ×" + l.n : ""} : ${euro(l.total)}`).join("\n") + `\nTotal : ${euro(total)}\nMon prénom :\n${LAST_LINE}`
    : "";
  if (typeof ON_CART === "function") ON_CART(L, total, count);
}
const toast = document.getElementById("toast");
let tt;
function say(m) { toast.textContent = m; toast.hidden = false; clearTimeout(tt); tt = setTimeout(() => (toast.hidden = true), 1700); }
document.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.o !== undefined && b.dataset.p) { pick[b.dataset.p] = +b.dataset.o; renderGrids(); }
  else if (b.dataset.add) {
    const p = byId(b.dataset.add); const k = `${p.id}|${pick[p.id]}|${extra[p.id] ? 1 : 0}`;
    cart[k] = (cart[k] || 0) + 1; save(); renderCart();
    const c = document.getElementById("open-cart"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
    b.classList.add("done"); b.textContent = DONE_LABEL; setTimeout(() => { b.classList.remove("done"); b.textContent = ADD_LABEL; }, 1400);
    say(`${p.name}${p.options ? " · " + p.options[pick[p.id]] : ""} ajouté`);
  } else if (b.dataset.rm) { delete cart[b.dataset.rm]; save(); renderCart(); }
});
document.addEventListener("change", (e) => { if (e.target.dataset.x) extra[e.target.dataset.x] = e.target.checked; });
const drawer = document.getElementById("drawer");
document.getElementById("open-cart").onclick = () => { drawer.hidden = false; document.getElementById("close-cart").focus(); };
document.getElementById("close-cart").onclick = () => (drawer.hidden = true);
drawer.addEventListener("click", (e) => { if (e.target === drawer) drawer.hidden = true; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") drawer.hidden = true; });
document.getElementById("copy").onclick = () => {
  const ta = document.getElementById("order");
  if (!ta.value) { say(EMPTY); return; }
  const fb = () => { ta.focus(); ta.select(); say("Texte sélectionné : copie-le"); };
  if (navigator.clipboard) navigator.clipboard.writeText(ta.value).then(() => say("Commande copiée"), fb); else fb();
};
if (!Object.keys(CREDITS).length) document.getElementById("credit-list").closest("section").hidden = true;
document.getElementById("credit-list").innerHTML = Object.values(CREDITS).map((c) =>
  `<li><a href="${c.page}" target="_blank" rel="noopener">${c.title.replace(/\.jpe?g$/i, "")}</a>, ${c.author || "auteur inconnu"} (${c.license})</li>`).join("");
renderGrids(); renderCart();
"""

TILT_JS = r"""
// Inclinaison 3D qui suit le pointeur, avec reflet ([data-tilt]="angle max").
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const st = new Map();
  let active = null;
  const get = (el) => { let s = st.get(el); if (!s) { s = { x: 0, y: 0, tx: 0, ty: 0, g: 0, tg: 0, gx: 50, gy: 50 }; st.set(el, s); } return s; };
  const release = (el) => { if (!el) return; const s = get(el); s.tx = 0; s.ty = 0; s.tg = 0; };
  document.addEventListener("pointermove", (e) => {
    const el = e.target.closest ? e.target.closest("[data-tilt]") : null;
    if (active !== el) { release(active); active = el; }
    if (!el) return;
    const r = el.getBoundingClientRect(), s = get(el), m = +(el.dataset.tilt || 10);
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    s.tx = (0.5 - py) * m * 2; s.ty = (px - 0.5) * m * 2; s.gx = px * 100; s.gy = py * 100; s.tg = 1;
  });
  document.addEventListener("pointerleave", () => { release(active); active = null; });
  (function tick() {
    for (const [el, s] of st) {
      if (!el.isConnected) { st.delete(el); continue; }
      s.x += (s.tx - s.x) * 0.14; s.y += (s.ty - s.y) * 0.14; s.g += (s.tg - s.g) * 0.14;
      el.style.transform = `perspective(1000px) rotateX(${s.x.toFixed(2)}deg) rotateY(${s.y.toFixed(2)}deg)`;
      el.style.setProperty("--gx", s.gx.toFixed(1) + "%"); el.style.setProperty("--gy", s.gy.toFixed(1) + "%"); el.style.setProperty("--go", s.g.toFixed(3));
    }
    requestAnimationFrame(tick);
  })();
})();
"""

BASE_CSS = """
* { box-sizing: border-box; }
[hidden] { display: none !important; }
body { margin: 0; background: var(--bg); color: var(--fg); font-family: var(--body); line-height: 1.55; overflow-x: hidden; }
h1, h2, h3 { margin: 0; text-wrap: balance; }
button { font: inherit; cursor: pointer; }
:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
.wrap { max-width: 1200px; margin: 0 auto; padding-left: max(20px, env(safe-area-inset-left, 0px)); padding-right: max(20px, env(safe-area-inset-right, 0px)); }
body::before { content: ""; position: fixed; inset: 0 0 auto; height: env(safe-area-inset-top, 0px); z-index: 10; background: var(--bar); }
.top { position: sticky; top: env(safe-area-inset-top, 0px); z-index: 6; background: var(--bar); }
.top .wrap { height: 68px; display: flex; align-items: center; gap: 18px; }
.nav { display: flex; gap: 22px; margin-left: auto; }
.nav a { color: inherit; text-decoration: none; }
.cart-btn { display: inline-flex; align-items: center; gap: 8px; border: 0; }
.cart-btn .n { display: inline-grid; place-items: center; min-width: 22px; height: 22px; border-radius: 11px; font-size: 12px; padding: 0 6px; font-variant-numeric: tabular-nums; }
.cart-btn.bump { animation: bump .45s; }
@keyframes bump { 30% { transform: scale(1.15) rotate(-3deg); } 60% { transform: scale(.97); } }
.hero { position: relative; overflow: hidden; }
.hero img { display: block; width: 100%; max-width: 100%; object-fit: cover; }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px; }
.card { display: flex; flex-direction: column; min-width: 0; }
.card .ph { position: relative; overflow: hidden; max-width: 100%; }
.card .ph img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .6s cubic-bezier(.2,.8,.2,1); }
.card:hover .ph img { transform: scale(1.06); }
.badge { position: absolute; top: 14px; left: 14px; font-size: 12px; font-weight: 700; letter-spacing: .08em; padding: 5px 10px; }
.info { display: flex; flex-direction: column; gap: 10px; flex: 1; }
.row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
.price { font-variant-numeric: tabular-nums; white-space: nowrap; }
.price s { opacity: .55; font-size: .85em; }
.desc { margin: 0; }
.opts { display: flex; flex-wrap: wrap; gap: 6px; }
.opts button { min-width: 44px; padding: 7px 10px; font-size: 14px; }
.extra { display: flex; gap: 8px; align-items: center; font-size: 14px; }
.add { margin-top: auto; padding: 13px 16px; font-weight: 700; }
.section { padding-block: 80px; }
.head { display: flex; justify-content: space-between; align-items: flex-end; gap: 18px; flex-wrap: wrap; margin-bottom: 36px; }
.head p { margin: 0; max-width: 44ch; }
.credits { padding-block: 40px; font-size: 13px; }
.credits h2 { font-size: 18px; margin-bottom: 10px; }
.credits ul { margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 6px 22px; }
.credits li { min-width: 0; overflow-wrap: anywhere; }
.credits a { color: inherit; }
footer .wrap { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; padding-block: 28px; font-size: 14px; }
.drawer { position: fixed; inset: 0; z-index: 20; background: rgba(0,0,0,.5); display: flex; justify-content: flex-end; }
.panel { width: min(440px, 100%); height: 100%; overflow-y: auto; background: var(--panel); color: var(--fg); display: flex; flex-direction: column; gap: 16px;
  padding: calc(22px + env(safe-area-inset-top, 0px)) max(22px, env(safe-area-inset-right, 0px)) calc(22px + env(safe-area-inset-bottom, 0px)) 22px; }
.panel-head { display: flex; justify-content: space-between; align-items: center; }
.x { width: 42px; height: 42px; border-radius: 50%; background: transparent; color: inherit; border: 1px solid currentColor; font-size: 18px; }
.lines { display: grid; gap: 10px; }
.line { display: grid; grid-template-columns: 58px 1fr auto; gap: 12px; align-items: center; padding-bottom: 10px; border-bottom: 1px solid var(--line); }
.line img { width: 58px; height: 58px; object-fit: cover; }
.line .nm { font-weight: 700; line-height: 1.2; }
.line .lb { font-size: 13px; opacity: .7; }
.line .rm { border: 0; background: none; color: inherit; opacity: .7; text-decoration: underline; padding: 0; font-size: 13px; }
.line .lp { font-weight: 700; font-variant-numeric: tabular-nums; }
.tot { display: flex; justify-content: space-between; font-size: 22px; font-weight: 700; font-variant-numeric: tabular-nums; }
textarea { width: 100%; min-height: 140px; padding: 12px; font: 14px/1.5 var(--body); background: var(--bg); color: var(--fg); border: 1px solid var(--line); resize: vertical; }
.empty, .note { opacity: .75; margin: 0; font-size: 14px; }
[data-tilt] { transform-style: preserve-3d; will-change: transform; }
.glare { position: absolute; inset: 0; pointer-events: none; opacity: var(--go, 0); mix-blend-mode: soft-light;
  background: radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgba(255,255,255,.75), transparent 55%); }
.toast { position: fixed; left: 50%; translate: -50% 0; bottom: calc(22px + env(safe-area-inset-bottom, 0px)); z-index: 30; padding: 12px 22px; font-weight: 700; white-space: nowrap; }
@media (max-width: 900px) { .grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 620px) { .grid { grid-template-columns: 1fr; } .nav { display: none; } .section { padding-block: 56px; } }
@media (prefers-reduced-motion: reduce) { .card .ph img { transition: none; } .cart-btn.bump { animation: none; } }
"""

PAGE = """<title>{title}</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="{fonts}">
<style>
/* {concept} */
:root {{ {tokens} }}
{base}
{css}
</style>
{body}
<footer class="foot"><div class="wrap"><span>{title} · site de démonstration</span><span>Site réalisé par The Noblesse</span></div></footer>
<div class="drawer" id="drawer" hidden>
  <div class="panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">
    <div class="panel-head"><h2 id="cart-title">{cart_title}</h2><button class="x" id="close-cart" type="button" aria-label="Fermer">✕</button></div>
    <div class="lines" id="cart-lines"></div>
    <div class="tot"><span>Total</span><span id="cart-total">0,00 €</span></div>
    <label for="order">Ta commande, prête à envoyer</label>
    <textarea id="order" readonly></textarea>
    <button class="add" id="copy" type="button">Copier ma commande</button>
    <p class="note">{note}</p>
  </div>
</div>
<div class="toast" id="toast" hidden></div>
<script>
const SHOP = {shop};
const STORE = {store};
const ADD_LABEL = {add_label};
const DONE_LABEL = {done_label};
const EMPTY = {empty};
const LAST_LINE = {last_line};
const PRODUCTS = {products};
const CREDITS = {credits};
{card_js}
{js}
{tilt_js}
{fx_js}
</script>
"""


def build(site, cfg):
    d = os.path.join(HERE, site)
    credits_path = os.path.join(d, "credits.json")
    credits = json.load(open(credits_path)) if os.path.exists(credits_path) else {}
    html = PAGE.format(
        title=cfg["title"], fonts=cfg["fonts"], concept=cfg["concept"], tokens=cfg["tokens"], base=BASE_CSS,
        css=cfg["css"], body=cfg["body"], cart_title=cfg["cart_title"], note=cfg["note"],
        shop=json.dumps(cfg["title"]), store=json.dumps(site + "-panier"), add_label=json.dumps(cfg["add_label"]),
        done_label=json.dumps(cfg["done_label"]), empty=json.dumps(cfg["empty"]), last_line=json.dumps(cfg["last_line"]),
        products=json.dumps(PRODUCTS[site], ensure_ascii=False), credits=json.dumps(credits, ensure_ascii=False), js=CART_JS,
        card_js=cfg.get("card_js", ""), fx_js=cfg.get("fx_js", ""), tilt_js=TILT_JS,
    )
    open(os.path.join(d, "index.html"), "w").write(html)
    print("ok", site)


if __name__ == "__main__":
    from sites import SITES
    for site, cfg in SITES.items():
        build(site, cfg)
