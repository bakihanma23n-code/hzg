import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { C, display, serif } from "../theme";
import { Ws, goldText, useWordFrame } from "../components/Words";

export type RuleProps = {
  n: 1 | 2 | 3;
  /** index des mots de la règle (après le numéro prononcé) */
  statement: [number, number];
  /** index des mots de la phrase choc */
  punch: [number, number];
};

const ROMAN = { 1: "I", 2: "II", 3: "III" } as const;

export const Rule: React.FC<RuleProps> = ({ n, statement, punch }) => {
  const frame = useCurrentFrame();
  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const punchAt = useWordFrame(punch[0]);
  const line = interpolate(frame, [punchAt - 6, punchAt + 8], [0, 1], { ...clamp, easing: ease });

  return (
    <AbsoluteFill style={{ alignItems: "center", fontFamily: serif, color: C.ivory, textAlign: "center" }}>
      {/* flash d'impact */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(circle at 50% 35%, rgba(255,240,200,0.9), rgba(212,169,79,0.25) 50%, transparent 75%)",
          opacity: interpolate(frame, [0, 2, 10], [0, 0.7, 0], clamp),
        }}
      />
      {/* progression I · II · III */}
      <div style={{ position: "absolute", top: 300, display: "flex", gap: 26, alignItems: "center" }}>
        {[1, 2, 3].map((k) => (
          <div
            key={k}
            style={{
              width: 18,
              height: 18,
              rotate: "45deg",
              border: `2px solid ${C.gold}`,
              background: k <= n ? C.gold : "transparent",
              boxShadow: k === n ? "0 0 18px rgba(246,227,161,0.9)" : undefined,
            }}
          />
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          top: 340,
          fontFamily: display,
          fontWeight: 700,
          fontSize: 400,
          lineHeight: 1,
          ...goldText,
          backgroundPosition: `${interpolate(frame, [0, 45], [100, 0], clamp)}% 0%`,
          filter: "drop-shadow(0 0 40px rgba(212,169,79,0.35))",
          scale: interpolate(frame, [0, 8], [1.7, 1], { ...clamp, easing: Easing.bezier(0.2, 1.4, 0.4, 1) }),
          opacity: interpolate(frame, [0, 3], [0, 1], clamp),
        }}
      >
        {ROMAN[n]}
      </div>
      <div
        style={{
          position: "absolute",
          top: 790,
          fontFamily: display,
          fontSize: 44,
          letterSpacing: 12,
          color: C.gold,
          opacity: interpolate(frame, [4, 14], [0, 1], clamp),
        }}
      >
        RÈGLE N°{n}
      </div>
      <div style={{ position: "absolute", top: 900, width: 900, fontSize: 92, lineHeight: 1.12, textWrap: "balance" }}>
        <Ws from={statement[0]} to={statement[1]} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 1290,
          width: 520 * line,
          height: 3,
          background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 1340,
          width: 920,
          fontSize: 96,
          fontStyle: "italic",
          fontWeight: 700,
          lineHeight: 1.1,
          textWrap: "balance",
        }}
      >
        <Ws from={punch[0]} to={punch[1]} gold />
      </div>
    </AbsoluteFill>
  );
};
