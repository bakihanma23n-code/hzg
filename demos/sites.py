"""Contenu et identité visuelle des sites de démonstration (marques fictives)."""

SIZES = ["XS", "S", "M", "L", "XL"]
EU = ["39", "40", "41", "42", "43", "44", "45"]
SAUCES = ["Blanche", "Samouraï", "Harissa", "Algérienne"]

SITES = {
    # ------------------------------------------------------------------ vêtements
    "atelier-nord": {
        "title": "Atelier Nord",
        "fonts": "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500;600&display=swap",
        "concept": "Concept : un lookbook imprimé pour une boutique de luxe — grandes photos, titres à empattements, beaucoup d'air, un seul accent rouille.",
        "tokens": '--bg: #f4f1ea; --fg: #161412; --bar: #f4f1ea; --panel: #fbf9f4; --accent: #b5542d; --muted: #6d665c; --line: #d9d2c4; '
                  '--display: "Cormorant Garamond", Georgia, serif; --body: "Inter", "Helvetica Neue", Arial, sans-serif; color-scheme: light;',
        "css": """
.top { border-bottom: 1px solid var(--line); }
.logo { font-family: var(--display); font-size: 30px; font-weight: 600; letter-spacing: .32em; text-transform: uppercase; color: var(--fg); text-decoration: none; }
.nav a { font-size: 14px; letter-spacing: .08em; text-transform: uppercase; }
.cart-btn { background: var(--fg); color: var(--bg); padding: 9px 16px; font-size: 13px; letter-spacing: .1em; text-transform: uppercase; }
.cart-btn .n { background: var(--accent); color: #fff; }
.hero img { height: clamp(460px, 70vw, 760px); }
.hero .over { position: absolute; inset: auto 0 0 0; padding-block: 0 56px; background: linear-gradient(transparent, rgba(22,20,18,.55)); color: #fff; }
.hero .over .wrap { display: flex; flex-direction: column; gap: 14px; align-items: flex-start; padding-top: 140px; }
.eyebrow { font-size: 13px; letter-spacing: .3em; text-transform: uppercase; }
.hero h1 { font-family: var(--display); font-weight: 500; font-size: clamp(48px, 8vw, 104px); line-height: .95; max-width: 11ch; }
.hero h1 em { font-style: italic; }
.btn { display: inline-block; background: #fff; color: var(--fg); padding: 14px 28px; text-decoration: none; font-size: 13px; letter-spacing: .16em; text-transform: uppercase; font-weight: 600; }
.head h2 { font-family: var(--display); font-weight: 500; font-size: clamp(38px, 5vw, 62px); line-height: 1; }
.head p { color: var(--muted); }
.card .ph { aspect-ratio: 4 / 5; background: #e8e2d6; }
.badge { background: var(--fg); color: var(--bg); }
.card h3 { font-family: var(--display); font-weight: 600; font-size: 25px; line-height: 1.1; }
.price { font-size: 16px; font-weight: 600; }
.desc { color: var(--muted); font-size: 14px; }
.opts button { background: transparent; border: 1px solid var(--line); color: var(--fg); }
.opts button[aria-pressed="true"] { border-color: var(--fg); background: var(--fg); color: var(--bg); }
.add { background: transparent; border: 1px solid var(--fg); color: var(--fg); letter-spacing: .14em; text-transform: uppercase; font-size: 13px; }
.add:hover, .add.done, #copy { background: var(--fg); color: var(--bg); }
.craft { background: #161412; color: #f4f1ea; }
.craft .head h2 { color: #f4f1ea; }
.craft .head p { color: #b9b1a3; }
.facts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; }
.fact { border-top: 1px solid #4a443c; padding-top: 18px; min-width: 0; }
.fact b { display: block; font-family: var(--display); font-size: 54px; font-weight: 500; color: #e0a07e; line-height: 1; margin-bottom: 8px; }
.fact span { color: #b9b1a3; font-size: 15px; }
.panel h2 { font-family: var(--display); font-weight: 500; font-size: 34px; }
.toast { background: var(--fg); color: var(--bg); }
.credits { color: var(--muted); }
@media (max-width: 620px) { .facts { grid-template-columns: 1fr; } .logo { font-size: 22px; letter-spacing: .2em; white-space: nowrap; } }
""",
        "body": """
<header class="top"><div class="wrap">
  <a class="logo" href="#collection">Atelier Nord</a>
  <nav class="nav" aria-label="Rubriques"><a href="#collection">Sneakers</a><a href="#sacs">Sacs</a><a href="#atelier">Authentification</a></nav>
  <button class="cart-btn" id="open-cart" type="button">Panier <span class="n" id="cart-n">0</span></button>
</div></header>
<section class="hero">
  <img src="images/hero.jpg" alt="Trois paires : Louis Vuitton denim bleu, Gucci Ace GG, Louis Vuitton rose">
  <div class="over"><div class="wrap">
    <span class="eyebrow">Louis Vuitton · Gucci</span>
    <h1>Le luxe, <em>authentifié</em>.</h1>
    <a class="btn" href="#collection">Voir la sélection</a>
  </div></div>
</section>
<section class="section" id="collection"><div class="wrap">
  <div class="head"><h2>Les sneakers</h2><p>Les modèles les plus demandés, neufs, avec boîte et facture. Choisis ta pointure.</p></div>
  <div class="grid" data-grid="main"></div>
</div></section>
<section class="section" id="sacs" style="padding-top:0"><div class="wrap">
  <div class="head"><h2>Les sacs</h2><p>Gucci et Louis Vuitton, livrés avec boîte, housse et carte. Chaque sac est contrôlé avant l'envoi.</p></div>
  <div class="grid" data-grid="sacs"></div>
</div></section>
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
        "cart_title": "Ton panier", "add_label": "Ajouter au panier", "done_label": "Ajouté ✓",
        "empty": "Ton panier est vide.", "last_line": "Mon adresse de livraison :",
        "note": "Envoie la commande en message privé : on te répond avec le lien de paiement et le suivi.",
        "products": [
            {"id": "an-lv-denim", "group": "main", "name": "LV Trainer Denim", "desc": "Louis Vuitton. Denim Monogram bleu, cuir grainé blanc.", "price": 1250, "options": EU, "def": 3, "optLabel": "Pointure", "badge": "NOUVEAU"},
            {"id": "an-gucci-ace", "group": "main", "name": "Gucci Ace GG Supreme", "desc": "Toile GG beige, bande Web verte et rouge.", "price": 690, "options": EU, "def": 3, "optLabel": "Pointure"},
            {"id": "an-lv-rose", "group": "main", "name": "LV Trainer Rose", "desc": "Louis Vuitton. Denim Monogram rose, semelle blanche.", "price": 1250, "options": EU, "def": 1, "optLabel": "Pointure"},
            {"id": "an-gucci-tophandle", "group": "sacs", "name": "Gucci Top Handle GG", "desc": "Toile GG Supreme, bande Web, fermoir GG doré, chaîne amovible.", "price": 2450, "badge": "NOUVEAU"},
            {"id": "an-gucci-ophidia", "group": "sacs", "name": "Gucci Ophidia mini", "desc": "Toile GG beige et ivoire, chaîne dorée, livré en boîte.", "price": 890},
            {"id": "an-gucci-chaine", "group": "sacs", "name": "Gucci GG à chaîne noir", "desc": "Toile GG noire, cuir noir, chaîne dorée, nœud et perles.", "price": 2190, "was": 2390, "badge": "-8 %"},
            {"id": "an-lv-alma", "group": "sacs", "name": "Louis Vuitton Alma BB", "desc": "Monogram, Damier ou Monogram blanc. Cuir naturel, cadenas.", "price": 1990, "options": ["Monogram", "Damier", "Blanc"], "def": 0, "optLabel": "Coloris", "badge": "3 COLORIS"},
            {"id": "an-lv-capucines", "group": "sacs", "name": "Louis Vuitton Capucines mini", "desc": "Cuir Taurillon noir, Monogram brodé, LV doré.", "price": 5900, "badge": "RARE"},
            {"id": "an-lv-cabas", "group": "sacs", "name": "Cabas Monogram à cadenas", "desc": "Toile Monogram, anses en cuir naturel, bandoulière.", "price": 2350},
        ],
    },
    # ------------------------------------------------------------------ chaussures
    "pas-de-cote": {
        "title": "Pas de Côté",
        "fonts": "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@400;500;700&display=swap",
        "concept": "Concept : un mur de drop sneakers (photos produits : images de démonstration) — fond noir, typo massive, un seul néon citron, des étiquettes de pointure.",
        "tokens": '--bg: #0c0c0e; --fg: #f2f2ee; --bar: #0c0c0e; --panel: #151518; --accent: #c8ff2e; --muted: #9a9a92; --line: #2c2c31; '
                  '--display: "Archivo Black", "Arial Black", sans-serif; --body: "Archivo", "Helvetica Neue", Arial, sans-serif; color-scheme: dark;',
        "css": """
.top { border-bottom: 1px solid var(--line); }
.logo { font-family: var(--display); font-size: 26px; color: var(--fg); text-decoration: none; text-transform: uppercase; letter-spacing: -.01em; }
.logo i { color: var(--accent); font-style: normal; }
.nav a { font-weight: 700; text-transform: uppercase; font-size: 14px; }
.cart-btn { background: var(--accent); color: #0c0c0e; padding: 10px 18px; font-weight: 700; text-transform: uppercase; font-size: 14px; border-radius: 999px; }
.cart-btn .n { background: #0c0c0e; color: var(--accent); }
.hero { border-bottom: 1px solid var(--line); display: grid; grid-template-columns: 1.1fr 1fr; min-height: 640px; }
.hero img { height: 100%; min-height: 520px; }
.hero .over { display: flex; align-items: center; background: radial-gradient(circle at 20% 60%, rgba(200,255,46,.12), transparent 60%); }
.hero .over .wrap { width: 100%; max-width: 620px; margin-left: auto; margin-right: 0; padding-block: 60px; display: flex; flex-direction: column; gap: 18px; align-items: flex-start; }
.hero .over p { margin: 0; color: var(--muted); max-width: 36ch; font-size: 18px; }
@media (max-width: 860px) { .hero { grid-template-columns: 1fr; } .hero img { min-height: 0; height: 520px; order: -1; } }
.drop { background: var(--accent); color: #0c0c0e; font-weight: 700; font-size: 13px; padding: 6px 12px; text-transform: uppercase; letter-spacing: .1em; }
.hero h1 { font-family: var(--display); font-size: clamp(54px, 7.4vw, 112px); line-height: .86; text-transform: uppercase; letter-spacing: -.02em; }
.hero h1 span { color: transparent; -webkit-text-stroke: 2px var(--fg); }
.btn { display: inline-block; background: var(--accent); color: #0c0c0e; padding: 15px 30px; border-radius: 999px; font-weight: 700; text-transform: uppercase; text-decoration: none; }
.ticker { overflow: hidden; background: var(--accent); color: #0c0c0e; }
.ticker .t { display: flex; width: max-content; animation: tk 18s linear infinite; }
.ticker span { font-family: var(--display); text-transform: uppercase; font-size: 22px; padding: 10px 0; white-space: nowrap; }
.ticker span i { font-style: normal; padding: 0 20px; }
@keyframes tk { to { transform: translateX(-50%); } }
.head h2 { font-family: var(--display); text-transform: uppercase; font-size: clamp(40px, 6vw, 76px); line-height: .9; }
.head p { color: var(--muted); }
.card { background: var(--panel); border: 1px solid var(--line); border-radius: 22px; overflow: hidden; }
.card .ph { aspect-ratio: 1; background: #1d1d21; }
.badge { background: var(--accent); color: #0c0c0e; border-radius: 999px; }
.info { padding: 18px; }
.card h3 { font-size: 21px; font-weight: 700; text-transform: uppercase; }
.price { font-family: var(--display); font-size: 20px; color: var(--accent); }
.desc { color: var(--muted); font-size: 14px; }
.opts button { background: transparent; color: var(--fg); border: 1px solid var(--line); border-radius: 10px; font-weight: 700; }
.opts button[aria-pressed="true"] { background: var(--fg); color: #0c0c0e; border-color: var(--fg); }
.add { background: var(--fg); color: #0c0c0e; border: 0; border-radius: 12px; text-transform: uppercase; }
.add:hover, .add.done, #copy { background: var(--accent); color: #0c0c0e; }
.panel { border-left: 1px solid var(--line); }
.panel h2 { font-family: var(--display); text-transform: uppercase; font-size: 30px; }
.toast { background: var(--accent); color: #0c0c0e; border-radius: 999px; }
.credits { color: var(--muted); border-top: 1px solid var(--line); }
footer { border-top: 1px solid var(--line); color: var(--muted); }
@media (prefers-reduced-motion: reduce) { .ticker .t { animation: none; } }
""",
        "body": """
<header class="top"><div class="wrap">
  <a class="logo" href="#drop">Pas de <i>Côté</i></a>
  <nav class="nav" aria-label="Rubriques"><a href="#drop">Le drop</a><a href="#luxe">Rares &amp; luxe</a></nav>
  <button class="cart-btn" id="open-cart" type="button">Panier <span class="n" id="cart-n">0</span></button>
</div></header>
<section class="hero">
  <div class="over"><div class="wrap">
    <span class="drop">Drop n°12 · disponible</span>
    <h1>Marche<br><span>à part.</span></h1>
    <p>Jordan, Nike, Louis Vuitton. Des paires vérifiées une par une, livrées en 48 h.</p>
    <a class="btn" href="#drop">Voir le drop</a>
  </div></div>
  <img src="images/hero.jpg" alt="Nike blanche et bleu glacier en lévitation au-dessus d'un bloc de béton">
</section>
<div class="ticker" aria-hidden="true"><div class="t">
  <span>Jordan<i>●</i>Nike<i>●</i>Louis Vuitton<i>●</i>Livraison 48 h<i>●</i>Pointures 39 → 45<i>●</i></span>
  <span>Jordan<i>●</i>Nike<i>●</i>Louis Vuitton<i>●</i>Livraison 48 h<i>●</i>Pointures 39 → 45<i>●</i></span>
</div></div>
<section class="section" id="drop"><div class="wrap">
  <div class="head"><h2>Le drop</h2><p>Les sneakers de la saison. Choisis ta pointure EU, elle part vite.</p></div>
  <div class="grid" data-grid="sneakers"></div>
</div></section>
<section class="section" id="luxe" style="padding-top:0"><div class="wrap">
  <div class="head"><h2>Rares &amp; luxe</h2><p>Les pièces recherchées. Authentifiées, avec boîte et facture.</p></div>
  <div class="grid" data-grid="luxe"></div>
</div></section>
<section class="credits"><div class="wrap"><h2>Crédits photos</h2><ul id="credit-list"></ul></div></section>
""",
        "cart_title": "Ton panier", "add_label": "Ajouter au panier", "done_label": "Dans le panier ✓",
        "empty": "Ton panier est vide.", "last_line": "Mon adresse de livraison :",
        "note": "Envoie la commande en message privé : on confirme le stock et on t'envoie le lien de paiement.",
        "products": [
            {"id": "pdc-jordan4", "group": "sneakers", "name": "Air Jordan 4 Military Black", "desc": "Cuir blanc, daim gris, grille noire. La paire de l'année.", "price": 289, "options": EU, "def": 3, "optLabel": "Pointure", "badge": "HYPE"},
            {"id": "pdc-airmax", "group": "sneakers", "name": "Nike Air Max Plus Rose", "desc": "Le TN dans un coloris blanc et rose bonbon.", "price": 189, "options": EU, "def": 1, "optLabel": "Pointure", "badge": "NOUVEAU"},
            {"id": "pdc-bleu", "group": "sneakers", "name": "Nike Runner Bleu glacier", "desc": "Mesh, cuir métallisé, bulle d'air au talon.", "price": 159, "options": EU, "def": 3, "optLabel": "Pointure"},
            {"id": "pdc-jordan1", "group": "luxe", "name": "Air Jordan 1 Mid Bred", "desc": "Le noir et rouge historique, cuir lisse.", "price": 169, "was": 199, "options": EU, "def": 3, "optLabel": "Pointure", "badge": "-15 %"},
            {"id": "pdc-lv", "group": "luxe", "name": "Louis Vuitton Skate", "desc": "Cuir et mesh beige, fleurs Monogram, lacets cordes.", "price": 1290, "options": EU, "def": 3, "optLabel": "Pointure", "badge": "LUXE"},
            {"id": "pdc-black", "group": "luxe", "name": "Runner Triple Black", "desc": "Tout noir, semelle à bulles, coque sculptée.", "price": 139, "options": EU, "def": 3, "optLabel": "Pointure"},
        ],
    },
    # ------------------------------------------------------------------ kebab
    "grill-dor": {
        "title": "Le Grill d'Or",
        "fonts": "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rubik:wght@400;500;700&display=swap",
        "concept": "Concept : le panneau-menu lumineux au-dessus du comptoir — gros chiffres, rouge braise, jaune moutarde.",
        "tokens": '--bg: #fff6e6; --fg: #2a1a10; --bar: #d6281f; --panel: #fffaf1; --accent: #d6281f; --mustard: #f7b32b; --muted: #7b6250; --line: #ead8bd; '
                  '--display: "Bebas Neue", Impact, sans-serif; --body: "Rubik", "Helvetica Neue", Arial, sans-serif; color-scheme: light;',
        "css": """
.top { color: #fff; }
.logo { font-family: var(--display); font-size: 34px; letter-spacing: .04em; color: #fff; text-decoration: none; }
.logo i { color: var(--mustard); font-style: normal; }
.nav a { font-weight: 700; }
.cart-btn { background: var(--mustard); color: var(--fg); padding: 10px 18px; border-radius: 12px; font-weight: 700; }
.cart-btn .n { background: var(--fg); color: #fff; }
.hero img { height: clamp(420px, 58vw, 640px); }
.hero .over { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(42,26,16,.1) 30%, rgba(42,26,16,.8)); display: flex; align-items: flex-end; color: #fff; }
.hero .over .wrap { width: 100%; padding-block: 0 46px; display: flex; flex-direction: column; gap: 14px; align-items: flex-start; }
.open { background: var(--mustard); color: var(--fg); font-weight: 700; padding: 6px 14px; border-radius: 999px; font-size: 14px; }
.hero h1 { font-family: var(--display); font-weight: 400; font-size: clamp(64px, 11vw, 140px); line-height: .88; letter-spacing: .01em; }
.hero h1 span { color: var(--mustard); }
.btn { display: inline-block; background: var(--accent); color: #fff; padding: 15px 30px; border-radius: 14px; font-weight: 700; text-decoration: none; box-shadow: 0 6px 0 #8f1711; }
.head h2 { font-family: var(--display); font-weight: 400; font-size: clamp(48px, 7vw, 84px); line-height: .9; color: var(--accent); }
.head p { color: var(--muted); }
.card { background: #fff; border-radius: 22px; overflow: hidden; box-shadow: 0 10px 30px rgba(120,60,20,.12); }
.card .ph { aspect-ratio: 4 / 3; }
.badge { background: var(--mustard); color: var(--fg); border-radius: 8px; }
.info { padding: 18px 18px 20px; }
.card h3 { font-family: var(--display); font-weight: 400; font-size: 34px; line-height: 1; letter-spacing: .02em; }
.price { font-family: var(--display); font-size: 34px; color: var(--accent); }
.desc { color: var(--muted); font-size: 14px; }
.opts button { background: var(--bg); color: var(--fg); border: 2px solid var(--line); border-radius: 999px; font-size: 13px; font-weight: 500; }
.opts button[aria-pressed="true"] { background: var(--fg); color: #fff; border-color: var(--fg); }
.extra { background: #fff3d6; padding: 8px 12px; border-radius: 12px; }
.extra b { color: var(--accent); }
.add { background: var(--accent); color: #fff; border: 0; border-radius: 14px; box-shadow: 0 5px 0 #8f1711; }
.add:active { translate: 0 3px; box-shadow: 0 2px 0 #8f1711; }
.add.done { background: #1f8a4c; box-shadow: 0 5px 0 #145c32; }
#copy { background: var(--accent); color: #fff; }
.hours { background: var(--fg); color: #fff6e6; }
.hours .head h2 { color: var(--mustard); }
.hours .head p { color: #d8c3ad; }
.slots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.slot { background: rgba(255,255,255,.06); border-radius: 18px; padding: 22px; min-width: 0; }
.slot b { display: block; font-family: var(--display); font-weight: 400; font-size: 44px; color: var(--mustard); line-height: 1; }
.slot span { color: #d8c3ad; font-size: 15px; }
.panel h2 { font-family: var(--display); font-weight: 400; font-size: 40px; color: var(--accent); }
.toast { background: var(--fg); color: #fff; border-radius: 999px; }
.credits { color: var(--muted); }
footer { background: var(--accent); color: #fff; }
@media (max-width: 620px) { .slots { grid-template-columns: 1fr; } }
""",
        "body": """
<header class="top"><div class="wrap">
  <a class="logo" href="#menu">Le Grill <i>d'Or</i></a>
  <nav class="nav" aria-label="Rubriques"><a href="#menu">Menu</a><a href="#horaires">Horaires</a></nav>
  <button class="cart-btn" id="open-cart" type="button">Commande <span class="n" id="cart-n">0</span></button>
</div></header>
<section class="hero">
  <img src="images/hero.jpg" alt="Kebab grillé à la broche">
  <div class="over"><div class="wrap">
    <span class="open">Ouvert · 11 h 30 → 23 h</span>
    <h1>Le vrai kebab,<br><span>grillé à la broche.</span></h1>
    <a class="btn" href="#menu">Commander maintenant</a>
  </div></div>
</section>
<section class="section" id="menu"><div class="wrap">
  <div class="head"><h2>Le menu</h2><p>Choisis ta sauce, ajoute la formule frites + boisson, et envoie ta commande. Prête en 10 minutes.</p></div>
  <div class="grid" data-grid="menu"></div>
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
        "cart_title": "Ta commande", "add_label": "Ajouter", "done_label": "Ajouté ✓",
        "empty": "Ta commande est vide.", "last_line": "Sur place ou à emporter :",
        "note": "Envoie la commande en message : on te confirme l'heure de retrait. Paiement au comptoir.",
        "products": [
            {"id": "gd-kebab", "group": "menu", "name": "Kebab classique", "desc": "Pain maison, viande grillée, salade, tomate, oignon.", "price": 7.5, "options": SAUCES, "def": 0, "optLabel": "Sauce", "extra": {"label": "Formule frites + boisson", "price": 2.5}, "badge": "LE PLUS COMMANDÉ"},
            {"id": "gd-durum", "group": "menu", "name": "Dürüm", "desc": "Galette roulée, viande, crudités, sauce au choix.", "price": 8, "options": SAUCES, "def": 1, "optLabel": "Sauce", "extra": {"label": "Formule frites + boisson", "price": 2.5}},
            {"id": "gd-assiette", "group": "menu", "name": "Assiette kebab", "desc": "Viande, frites, salade composée, pain à part.", "price": 11.5, "options": SAUCES, "def": 0, "optLabel": "Sauce", "extra": {"label": "Boisson 33 cl", "price": 1.5}},
            {"id": "gd-mixte", "group": "menu", "name": "Assiette mixte grill", "desc": "Kebab, brochette de poulet, riz, crudités.", "price": 13.9, "options": SAUCES, "def": 2, "optLabel": "Sauce", "extra": {"label": "Boisson 33 cl", "price": 1.5}},
            {"id": "gd-frites", "group": "menu", "name": "Frites maison", "desc": "Pommes de terre fraîches, double cuisson.", "price": 3.5, "options": ["Portion", "Grande"], "def": 0, "optLabel": "Taille"},
            {"id": "gd-falafel", "group": "menu", "name": "Assiette falafel", "desc": "Falafels maison, houmous, taboulé, crudités, pain.", "price": 10.5, "options": SAUCES, "def": 0, "optLabel": "Sauce", "badge": "VÉGÉ"},
        ],
    },
}
