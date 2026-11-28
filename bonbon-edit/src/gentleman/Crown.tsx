import { C } from "./gtheme";

export const Crown: React.FC<{ size: number; progress?: number; strokeWidth?: number }> = ({
  size,
  progress = 1,
  strokeWidth = 4,
}) => {
  const len = 420;
  return (
    <svg width={size} height={size * 0.75} viewBox="0 0 120 90" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="crownGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={C.goldLight} />
          <stop offset="55%" stopColor={C.gold} />
          <stop offset="100%" stopColor={C.goldDark} />
        </linearGradient>
      </defs>
      <path
        d="M10 78 L4 22 L34 48 L60 8 L86 48 L116 22 L110 78 Z"
        fill="url(#crownGold)"
        fillOpacity={Math.max(0, progress * 1.4 - 0.4)}
        stroke="url(#crownGold)"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeDasharray={len}
        strokeDashoffset={len * (1 - progress)}
      />
      <circle cx="60" cy="8" r="6" fill={C.goldLight} opacity={progress} />
      <circle cx="4" cy="22" r="5" fill={C.goldLight} opacity={progress} />
      <circle cx="116" cy="22" r="5" fill={C.goldLight} opacity={progress} />
    </svg>
  );
};
