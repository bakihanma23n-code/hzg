import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import timeline from "../timeline.json";
import capture from "../site-capture.json";
import voiceover from "../voiceover.json";
import { Letterbox, Slam } from "../fx";
import { C, body, brand, impact } from "../theme";

const B = timeline.beat;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);

const Shot: React.FC<{ src: string; style?: React.CSSProperties; rgb?: boolean }> = ({ src, style, rgb = true }) => (
  <Img src={staticFile(src)} style={{ position: "absolute", inset: 0, width: 1080, height: 1920, objectFit: "cover", filter: rgb ? "url(#rgb)" : undefined, ...style }} />
);

const outline = (color: string, w = 6): React.CSSProperties => ({ WebkitTextStroke: `${w}px ${color}`, paintOrder: "stroke fill" });

// ---------- 1. Intro : nom qui claque sur 4 temps, montée vers le drop ----------
export const Intro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.ink, alignItems: "center", justifyContent: "center" }}>
      <Shot src="photos/hero.jpg" style={{ filter: `blur(${interpolate(f, [0, 48], [24, 3])}px) brightness(${interpolate(f, [0, 48], [0.35, 0.7])})`, scale: interpolate(f, [0, 48], [1.35, 1.05]) }} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, rotate: "-4deg" }}>
        <Slam at={0}>
          <div style={{ fontFamily: impact, fontSize: 250, lineHeight: 0.95, color: "#fff", letterSpacing: 4, ...outline(C.ink, 10), filter: "url(#rgb)" }}>PARADIS</div>
        </Slam>
        <Slam at={B}>
          <div style={{ fontFamily: brand, fontSize: 210, lineHeight: 1, color: C.pink, textShadow: `8px 8px 0 ${C.ink}` }}>Sucré</div>
        </Slam>
        <Slam at={2 * B} from={1.8}>
          <div style={{ marginTop: 40, fontFamily: body, fontWeight: 800, fontSize: 52, background: C.sun, color: C.ink, padding: "12px 34px", borderRadius: 999, border: `5px solid ${C.ink}`, rotate: "5deg" }}>
            BONBONS &amp; GÂTEAUX
          </div>
        </Slam>
      </div>
      <div style={{ position: "absolute", bottom: 260, width: 600, height: 10, borderRadius: 5, background: "rgba(255,255,255,0.2)" }}>
        <div style={{ width: `${interpolate(f, [0, 47], [0, 100], clamp)}%`, height: "100%", borderRadius: 5, background: C.pink, boxShadow: `0 0 24px ${C.pink}` }} />
      </div>
    </AbsoluteFill>
  );
};

/** Une photo par temps : poussée rapide, arrivée en coup de fouet avec flou de mouvement. */
const Beat: React.FC<{ src: string; local: number; i: number; len: number }> = ({ src, local, i, len }) => {
  const dir = i % 2 ? 1 : -1;
  const vertical = i % 3 === 2;
  const whip = interpolate(local, [0, 3], [1, 0], { ...clamp, easing: ease });
  return (
    <Shot
      src={src}
      style={{
        scale: interpolate(local, [0, len], [1.22, 1.05], { ...clamp, easing: ease }),
        translate: vertical ? `0px ${dir * whip * 220}px` : `${dir * whip * 220}px 0px`,
        rotate: `${dir * interpolate(local, [0, len], [2.5, 0], clamp)}deg`,
        filter: `url(#rgb) blur(${whip * 12}px) saturate(1.2) contrast(1.06)`,
      }}
    />
  );
};

// ---------- 2 et 4. Rayons : une photo par temps, nom + prix par produit ----------
export const Rayon: React.FC<{ items: string[][]; title: string }> = ({ items, title }) => {
  const f = useCurrentFrame();
  const i = Math.min(items.length * 2 - 1, Math.floor(f / B));
  const local = f - i * B;
  const [a, b, label, price, unit] = items[Math.floor(i / 2)];
  const first = i % 2 === 0;
  const labelLocal = first ? local : local + B;
  return (
    <AbsoluteFill style={{ background: C.ink }}>
      <Beat src={`photos/${first ? a : b}.jpg`} local={local} i={i} len={B} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(43,18,54,0.35), transparent 25%, transparent 55%, rgba(43,18,54,0.55))" }} />
      <div style={{ position: "absolute", top: 150, width: "100%", textAlign: "center", fontFamily: body, fontWeight: 800, fontSize: 40, letterSpacing: 10, color: "#fff", textShadow: `0 3px 12px rgba(0,0,0,0.6)` }}>
        {title} · {String(Math.floor(i / 2) + 1).padStart(2, "0")}/{String(items.length).padStart(2, "0")}
      </div>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end", paddingBottom: 360 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", rotate: `${Math.floor(i / 2) % 2 ? 4 : -4}deg` }}>
          <div style={{ fontFamily: impact, fontSize: label.length > 8 ? 176 : 210, lineHeight: 1, color: "#fff", ...outline(C.ink, 12), scale: interpolate(labelLocal, [0, 4], [1.9, 1], { ...clamp, easing: Easing.bezier(0.2, 1.3, 0.4, 1) }) }}>
            {label}
          </div>
          <div style={{ marginTop: 18, fontFamily: body, fontWeight: 800, fontSize: 54, background: C.sun, color: C.ink, border: `5px solid ${C.ink}`, borderRadius: 22, padding: "8px 28px", rotate: "-6deg", opacity: labelLocal >= 3 ? 1 : 0, scale: interpolate(labelLocal, [3, 7], [1.5, 1], clamp) }}>
            {price} <span style={{ fontSize: 34, fontWeight: 500 }}>{unit}</span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
export const Bonbons: React.FC = () => <Rayon items={timeline.candy} title="RAYON BONBONS" />;
export const Gateaux: React.FC = () => <Rayon items={timeline.cakes} title="RAYON GÂTEAUX" />;

// ---------- 3. Carton "ET LES GÂTEAUX" ----------
export const Carton: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.pink, alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      {[0, 1, 2, 3, 4, 5, 6].map((k) => (
        <div key={k} style={{ position: "absolute", top: 120 + k * 260, whiteSpace: "nowrap", fontFamily: impact, fontSize: 200, color: "rgba(255,255,255,0.12)", translate: `${(k % 2 ? 1 : -1) * f * 30 - 700}px 0px` }}>
          GÂTEAUX GÂTEAUX GÂTEAUX GÂTEAUX
        </div>
      ))}
      <Slam at={0}>
        <div style={{ fontFamily: brand, fontSize: 150, color: "#fff", textShadow: `6px 6px 0 ${C.ink}`, rotate: "-6deg" }}>et les</div>
      </Slam>
      <Slam at={B / 2} from={2.6}>
        <div style={{ fontFamily: impact, fontSize: 240, lineHeight: 1, color: C.sun, ...outline(C.ink, 14), rotate: "-4deg", filter: "url(#rgb)" }}>GÂTEAUX</div>
      </Slam>
    </AbsoluteFill>
  );
};

// ---------- 5. Coupes en demi-temps ----------
export const Fast: React.FC = () => {
  const f = useCurrentFrame();
  const half = B / 2;
  const i = Math.min(timeline.fast.length - 1, Math.floor(f / half));
  return (
    <AbsoluteFill style={{ background: C.ink }}>
      <Beat src={`photos/${timeline.fast[i]}.jpg`} local={f - i * half} i={i} len={half} />
    </AbsoluteFill>
  );
};

// ---------- 6. Ralenti : bandes cinéma, poussée lente, texte posé ----------
export const SlowMo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.ink, alignItems: "center", justifyContent: "center" }}>
      <Shot src="photos/e-oursons-1.jpg" style={{ scale: interpolate(f, [0, 4 * B], [1.05, 1.28], { ...clamp, easing: Easing.bezier(0.3, 0, 0.2, 1) }), filter: "url(#rgb) saturate(1.25) contrast(1.1)" }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
        <Slam at={B}>
          <div style={{ fontFamily: impact, fontSize: 170, lineHeight: 1, color: "#fff", ...outline(C.ink, 10) }}>AU POIDS</div>
        </Slam>
        <Slam at={2 * B}>
          <div style={{ fontFamily: brand, fontSize: 110, color: C.pink, textShadow: `5px 5px 0 ${C.ink}`, margin: "6px 0" }}>&amp;</div>
        </Slam>
        <Slam at={3 * B}>
          <div style={{ fontFamily: impact, fontSize: 170, lineHeight: 1, color: C.sun, ...outline(C.ink, 10) }}>À LA PART</div>
        </Slam>
      </AbsoluteFill>
      <Letterbox from={0} to={4 * B} />
    </AbsoluteFill>
  );
};

// ---------- 5. Le site sur un téléphone : défilement, clic, confettis ----------
const SW = 600;
const SH = Math.round((SW * capture.viewport.height) / capture.viewport.width);
const STATUS = 46;
const BEZ = 14;
const PHONE_TOP = 430;
const CONFETTI = new Array(90).fill(0).map((_, i) => ({
  a: random(`a${i}`) * Math.PI * 2,
  v: 18 + random(`v${i}`) * 34,
  r: 10 + random(`r${i}`) * 16,
  c: [C.pink, C.sun, C.mint, C.sky, "#9b4dff", "#ff7a1a"][i % 6],
  round: random(`o${i}`) > 0.5,
  spin: (random(`s${i}`) - 0.5) * 0.6,
}));

export const Site: React.FC<{ top?: string; bottom?: string }> = ({ top = "COMMANDE", bottom = "EN 1 CLIC" }) => {
  const f = useCurrentFrame();
  const tap = timeline.tap - timeline.sections.site.from;
  const scroll = interpolate(f, [6, tap - 16], [0, 1], { ...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1) });
  const shot = f >= tap
    ? `site/burst-${String(Math.min(capture.burstSteps - 1, f - tap)).padStart(2, "0")}.jpg`
    : `site/scroll-${String(Math.round(scroll * (capture.scrollSteps - 1))).padStart(2, "0")}.jpg`;
  const bx = (capture.button.x / capture.viewport.width) * SW;
  const by = STATUS + (capture.button.y / capture.viewport.height) * SH;
  const move = interpolate(f, [tap - 18, tap - 2], [0, 1], { ...clamp, easing: ease });
  const press = interpolate(f, [tap - 2, tap, tap + 5], [1, 0.75, 1], clamp);
  const phoneX = 540 - (SW + 2 * BEZ) / 2;
  // position du bouton dans la vidéo (pour les confettis géants)
  const gx = phoneX + BEZ + bx;
  const gy = PHONE_TOP + BEZ + by;
  const tilt = interpolate(f, [0, 12, tap - 6, tap, 120], [24, 0, -4, 0, 6], { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, ${C.pink}, #c4135a 60%, ${C.ink})` }}>
      {/* bandeau défilant en fond */}
      {[220, 1700].map((y, k) => (
        <div key={y} style={{ position: "absolute", top: y, left: 0, whiteSpace: "nowrap", fontFamily: brand, fontSize: 120, color: "rgba(255,255,255,0.16)", translate: `${(k ? 1 : -1) * f * 9 - 600}px 0px`, rotate: "-6deg" }}>
          Paradis Sucré · Paradis Sucré · Paradis Sucré · Paradis Sucré
        </div>
      ))}
      <div style={{ position: "absolute", top: 120, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Slam at={B}>
          <div style={{ fontFamily: impact, fontSize: 150, lineHeight: 1, color: "#fff", ...outline(C.ink, 10) }}>{top}</div>
        </Slam>
        <Slam at={tap}>
          <div style={{ fontFamily: impact, fontSize: 120, lineHeight: 1, marginTop: 14, color: C.sun, ...outline(C.ink, 10), rotate: "-4deg" }}>{bottom}</div>
        </Slam>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, perspective: 1600 }}>
        <div
          style={{
            position: "absolute",
            left: phoneX,
            top: PHONE_TOP,
            width: SW + 2 * BEZ,
            height: SH + STATUS + 2 * BEZ,
            padding: BEZ,
            borderRadius: 84,
            background: "linear-gradient(150deg, #3b2448, #160a1d 45%, #2b1236)",
            boxShadow: `0 0 0 5px ${C.ink}, 0 50px 120px rgba(0,0,0,0.55)`,
            transform: `rotateY(${tilt}deg) rotateX(${tilt * 0.25}deg)`,
            translate: `0px ${interpolate(f, [0, 10], [900, 0], { ...clamp, easing: ease })}px`,
          }}
        >
          <div style={{ position: "relative", width: SW, height: SH + STATUS, borderRadius: 70, overflow: "hidden", background: C.cream }}>
            <div style={{ height: STATUS, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 50px 0", fontFamily: "Helvetica, Arial, sans-serif", fontWeight: 700, fontSize: 21, color: C.ink }}>
              <span>9:41</span>
              <span>●●● ▮</span>
            </div>
            <Img src={staticFile(shot)} style={{ width: SW, height: SH, display: "block" }} />
            <div style={{ position: "absolute", top: 10, left: SW / 2 - 66, width: 132, height: 34, borderRadius: 20, background: "#000" }} />
            <div
              style={{
                position: "absolute",
                left: interpolate(move, [0, 1], [SW + 90, bx]) - 38,
                top: interpolate(move, [0, 1], [SH, by]) - 38,
                width: 76,
                height: 76,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.6)",
                border: "4px solid #fff",
                boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
                scale: press,
                opacity: interpolate(f, [tap - 18, tap - 12, tap + 10, tap + 18], [0, 1, 1, 0], clamp),
              }}
            />
          </div>
        </div>
      </div>
      {/* confettis géants qui sortent de l'écran */}
      {f >= tap &&
        CONFETTI.map((c, i) => {
          const t = f - tap;
          const x = gx + Math.cos(c.a) * c.v * t;
          const y = gy + Math.sin(c.a) * c.v * t - 30 * t + 2.6 * t * t;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: c.r * 2,
                height: c.round ? c.r * 2 : c.r * 0.8,
                borderRadius: c.round ? "50%" : 4,
                background: c.c,
                border: `3px solid ${C.ink}`,
                rotate: `${c.spin * t}rad`,
                opacity: interpolate(t, [0, 26, 34], [1, 1, 0], clamp),
              }}
            />
          );
        })}
    </AbsoluteFill>
  );
};

// ---------- 6. Voix off : "C'est pour ça qu'il faut toujours commander chez nous !" ----------
export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const words = voiceover[0].words;
  const at = (i: number) => 2 + Math.floor(words[i].start * 30 + 0.5);
  const lines: { from: number; text: string; size: number; color: string }[] = [
    { from: at(0), text: "C'EST POUR ÇA", size: 120, color: "#fff" },
    { from: at(3), text: "QU'IL FAUT", size: 120, color: "#fff" },
    { from: at(5), text: "TOUJOURS", size: 190, color: C.sun },
    { from: at(6), text: "COMMANDER", size: 190, color: "#fff" },
    { from: at(7), text: "CHEZ NOUS !", size: 200, color: C.pink },
  ];
  return (
    <AbsoluteFill style={{ background: C.ink, alignItems: "center", justifyContent: "center" }}>
      <Shot src="photos/e-dragees.jpg" style={{ filter: "url(#rgb) blur(14px) brightness(0.55) saturate(1.3)", scale: interpolate(f, [0, 80], [1.1, 1.35]) }} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", rotate: "-4deg" }}>
        {lines.map((l) => (
          <Slam key={l.text} at={l.from} from={2}>
            <div style={{ fontFamily: impact, fontSize: l.size, lineHeight: 1.02, color: l.color, ...outline(C.ink, 11) }}>{l.text}</div>
          </Slam>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 7. Logo + lien en bio ----------
export const Logo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.pink, alignItems: "center", justifyContent: "center" }}>
      <Shot src="photos/macarons.jpg" rgb={false} style={{ scale: interpolate(f, [0, 72], [1.3, 1.08], { ...clamp, easing: ease }), filter: "brightness(0.85)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(43,18,54,0.1), rgba(43,18,54,0.55))" }} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <Slam at={0} from={0.4}>
          <div style={{ fontFamily: brand, fontSize: 190, lineHeight: 0.95, color: "#fff", textAlign: "center", textShadow: `8px 8px 0 ${C.pink}, 16px 16px 0 ${C.ink}`, rotate: "-5deg" }}>
            Paradis
            <br />
            Sucré
          </div>
        </Slam>
        <Slam at={B} from={1.8}>
          <div
            style={{
              fontFamily: body,
              fontWeight: 800,
              fontSize: 64,
              background: C.sun,
              color: C.ink,
              padding: "16px 44px",
              borderRadius: 999,
              border: `6px solid ${C.ink}`,
              boxShadow: `8px 8px 0 ${C.ink}`,
              translate: `0px ${Math.sin(f / 3.5) * 10}px`,
            }}
          >
            LIEN EN BIO ↑
          </div>
        </Slam>
      </div>
    </AbsoluteFill>
  );
};
