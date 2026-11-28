"""Minutage du montage (src/timeline.json) + bruitages synchronisés (public/sfx.wav).

Photos réelles (Wikimedia Commons). Grille rythmique : 150 BPM à 30 i/s = 12 images par temps. Tous les coups visuels
(flash, zoom, tremblement) et sonores partent de la même liste `hits`.
Pas de musique : ajoute un son phonk/trend vers 150 BPM dans Instagram.
Usage : python3 scripts/build-edit.py
"""
import json
import math
import wave

import numpy as np

FPS, SR, BEAT = 30, 44100, 12
rng = np.random.default_rng(3)
vo = {v["id"]: v for v in json.load(open("src/voiceover.json"))}
cap = json.load(open("src/site-capture.json"))

# Rayons : chaque produit = 2 photos (2 temps), avec son nom et son prix
CANDY = [["oursons", "e-oursons-1", "OURSONS", "2,40 €", "/ 100 g"], ["sucettes", "e-bacs", "SUCETTES", "3,90 €", "/ 100 g"],
         ["dragees", "e-dragees", "DRAGÉES", "2,80 €", "/ 100 g"], ["guimauves", "e-guimauves", "GUIMAUVES", "2,90 €", "/ 100 g"]]
CAKES = [["macarons", "e-macarons-1", "MACARONS", "9,90 €", "les 6"], ["cupcakes", "e-cupcakes", "CUPCAKES", "3,50 €", "pièce"],
         ["donuts", "e-donuts-2", "DONUTS", "2,20 €", "pièce"], ["fraisier", "e-fraisier-1", "FRAISIER", "4,50 €", "la part"]]
FAST = ["opera", "e-oursons-2", "chocolat", "e-macarons-2", "e-donuts-1", "e-macarons-3", "e-oursons-3", "e-fraisier-2"]

sec = {}
t = 0
for name, beats in [("intro", 4), ("bonbons", 8), ("carton", 2), ("gateaux", 8), ("fast", 4), ("slowmo", 4), ("site", 8)]:
    sec[name] = (t, beats * BEAT); t += beats * BEAT
vo_len = math.ceil(vo["outro"]["duration"] * FPS)
sec["outro"] = (t, 2 + vo_len + 6); t += sec["outro"][1]
sec["logo"] = (t, 6 * BEAT); t += 6 * BEAT
total = t

site_from = sec["site"][0]
tap = site_from + 5 * BEAT  # le clic tombe sur un temps
outro_vo = sec["outro"][0] + 2

hits = []  # {frame, kind, strength}
for b in range(4):
    hits.append({"frame": sec["intro"][0] + b * BEAT, "kind": "thump", "strength": 0.5 + 0.12 * b})
for name in ("bonbons", "gateaux"):
    for i in range(8):
        hits.append({"frame": sec[name][0] + i * BEAT, "kind": "boom" if i == 0 else "hit", "strength": 1.0 if i == 0 else (0.85 if i % 2 == 0 else 0.6)})
hits.append({"frame": sec["carton"][0], "kind": "boom", "strength": 0.9})
hits.append({"frame": sec["carton"][0] + BEAT, "kind": "snap", "strength": 0.7})
for i in range(8):
    hits.append({"frame": sec["fast"][0] + i * BEAT // 2, "kind": "snap", "strength": 0.65})
hits.append({"frame": sec["slowmo"][0], "kind": "boom", "strength": 0.9})
hits.append({"frame": site_from, "kind": "boom", "strength": 0.8})
hits.append({"frame": tap, "kind": "click", "strength": 0.9})
for i in (0, 6, 7, 8):
    w = vo["outro"]["words"][i]
    hits.append({"frame": outro_vo + math.floor(w["start"] * FPS + 0.5), "kind": "word", "strength": 0.55 if i < 7 else 0.75})
hits.append({"frame": sec["logo"][0], "kind": "boom", "strength": 1.0})
hits.sort(key=lambda h: h["frame"])

timeline = {
    "fps": FPS, "beat": BEAT, "durationInFrames": total,
    "sections": {k: {"from": a, "durationInFrames": d} for k, (a, d) in sec.items()},
    "candy": CANDY, "cakes": CAKES, "fast": FAST, "tap": tap, "outroVo": outro_vo, "hits": hits,
}
json.dump(timeline, open("src/timeline.json", "w"), indent=1, ensure_ascii=False)

# ------------------------------------------------------------------ audio
N = int(total / FPS * SR) + 3 * SR
mix = np.zeros(N)


def place(sig, at_s, gain=1.0):
    s0 = int(at_s * SR)
    if s0 < 0:
        sig, s0 = sig[-s0:], 0
    L = min(len(sig), N - s0)
    mix[s0:s0 + L] += sig[:L] * gain


def onepole(x, a):
    out = np.zeros_like(x)
    acc = 0.0
    for j in range(len(x)):
        acc += a * (x[j] - acc)
        out[j] = acc
    return out


def env_t(L):
    return np.arange(L) / SR


def boom():
    L = int(2.2 * SR); lt = env_t(L)
    f = 32 + 120 * np.exp(-lt * 10)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-lt * 2.4)
    n = onepole(rng.standard_normal(L), 0.1) * np.exp(-lt * 7) * 2
    return np.tanh(1.6 * (body + n))


def hit():
    L = int(0.6 * SR); lt = env_t(L)
    f = 45 + 160 * np.exp(-lt * 30)
    k = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-lt * 7)
    clap = rng.standard_normal(L)
    clap = (clap - onepole(clap, 0.25)) * np.exp(-lt * 22) * 0.5
    return np.tanh(1.5 * (k + clap))


def thump():
    L = int(0.5 * SR); lt = env_t(L)
    f = 40 + 90 * np.exp(-lt * 25)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-lt * 8)


def snap():
    L = int(0.25 * SR); lt = env_t(L)
    n = rng.standard_normal(L)
    return (n - onepole(n, 0.4)) * np.exp(-lt * 30) + np.sin(2 * np.pi * 1800 * lt) * np.exp(-lt * 60) * 0.4


def whoosh(length, up=True):
    L = int(length * SR)
    n = rng.standard_normal(L)
    out = np.zeros(L)
    lo = bp = 0.0
    for j in range(L):
        p = j / L if up else 1 - j / L
        fc = 250 + 6000 * p ** 2
        g = 2 * math.sin(math.pi * min(fc, 15000) / SR)
        hi = n[j] - lo - 0.5 * bp
        bp += g * hi
        lo += g * bp
        out[j] = bp
    e = (np.arange(L) / L) ** 2 if up else (1 - np.arange(L) / L) ** 2
    return out / (np.max(np.abs(out)) + 1e-9) * e


def riser(length):
    L = int(length * SR); lt = env_t(L)
    p = lt / length
    f = 200 * 2 ** (p * 4)
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.3 + np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR) * 0.15
    return (whoosh(length) * 0.8 + tone) * p ** 1.5


def click():
    L = int(0.16 * SR); lt = env_t(L)
    n = rng.standard_normal(L) * np.exp(-lt * 1500)
    return np.sin(2 * np.pi * 2600 * lt) * np.exp(-lt * 900) + np.sin(2 * np.pi * 190 * lt) * np.exp(-lt * 120) * 0.7 + (n - onepole(n, 0.3)) * 0.5


def sparkle():
    L = int(1.0 * SR); lt = env_t(L)
    out = np.zeros(L)
    for k in range(14):
        s0 = int(rng.uniform(0, 0.35) * SR)
        fr = rng.uniform(2500, 6000)
        tt = lt[: L - s0]
        out[s0:] += np.sin(2 * np.pi * fr * tt) * np.exp(-tt * 14) * rng.uniform(0.3, 1)
    pop = np.sin(2 * np.pi * np.cumsum(500 + 900 * np.exp(-lt * 40)) / SR) * np.exp(-lt * 25)
    return out / 6 + pop * 0.8


SYN = {"boom": boom, "hit": hit, "thump": thump, "snap": snap, "word": hit}
for h in hits:
    at = h["frame"] / FPS
    if h["kind"] == "click":
        place(click(), at, 1.0)
        place(sparkle(), at + 0.03, 0.8)
        place(hit(), at, 0.5)
    else:
        place(SYN[h["kind"]](), at, h["strength"] * (0.55 if h["kind"] == "word" else 1.0))

place(riser(sec["intro"][1] / FPS), 0, 0.55)  # montée jusqu'au drop
place(riser(sec["carton"][1] / FPS), sec["carton"][0] / FPS, 0.4)  # relance avant les gâteaux
for a in (sec["carton"][0], sec["fast"][0], sec["slowmo"][0], site_from, sec["outro"][0], sec["logo"][0]):
    w = whoosh(0.45)
    place(w, a / FPS - 0.45, 0.45)
place(whoosh(1.6, up=False), sec["slowmo"][0] / FPS, 0.35)  # traînée du ralenti
place(whoosh(1.0, up=False), (site_from + 6) / FPS, 0.3)  # défilement du site
for name in ("bonbons", "gateaux"):
    for i in range(1, 8):
        place(whoosh(0.18), (sec[name][0] + i * BEAT) / FPS - 0.18, 0.18)

# voix off
import subprocess
pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", "public/vo/outro.mp3", "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
voice = np.frombuffer(pcm, dtype="<i2").astype(np.float64) / 32768
voice = voice / (np.max(np.abs(voice)) + 1e-9)

sfx_peak = np.max(np.abs(mix)) + 1e-9
mix = mix / sfx_peak * 0.8
place(voice, outro_vo / FPS, 1.0)

mix = mix[: int(total / FPS * SR)]
mix = np.tanh(1.2 * mix) / np.tanh(1.2) * 0.92
stereo = np.stack([mix, np.roll(mix, 90)], axis=1)
with wave.open("public/sfx.wav", "wb") as wf:
    wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR)
    wf.writeframes((np.clip(stereo, -1, 1) * 32767).astype("<i2").tobytes())
print("total", total, "frames =", round(total / FPS, 2), "s ; tap", tap, "; sections", {k: v for k, v in sec.items()})
