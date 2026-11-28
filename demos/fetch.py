"""Télécharge les photos Wikimedia choisies pour les sites de démo et met à jour credits.json.
Usage : python3 -I fetch.py <dossier_recherche>"""
import json, os, sys, time, urllib.error, urllib.request
from PIL import Image, ImageOps
UA = "CandyShopSiteBuilder/1.0 (https://github.com/; generic research client) curl/8"
SRC = sys.argv[1]
# site : nom -> (recherche, index, taille de recadrage, centrage)
PICKS = {
    "atelier-nord": {
        "hero": ("gucci-bag", 3, (1920, 1150), (0.5, 0.45)),
        "an-gucci-bamboo": ("gucci-bag", 0, (900, 1125), (0.5, 0.5)),
        "an-lv-noe": ("louis-vuitton-bag", 1, (900, 1125), (0.25, 0.5)),
        "an-lv-keepall": ("louis-vuitton-bag", 6, (900, 1125), (0.5, 0.95)),
        "an-lv-blanc": ("louis-vuitton-bag", 0, (900, 1125), (0.5, 0.4)),
    },
    "grill-dor": {
        "hero": ("doner-kebab", 8, (1920, 1150), (0.5, 0.4)),
        "gd-kebab": ("doner-kebab", 1, (1000, 750), (0.5, 0.5)),
        "gd-durum": ("doner-kebab", 5, (1000, 750), (0.5, 0.45)),
        "gd-assiette": ("kebab-plate", 10, (1000, 750), (0.5, 0.5)),
        "gd-mixte": ("doner-kebab", 0, (1000, 750), (0.5, 0.5)),
        "gd-frites": ("kebab-plate", 9, (1000, 750), (0.55, 0.85)),
        "gd-falafel": ("kebab-plate", 3, (1000, 750), (0.5, 0.6)),
        "x-kebab-pita": ("doner-kebab", 9, None, None),
    },
}
for site, picks in PICKS.items():
    os.makedirs(f"{site}/src", exist_ok=True); os.makedirs(f"{site}/images", exist_ok=True)
    cred_path = f"{site}/credits.json"
    credits = json.load(open(cred_path)) if os.path.exists(cred_path) else {}
    for name, (q, i, size, centering) in picks.items():
        c = json.load(open(f"{SRC}/{q}/candidates.json"))[i]
        raw = f"{site}/src/{name}.jpg"
        if not os.path.exists(raw):
            data = None
            for a in range(10):
                time.sleep(2)
                try:
                    data = urllib.request.urlopen(urllib.request.Request(c["thumb"].replace("/1280px-", "/1920px-"), headers={"User-Agent": UA}), timeout=60).read(); break
                except urllib.error.HTTPError as e:
                    if e.code == 404:
                        try:
                            data = urllib.request.urlopen(urllib.request.Request(c["thumb"], headers={"User-Agent": UA}), timeout=60).read(); break
                        except Exception: pass
                    time.sleep(int(e.headers.get("Retry-After") or 0) or 15)
            if not data: print("ÉCHEC", site, name, flush=True); continue
            open(raw, "wb").write(data)
        if size:
            ImageOps.fit(Image.open(raw).convert("RGB"), size, Image.LANCZOS, centering=centering).save(f"{site}/images/{name}.jpg", quality=85)
        if not name.startswith("x-"):
            credits[name] = {"title": c["title"].replace("File:", ""), "author": c["author"], "license": c["license"], "page": c["page"]}
        print("ok", site, name, flush=True)
    json.dump(credits, open(cred_path, "w"), indent=1, ensure_ascii=False)
