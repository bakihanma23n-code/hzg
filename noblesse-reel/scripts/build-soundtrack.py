"""Construit le minutage (src/timeline.json) et la piste de bruitages (public/soundtrack.wav).

Pas de musique : on ajoute le son tendance directement dans Instagram.
On garde les impacts, les whooshes et les clics, synchronisés avec les animations.
Lancer après scripts/generate-voiceover.mjs :  python3 scripts/build-soundtrack.py
"""
import json
import math
import wave

import numpy as np

FPS = 30
SR = 44100
rng = np.random.default_rng(7)

vo = {s["id"]: s for s in json.load(open("src/voiceover.json"))}
ORDER = ["hook", "r1", "r2", "r3", "site", "cta"]
# (décalage de la voix dans la scène, silence après la voix) en secondes
PAD = {"hook": (0.12, 0.45), "r1": (0.4, 0.55), "r2": (0.4, 0.55), "r3": (0.4, 0.55),
       "site": (0.5, 0.45), "cta": (0.35, 2.0)}
# Clic à l'écran : (index du mot, décalage en frames) — même formule que useWordFrame(i) + décalage
TAPS = {"site": (7, -2), "cta": (4, -4)}


def js_round(x):
    return math.floor(x + 0.5)


scenes, t = [], 0
for sid in ORDER:
    s = vo[sid]
    off, after = PAD[sid]
    dur = math.ceil((off + s["duration"] + after) * FPS)
    sc = {"id": sid, "from": t, "durationInFrames": dur, "voOffset": round(off * FPS)}
    if sid in TAPS:
        i, d = TAPS[sid]
        sc["tap"] = sc["voOffset"] + js_round(s["words"][i]["start"] * FPS) + d
    scenes.append(sc)
    t += dur
total_frames = t
json.dump({"fps": FPS, "durationInFrames": total_frames, "scenes": scenes}, open("src/timeline.json", "w"), indent=1)

N = int(total_frames / FPS * SR) + 3 * SR
time = np.arange(N) / SR


def sec(frame):
    return frame / FPS


def onepole(x, a):
    out = np.zeros_like(x)
    acc = 0.0
    for j in range(len(x)):
        acc += a * (x[j] - acc)
        out[j] = acc
    return out


def norm(x):
    return x / (np.max(np.abs(x)) + 1e-9)


def place(track, s0, sig, gain=1.0):
    s0 = int(s0)
    L = min(len(sig), N - s0)
    track[s0:s0 + L] += sig[:L] * gain


# --- Impact grave + scintillement (sur chaque règle, le site et l'appel final) ---
def impact():
    L = int(2.6 * SR)
    lt = np.arange(L) / SR
    f = 28 + 110 * np.exp(-lt * 9)
    boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-lt * 2.2)
    lp = onepole(rng.standard_normal(L), 0.08)
    shimmer = sum(np.sin(2 * np.pi * fr * lt) for fr in (1318.5, 1975.5, 2637.0)) * np.exp(-lt * 3.5) * 0.08
    return boom + lp * np.exp(-lt * 6) * 1.6 + shimmer


# --- Whoosh montant qui se termine sur la coupe ---
def whoosh(length=0.55, top=5000):
    L = int(length * SR)
    noise = rng.standard_normal(L)
    out = np.zeros(L)
    lo = bp = 0.0
    for j in range(L):
        fc = 300 + top * (j / L) ** 2
        g = 2 * math.sin(math.pi * fc / SR)
        hi = noise[j] - lo - 0.6 * bp
        bp += g * hi
        lo += g * bp
        out[j] = bp
    return norm(out) * (np.arange(L) / L) ** 2.5


# --- Clic de doigt sur l'écran : appui + relâchement ---
def click():
    L = int(0.16 * SR)
    lt = np.arange(L) / SR
    tick = np.sin(2 * np.pi * 2600 * lt) * np.exp(-lt * 900)
    thock = np.sin(2 * np.pi * 190 * lt) * np.exp(-lt * 120)
    noise = rng.standard_normal(L) * np.exp(-lt * 1500)
    press = tick * 0.9 + thock * 0.7 + (noise - onepole(noise, 0.3)) * 0.5
    rel = np.zeros(L)
    r0 = int(0.075 * SR)
    rl = L - r0
    rt = np.arange(rl) / SR
    rel[r0:] = np.sin(2 * np.pi * 3200 * rt) * np.exp(-rt * 1100) * 0.4
    return press + rel


# --- Petite cloche de confirmation (« ajouté », « abonné ») ---
def ding():
    L = int(1.2 * SR)
    lt = np.arange(L) / SR
    out = np.zeros(L)
    for k, fr in enumerate((1760.0, 2637.0)):
        s0 = int(k * 0.07 * SR)
        tt = lt[: L - s0]
        out[s0:] += (np.sin(2 * np.pi * fr * tt) + 0.3 * np.sin(4 * np.pi * fr * tt)) * np.exp(-tt * 5)
    return out * np.minimum(lt / 0.003, 1)


hits = np.zeros(N)
air = np.zeros(N)
ui = np.zeros(N)
by_id = {s["id"]: s for s in scenes}

for sc in scenes[1:]:
    start = sec(sc["from"]) * SR
    place(hits, start, impact(), 1.0 if sc["id"] != "site" else 0.7)
    w = whoosh()
    place(air, start - len(w), w)

# défilement du site : souffle léger
site = by_id["site"]
place(air, sec(site["from"] + 8) * SR, whoosh(1.1, 2200)[::-1] * 0.5)

for sid in ("site", "cta"):
    sc = by_id[sid]
    tap = sec(sc["from"] + sc["tap"]) * SR
    place(ui, tap, click(), 1.0)
    place(ui, tap + 0.09 * SR, ding(), 0.35)

# Réverbération légère sur les impacts et whooshes
ir_len = int(1.6 * SR)
irt = np.arange(ir_len) / SR
ir = rng.standard_normal(ir_len) * np.exp(-irt * 3.5)
ir[0] = 6.0
fx = norm(hits) * 0.8 + norm(air) * 0.3
nfft = 1 << (N + ir_len).bit_length()
wet = np.fft.irfft(np.fft.rfft(fx, nfft) * np.fft.rfft(ir, nfft), nfft)[:N]
fx = 0.75 * fx + 0.25 * norm(wet) * np.max(np.abs(fx))

mix = fx + norm(ui) * 0.55
end_s = total_frames / FPS
mix = np.tanh(1.3 * mix / (np.max(np.abs(mix)) + 1e-9)) / np.tanh(1.3) * 0.89
mix = mix[: int(end_s * SR)]

stereo = np.stack([mix, np.roll(mix, 120)], axis=1)
with wave.open("public/soundtrack.wav", "wb") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes((stereo * 32767).astype("<i2").tobytes())
print("frames:", total_frames, "secondes:", round(end_s, 2))
print([(s["id"], s["from"], s["durationInFrames"], s.get("tap")) for s in scenes])
