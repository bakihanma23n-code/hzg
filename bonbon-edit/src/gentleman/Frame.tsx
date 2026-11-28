import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { C, display } from "./gtheme";
import { Crown } from "./Crown";

/** Cadre doré fin + logo en haut, fixe pendant toute la vidéo. */
export const Frame: React.FC<{ label?: string }> = ({ label = "THE NOBLESSE" }) => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const corner = (rot: number, pos: React.CSSProperties) => (
    <svg width="90" height="90" viewBox="0 0 90 90" style={{ position: "absolute", rotate: `${rot}deg`, ...pos }}>
      <path d="M4 60 V4 H60" fill="none" stroke={C.gold} strokeWidth="3" />
      <path d="M16 40 V16 H40" fill="none" stroke={C.gold} strokeWidth="1.5" opacity="0.7" />
      <rect x="0" y="0" width="8" height="8" fill={C.goldLight} transform="rotate(45 4 4)" />
    </svg>
  );
  return (
    <AbsoluteFill style={{ opacity: draw }}>
      <div
        style={{
          position: "absolute",
          inset: 44,
          border: "1.5px solid rgba(212,169,79,0.45)",
          clipPath: `inset(0 ${(1 - draw) * 50}% 0 ${(1 - draw) * 50}%)`,
        }}
      />
      {corner(0, { left: 30, top: 30 })}
      {corner(90, { right: 30, top: 30 })}
      {corner(180, { right: 30, bottom: 30 })}
      {corner(270, { left: 30, bottom: 30 })}
      <div
        style={{
          position: "absolute",
          top: 120,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        <Crown size={64} progress={draw} />
        <div style={{ fontFamily: display, fontSize: 40, letterSpacing: 16, color: C.gold, paddingLeft: 16 }}>
          {label}
        </div>
      </div>
    </AbsoluteFill>
  );
};
