"""Cherche des photos libres sur Wikimedia Commons et fait une planche contact par recherche.
Usage : python3 -I find-photos.py <dossier_sortie> "requête" ...
Écrit <dossier>/<slug>/candidates.json + sheet.jpg (vignettes numérotées)."""
import json, os, re, sys, time, urllib.error, urllib.parse, urllib.request
from PIL import Image, ImageDraw, ImageOps

UA = "CandyShopSiteBuilder/1.0 (https://github.com/; generic research client) curl/8"
OK_LIC = ("cc0", "public domain", "pd", "cc by", "cc-by")

def get(url, binary=False):
    """Requête polie : 2 s entre chaque appel, longue pause si Wikimedia répond 429."""
    for attempt in range(6):
        time.sleep(2)
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=40) as r:
                data = r.read()
                return data if binary else json.loads(data)
        except urllib.error.HTTPError as e:
            wait = int(e.headers.get("Retry-After") or 0) or 30 * (attempt + 1)
            print("  attente", wait, "s (HTTP", e.code, ")", flush=True)
            time.sleep(min(wait, 120))
        except Exception as e:
            print("  erreur", e, url[:90], flush=True)
            time.sleep(5)
    return None

out = sys.argv[1]
for q in sys.argv[2:]:
    slug = re.sub(r"[^a-z0-9]+", "-", q.lower()).strip("-")
    d = os.path.join(out, slug); os.makedirs(d, exist_ok=True)
    api = ("https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6"
           f"&gsrsearch={urllib.parse.quote(q + ' filetype:bitmap')}&gsrlimit=40&prop=imageinfo"
           "&iiprop=url|size|mime|extmetadata&iiurlwidth=1280")
    res = get(api) or {}
    cands = []
    for p in sorted(res.get("query", {}).get("pages", {}).values(), key=lambda p: p.get("index", 0)):
        ii = p["imageinfo"][0]; m = ii.get("extmetadata", {})
        lic = re.sub("<[^>]+>", "", m.get("LicenseShortName", {}).get("value", "")).strip()
        if ii.get("mime") != "image/jpeg" or ii["width"] < 1400 or not lic.lower().startswith(OK_LIC):
            continue
        author = re.sub("<[^>]+>", "", m.get("Artist", {}).get("value", "")).strip()[:80]
        cands.append({"title": p["title"], "w": ii["width"], "h": ii["height"], "license": lic, "author": author,
                      # le serveur thumb.wikimedia.org n'est pas autorisé : même chemin sur upload.wikimedia.org
                      "thumb": ii["thumburl"].split("?")[0].replace("https://thumb.wikimedia.org/", "https://upload.wikimedia.org/"),
                      "page": ii["descriptionurl"]})
        if len(cands) >= 12: break
    tiles = []
    for i, c in enumerate(cands):
        small = c["thumb"].replace("/1280px-", "/330px-")
        data = get(small, binary=True)
        if not data: continue
        f = os.path.join(d, f"{i:02d}.jpg"); open(f, "wb").write(data)
        try:
            im = ImageOps.fit(Image.open(f).convert("RGB"), (300, 300))
        except Exception:
            continue
        ImageDraw.Draw(im).rectangle([0, 0, 44, 30], fill="black"); ImageDraw.Draw(im).text((6, 6), str(i), fill="white")
        tiles.append(im)
    json.dump(cands, open(os.path.join(d, "candidates.json"), "w"), indent=1, ensure_ascii=False)
    if tiles:
        cols = 5; rows = (len(tiles) + cols - 1) // cols
        sheet = Image.new("RGB", (cols * 300, rows * 300), "white")
        for k, t in enumerate(tiles): sheet.paste(t, ((k % cols) * 300, (k // cols) * 300))
        sheet.save(os.path.join(d, "sheet.jpg"), quality=80)
    print(q, "->", len(cands), "candidats", flush=True)
    time.sleep(1)
