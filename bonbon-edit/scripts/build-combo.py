"""Vidéo combinée : « Les 3 règles du gentleman » → la règle 3 (« ailleurs que chez The Noblesse »)
lance la vitrine de 4 sites réalisés par The Noblesse (luxe, sneakers, kebab, confiserie).
Écrit src/combo-timeline.json et public/combo/mix.wav (voix + bruitages, sans musique).
Grille de l'edit : 150 BPM = 12 images par temps.  Usage : python3 scripts/build-combo.py
"""
import json, math, subprocess, wave
import numpy as np

FPS, SR, BEAT = 30, 44100, 12
rng = np.random.default_rng(11)
vo = {v["id"]: v for v in json.load(open("src/combo-voiceover.json"))}
edit = json.load(open("src/timeline.json"))  # listes de photos de l'edit bonbons

# ---- partie gentleman : (décalage voix, silence après) en secondes
PAD = {"hook": (0.12, 0.45), "r1": (0.4, 0.55), "r2": (0.4, 0.55), "r3": (0.4, 0.2)}
sec, t = {}, 0
for sid in ("hook", "r1", "r2", "r3"):
    off, after = PAD[sid]
    d = math.ceil((off + vo[sid]["duration"] + after) * FPS)
    sec[sid] = {"from": t, "durationInFrames": d, "voOffset": round(off * FPS)}; t += d
# ---- partie bonbons
PROJECTS = ["atelier-nord", "pas-de-cote", "grill-dor", "paradis-sucre"]
PTAP = 7 * BEAT  # dans chaque projet, le clic sur le téléphone tombe sur le 8e temps
for name, beats in [("drop", 4), ("count", 2)] + [(p, 8) for p in PROJECTS] + [("finale", 4)]:
    sec[name] = {"from": t, "durationInFrames": beats * BEAT}; t += beats * BEAT
ow = vo["outro"]["words"]
lien = 2 + math.floor(ow[10]["start"] * FPS + 0.5)  # "Le lien est en bio" -> écran logo
sec["outro"] = {"from": t, "durationInFrames": lien, "voOffset": 2}; t += lien
logo_len = max(5 * BEAT, math.ceil((vo["outro"]["duration"] - ow[10]["start"]) * FPS) + 30)
sec["logo"] = {"from": t, "durationInFrames": logo_len}; t += logo_len
total = t
taps = [sec[p]["from"] + PTAP for p in PROJECTS]

def wf(sid, i):  # image (absolue) où le mot i de la voix sid est prononcé
    return sec[sid]["from"] + sec[sid]["voOffset"] + math.floor(vo[sid]["words"][i]["start"] * FPS + 0.5)

# coups visuels + sonores (partie bonbons) ; sons seuls (partie gentleman)
hits = []
drop = sec["drop"]["from"]
hits.append({"frame": drop, "kind": "boom", "strength": 1.0})
for b in range(1, 4):
    hits.append({"frame": drop + b * BEAT, "kind": "hit", "strength": 0.6 + 0.1 * b})
hits.append({"frame": sec["count"]["from"], "kind": "boom", "strength": 0.9})
hits.append({"frame": sec["count"]["from"] + BEAT // 2, "kind": "snap", "strength": 0.6})
hits.append({"frame": sec["count"]["from"] + BEAT, "kind": "snap", "strength": 0.7})
for p in PROJECTS:
    f0 = sec[p]["from"]
    hits.append({"frame": f0, "kind": "boom", "strength": 1.0})
    for i in range(1, 6):
        hits.append({"frame": f0 + i * BEAT, "kind": "hit", "strength": 0.85 if i % 2 else 0.65})
    hits.append({"frame": f0 + PTAP, "kind": "click", "strength": 0.9})
for i in range(4):
    hits.append({"frame": sec["finale"]["from"] + i * BEAT, "kind": "boom" if i == 0 else "hit", "strength": 0.9 if i == 0 else 0.75})
for i in (1, 6, 7, 8):
    hits.append({"frame": wf("outro", i), "kind": "word", "strength": 0.55 if i < 7 else 0.75})
hits.append({"frame": sec["logo"]["from"], "kind": "boom", "strength": 1.0})
hits.sort(key=lambda h: h["frame"])

timeline = {"fps": FPS, "beat": BEAT, "durationInFrames": total, "sections": sec, "projects": PROJECTS, "ptap": PTAP, "hits": hits}
json.dump(timeline, open("src/combo-timeline.json", "w"), indent=1, ensure_ascii=False)

N = int(total / FPS * SR) + 3 * SR
mix = np.zeros(N)
time = np.arange(N) / SR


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



def shimmer_impact():
    L = int(2.6 * SR); lt = env_t(L)
    f = 28 + 110 * np.exp(-lt * 9)
    b = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-lt * 2.2)
    sh = sum(np.sin(2 * np.pi * fr * lt) for fr in (1318.5, 1975.5, 2637.0)) * np.exp(-lt * 3.5) * 0.08
    return b + onepole(rng.standard_normal(L), 0.08) * np.exp(-lt * 6) * 1.6 + sh


SYN = {"boom": boom, "hit": hit, "thump": thump, "snap": snap, "word": hit}
# partie gentleman : impact doré + whoosh sur chaque règle (sons seuls)
for sid in ("r1", "r2", "r3"):
    a = sec[sid]["from"] / FPS
    place(shimmer_impact(), a, 0.55)
    place(whoosh(0.55), a - 0.55, 0.22)
# montée sur la fin de la règle 3, jusqu'au drop
r3_end = (sec["r3"]["from"] + sec["r3"]["durationInFrames"]) / FPS
place(riser(1.6), r3_end - 1.6, 0.35)
# partie bonbons
for h in hits:
    at = h["frame"] / FPS
    if h["kind"] == "click":
        place(click(), at, 1.0); place(sparkle(), at + 0.03, 0.8); place(hit(), at, 0.5)
    else:
        place(SYN[h["kind"]](), at, h["strength"] * (0.55 if h["kind"] == "word" else 1.0))
place(riser(sec["count"]["durationInFrames"] / FPS), sec["count"]["from"] / FPS, 0.4)
for k in ["count"] + PROJECTS + ["finale", "outro", "logo"]:
    place(whoosh(0.45), sec[k]["from"] / FPS - 0.45, 0.45)
for p in PROJECTS:
    place(whoosh(0.6, up=False), (sec[p]["from"] + 5 * BEAT) / FPS, 0.3)  # défilement du téléphone
for name in PROJECTS:
    for i in range(1, 6):
        place(whoosh(0.18), (sec[name]["from"] + i * BEAT) / FPS - 0.18, 0.18)

mix = mix / (np.max(np.abs(mix)) + 1e-9) * 0.75
# voix
for sid in ("hook", "r1", "r2", "r3", "outro"):
    f = "public/combo/" + ("site" if sid == "outro" else sid) + ".mp3"
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
    v = np.frombuffer(pcm, dtype="<i2").astype(np.float64) / 32768
    place(v / (np.max(np.abs(v)) + 1e-9), (sec[sid]["from"] + sec[sid]["voOffset"]) / FPS, 0.95)

mix = mix[: int(total / FPS * SR)]
mix = np.tanh(1.2 * mix) / np.tanh(1.2) * 0.92
st = np.stack([mix, np.roll(mix, 90)], axis=1)
with wave.open("public/combo/mix.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(st, -1, 1) * 32767).astype("<i2").tobytes())
print("total", total, "=", round(total / FPS, 2), "s ; clics", taps)
print({k: (v["from"], v["durationInFrames"]) for k, v in sec.items()})
