// Partie 2 de la vidéo combinée : vitrine du site Paradis Sucré, réalisé par The Noblesse.
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Slam } from "../fx";
import { Background } from "../gentleman/Background";
import { Crown } from "../gentleman/Crown";
import { goldText } from "../gentleman/Words";
import { C as G, display, serif } from "../gentleman/gtheme";
import { C, brand, impact } from "../theme";

const B = 12;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const outline = (color: string, w = 10): React.CSSProperties => ({ WebkitTextStroke: `${w}px ${color}`, paintOrder: "stroke fill" });

// ---------- Drop : THE NOBLESSE, création de sites ----------
export const NoblesseDrop: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      <Background />
      <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <Crown size={200} progress={interpolate(f, [0, 14], [0, 1], { ...clamp, easing: ease })} />
        <Slam at={0} from={1.8}>
          <div style={{ fontFamily: display, fontSize: 70, letterSpacing: 30, paddingLeft: 30, color: G.gold }}>THE</div>
        </Slam>
        <Slam at={B}>
          <div style={{ fontFamily: display, fontWeight: 700, fontSize: 150, lineHeight: 1, ...goldText, backgroundPosition: `${interpolate(f, [B, 3 * B], [100, 0], clamp)}% 0%`, filter: "url(#rgb) drop-shadow(0 0 40px rgba(212,169,79,0.45))" }}>
            NOBLESSE
          </div>
        </Slam>
        <Slam at={2 * B} from={1.6}>
          <div style={{ marginTop: 26, fontFamily: serif, fontStyle: "italic", fontSize: 70, color: G.ivory }}>crée votre site</div>
        </Slam>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Carton : PROJET Paradis Sucré ----------
export const Projet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.ink, alignItems: "center", justifyContent: "center" }}>
      <Img src={staticFile("photos/hero.jpg")} style={{ position: "absolute", inset: 0, width: 1080, height: 1920, objectFit: "cover", filter: "blur(10px) brightness(0.5)", scale: interpolate(f, [0, 2 * B], [1.3, 1.1]) }} />
      <Slam at={0} from={2}>
        <div style={{ fontFamily: display, fontSize: 64, letterSpacing: 18, color: G.goldLight, paddingLeft: 18 }}>PROJET</div>
      </Slam>
      <Slam at={B / 2} from={2.4}>
        <div style={{ fontFamily: brand, fontSize: 190, lineHeight: 1.05, color: C.pink, textAlign: "center", textShadow: `8px 8px 0 ${C.ink}`, rotate: "-5deg", filter: "url(#rgb)" }}>
          Paradis
          <br />
          Sucré
        </div>
      </Slam>
    </AbsoluteFill>
  );
};

// ---------- Le site sur ordinateur : une section par temps ----------
const DESK = [
  { shot: "hero", bg: "hero", label: "DESIGN SUR MESURE" },
  { shot: "bonbons", bg: "e-oursons-2", label: "DESIGN SUR MESURE" },
  { shot: "bonbons-cartes", bg: "e-dragees", label: "VRAIES PHOTOS" },
  { shot: "gateaux", bg: "e-macarons-3", label: "VRAIES PHOTOS" },
  { shot: "gateaux-cartes", bg: "e-fraisier-1", label: "PRIX AUTOMATIQUES" },
  { shot: "pourquoi", bg: "e-donuts-1", label: "PRIX AUTOMATIQUES" },
  { shot: "sachet", bg: "e-macarons-1", label: "PANIER INTÉGRÉ" },
  { shot: "sachet", bg: "e-cupcakes", label: "PANIER INTÉGRÉ" },
];
const BW = 980;
const BH = Math.round((BW * 900) / 1440);

export const Desktop: React.FC = () => {
  const f = useCurrentFrame();
  const i = Math.min(DESK.length - 1, Math.floor(f / B));
  const local = f - i * B;
  const d = DESK[i];
  const dir = i % 2 ? 1 : -1;
  const whip = interpolate(local, [0, 3], [1, 0], { ...clamp, easing: ease });
  const first = i % 2 === 0;
  const labelLocal = first ? local : local + B;
  // le 2e plan du sachet zoome sur le panneau de commande
  const zoom = i === 7 ? { scale: interpolate(local, [0, B], [1.9, 2.05], clamp), origin: "88% 45%" } : { scale: interpolate(local, [0, B], [1.0, 1.07], clamp), origin: "50% 30%" };
  return (
    <AbsoluteFill style={{ background: C.ink, alignItems: "center" }}>
      <Img src={staticFile(`photos/${d.bg}.jpg`)} style={{ position: "absolute", inset: 0, width: 1080, height: 1920, objectFit: "cover", filter: "blur(16px) brightness(0.45) saturate(1.3)", scale: 1.15 }} />
      <div style={{ position: "absolute", top: 150, fontFamily: display, fontSize: 34, letterSpacing: 8, color: G.goldLight }}>SITE RÉALISÉ PAR THE NOBLESSE</div>
      <div style={{ position: "absolute", top: 205, fontFamily: display, fontSize: 30, letterSpacing: 6, color: "rgba(255,255,255,0.7)" }}>
        {String(Math.floor(i / 2) + 1).padStart(2, "0")} / 04
      </div>
      {/* fenêtre de navigateur */}
      <div
        style={{
          position: "absolute",
          top: 520,
          width: BW,
          borderRadius: 22,
          overflow: "hidden",
          boxShadow: `0 0 0 3px ${G.goldDark}, 0 40px 120px rgba(0,0,0,0.7)`,
          background: "#fff",
          translate: `${dir * whip * 260}px 0px`,
          rotate: `${dir * whip * 4}deg`,
          filter: `blur(${whip * 10}px)`,
        }}
      >
        <div style={{ height: 52, background: "#ece6dc", display: "flex", alignItems: "center", gap: 10, padding: "0 20px" }}>
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}
          <div style={{ marginLeft: 18, flex: 1, height: 30, borderRadius: 15, background: "#fff", display: "flex", alignItems: "center", padding: "0 16px", fontFamily: "Helvetica, Arial, sans-serif", fontSize: 18, color: "#6b5a70" }}>
            Paradis Sucré · site vitrine et commande
          </div>
        </div>
        <div style={{ width: BW, height: BH, overflow: "hidden" }}>
          <Img src={staticFile(`desktop/${d.shot}.jpg`)} style={{ width: BW, height: BH, display: "block", scale: zoom.scale, transformOrigin: zoom.origin }} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 1240, width: "100%", display: "flex", justifyContent: "center", rotate: `${Math.floor(i / 2) % 2 ? 3 : -3}deg` }}>
        <div style={{ fontFamily: impact, fontSize: d.label.length > 14 ? 120 : 140, lineHeight: 1, color: "#fff", textAlign: "center", ...outline("#14100a", 11), scale: interpolate(labelLocal, [0, 4], [1.9, 1], { ...clamp, easing: Easing.bezier(0.2, 1.3, 0.4, 1) }) }}>
          {d.label}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Final : logo The Noblesse + lien en bio ----------
export const NoblesseEnd: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      <Background />
      <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <Slam at={0} from={0.5}>
          <Crown size={240} progress={interpolate(f, [0, 16], [0.2, 1], { ...clamp, easing: ease })} />
        </Slam>
        <Slam at={0} from={0.6}>
          <div style={{ fontFamily: display, fontWeight: 700, fontSize: 118, lineHeight: 1.05, ...goldText, backgroundPosition: `${interpolate(f, [0, 40], [100, 0], clamp)}% 0%` }}>
            THE
            <br />
            NOBLESSE
          </div>
        </Slam>
        <Slam at={B / 2} from={1.6}>
          <div style={{ fontFamily: serif, fontStyle: "italic", fontSize: 60, color: G.ivory }}>Création de sites web</div>
        </Slam>
        <Slam at={B + 4} from={1.8}>
          <div
            style={{
              marginTop: 30,
              fontFamily: display,
              fontWeight: 700,
              fontSize: 56,
              letterSpacing: 4,
              color: G.bg,
              padding: "20px 54px",
              borderRadius: 999,
              background: `linear-gradient(180deg, ${G.goldLight}, ${G.gold} 60%, ${G.goldDark})`,
              boxShadow: "0 0 60px rgba(212,169,79,0.5)",
              translate: `0px ${Math.sin(f / 3.5) * 9}px`,
            }}
          >
            LIEN EN BIO ↑
          </div>
        </Slam>
      </div>
    </AbsoluteFill>
  );
};
