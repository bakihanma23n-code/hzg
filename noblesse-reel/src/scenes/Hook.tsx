import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { C, serif } from "../theme";
import { W, useWordFrame } from "../components/Words";

// "Un vrai gentleman ne fait jamais ces trois choses."
export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const punch = useWordFrame(7);
  const jamais = useWordFrame(5);
  const underline = interpolate(frame, [jamais + 3, jamais + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        fontFamily: serif,
        color: C.ivory,
        textAlign: "center",
        scale: interpolate(frame, [0, 100], [1.06, 1]),
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: -40, lineHeight: 1.05 }}>
        <div style={{ fontSize: 104 }}>
          <W i={0} /> <W i={1} />
        </div>
        <div style={{ fontSize: 172, fontStyle: "italic", fontWeight: 700, margin: "6px 0 18px" }}>
          <W i={2} gold />
        </div>
        <div style={{ fontSize: 104 }}>
          <W i={3} /> <W i={4} />{" "}
          <span style={{ position: "relative", display: "inline-block" }}>
            <W i={5} style={{ fontWeight: 700 }}>JAMAIS</W>
            <span
              style={{
                position: "absolute",
                left: 0,
                bottom: 4,
                height: 8,
                width: `${underline * 100}%`,
                background: C.gold,
                boxShadow: "0 0 20px rgba(212,169,79,0.8)",
              }}
            />
          </span>
        </div>
        <div
          style={{
            fontSize: 104,
            marginTop: 30,
            scale: interpolate(frame, [punch, punch + 4, punch + 14], [1, 1.12, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <W i={6} />{" "}
          <W i={7} gold style={{ fontSize: 200, fontWeight: 700, verticalAlign: "-0.12em", lineHeight: 0.8 }}>
            3
          </W>{" "}
          <W i={8} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
