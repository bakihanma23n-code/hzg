"""Télécharge les photos choisies (Wikimedia Commons) et écrit credits.json.
Usage : python3 -I download-photos.py <dossier_recherche> <dossier_sortie>"""
import json, os, sys, time, urllib.error, urllib.request

UA = "CandyShopSiteBuilder/1.0 (https://github.com/; generic research client) curl/8"
SRC, OUT = sys.argv[1], sys.argv[2]
# nom final : (recherche, index, largeur)
PICKS = {
    "hero": ("candy-shop", 1, 1920),
    "oursons": ("gummy-bears", 9, 1280), "sucettes": ("lollipops", 0, 1280), "dragees": ("jelly-beans", 7, 1280),
    "guimauves": ("marshmallows", 2, 1280), "macarons": ("macarons", 2, 1280), "cupcakes": ("cupcakes", 3, 1280),
    "donuts": ("donuts", 7, 1280), "fraisier": ("strawberry-cake", 8, 1280), "opera": ("layer-cake", 1, 1280),
    "chocolat": ("layer-cake", 8, 1280),
    # plans supplémentaires pour l'edit
    "e-oursons-1": ("gummy-bears", 5, 1920), "e-oursons-2": ("gummy-bears", 4, 1920), "e-oursons-3": ("gummy-bears", 6, 1920),
    "e-bacs": ("candy-shop", 0, 1920), "e-macarons-1": ("macarons", 0, 1920), "e-macarons-2": ("macarons", 4, 1920),
    "e-macarons-3": ("macarons", 7, 1920), "e-cupcakes": ("cupcakes", 9, 1920), "e-donuts-1": ("donuts", 2, 1920),
    "e-donuts-2": ("donuts", 8, 1920), "e-guimauves": ("marshmallows", 1, 1920), "e-dragees": ("jelly-beans", 0, 1920),
    "e-fraisier-1": ("strawberry-cake", 6, 1920), "e-fraisier-2": ("strawberry-cake", 0, 1920),
}

def fetch(url):
    for attempt in range(8):
        time.sleep(2)
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code == 404: return None
            wait = int(e.headers.get("Retry-After") or 0) or 20 * (attempt + 1)
            print("  attente", wait, "s", flush=True); time.sleep(min(wait, 90))
        except Exception as e:
            print("  erreur", e, flush=True); time.sleep(5)
    return None

os.makedirs(OUT, exist_ok=True)
credits = {}
for name, (q, i, width) in PICKS.items():
    c = json.load(open(os.path.join(SRC, q, "candidates.json")))[i]
    dest = os.path.join(OUT, name + ".jpg")
    if not os.path.exists(dest):
        url = c["thumb"].replace("/1280px-", f"/{width}px-")
        data = fetch(url) or (fetch(c["thumb"]) if width != 1280 else None)
        if not data:
            print("ÉCHEC", name, flush=True); continue
        open(dest, "wb").write(data)
    credits[name] = {"title": c["title"].replace("File:", ""), "author": c["author"], "license": c["license"], "page": c["page"]}
    print("ok", name, os.path.getsize(dest) // 1024, "Ko", flush=True)
json.dump(credits, open(os.path.join(OUT, "credits.json"), "w"), indent=1, ensure_ascii=False)
print("FIN", flush=True)
