import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, display, serif } from "../theme";
import { W, Ws, useWordFrame } from "../components/Words";
import capture from "../site-capture.json";

// "Et c'est pour ça qu'il faut toujours commander chez nous. Le lien est en bio."
const SCREEN_W = 520;
const SCREEN_H = Math.round((SCREEN_W * capture.viewport.height) / capture.viewport.width);
const BEZEL = 12;
const PHONE_TOP = 620;
const STATUS = 48; // barre d'état du téléphone au-dessus de la capture

export const Site: React.FC = () => {
  const frame = useCurrentFrame();
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const tap = useWordFrame(7) - 2; // même formule que scripts/build-soundtrack.py
  const bio = useWordFrame(10);

  const scroll = interpolate(frame, [10, tap - 16], [0, 1], { ...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1) });
  const shot =
    frame >= tap
      ? "site/after.jpg"
      : `site/scroll-${String(Math.round(scroll * (capture.steps - 1))).padStart(2, "0")}.jpg`;

  const bx = (capture.button.x / capture.viewport.width) * SCREEN_W;
  const by = STATUS + (capture.button.y / capture.viewport.height) * SCREEN_H;
  const move = interpolate(frame, [tap - 20, tap - 3], [0, 1], { ...clamp, easing: ease });
  const press = interpolate(frame, [tap - 2, tap, tap + 5], [1, 0.78, 1], clamp);
  const ripple = interpolate(frame, [tap, tap + 16], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ alignItems: "center", fontFamily: serif, color: C.ivory, textAlign: "center" }}>
      {/* Légende synchronisée, puis "Le lien est en bio" */}
      <div
        style={{
          position: "absolute",
          top: 285,
          width: 940,
          fontSize: 76,
          lineHeight: 1.12,
          textWrap: "balance",
          opacity: interpolate(frame, [bio - 6, bio], [1, 0], clamp),
        }}
      >
        <Ws from={0} to={6} /> <Ws from={7} to={9} gold style={{ fontStyle: "italic", fontWeight: 700 }} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 330,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          opacity: interpolate(frame, [bio - 2, bio + 4], [0, 1], clamp),
        }}
      >
        <div
          style={{
            fontFamily: display,
            fontSize: 64,
            color: C.gold,
            translate: `0px ${Math.sin(frame / 4) * 8}px`,
          }}
        >
          ↑
        </div>
        <div style={{ fontSize: 84, fontWeight: 700 }}>
          <Ws from={10} to={13} /> <W i={14} gold style={{ fontStyle: "italic" }} />
        </div>
      </div>

      {/* Téléphone */}
      <div
        style={{
          position: "absolute",
          top: PHONE_TOP,
          width: SCREEN_W + BEZEL * 2,
          height: SCREEN_H + STATUS + BEZEL * 2,
          borderRadius: 74,
          padding: BEZEL,
          background: "linear-gradient(160deg, #2a2418, #0c0b09 40%, #1c180f)",
          boxShadow: `0 0 0 2px ${C.goldDark}, 0 40px 120px rgba(0,0,0,0.8), 0 0 90px rgba(212,169,79,0.25)`,
          translate: `0px ${interpolate(frame, [0, 14], [1000, 0], { ...clamp, easing: ease })}px`,
          rotate: `${interpolate(frame, [0, 14], [7, 0], { ...clamp, easing: ease })}deg`,
          scale: interpolate(frame, [14, 150], [1, 1.04], clamp),
        }}
      >
        <div style={{ position: "relative", width: SCREEN_W, height: SCREEN_H + STATUS, borderRadius: 62, overflow: "hidden", background: C.bg }}>
          <div style={{ height: STATUS, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 44px 0", fontFamily: "Helvetica, Arial, sans-serif", fontWeight: 700, fontSize: 19, color: C.ivory }}>
            <span>9:41</span>
            <span style={{ letterSpacing: 2 }}>●●● ▮</span>
          </div>
          <Img src={staticFile(shot)} style={{ width: SCREEN_W, height: SCREEN_H, display: "block" }} />
          {/* île dynamique */}
          <div style={{ position: "absolute", top: 10, left: SCREEN_W / 2 - 62, width: 124, height: 32, borderRadius: 20, background: "#000" }} />
          {/* doigt */}
          <div
            style={{
              position: "absolute",
              left: interpolate(move, [0, 1], [SCREEN_W + 80, bx]) - 34,
              top: interpolate(move, [0, 1], [SCREEN_H - 60, by]) - 34,
              width: 68,
              height: 68,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.55)",
              border: "3px solid rgba(255,255,255,0.95)",
              boxShadow: "0 6px 20px rgba(0,0,0,0.5)",
              scale: press,
              opacity: interpolate(frame, [tap - 20, tap - 14, tap + 14, tap + 22], [0, 1, 1, 0], clamp),
            }}
          />
          <div
            style={{
              position: "absolute",
              left: bx - 50,
              top: by - 50,
              width: 100,
              height: 100,
              borderRadius: "50%",
              border: `4px solid ${C.goldLight}`,
              scale: 0.4 + ripple * 2.2,
              opacity: frame >= tap ? 1 - ripple : 0,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
