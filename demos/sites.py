"""Identité, mise en page et effets 3D de chaque site de démonstration (produits : products.json)."""

COMMON_NOTE = "Envoie la commande en message privé : on te répond avec le lien de paiement et le suivi."

SITES = {
    # ================================================================== LUXE
    "atelier-nord": {
        "title": "Atelier Nord",
        "fonts": "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500;600&display=swap",
        "concept": "Concept : un lookbook de maison de luxe — paravent 3D en ouverture, rangées éditoriales, défilé coverflow des sacs.",
        "tokens": '--bg: #f4f1ea; --fg: #161412; --bar: #f4f1ea; --panel: #fbf9f4; --accent: #b5542d; --muted: #6d665c; --line: #d9d2c4; '
                  '--display: "Cormorant Garamond", Georgia, serif; --body: "Inter", "Helvetica Neue", Arial, sans-serif; color-scheme: light;',
        "css": """
.top { border-bottom: 1px solid var(--line); }
.top .wrap { display: grid; grid-template-columns: 1fr auto 1fr; }
.nav { margin: 0; gap: 26px; }
.nav a { font-size: 13px; letter-spacing: .14em; text-transform: uppercase; }
.logo { font-family: var(--display); font-size: 30px; font-weight: 600; letter-spacing: .32em; text-transform: uppercase; color: var(--fg); text-decoration: none; white-space: nowrap; padding-left: .32em; }
.cart-btn { justify-self: end; background: var(--fg); color: var(--bg); padding: 9px 16px; font-size: 12px; letter-spacing: .14em; text-transform: uppercase; }
.cart-btn .n { background: var(--accent); color: #fff; }
/* paravent 3D */
.hero3d { padding-block: 56px 70px; text-align: center; overflow: hidden; background: radial-gradient(ellipse at 50% 35%, #fffdf8, var(--bg) 70%); }
.screen { display: flex; justify-content: center; align-items: center; gap: 0; perspective: 1600px; transform-style: preserve-3d; margin: 0 auto 44px; }
.screen-inner { display: flex; transform-style: preserve-3d; }
.panel { width: clamp(108px, 23vw, 330px); aspect-ratio: 4 / 5; overflow: hidden; box-shadow: 0 30px 60px rgba(22,20,18,.22); background: #e8e2d6; }
.panel img { width: 100%; height: 100%; object-fit: cover; display: block; }
.panel.p1 { transform-origin: right center; transform: rotateY(32deg); }
.panel.p3 { transform-origin: left center; transform: rotateY(-32deg); }
.panel.p2 { transform: translateZ(40px); }
.eyebrow { font-size: 12px; letter-spacing: .34em; text-transform: uppercase; color: var(--muted); }
.hero3d h1 { font-family: var(--display); font-weight: 500; font-size: clamp(50px, 8vw, 110px); line-height: .95; margin: 14px 0 26px; }
.hero3d h1 em { font-style: italic; color: var(--accent); }
.btn { display: inline-block; background: var(--fg); color: var(--bg); padding: 15px 30px; text-decoration: none; font-size: 12px; letter-spacing: .2em; text-transform: uppercase; font-weight: 600; }
.strap { border-block: 1px solid var(--line); }
.strap .wrap { display: flex; justify-content: space-between; gap: 18px; flex-wrap: wrap; padding-block: 16px; font-size: 12px; letter-spacing: .18em; text-transform: uppercase; color: var(--muted); }
.head h2 { font-family: var(--display); font-weight: 500; font-size: clamp(40px, 5vw, 66px); line-height: 1; }
.head p { color: var(--muted); }
/* rangées éditoriales */
.rows { display: grid; gap: 90px; }
.row-item { display: grid; grid-template-columns: 1.15fr 1fr; gap: clamp(24px, 5vw, 80px); align-items: center; }
.row-item:nth-child(even) .ph { order: 2; }
.row-item .ph { position: relative; aspect-ratio: 4 / 5; overflow: hidden; background: #e8e2d6; box-shadow: 0 40px 80px rgba(22,20,18,.18); }
.row-item .ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
.row-item .badge { position: absolute; top: 18px; left: 18px; background: var(--fg); color: var(--bg); transform: translateZ(50px); }
.row-item .txt { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
.idx { font-family: var(--display); font-size: 22px; color: var(--accent); letter-spacing: .1em; }
.row-item h3 { font-family: var(--display); font-weight: 500; font-size: clamp(40px, 5vw, 64px); line-height: 1; }
.row-item .price { font-size: 20px; font-weight: 600; }
.desc { color: var(--muted); font-size: 15px; }
.opts button { background: transparent; border: 1px solid var(--line); color: var(--fg); }
.opts button[aria-pressed="true"] { border-color: var(--fg); background: var(--fg); color: var(--bg); }
.add { background: transparent; border: 1px solid var(--fg); color: var(--fg); letter-spacing: .16em; text-transform: uppercase; font-size: 12px; }
.add:hover, .add.done, #copy { background: var(--fg); color: var(--bg); }
.row-item .add { align-self: flex-start; padding: 15px 34px; }
/* coverflow des sacs */
.flow { position: relative; }
.rail { display: flex; gap: 28px; overflow-x: auto; scroll-snap-type: x mandatory; padding-block: 30px 40px; padding-inline: calc(50% - min(170px, 38vw)); scrollbar-width: none; perspective: 1400px; }
.rail::-webkit-scrollbar { display: none; }
.bag { flex: 0 0 min(340px, 76vw); scroll-snap-align: center; background: var(--panel); box-shadow: 0 30px 60px rgba(22,20,18,.16); display: flex; flex-direction: column; transform-style: preserve-3d; }
.bag .ph { position: relative; aspect-ratio: 4 / 5; overflow: hidden; }
.bag .ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
.bag .badge { position: absolute; top: 14px; left: 14px; background: var(--fg); color: var(--bg); }
.bag .info { padding: 18px; }
.bag h3 { font-family: var(--display); font-weight: 600; font-size: 24px; line-height: 1.1; }
.flow-nav { display: flex; justify-content: center; gap: 12px; }
.flow-nav button { width: 52px; height: 52px; border-radius: 50%; border: 1px solid var(--fg); background: transparent; color: var(--fg); font-size: 20px; }
.craft { background: #161412; color: #f4f1ea; }
.craft .head h2 { color: #f4f1ea; }
.craft .head p { color: #b9b1a3; }
.facts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; }
.fact { border-top: 1px solid #4a443c; padding-top: 18px; min-width: 0; }
.fact b { display: block; font-family: var(--display); font-size: 54px; font-weight: 500; color: #e0a07e; line-height: 1; margin-bottom: 8px; }
.fact span { color: #b9b1a3; font-size: 15px; }
.panel-head h2, .panel h2 { font-family: var(--display); font-weight: 500; font-size: 34px; }
.toast { background: var(--fg); color: var(--bg); }
.credits { color: var(--muted); }
@media (max-width: 760px) {
  .top .wrap { grid-template-columns: 1fr auto; }
  .nav { display: none; }
  .logo { font-size: 20px; letter-spacing: .2em; justify-self: start; }
  .row-item { grid-template-columns: 1fr; }
  .row-item:nth-child(even) .ph { order: 0; }
  .rows { gap: 60px; }
  .facts { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) { .panel.p1, .panel.p3 { transform: none; } }
""",
        "body": """
<header class="top"><div class="wrap">
  <nav class="nav" aria-label="Rubriques"><a href="#sneakers">Sneakers</a><a href="#sacs">Sacs</a><a href="#atelier">Authentification</a></nav>
  <a class="logo" href="#top">Atelier Nord</a>
  <button class="cart-btn" id="open-cart" type="button">Panier <span class="n" id="cart-n">0</span></button>
</div></header>
<section class="hero3d" id="top">
  <div class="screen"><div class="screen-inner" id="screen">
    <div class="panel p1"><img src="images/an-lv-denim.jpg" alt="LV Trainer en denim bleu"></div>
    <div class="panel p2"><img src="images/an-gucci-tophandle.jpg" alt="Sac Gucci Top Handle GG"></div>
    <div class="panel p3"><img src="images/an-lv-rose.jpg" alt="LV Trainer rose"></div>
  </div></div>
  <div class="wrap">
    <span class="eyebrow">Louis Vuitton · Gucci</span>
    <h1>Le luxe, <em>authentifié</em>.</h1>
    <a class="btn" href="#sneakers">Voir la sélection</a>
  </div>
</section>
<div class="strap"><div class="wrap"><span>Authentification en 12 points</span><span>Livraison assurée 48 h</span><span>Retour sous 14 jours</span></div></div>
<section class="section" id="sneakers"><div class="wrap">
  <div class="head"><h2>Les sneakers</h2><p>Neuves, avec boîte et facture. Passe la souris sur une paire, choisis ta pointure.</p></div>
  <div class="rows" data-grid="main"></div>
</div></section>
<section class="section" id="sacs" style="padding-top:0">
  <div class="wrap"><div class="head"><h2>Les sacs</h2><p>Gucci et Louis Vuitton, livrés avec boîte, housse et carte. Fais défiler la vitrine.</p></div></div>
  <div class="flow">
    <div class="rail" data-grid="sacs" id="rail"></div>
    <div class="flow-nav"><button type="button" id="flow-prev" aria-label="Sac précédent">←</button><button type="button" id="flow-next" aria-label="Sac suivant">→</button></div>
  </div>
</section>
<section class="section craft" id="atelier"><div class="wrap">
  <div class="head"><h2>Authentification</h2><p>Chaque pièce passe entre les mains d'un expert avant de t'être envoyée.</p></div>
  <div class="facts">
    <div class="fact"><b>12</b><span>Points de contrôle par pièce : coutures, numéros de série, matières, quincaillerie.</span></div>
    <div class="fact"><b>48 h</b><span>Livraison assurée, emballage neutre, remise contre signature.</span></div>
    <div class="fact"><b>14 j</b><span>Pour changer d'avis. La pièce revient, tu es remboursé.</span></div>
  </div>
</div></section>
<section class="credits"><div class="wrap"><h2>Crédits photos</h2><ul id="credit-list"></ul></div></section>
""",
        "card_js": r"""
function CARD(p) {
  const opts = p.options ? `<div class="opts" role="group" aria-label="${p.optLabel}">${p.options.map((o, i) =>
    `<button type="button" data-p="${p.id}" data-o="${i}" aria-pressed="${pick[p.id] === i}">${o}</button>`).join("")}</div>` : "";
  const price = `${p.was ? `<s>${euro(p.was)}</s> ` : ""}${euro(p.price)}`;
  const badge = p.badge ? `<span class="badge">${p.badge}</span>` : "";
  if (p.group === "main") {
    const i = PRODUCTS.filter((q) => q.group === "main").indexOf(p) + 1;
    return `<article class="row-item">
      <div class="ph" data-tilt="7"><img src="images/${p.id}.jpg" alt="${p.name}" loading="lazy">${badge}<span class="glare"></span></div>
      <div class="txt"><span class="idx">${String(i).padStart(2, "0")}</span><h3>${p.name}</h3><p class="desc">${p.desc}</p>
        <span class="price">${price}</span>${opts}
        <button class="add" type="button" id="add-${p.id}" data-add="${p.id}">${ADD_LABEL}</button></div>
    </article>`;
  }
  return `<article class="bag">
    <div class="ph"><img src="images/${p.id}.jpg" alt="${p.name}" loading="lazy">${badge}</div>
    <div class="info"><div class="row"><h3>${p.name}</h3><span class="price">${price}</span></div>
      <p class="desc">${p.desc}</p>${opts}
      <button class="add" type="button" id="add-${p.id}" data-add="${p.id}">${ADD_LABEL}</button></div>
  </article>`;
}
""",
        "fx_js": r"""
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rail = document.getElementById("rail");
  const step = () => (rail.querySelector(".bag")?.getBoundingClientRect().width || 300) + 28;
  document.getElementById("flow-prev").onclick = () => rail.scrollBy({ left: -step(), behavior: reduce ? "auto" : "smooth" });
  document.getElementById("flow-next").onclick = () => rail.scrollBy({ left: step(), behavior: reduce ? "auto" : "smooth" });
  requestAnimationFrame(() => { rail.scrollLeft = step(); });
  if (reduce) return;
  // paravent 3D : suit le pointeur
  const screen = document.getElementById("screen"), hero = document.querySelector(".hero3d");
  let tx = 0, ty = 0, x = 0, y = 0;
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    ty = ((e.clientX - r.left) / r.width - 0.5) * 18; tx = -((e.clientY - r.top) / r.height - 0.5) * 10;
  });
  hero.addEventListener("pointerleave", () => { tx = 0; ty = 0; });
  (function tick(t) {
    x += (tx - x) * 0.08; y += (ty - y) * 0.08;
    screen.style.transform = `rotateX(${x.toFixed(2)}deg) rotateY(${(y + Math.sin((t || 0) / 2200) * 4).toFixed(2)}deg)`;
    // coverflow : chaque sac pivote selon sa distance au centre
    const rr = rail.getBoundingClientRect(), c = rr.left + rr.width / 2;
    rail.querySelectorAll(".bag").forEach((b) => {
      const r = b.getBoundingClientRect(), d = Math.max(-1.6, Math.min(1.6, (r.left + r.width / 2 - c) / r.width));
      b.style.transform = `rotateY(${(-d * 34).toFixed(2)}deg) translateZ(${(-Math.abs(d) * 140).toFixed(1)}px)`;
      b.style.opacity = (1 - Math.min(Math.abs(d), 1.4) * 0.3).toFixed(3);
      b.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
    });
    requestAnimationFrame(tick);
  })();
})();
""",
        "cart_title": "Ton panier", "add_label": "Ajouter au panier", "done_label": "Ajouté ✓",
        "empty": "Ton panier est vide.", "last_line": "Mon adresse de livraison :", "note": COMMON_NOTE,
    },
    # ================================================================== SNEAKERS
    "pas-de-cote": {
        "title": "Pas de Côté",
        "fonts": "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@400;500;700&display=swap",
        "concept": "Concept : un drop de sneakers dans le noir — sneaker en lévitation 3D, carrousel tournant, cartes néon qui s'inclinent.",
        "tokens": '--bg: #0c0c0e; --fg: #f2f2ee; --bar: #0c0c0e; --panel: #151518; --accent: #c8ff2e; --muted: #9a9a92; --line: #2c2c31; '
                  '--display: "Archivo Black", "Arial Black", sans-serif; --body: "Archivo", "Helvetica Neue", Arial, sans-serif; color-scheme: dark;',
        "css": """
.top { border-bottom: 1px solid var(--line); }
.logo { font-family: var(--display); font-size: 26px; color: var(--fg); text-decoration: none; text-transform: uppercase; }
.logo i { color: var(--accent); font-style: normal; }
.nav a { font-weight: 700; text-transform: uppercase; font-size: 14px; }
.cart-btn { background: var(--accent); color: #0c0c0e; padding: 10px 18px; font-weight: 700; text-transform: uppercase; font-size: 14px; border-radius: 999px; }
.cart-btn .n { background: #0c0c0e; color: var(--accent); }
/* lévitation */
.hero { position: relative; overflow: hidden; padding-block: 60px 80px; border-bottom: 1px solid var(--line); }
.big { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; align-items: center; pointer-events: none;
  font-family: var(--display); font-size: clamp(90px, 19vw, 290px); line-height: .82; text-transform: uppercase; color: transparent; -webkit-text-stroke: 2px #24242a; white-space: nowrap; }
.hero-grid { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center; }
.copy { display: flex; flex-direction: column; gap: 18px; align-items: flex-start; min-width: 0; }
.drop { background: var(--accent); color: #0c0c0e; font-weight: 700; font-size: 13px; padding: 6px 12px; text-transform: uppercase; letter-spacing: .1em; }
.copy h1 { font-family: var(--display); font-size: clamp(52px, 7vw, 104px); line-height: .86; text-transform: uppercase; }
.copy h1 span { color: transparent; -webkit-text-stroke: 2px var(--fg); }
.copy p { margin: 0; color: var(--muted); max-width: 34ch; font-size: 18px; }
.btn { display: inline-block; background: var(--accent); color: #0c0c0e; padding: 15px 30px; border-radius: 999px; font-weight: 700; text-transform: uppercase; text-decoration: none; }
.stage { position: relative; justify-self: center; width: min(440px, 80vw); aspect-ratio: 4 / 5; }
.float { position: absolute; inset: 0; transform-style: preserve-3d; }
.card3d { position: absolute; inset: 0; border-radius: 30px; overflow: hidden; box-shadow: 0 0 0 2px var(--accent), 0 0 80px rgba(200,255,46,.35), 0 60px 90px rgba(0,0,0,.6); transform: translateZ(40px); }
.card3d img { width: 100%; height: 100%; object-fit: cover; display: block; }
.ghost { position: absolute; inset: 0; border-radius: 30px; border: 2px solid rgba(200,255,46,.35); transform: translateZ(-60px) translate(26px, 22px); }
.chip { position: absolute; background: var(--accent); color: #0c0c0e; font-weight: 700; font-size: 14px; text-transform: uppercase; padding: 8px 14px; border-radius: 999px; box-shadow: 0 10px 30px rgba(0,0,0,.5); }
.chip.c1 { top: 8%; left: -8%; transform: translateZ(140px); }
.chip.c2 { bottom: 14%; right: -10%; transform: translateZ(110px); background: var(--fg); }
.chip.c3 { bottom: -3%; left: 12%; transform: translateZ(90px); }
.ticker { overflow: hidden; background: var(--accent); color: #0c0c0e; }
.ticker .t { display: flex; width: max-content; animation: tk 18s linear infinite; }
.ticker span { font-family: var(--display); text-transform: uppercase; font-size: 22px; padding: 10px 0; white-space: nowrap; }
.ticker span i { font-style: normal; padding: 0 20px; }
@keyframes tk { to { transform: translateX(-50%); } }
.head h2 { font-family: var(--display); text-transform: uppercase; font-size: clamp(40px, 6vw, 76px); line-height: .9; }
.head p { color: var(--muted); }
/* carrousel 3D */
.ring-wrap { position: relative; height: 460px; perspective: 1300px; margin-bottom: 10px; }
.ring { position: absolute; left: 50%; top: 40px; width: 230px; height: 300px; margin-left: -115px; transform-style: preserve-3d; }
.ring-item { position: absolute; inset: 0; border-radius: 22px; overflow: hidden; background: var(--panel); border: 1px solid var(--line); cursor: pointer; padding: 0; color: inherit; backface-visibility: hidden; }
.ring-item img { width: 100%; height: 78%; object-fit: cover; display: block; }
.ring-item span { display: block; padding: 10px 12px; font-weight: 700; text-transform: uppercase; font-size: 14px; text-align: left; }
.ring-item.on { border-color: var(--accent); box-shadow: 0 0 40px rgba(200,255,46,.45); }
.ring-ctrl { position: absolute; left: 0; right: 0; bottom: 0; display: flex; justify-content: center; gap: 14px; }
.ring-ctrl button { width: 54px; height: 54px; border-radius: 50%; border: 1px solid var(--line); background: var(--panel); color: var(--fg); font-size: 20px; }
.pick { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; align-items: center; background: var(--panel); border: 1px solid var(--line); border-radius: 26px; padding: 26px; }
.pick .ph { border-radius: 18px; overflow: hidden; aspect-ratio: 1; position: relative; }
.pick .ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
.pick .info { padding: 0; }
.pick h3 { font-family: var(--display); font-size: clamp(30px, 4vw, 48px); text-transform: uppercase; line-height: .95; }
/* cartes néon */
.card { background: var(--panel); border: 1px solid var(--line); border-radius: 22px; overflow: hidden; }
.card:hover { border-color: var(--accent); box-shadow: 0 0 50px rgba(200,255,46,.25); }
.card .ph { aspect-ratio: 1; background: #1d1d21; }
.badge { background: var(--accent); color: #0c0c0e; border-radius: 999px; }
.card .badge { transform: translateZ(40px); }
.info { padding: 18px; }
.card h3 { font-size: 20px; font-weight: 700; text-transform: uppercase; }
.price { font-family: var(--display); font-size: 20px; color: var(--accent); }
.desc { color: var(--muted); font-size: 14px; }
.opts button { background: transparent; color: var(--fg); border: 1px solid var(--line); border-radius: 10px; font-weight: 700; }
.opts button[aria-pressed="true"] { background: var(--fg); color: #0c0c0e; border-color: var(--fg); }
.add { background: var(--fg); color: #0c0c0e; border: 0; border-radius: 12px; text-transform: uppercase; }
.add:hover, .add.done, #copy { background: var(--accent); color: #0c0c0e; }
.panel { border-left: 1px solid var(--line); }
.panel-head h2 { font-family: var(--display); text-transform: uppercase; font-size: 30px; }
.toast { background: var(--accent); color: #0c0c0e; border-radius: 999px; }
.credits { color: var(--muted); border-top: 1px solid var(--line); }
footer { border-top: 1px solid var(--line); color: var(--muted); }
@media (max-width: 860px) {
  .hero-grid { grid-template-columns: 1fr; }
  .stage { width: min(360px, 78vw); order: -1; }
  .pick { grid-template-columns: 1fr; }
  .ring-wrap { height: 380px; }
  .ring { width: 170px; height: 230px; margin-left: -85px; }
}
@media (prefers-reduced-motion: reduce) { .ticker .t { animation: none; } }
""",
        "body": """
<header class="top"><div class="wrap">
  <a class="logo" href="#top">Pas de <i>Côté</i></a>
  <nav class="nav" aria-label="Rubriques"><a href="#drop">Le drop</a><a href="#stock">Le stock</a></nav>
  <button class="cart-btn" id="open-cart" type="button">Panier <span class="n" id="cart-n">0</span></button>
</div></header>
<section class="hero" id="top">
  <div class="big" id="big" aria-hidden="true"><span>Marche</span><span>à part</span></div>
  <div class="wrap hero-grid">
    <div class="copy">
      <span class="drop">Drop n°12 · disponible</span>
      <h1>Le drop<br><span>n°12</span></h1>
      <p>Jordan, Nike, Louis Vuitton. Des paires vérifiées une par une, livrées en 48 h.</p>
      <a class="btn" href="#drop">Voir le drop</a>
    </div>
    <div class="stage" data-tilt="16">
      <div class="float" id="float">
        <div class="ghost"></div>
        <div class="card3d"><img src="images/hero.jpg" alt="Nike blanche et bleu glacier en lévitation"><span class="glare"></span></div>
        <span class="chip c1">Air Max</span><span class="chip c2">Jordan 4</span><span class="chip c3">LV Skate</span>
      </div>
    </div>
  </div>
</section>
<div class="ticker" aria-hidden="true"><div class="t">
  <span>Jordan<i>●</i>Nike<i>●</i>Louis Vuitton<i>●</i>Livraison 48 h<i>●</i>Pointures 39 → 45<i>●</i></span>
  <span>Jordan<i>●</i>Nike<i>●</i>Louis Vuitton<i>●</i>Livraison 48 h<i>●</i>Pointures 39 → 45<i>●</i></span>
</div></div>
<section class="section" id="drop"><div class="wrap">
  <div class="head"><h2>Le drop</h2><p>La vitrine tourne toute seule. Clique sur une paire pour la voir en grand.</p></div>
  <div class="ring-wrap"><div class="ring" id="ring"></div>
    <div class="ring-ctrl"><button type="button" id="ring-prev" aria-label="Paire précédente">←</button><button type="button" id="ring-next" aria-label="Paire suivante">→</button></div>
  </div>
  <div class="pick" id="pick"></div>
</div></section>
<section class="section" id="stock" style="padding-top:0"><div class="wrap">
  <div class="head"><h2>Le stock</h2><p>Toutes les paires. Passe la souris dessus.</p></div>
  <div class="grid" data-grid="sneakers"></div>
  <div class="head" style="margin-top:70px"><h2>Rares &amp; luxe</h2><p>Authentifiées, avec boîte et facture.</p></div>
  <div class="grid" data-grid="luxe"></div>
</div></section>
<section class="credits"><div class="wrap"><h2>Crédits photos</h2><ul id="credit-list"></ul></div></section>
""",
        "card_js": r"""
function CARD(p) {
  return defaultCard(p).replace('<article class="card">', '<article class="card" data-tilt="12">').replace("</article>", '<span class="glare"></span></article>');
}
let PICK = "pdc-jordan4";
function pickHTML() {
  const p = byId(PICK);
  const opts = `<div class="opts" role="group" aria-label="${p.optLabel}">${p.options.map((o, i) =>
    `<button type="button" data-p="${p.id}" data-o="${i}" aria-pressed="${pick[p.id] === i}">${o}</button>`).join("")}</div>`;
  return `<div class="ph" data-tilt="10"><img src="images/${p.id}.jpg" alt="${p.name}"><span class="glare"></span></div>
    <div class="info"><span class="badge" style="align-self:flex-start;position:static">${p.badge || "EN STOCK"}</span><h3>${p.name}</h3>
      <p class="desc">${p.desc}</p><span class="price">${p.was ? `<s>${euro(p.was)}</s> ` : ""}${euro(p.price)}</span>${opts}
      <button class="add" type="button" data-add="${p.id}">${ADD_LABEL}</button></div>`;
}
function AFTER_GRIDS() { const el = document.getElementById("pick"); if (el) el.innerHTML = pickHTML(); }
""",
        "fx_js": r"""
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ring = document.getElementById("ring");
  const n = PRODUCTS.length, stepDeg = 360 / n;
  ring.innerHTML = PRODUCTS.map((p, i) => `<button type="button" class="ring-item" data-ring="${i}"><img src="images/${p.id}.jpg" alt=""><span>${p.name}</span></button>`).join("");
  let idx = 0, angle = 0, target = 0, hold = 0;
  const radius = () => (ring.offsetWidth / 2) / Math.tan(Math.PI / n) + 40;
  function select(i, user) {
    idx = ((i % n) + n) % n; target = -i * stepDeg; PICK = PRODUCTS[idx].id; AFTER_GRIDS();
    ring.querySelectorAll(".ring-item").forEach((el, k) => el.classList.toggle("on", k === idx));
    if (user) hold = 2;
  }
  ring.addEventListener("click", (e) => { const b = e.target.closest("[data-ring]"); if (b) select(+b.dataset.ring + Math.round(-target / 360) * n, true); });
  document.getElementById("ring-prev").onclick = () => select(Math.round(-target / stepDeg) - 1, true);
  document.getElementById("ring-next").onclick = () => select(Math.round(-target / stepDeg) + 1, true);
  let over = false;
  for (const id of ["ring", "pick"]) { const el = document.getElementById(id); el.addEventListener("pointerenter", () => (over = true)); el.addEventListener("pointerleave", () => (over = false)); }
  select(0);
  if (!reduce) setInterval(() => { if (over) return; if (hold > 0) { hold--; return; } select(Math.round(-target / stepDeg) + 1); }, 2600);
  const flt = document.getElementById("float"), big = document.getElementById("big");
  let mx = 0, my = 0;
  document.querySelector(".hero").addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
  (function tick(t) {
    angle += (target - angle) * (reduce ? 1 : 0.07);
    const R = radius();
    ring.querySelectorAll(".ring-item").forEach((el, k) => { el.style.transform = `rotateY(${k * stepDeg}deg) translateZ(${R.toFixed(0)}px)`; });
    ring.style.transform = `translateZ(${-R.toFixed(0)}px) rotateY(${angle.toFixed(2)}deg)`;
    if (!reduce) {
      flt.style.transform = `translateY(${(Math.sin((t || 0) / 700) * 14).toFixed(1)}px) rotateZ(${(Math.sin((t || 0) / 1300) * 2).toFixed(2)}deg)`;
      big.style.transform = `translate(${(-mx * 50).toFixed(1)}px, ${(-my * 30).toFixed(1)}px)`;
    }
    requestAnimationFrame(tick);
  })();
})();
""",
        "cart_title": "Ton panier", "add_label": "Ajouter au panier", "done_label": "Dans le panier ✓",
        "empty": "Ton panier est vide.", "last_line": "Mon adresse de livraison :",
        "note": "Envoie la commande en message privé : on confirme le stock et on t'envoie le lien de paiement.",
    },
    # ================================================================== KEBAB
    "grill-dor": {
        "title": "Le Grill d'Or",
        "fonts": "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rubik:wght@400;500;700&family=Courier+Prime:wght@400;700&display=swap",
        "concept": "Concept : le comptoir — l'assiette qui tourne sur son plateau, le menu en lignes et le ticket de caisse qui s'imprime à droite.",
        "tokens": '--bg: #fff6e6; --fg: #2a1a10; --bar: #d6281f; --panel: #fffaf1; --accent: #d6281f; --mustard: #f7b32b; --muted: #7b6250; --line: #ead8bd; '
                  '--display: "Bebas Neue", Impact, sans-serif; --body: "Rubik", "Helvetica Neue", Arial, sans-serif; --mono: "Courier Prime", "Courier New", monospace; color-scheme: light;',
        "css": """
.top { color: #fff; }
.logo { font-family: var(--display); font-size: 34px; letter-spacing: .04em; color: #fff; text-decoration: none; }
.logo i { color: var(--mustard); font-style: normal; }
.nav a { font-weight: 700; }
.cart-btn { background: var(--mustard); color: var(--fg); padding: 10px 18px; border-radius: 12px; font-weight: 700; }
.cart-btn .n { background: var(--fg); color: #fff; }
/* hero : l'assiette qui tourne */
.hero { position: relative; overflow: hidden; color: #fff; background: #1c120b; }
.hero .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .45; }
.hero .shade { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(28,18,11,.95) 20%, rgba(28,18,11,.3)); }
.hero-grid { position: relative; display: grid; grid-template-columns: 1.1fr 1fr; gap: 30px; align-items: center; padding-block: 70px; }
.copy { display: flex; flex-direction: column; gap: 16px; align-items: flex-start; min-width: 0; }
.open { background: var(--mustard); color: var(--fg); font-weight: 700; padding: 6px 14px; border-radius: 999px; font-size: 14px; }
.copy h1 { font-family: var(--display); font-weight: 400; font-size: clamp(64px, 9vw, 130px); line-height: .88; }
.copy h1 span { color: var(--mustard); }
.copy p { margin: 0; color: #e8d6c2; max-width: 36ch; font-size: 18px; }
.btn { display: inline-block; background: var(--accent); color: #fff; padding: 15px 30px; border-radius: 14px; font-weight: 700; text-decoration: none; box-shadow: 0 6px 0 #8f1711; }
.plate-wrap { position: relative; justify-self: center; width: min(460px, 78vw); aspect-ratio: 1; }
.tray { position: absolute; inset: 0; border-radius: 50%; background: radial-gradient(circle, #f1e4cf 58%, #c9b292 59%, #e9dac2 63%, #b89c76 100%); box-shadow: 0 40px 80px rgba(0,0,0,.6); transform: translateZ(-20px); }
.plate { position: absolute; inset: 9%; border-radius: 50%; overflow: hidden; box-shadow: inset 0 0 0 10px rgba(255,255,255,.65), 0 10px 30px rgba(0,0,0,.35); transform: translateZ(30px); }
.plate img { width: 100%; height: 100%; object-fit: cover; display: block; }
.sticker { position: absolute; right: -4%; top: 6%; width: 130px; height: 130px; border-radius: 50%; background: var(--mustard); color: var(--fg); display: grid; place-content: center; text-align: center;
  font-family: var(--display); font-size: 44px; line-height: .9; transform: translateZ(90px) rotate(12deg); box-shadow: 0 12px 30px rgba(0,0,0,.4); }
.sticker small { font-family: var(--body); font-size: 13px; font-weight: 700; }
.steam { position: absolute; left: 50%; top: -6%; width: 40%; height: 30%; margin-left: -20%; transform: translateZ(60px); pointer-events: none; }
.steam i { position: absolute; bottom: 0; width: 18px; height: 120px; border-radius: 50%; background: linear-gradient(transparent, rgba(255,255,255,.55), transparent); filter: blur(6px); animation: rise 3.2s ease-in infinite; }
.steam i:nth-child(1) { left: 15%; } .steam i:nth-child(2) { left: 45%; animation-delay: 1.1s; } .steam i:nth-child(3) { left: 75%; animation-delay: 2.1s; }
@keyframes rise { 0% { transform: translateY(40px) scaleX(.6); opacity: 0; } 40% { opacity: .9; } 100% { transform: translateY(-60px) scaleX(1.4); opacity: 0; } }
/* menu + ticket */
.menu-grid { display: grid; grid-template-columns: 1fr 360px; gap: 40px; align-items: start; }
.head h2 { font-family: var(--display); font-weight: 400; font-size: clamp(48px, 7vw, 84px); line-height: .9; color: var(--accent); }
.head p { color: var(--muted); }
.list { display: grid; gap: 18px; }
.item { display: grid; grid-template-columns: 170px 1fr; gap: 22px; align-items: center; background: #fff; border-radius: 26px; padding: 16px; box-shadow: 0 10px 30px rgba(120,60,20,.1); }
.thumb { position: relative; width: 170px; height: 170px; border-radius: 50%; overflow: hidden; box-shadow: 0 0 0 6px var(--bg), 0 0 0 8px var(--line), 0 14px 30px rgba(120,60,20,.25); }
.thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.item .body { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.item .row { align-items: center; }
.item h3 { font-family: var(--display); font-weight: 400; font-size: 34px; line-height: 1; letter-spacing: .02em; }
.dots { flex: 1; border-bottom: 3px dotted var(--line); transform: translateY(-6px); min-width: 20px; }
.price { font-family: var(--display); font-size: 34px; color: var(--accent); }
.desc { color: var(--muted); font-size: 14px; }
.badge { background: var(--mustard); color: var(--fg); border-radius: 8px; align-self: flex-start; position: static; }
.opts button { background: var(--bg); color: var(--fg); border: 2px solid var(--line); border-radius: 999px; font-size: 13px; font-weight: 500; }
.opts button[aria-pressed="true"] { background: var(--fg); color: #fff; border-color: var(--fg); }
.extra { background: #fff3d6; padding: 8px 12px; border-radius: 12px; }
.extra b { color: var(--accent); }
.add { background: var(--accent); color: #fff; border: 0; border-radius: 14px; box-shadow: 0 5px 0 #8f1711; align-self: flex-start; padding-inline: 30px; }
.add:active { translate: 0 3px; box-shadow: 0 2px 0 #8f1711; }
.add.done { background: #1f8a4c; box-shadow: 0 5px 0 #145c32; }
#copy { background: var(--accent); color: #fff; }
.ticket { position: sticky; top: calc(84px + env(safe-area-inset-top, 0px)); background: #fffdf7; font-family: var(--mono); color: #2a1a10; padding: 26px 24px 34px; box-shadow: 0 20px 50px rgba(120,60,20,.2);
  --z: radial-gradient(circle at 10px 0, transparent 9px, #fffdf7 10px); -webkit-mask: linear-gradient(#000 0 0) top / 100% calc(100% - 12px) no-repeat, var(--z) bottom / 20px 12px repeat-x; mask: linear-gradient(#000 0 0) top / 100% calc(100% - 12px) no-repeat, var(--z) bottom / 20px 12px repeat-x; }
.ticket h2 { font-family: var(--display); font-weight: 400; font-size: 40px; text-align: center; color: var(--accent); }
.ticket .meta { text-align: center; font-size: 13px; color: var(--muted); border-bottom: 2px dashed #d8c7ad; padding-bottom: 12px; margin-bottom: 12px; }
.tl { display: flex; gap: 8px; font-size: 15px; padding: 4px 0; }
.tl b { margin-left: auto; white-space: nowrap; }
.tl.new { animation: print .5s ease-out; }
@keyframes print { from { background: #fff1c2; transform: translateY(-6px); } to { background: transparent; transform: none; } }
.ttot { display: flex; justify-content: space-between; border-top: 2px dashed #d8c7ad; margin-top: 12px; padding-top: 12px; font-weight: 700; font-size: 20px; }
.tempty { color: var(--muted); font-size: 14px; text-align: center; padding: 18px 0; }
.ticket .add { width: 100%; margin-top: 16px; font-family: var(--body); }
.hours { background: var(--fg); color: #fff6e6; }
.hours .head h2 { color: var(--mustard); }
.hours .head p { color: #d8c3ad; }
.slots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.slot { background: rgba(255,255,255,.06); border-radius: 18px; padding: 22px; min-width: 0; }
.slot b { display: block; font-family: var(--display); font-weight: 400; font-size: 44px; color: var(--mustard); line-height: 1; }
.slot span { color: #d8c3ad; font-size: 15px; }
.panel-head h2 { font-family: var(--display); font-weight: 400; font-size: 40px; color: var(--accent); }
.toast { background: var(--fg); color: #fff; border-radius: 999px; }
.credits { color: var(--muted); }
footer { background: var(--accent); color: #fff; }
@media (max-width: 960px) { .menu-grid { grid-template-columns: 1fr; } .ticket { position: static; } }
@media (max-width: 760px) {
  .hero-grid { grid-template-columns: 1fr; padding-block: 40px 50px; }
  .plate-wrap { order: -1; width: min(320px, 74vw); }
  .item { grid-template-columns: 1fr; }
  .thumb { width: 140px; height: 140px; }
  .slots { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) { .steam i, .tl.new { animation: none; } }
""",
        "body": """
<header class="top"><div class="wrap">
  <a class="logo" href="#top">Le Grill <i>d'Or</i></a>
  <nav class="nav" aria-label="Rubriques"><a href="#menu">Menu</a><a href="#horaires">Horaires</a></nav>
  <button class="cart-btn" id="open-cart" type="button">Commande <span class="n" id="cart-n">0</span></button>
</div></header>
<section class="hero" id="top">
  <img class="bg" src="images/hero.jpg" alt="">
  <div class="shade"></div>
  <div class="wrap hero-grid">
    <div class="copy">
      <span class="open">Ouvert · 11 h 30 → 23 h</span>
      <h1>Le vrai kebab,<br><span>grillé à la broche.</span></h1>
      <p>Pain maison, viande grillée minute, sauces faites ici. Commande en ligne, récupère sans attendre.</p>
      <a class="btn" href="#menu">Commander maintenant</a>
    </div>
    <div class="plate-wrap" data-tilt="14">
      <div class="tray"></div>
      <div class="plate"><img id="plate" src="images/gd-assiette.jpg" alt="Assiette kebab avec riz et crudités"></div>
      <div class="steam" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="sticker">7,50 €<small>le classique</small></div>
    </div>
  </div>
</section>
<section class="section" id="menu"><div class="wrap menu-grid">
  <div>
    <div class="head"><h2>Le menu</h2><p>Choisis ta sauce, ajoute la formule. Ton ticket s'imprime à droite.</p></div>
    <div class="list" data-grid="menu"></div>
  </div>
  <aside class="ticket" aria-label="Ticket de commande">
    <h2>Le Grill d'Or</h2>
    <div class="meta">TICKET N° <span id="tno">0427</span> · À EMPORTER</div>
    <div id="tlines"></div>
    <div class="ttot"><span>TOTAL</span><span id="ttotal">0,00 €</span></div>
    <button class="add" type="button" id="send">Envoyer ma commande</button>
  </aside>
</div></section>
<section class="section hours" id="horaires"><div class="wrap">
  <div class="head"><h2>Sur place ou à emporter</h2><p>Commande en ligne, récupère au comptoir sans attendre.</p></div>
  <div class="slots">
    <div class="slot"><b>10 min</b><span>Entre ta commande et le premier croc.</span></div>
    <div class="slot"><b>4 sauces</b><span>Blanche, samouraï, harissa, algérienne. Faites maison.</span></div>
    <div class="slot"><b>7 j / 7</b><span>De 11 h 30 à 23 h, même le dimanche.</span></div>
  </div>
</div></section>
<section class="credits"><div class="wrap"><h2>Crédits photos</h2><ul id="credit-list"></ul></div></section>
""",
        "card_js": r"""
function CARD(p) {
  const opts = p.options ? `<div class="opts" role="group" aria-label="${p.optLabel}">${p.options.map((o, i) =>
    `<button type="button" data-p="${p.id}" data-o="${i}" aria-pressed="${pick[p.id] === i}">${o}</button>`).join("")}</div>` : "";
  const ex = p.extra ? `<label class="extra"><input type="checkbox" data-x="${p.id}" ${extra[p.id] ? "checked" : ""}> ${p.extra.label} <b>+${euro(p.extra.price)}</b></label>` : "";
  return `<article class="item">
    <div class="thumb" data-tilt="18"><img src="images/${p.id}.jpg" alt="${p.name}" loading="lazy"><span class="glare"></span></div>
    <div class="body">${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
      <div class="row"><h3>${p.name}</h3><span class="dots"></span><span class="price">${euro(p.price)}</span></div>
      <p class="desc">${p.desc}</p>${opts}${ex}
      <button class="add" type="button" id="add-${p.id}" data-add="${p.id}">${ADD_LABEL}</button></div>
  </article>`;
}
let LAST_KEYS = [];
function ON_CART(L, total) {
  const el = document.getElementById("tlines"); if (!el) return;
  el.innerHTML = L.length ? L.map((l) => `<div class="tl${LAST_KEYS.includes(l.k) ? "" : " new"}"><span>${l.n}×</span><span>${l.p.name}${l.label ? "<br><small>" + l.label + "</small>" : ""}</span><b>${euro(l.total)}</b></div>`).join("")
    : '<p class="tempty">Ton ticket est vide.<br>Ajoute un plat du menu.</p>';
  LAST_KEYS = L.map((l) => l.k);
  document.getElementById("ttotal").textContent = euro(total);
}
""",
        "fx_js": r"""
(() => {
  document.getElementById("send").onclick = () => document.getElementById("open-cart").click();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const plate = document.getElementById("plate");
  (function tick(t) { plate.style.transform = `rotate(${((t || 0) / 90) % 360}deg) scale(1.12)`; requestAnimationFrame(tick); })();
})();
""",
        "cart_title": "Ta commande", "add_label": "Ajouter", "done_label": "Ajouté ✓",
        "empty": "Ta commande est vide.", "last_line": "Sur place ou à emporter :",
        "note": "Envoie la commande en message : on te confirme l'heure de retrait. Paiement au comptoir.",
    },
}
