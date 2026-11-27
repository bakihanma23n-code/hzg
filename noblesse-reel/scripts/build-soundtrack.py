"""Construit le minutage (src/timeline.json) et synthétise la bande-son (public/soundtrack.wav).

Aucune musique sous licence : nappe cinématique, basse, notes de piano, impacts et whooshes
sont générés ici. Lancer après scripts/generate-voiceover.mjs :  python3 scripts/build-soundtrack.py
"""
import json
import math
import wave

import numpy as np

FPS = 30
SR = 44100
rng = np.random.default_rng(7)

vo = json.load(open("src/voiceover.json"))
# (décalage de la voix dans la scène, silence après la voix) en secondes
PAD = {"hook": (0.12, 0.45), "r1": (0.4, 0.55), "r2": (0.4, 0.55), "r3": (0.4, 0.55), "cta": (0.35, 2.0)}

scenes, t = [], 0
for s in vo:
    off, after = PAD[s["id"]]
    dur = math.ceil((off + s["duration"] + after) * FPS)
    scenes.append({"id": s["id"], "from": t, "durationInFrames": dur, "voOffset": round(off * FPS)})
    t += dur
total_frames = t
json.dump({"fps": FPS, "durationInFrames": total_frames, "scenes": scenes}, open("src/timeline.json", "w"), indent=1)

N = int(total_frames / FPS * SR) + SR
time = np.arange(N) / SR
mix = np.zeros(N)


def hz(note):
    names = {"C": -9, "D": -7, "E": -5, "F": -4, "G": -2, "A": 0, "B": 2}
    n, octv = note[:-1], int(note[-1])
    semi = names[n[0]] + (1 if "#" in n else -1 if n.endswith("b") else 0)
    return 440 * 2 ** ((semi + (octv - 4) * 12) / 12)


def sec(frame):
    return frame / FPS


# --- Nappe de cordes : un accord par scène, fondu enchaîné ---
CHORDS = {
    "hook": ["A2", "E3", "A3", "C4", "E4"],
    "r1": ["F2", "C3", "F3", "A3", "C4"],
    "r2": ["D2", "A2", "D3", "F3", "A3"],
    "r3": ["E2", "B2", "E3", "G#3", "B3"],
    "cta": ["A2", "E3", "A3", "C4", "E4"],
}
pad = np.zeros(N)
for i, sc in enumerate(scenes):
    a, b = sec(sc["from"]), sec(sc["from"] + sc["durationInFrames"])
    env = np.clip((time - a + 0.4) / 0.8, 0, 1) * np.clip((b + 0.4 - time) / 0.8, 0, 1)
    if i == 0:
        env = np.clip((time - a) / 0.25, 0, 1) * np.clip((b + 0.4 - time) / 0.8, 0, 1)
    if i == len(scenes) - 1:
        env = np.clip((time - a + 0.4) / 0.8, 0, 1) * np.clip((b + 0.6 - time) / 2.2, 0, 1)
    voice = np.zeros(N)
    for note in CHORDS[sc["id"]]:
        f = hz(note)
        for det in (-0.12, 0.0, 0.11):
            ff = f * 2 ** (det / 12)
            ph = rng.uniform(0, 2 * np.pi)
            for h in range(1, 7):  # "saw" doux à 6 harmoniques
                voice += np.sin(2 * np.pi * ff * h * time + ph * h) / (h ** 1.6)
    pad += voice * env
pad *= 1 + 0.12 * np.sin(2 * np.pi * 0.23 * time)

# --- Sub-basse : fondamentale de chaque accord ---
sub = np.zeros(N)
for sc in scenes:
    a, b = sec(sc["from"]), sec(sc["from"] + sc["durationInFrames"])
    env = np.clip((time - a) / 0.3, 0, 1) * np.clip((b + 0.3 - time) / 0.6, 0, 1)
    sub += np.sin(2 * np.pi * hz(CHORDS[sc["id"]][0]) / 2 * time) * env

# --- Notes de piano/cloche : arpège lent ---
piano = np.zeros(N)
BEAT = 60 / 76
for sc in scenes:
    a, b = sec(sc["from"]), sec(sc["from"] + sc["durationInFrames"])
    notes = CHORDS[sc["id"]][2:] + [CHORDS[sc["id"]][3]]
    k, tt = 0, a + 0.05
    while tt < b - 0.2:
        f = hz(notes[k % len(notes)]) * 2
        s0 = int(tt * SR)
        L = min(int(2.5 * SR), N - s0)
        lt = np.arange(L) / SR
        tone = (np.sin(2 * np.pi * f * lt) + 0.35 * np.sin(4 * np.pi * f * lt) + 0.12 * np.sin(6 * np.pi * f * lt))
        piano[s0:s0 + L] += tone * np.exp(-lt * 2.2) * np.minimum(lt / 0.004, 1)
        tt += BEAT
        k += 1

# --- Battement grave (kick) à partir de la règle n°1 ---
kick = np.zeros(N)
start = sec(scenes[1]["from"])
end = sec(scenes[-1]["from"] + scenes[-1]["durationInFrames"]) - 1.5
tt = start
while tt < end:
    s0 = int(tt * SR)
    L = int(0.45 * SR)
    lt = np.arange(L) / SR
    f = 38 + 70 * np.exp(-lt * 28)
    kick[s0:s0 + L] += np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-lt * 7)
    tt += BEAT

# --- Impacts sur chaque règle et sur l'appel à l'action ---
impact = np.zeros(N)
for sc in scenes[1:]:
    s0 = int(sec(sc["from"]) * SR)
    L = min(int(2.6 * SR), N - s0)
    lt = np.arange(L) / SR
    f = 28 + 110 * np.exp(-lt * 9)
    boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-lt * 2.2)
    noise = rng.standard_normal(L)
    lp = np.zeros(L)
    acc = 0.0
    for j in range(L):  # passe-bas simple
        acc += 0.08 * (noise[j] - acc)
        lp[j] = acc
    shimmer = sum(np.sin(2 * np.pi * fr * lt) for fr in (1318.5, 1975.5, 2637.0)) * np.exp(-lt * 3.5) * 0.08
    impact[s0:s0 + L] += boom + lp * np.exp(-lt * 6) * 1.6 + shimmer

# --- Whoosh juste avant chaque coupe ---
whoosh = np.zeros(N)
for sc in scenes[1:]:
    e = int(sec(sc["from"]) * SR)
    L = int(0.55 * SR)
    s0 = e - L
    noise = rng.standard_normal(L)
    out = np.zeros(L)
    lo = bp = 0.0
    for j in range(L):  # filtre d'état variable avec fréquence montante
        p = j / L
        fc = 300 + 5000 * p ** 2
        g = 2 * math.sin(math.pi * fc / SR)
        hi = noise[j] - lo - 0.6 * bp
        bp += g * hi
        lo += g * bp
        out[j] = bp
    env = (np.arange(L) / L) ** 2.5
    whoosh[s0:e] += out * env


def norm(x):
    return x / (np.max(np.abs(x)) + 1e-9)


# Ducking : on baisse la musique quand la voix parle
duck = np.ones(N)
for sc, s in zip(scenes, vo):
    base = sec(sc["from"] + sc["voOffset"])
    for w in s["words"]:
        a, b = int((base + w["start"] - 0.05) * SR), int((base + w["end"] + 0.1) * SR)
        duck[max(a, 0):b] = 0.55
k = int(0.08 * SR)
duck = np.convolve(duck, np.ones(k) / k, mode="same")

music = norm(pad) * 0.42 + norm(sub) * 0.3 + norm(piano) * 0.16 + norm(kick) * 0.38
music *= duck
mix = music + norm(impact) * 0.75 + norm(whoosh) * 0.28

# Réverbération (convolution avec une queue de bruit décroissante)
ir_len = int(2.0 * SR)
irt = np.arange(ir_len) / SR
ir = rng.standard_normal(ir_len) * np.exp(-irt * 3.2)
ir[0] = 6.0
nfft = 1 << (N + ir_len).bit_length()
wet = np.fft.irfft(np.fft.rfft(mix, nfft) * np.fft.rfft(ir, nfft), nfft)[:N]
mix = 0.7 * mix + 0.3 * norm(wet) * np.max(np.abs(mix))

end_s = total_frames / FPS
mix *= np.clip((end_s - time) / 1.2, 0, 1)
mix = np.tanh(1.4 * norm(mix)) / np.tanh(1.4) * 0.89
mix = mix[: int(end_s * SR)]

stereo = np.stack([mix, np.roll(mix, 160)], axis=1)
with wave.open("public/soundtrack.wav", "wb") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes((stereo * 32767).astype("<i2").tobytes())
print("frames:", total_frames, "secondes:", round(end_s, 2))
print([(s["id"], s["from"], s["durationInFrames"]) for s in scenes])
