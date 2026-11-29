import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "./gtheme";

const DUST = new Array(70).fill(0).map((_, i) => ({
  x: random(`x${i}`) * 1080,
  y: random(`y${i}`) * 1920,
  r: 1.5 + random(`r${i}`) * 4,
  speed: 0.4 + random(`s${i}`) * 1.4,
  phase: random(`p${i}`) * Math.PI * 2,
  blur: random(`b${i}`) > 0.7 ? 3 : 0,
}));

export const Background: React.FC<{ photo?: string }> = ({ photo }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const glowY = interpolate(frame, [0, durationInFrames], [46, 40]);
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
      {photo && (
        <Img
          src={staticFile(photo)}
          style={{
            position: "absolute", inset: 0, width: 1080, height: 1920, objectFit: "cover",
            filter: "brightness(0.42) saturate(0.75) sepia(0.35) contrast(1.1)",
            scale: interpolate(frame, [0, durationInFrames], [1.12, 1.02]),
          }}
        />
      )}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 75% 45% at 50% ${glowY}%, rgba(212,169,79,0.22) 0%, rgba(138,100,36,0.08) 45%, rgba(0,0,0,0) 75%)`,
        }}
      />
      {/* faisceau de lumière diagonal */}
      <AbsoluteFill
        style={{
          inset: "-600px",
          width: "auto",
          height: "auto",
          background: "linear-gradient(115deg, rgba(0,0,0,0) 30%, rgba(246,227,161,0.06) 48%, rgba(0,0,0,0) 62%)",
          translate: `${interpolate(frame, [0, durationInFrames], [-300, 300])}px 0px`,
        }}
      />
      {DUST.map((d, i) => {
        const y = (d.y - frame * d.speed + 1920 * 4) % 1920;
        const x = d.x + Math.sin(frame / 40 + d.phase) * 18;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(frame / 25 + d.phase));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: d.r * 2,
              height: d.r * 2,
              borderRadius: "50%",
              background: C.goldLight,
              opacity: tw * 0.55,
              filter: d.blur ? `blur(${d.blur}px)` : undefined,
              boxShadow: `0 0 ${d.r * 4}px rgba(246,227,161,0.6)`,
            }}
          />
        );
      })}
      {photo && (
        <AbsoluteFill style={{ background: "radial-gradient(ellipse 95% 38% at 50% 52%, rgba(7,6,5,0.78), rgba(7,6,5,0.35) 60%, rgba(7,6,5,0) 100%)" }} />
      )}
      {/* vignette */}
      <AbsoluteFill
        style={{ background: "radial-gradient(ellipse 85% 70% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.85) 100%)" }}
      />
      {/* grain */}
      <AbsoluteFill style={{ opacity: 0.09, mixBlendMode: "overlay" }}>
        <svg width="1080" height="1920">
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={frame % 12} />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
