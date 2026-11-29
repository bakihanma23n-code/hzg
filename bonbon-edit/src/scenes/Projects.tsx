// Vitrine de 4 sites réalisés par The Noblesse : chaque projet a ses couleurs et sa typo.
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";
import { loadFont as loadArchivo } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as loadBebas } from "@remotion/google-fonts/BebasNeue";
import capture from "../projects-capture.json";
import timeline from "../combo-timeline.json";
import { Slam } from "../fx";
import { display } from "../gentleman/gtheme";
import { brand, impact } from "../theme";

const cormorant = loadCormorant("italic", { weights: ["500"], subsets: ["latin"] }).fontFamily;
const archivo = loadArchivo("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const bebas = loadBebas("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;

const B = 12;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const stroke = (c: string, w: number): React.CSSProperties => ({ WebkitTextStroke: `${w}px ${c}`, paintOrder: "stroke fill" });

type Theme = { name: string; tag: string; font: string; size: number; bg: string; accent: string; text: string; ink: string; labels: string[] };
export const THEMES: Record<string, Theme> = {
  "atelier-nord": { name: "Atelier Nord", tag: "BOUTIQUE DE LUXE", font: cormorant, size: 170, bg: "#161412", accent: "#e0a07e", text: "#f4f1ea", ink: "#161412", labels: ["PARAVENT 3D", "DESIGN LUXE", "VITRINE 3D", "PANIER INTÉGRÉ"] },
  "pas-de-cote": { name: "PAS DE CÔTÉ", tag: "SNEAKER SHOP", font: archivo, size: 128, bg: "#0c0c0e", accent: "#c8ff2e", text: "#f2f2ee", ink: "#0c0c0e", labels: ["SNEAKER 3D", "CARROUSEL 3D", "CARTES NÉON", "PANIER INTÉGRÉ"] },
  "grill-dor": { name: "LE GRILL D'OR", tag: "RESTAURANT", font: bebas, size: 210, bg: "#d6281f", accent: "#f7b32b", text: "#ffffff", ink: "#2a1a10", labels: ["ASSIETTE 3D", "MENU EN LIGNE", "TICKET EN DIRECT", "COMMANDE DIRECTE"] },
  "paradis-sucre": { name: "Paradis Sucré", tag: "CONFISERIE", font: brand, size: 170, bg: "#ff3d7f", accent: "#ffc61a", text: "#ffffff", ink: "#2b1236", labels: ["VRAIES PHOTOS", "AU POIDS", "À LA PART", "PANIER INTÉGRÉ"] },
};

// ---------- "4 PROJETS" ----------
export const Count: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.min(4, 1 + Math.floor(f / 3));
  return (
    <AbsoluteFill style={{ background: "#0b0a08", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
      {timeline.projects.map((p, k) => (
        <Img key={p} src={staticFile(`projects/${p}/cover.jpg`)} style={{ position: "absolute", left: (k % 2) * 540, top: Math.floor(k / 2) * 960, width: 540, height: 960, objectFit: "cover", opacity: k < n ? 0.45 : 0.12, filter: k < n ? "none" : "grayscale(1)" }} />
      ))}
      <div style={{ fontFamily: impact, fontSize: 520, lineHeight: 0.9, color: "#f6e3a1", ...stroke("#0b0a08", 16), filter: "url(#rgb)" }}>{n}</div>
      <Slam at={B / 2} from={1.8}>
        <div style={{ fontFamily: display, fontWeight: 700, fontSize: 92, letterSpacing: 14, color: "#fff", paddingLeft: 14, textShadow: "0 6px 30px rgba(0,0,0,0.8)" }}>PROJETS</div>
      </Slam>
    </AbsoluteFill>
  );
};

// ---------- Téléphone avec les captures mobiles ----------
const SW = 560;
const SH = Math.round((SW * 932) / 430);
const STATUS = 44;
const BEZ = 13;
const Phone: React.FC<{ id: string; f: number; tap: number; theme: Theme; top: number }> = ({ id, f, tap, theme, top }) => {
  const cap = (capture as Record<string, { scrollSteps: number; afterSteps: number; button: { x: number; y: number } }>)[id];
  const scroll = interpolate(f, [2, tap - 12], [0, 1], { ...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1) });
  const shot = f >= tap
    ? `projects/${id}/mob-after-${String(Math.min(cap.afterSteps - 1, f - tap)).padStart(2, "0")}.jpg`
    : `projects/${id}/mob-scroll-${String(Math.round(scroll * (cap.scrollSteps - 1))).padStart(2, "0")}.jpg`;
  const bx = (cap.button.x / 430) * SW;
  const by = STATUS + (cap.button.y / 932) * SH;
  const move = interpolate(f, [tap - 12, tap - 2], [0, 1], { ...clamp, easing: ease });
  const press = interpolate(f, [tap - 2, tap, tap + 4], [1, 0.75, 1], clamp);
  const ripple = interpolate(f, [tap, tap + 12], [0, 1], clamp);
  const enter = interpolate(f, [0, 8], [1, 0], { ...clamp, easing: ease });
  const tilt = interpolate(f, [0, 8, tap, 40], [-28, -8, 0, 6], clamp);
  return (
    <div style={{ position: "absolute", inset: 0, perspective: 1700 }}>
      <div
        style={{
          position: "absolute", left: 540 - (SW + 2 * BEZ) / 2, top, width: SW + 2 * BEZ, height: SH + STATUS + 2 * BEZ, padding: BEZ, borderRadius: 80,
          background: "linear-gradient(150deg, #3a3a3e, #0d0d0f 45%, #2a2a2e)",
          boxShadow: `0 0 0 4px ${theme.accent}, 0 50px 140px rgba(0,0,0,0.6)`,
          transform: `rotateY(${tilt}deg) rotateX(${tilt * 0.2}deg)`,
          translate: `${enter * 700}px 0px`,
        }}
      >
        <div style={{ position: "relative", width: SW, height: SH + STATUS, borderRadius: 67, overflow: "hidden", background: "#fff" }}>
          <div style={{ height: STATUS, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 46px 0", fontFamily: "Helvetica, Arial, sans-serif", fontWeight: 700, fontSize: 20, color: "#111", background: "#fff" }}>
            <span>9:41</span><span>●●● ▮</span>
          </div>
          <Img src={staticFile(shot)} style={{ width: SW, height: SH, display: "block" }} />
          <div style={{ position: "absolute", top: 10, left: SW / 2 - 62, width: 124, height: 32, borderRadius: 20, background: "#000" }} />
          <div style={{ position: "absolute", left: interpolate(move, [0, 1], [SW + 80, bx]) - 36, top: interpolate(move, [0, 1], [SH, by]) - 36, width: 72, height: 72, borderRadius: "50%", background: "rgba(255,255,255,0.6)", border: "4px solid #fff", boxShadow: "0 8px 24px rgba(0,0,0,0.4)", scale: press, opacity: interpolate(f, [tap - 12, tap - 8, tap + 8, tap + 14], [0, 1, 1, 0], clamp) }} />
          <div style={{ position: "absolute", left: bx - 50, top: by - 50, width: 100, height: 100, borderRadius: "50%", border: `5px solid ${theme.accent}`, scale: 0.4 + ripple * 2.4, opacity: f >= tap ? 1 - ripple : 0 }} />
        </div>
      </div>
    </div>
  );
};

// ---------- Un projet : carton titre, 4 vues ordinateur, téléphone ----------
const BW = 1040;
const BH = Math.round((BW * 900) / 1440);
export const ProjectPart: React.FC<{ id: string; index: number }> = ({ id, index }) => {
  const f = useCurrentFrame();
  const t = THEMES[id];
  const beat = Math.floor(f / B);
  const local = f - beat * B;
  const counter = `${String(index + 1).padStart(2, "0")} / 04`;
  // --- 1er temps : carton titre
  if (beat === 0) {
    return (
      <AbsoluteFill style={{ background: t.bg, alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
        <Img src={staticFile(`projects/${id}/cover.jpg`)} style={{ position: "absolute", inset: 0, width: 1080, height: 1920, objectFit: "cover", filter: "brightness(0.55) saturate(1.15)", scale: interpolate(f, [0, B], [1.25, 1.1], { ...clamp, easing: ease }) }} />
        <AbsoluteFill style={{ background: `linear-gradient(180deg, ${t.bg}00 30%, ${t.bg}cc)` }} />
        <div style={{ position: "absolute", top: 230, fontFamily: display, fontSize: 40, letterSpacing: 10, color: "#fff", paddingLeft: 10 }}>PROJET {counter}</div>
        <Slam at={0} from={2.2}>
          <div style={{ fontFamily: t.font, fontSize: t.size, lineHeight: 0.95, color: t.text, textAlign: "center", maxWidth: 980, textShadow: `0 8px 40px rgba(0,0,0,0.6)`, filter: "url(#rgb)" }}>{t.name}</div>
        </Slam>
        <Slam at={3} from={1.6}>
          <div style={{ marginTop: 36, fontFamily: impact, fontSize: 64, letterSpacing: 6, color: t.ink, background: t.accent, padding: "8px 30px", rotate: "-3deg" }}>{t.tag}</div>
        </Slam>
      </AbsoluteFill>
    );
  }
  // --- temps 2 à 5 : le site sur ordinateur, une vue par temps
  if (beat <= 4) {
    const i = beat - 1;
    const dir = i % 2 ? 1 : -1;
    const whip = interpolate(local, [0, 3], [1, 0], { ...clamp, easing: ease });
    const cap = (capture as Record<string, { desk: number[] }>)[id];
    const frames = cap.desk?.[i] ?? 1;
    const src = `projects/${id}/d${i}-${String(Math.min(frames - 1, local)).padStart(2, "0")}.jpg`;
    const cart = i === 3;
    return (
      <AbsoluteFill style={{ background: t.bg, alignItems: "center" }}>
        <Img src={staticFile(`projects/${id}/cover.jpg`)} style={{ position: "absolute", inset: 0, width: 1080, height: 1920, objectFit: "cover", filter: "blur(22px) brightness(0.5)", scale: 1.2 }} />
        <div style={{ position: "absolute", top: 160, display: "flex", gap: 22, alignItems: "center", fontFamily: display, fontSize: 32, letterSpacing: 6, color: "#fff" }}>
          <span style={{ color: t.accent }}>{counter}</span><span>{t.name.toUpperCase()}</span>
        </div>
        {/* barre de progression du projet */}
        <div style={{ position: "absolute", top: 220, width: 600, height: 6, background: "rgba(255,255,255,0.2)", borderRadius: 3 }}>
          <div style={{ width: `${((beat + local / B) / 8) * 100}%`, height: "100%", background: t.accent, borderRadius: 3 }} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, perspective: 1800 }}>
          <div
            style={{
              position: "absolute", left: 20, top: 470, width: BW, borderRadius: 24, overflow: "hidden", background: "#fff",
              boxShadow: `0 0 0 4px ${t.accent}, 0 50px 140px rgba(0,0,0,0.65)`,
              transform: `rotateY(${dir * interpolate(local, [0, B], [14, 5], { ...clamp, easing: ease })}deg) rotateX(5deg) scale(${interpolate(local, [0, B], [0.94, 1], { ...clamp, easing: ease })})`,
              translate: `${dir * whip * 260}px 0px`,
              opacity: interpolate(local, [0, 2], [0.4, 1], clamp),
            }}
          >
            <div style={{ height: 48, background: "#ece9e2", display: "flex", alignItems: "center", gap: 10, padding: "0 20px" }}>
              {["#ff5f57", "#febc2e", "#28c840"].map((c) => <div key={c} style={{ width: 15, height: 15, borderRadius: 8, background: c }} />)}
              <div style={{ marginLeft: 16, flex: 1, height: 28, borderRadius: 14, background: "#fff", display: "flex", alignItems: "center", padding: "0 14px", fontFamily: "Helvetica, Arial, sans-serif", fontSize: 17, color: "#666" }}>
                {t.name} · réalisé par The Noblesse
              </div>
            </div>
            <div style={{ width: BW, height: BH, overflow: "hidden" }}>
              <Img
                src={staticFile(src)}
                style={{ width: BW, height: BH, display: "block", scale: cart ? interpolate(local, [0, B], [1.6, 1.75], clamp) : interpolate(local, [0, B], [1.0, 1.05], clamp), transformOrigin: cart ? "92% 40%" : "50% 40%" }}
              />
            </div>
          </div>
        </div>
        <div style={{ position: "absolute", top: 1250, width: "100%", display: "flex", justifyContent: "center", rotate: `${dir * 3}deg` }}>
          <div style={{ fontFamily: impact, fontSize: Math.min(140, Math.floor(1500 / t.labels[i].length)), maxWidth: 1000, lineHeight: 1, color: "#fff", textAlign: "center", ...stroke(t.ink, 11), scale: interpolate(local, [0, 4], [1.9, 1], { ...clamp, easing: Easing.bezier(0.2, 1.3, 0.4, 1) }) }}>
            {t.labels[i]}
          </div>
        </div>
      </AbsoluteFill>
    );
  }
  // --- temps 6 à 8 : sur téléphone, défilement + clic
  const pf = f - 5 * B;
  const tap = timeline.ptap - 5 * B;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, ${t.accent}, ${t.bg} 70%)` }}>
      {[260, 1640].map((y, k) => (
        <div key={y} style={{ position: "absolute", top: y, left: 0, whiteSpace: "nowrap", fontFamily: t.font, fontSize: 130, color: "rgba(255,255,255,0.14)", translate: `${(k ? 1 : -1) * pf * 12 - 500}px 0px`, rotate: "-6deg" }}>
          {`${t.name} · ${t.name} · ${t.name} · ${t.name}`}
        </div>
      ))}
      <div style={{ position: "absolute", top: 120, width: "100%", textAlign: "center" }}>
        <Slam at={0} from={1.8}>
          <div style={{ fontFamily: impact, fontSize: 130, lineHeight: 1, color: "#fff", ...stroke(t.ink, 10) }}>100 % MOBILE</div>
        </Slam>
      </div>
      <Phone id={id} f={pf} tap={tap} theme={t} top={340} />
      {pf >= tap && new Array(40).fill(0).map((_, k) => {
        const tt = pf - tap;
        const a = random(`a${id}${k}`) * Math.PI * 2, v = 14 + random(`v${id}${k}`) * 26;
        const x = 540 + Math.cos(a) * v * tt;
        const y = 1250 + Math.sin(a) * v * tt - 22 * tt + 2.2 * tt * tt;
        return <div key={k} style={{ position: "absolute", left: x, top: y, width: 18, height: k % 2 ? 18 : 8, borderRadius: k % 2 ? 9 : 2, background: k % 3 ? t.accent : "#fff", rotate: `${tt * 0.3 * (k % 2 ? 1 : -1)}rad`, opacity: interpolate(tt, [0, 18, 24], [1, 1, 0], clamp) }} />;
      })}
    </AbsoluteFill>
  );
};

// ---------- Final : les 4 sites en grille ----------
export const Finale: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0b0a08" }}>
      {timeline.projects.map((p, k) => {
        const t = THEMES[p];
        const at = k * 6;
        const lit = interpolate(f - at, [0, 6], [0, 1], clamp);
        return (
          <div key={p} style={{ position: "absolute", left: (k % 2) * 540, top: Math.floor(k / 2) * 960, width: 540, height: 960, overflow: "hidden", background: t.bg }}>
            <Img src={staticFile(`projects/${p}/cover.jpg`)} style={{ width: 540, height: 960, objectFit: "cover", scale: interpolate(f - at, [0, 30], [1.25, 1.05], { ...clamp, easing: ease }), filter: `brightness(${0.25 + lit * 0.5}) saturate(${0.3 + lit * 0.9})` }} />
            <div style={{ position: "absolute", inset: 0, boxShadow: `inset 0 0 0 6px ${t.accent}`, opacity: lit }} />
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 70, textAlign: "center", fontFamily: t.font, fontSize: Math.round(t.size * 0.42), lineHeight: 1, color: t.text, opacity: lit, textShadow: "0 6px 24px rgba(0,0,0,0.8)" }}>{t.name}</div>
          </div>
        );
      })}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", background: `rgba(0,0,0,${interpolate(f, [20, 30], [0, 0.5], clamp)})` }}>
        <Slam at={2 * B} from={2.2}>
          <div style={{ fontFamily: impact, fontSize: 210, lineHeight: 0.95, color: "#fff", textAlign: "center", ...stroke("#0b0a08", 14) }}>4 SITES</div>
        </Slam>
        <Slam at={2 * B + 6} from={2}>
          <div style={{ fontFamily: impact, fontSize: 170, lineHeight: 0.95, color: "#f6e3a1", ...stroke("#0b0a08", 12) }}>4 STYLES</div>
        </Slam>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
