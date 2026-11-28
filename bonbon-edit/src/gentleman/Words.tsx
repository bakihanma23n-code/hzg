import { createContext, useContext } from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "./gtheme";

export type VoWord = { w: string; start: number; end: number };
export const WordsContext = createContext<{ words: VoWord[]; voOffset: number }>({ words: [], voOffset: 0 });

/** Frame (dans la scène) à laquelle le mot n°i est prononcé. */
export const useWordFrame = (i: number) => {
  const { words, voOffset } = useContext(WordsContext);
  const { fps } = useVideoConfig();
  return voOffset + Math.round(words[Math.min(i, words.length - 1)].start * fps);
};

export const goldText: React.CSSProperties = {
  backgroundImage: `linear-gradient(110deg, ${C.goldDark} 0%, ${C.gold} 30%, ${C.goldLight} 45%, #fffbe8 50%, ${C.goldLight} 55%, ${C.gold} 70%, ${C.goldDark} 100%)`,
  backgroundSize: "250% 100%",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
};

/** Un mot qui apparaît exactement quand la voix le prononce. */
export const W: React.FC<{
  i: number;
  children?: React.ReactNode;
  gold?: boolean;
  style?: React.CSSProperties;
}> = ({ i, children, gold, style }) => {
  const frame = useCurrentFrame();
  const { words } = useContext(WordsContext);
  const at = useWordFrame(i);
  const p = interpolate(frame, [at - 2, at + 7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const shine = interpolate(frame, [at, at + 40], [100, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <span
      style={{
        display: "inline-block",
        opacity: p,
        translate: `0px ${(1 - p) * 30}px`,
        filter: `blur(${(1 - p) * 10}px)`,
        ...(gold ? { ...goldText, backgroundPosition: `${shine}% 0%` } : {}),
        ...style,
      }}
    >
      {children ?? words[i].w}
    </span>
  );
};

/** Plage de mots i..j séparés par des espaces. */
export const Ws: React.FC<{ from: number; to: number; gold?: boolean; style?: React.CSSProperties }> = ({
  from,
  to,
  gold,
  style,
}) => (
  <>
    {Array.from({ length: to - from + 1 }, (_, k) => (
      <span key={k}>
        <W i={from + k} gold={gold} style={style} />
        {k < to - from ? " " : ""}
      </span>
    ))}
  </>
);
