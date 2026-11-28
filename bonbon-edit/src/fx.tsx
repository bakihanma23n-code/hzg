import { createContext, useContext } from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import timeline from "./timeline.json";

export type Hit = { frame: number; kind: string; strength: number };
/** Liste des coups de la composition en cours (fournie par la composition). */
export const HitsContext = createContext<Hit[]>(timeline.hits as Hit[]);

/** Énergie des coups : chaque coup du minutage décroît en quelques images. */
export const useHitEnergy = (decay = 5, kinds?: string[]) => {
  const frame = useCurrentFrame();
  const hits = useContext(HitsContext);
  let e = 0;
  for (const h of hits) {
    if (h.frame > frame) break;
    if (kinds && !kinds.includes(h.kind)) continue;
    e = Math.max(e, h.strength * Math.exp(-(frame - h.frame) / decay));
  }
  return e;
};

/** Zoom "punch" + tremblement caméra sur chaque coup. */
export const Camera: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const e = useHitEnergy(4.5);
  const shake = useHitEnergy(3.5);
  return (
    <AbsoluteFill
      style={{
        scale: 1 + e * 0.1,
        translate: `${(random(`x${frame}`) - 0.5) * shake * 46}px ${(random(`y${frame}`) - 0.5) * shake * 46}px`,
        rotate: `${(random(`r${frame}`) - 0.5) * shake * 2.4}deg`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Filtre SVG de séparation RGB, piloté par l'énergie des coups. */
export const RgbFilter: React.FC<{ extra?: number }> = ({ extra = 0 }) => {
  const e = useHitEnergy(4);
  const d = e * 22 + extra;
  return (
    <svg width="0" height="0" style={{ position: "absolute" }}>
      <filter id="rgb" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
        <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
        <feOffset in="r" dx={d} dy={d * 0.25} result="r2" />
        <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g" />
        <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b" />
        <feOffset in="b" dx={-d} dy={-d * 0.25} result="b2" />
        <feBlend in="r2" in2="g" mode="screen" result="rg" />
        <feBlend in="rg" in2="b2" mode="screen" />
      </filter>
    </svg>
  );
};

export const Flash: React.FC = () => {
  const e = useHitEnergy(2.6, ["boom", "hit", "click", "word"]);
  const s = useHitEnergy(2, ["snap"]);
  return <AbsoluteFill style={{ background: "#fff", opacity: Math.min(0.85, e * e * 0.85 + s * 0.35), mixBlendMode: "screen" }} />;
};

export const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 65% at 50% 50%, transparent 55%, rgba(20,0,25,0.55) 100%)" }} />
      <AbsoluteFill style={{ opacity: 0.12, mixBlendMode: "overlay" }}>
        <svg width="1080" height="1920">
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={frame % 9} />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>
      </AbsoluteFill>
    </>
  );
};

export const Letterbox: React.FC<{ from: number; to: number; size?: number }> = ({ from, to, size = 190 }) => {
  const frame = useCurrentFrame();
  const h = interpolate(frame, [from, from + 6, to - 6, to], [0, size, size, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h, background: "#000" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h, background: "#000" }} />
    </>
  );
};

/** Mot qui "claque" : grossit puis se pose, sur une image donnée. */
export const Slam: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties; from?: number }> = ({
  at,
  children,
  style,
  from = 2.4,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.2, 1.3, 0.4, 1),
  });
  return (
    <div style={{ opacity: frame >= at ? 1 : 0, scale: from + (1 - from) * p, filter: `blur(${(1 - p) * 8}px)`, ...style }}>
      {children}
    </div>
  );
};
