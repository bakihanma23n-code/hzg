import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { C, display, serif } from "../theme";
import { Crown } from "../components/Crown";
import { Ws, W, useWordFrame } from "../components/Words";

// "Abonne-toi à The Noblesse. Ici, on élève le standard."
export const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const tap = useWordFrame(4) - 4; // le "clic" sur le bouton
  const pressed = frame >= tap;
  const ripple = interpolate(frame, [tap, tap + 18], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ alignItems: "center", fontFamily: serif, color: C.ivory, textAlign: "center" }}>
      <AbsoluteFill
        style={{
          background: "radial-gradient(circle at 50% 30%, rgba(255,240,200,0.8), transparent 60%)",
          opacity: interpolate(frame, [0, 2, 12], [0, 0.55, 0], clamp),
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 360,
          scale: interpolate(frame, [0, 20], [0.6, 1], { ...clamp, easing: ease }),
          filter: "drop-shadow(0 0 40px rgba(212,169,79,0.5))",
        }}
      >
        <Crown size={260} strokeWidth={3} progress={interpolate(frame, [0, 26], [0, 1], { ...clamp, easing: ease })} />
      </div>
      <div style={{ position: "absolute", top: 640, fontSize: 150, fontWeight: 700, lineHeight: 1 }}>
        <W i={0} />
      </div>
      <div style={{ position: "absolute", top: 820, fontFamily: serif, fontSize: 68, fontStyle: "italic", fontWeight: 700 }}>
        <W i={2} gold>@thenoblesse</W>
        <W i={3} gold>.official</W>
      </div>

      {/* bouton S'abonner animé */}
      <div
        style={{
          position: "absolute",
          top: 1000,
          opacity: interpolate(frame, [useWordFrame(2), useWordFrame(2) + 8], [0, 1], clamp),
          scale: interpolate(frame, [tap, tap + 3, tap + 10], [1, 0.9, 1], clamp),
        }}
      >
        <div
          style={{
            position: "relative",
            padding: "30px 90px",
            borderRadius: 999,
            fontFamily: display,
            fontWeight: 700,
            fontSize: 54,
            letterSpacing: 4,
            color: pressed ? C.gold : C.bg,
            background: pressed ? "transparent" : `linear-gradient(180deg, ${C.goldLight}, ${C.gold} 60%, ${C.goldDark})`,
            border: `3px solid ${C.gold}`,
            boxShadow: "0 0 50px rgba(212,169,79,0.45)",
          }}
        >
          {pressed ? "ABONNÉ ✓" : "+ S'ABONNER"}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 120,
              height: 120,
              marginLeft: -60,
              marginTop: -60,
              borderRadius: "50%",
              border: `4px solid ${C.goldLight}`,
              scale: 0.3 + ripple * 3,
              opacity: frame >= tap ? 1 - ripple : 0,
            }}
          />
        </div>
      </div>

      <div style={{ position: "absolute", top: 1220, width: 900, fontSize: 76, fontStyle: "italic", lineHeight: 1.15 }}>
        <Ws from={4} to={7} /> <W i={8} gold style={{ fontWeight: 700 }} />
      </div>
    </AbsoluteFill>
  );
};
