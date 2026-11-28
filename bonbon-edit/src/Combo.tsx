import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import timeline from "./combo-timeline.json";
import voiceover from "./combo-voiceover.json";
import { Camera, Flash, Grain, Hit, HitsContext, RgbFilter, Slam } from "./fx";
import { Bonbons, Carton, Fast, Gateaux, Intro, Logo, Site } from "./scenes/Parts";
import { Background } from "./gentleman/Background";
import { Frame } from "./gentleman/Frame";
import { Hook } from "./gentleman/Hook";
import { Rule } from "./gentleman/Rule";
import { WordsContext } from "./gentleman/Words";
import { Img } from "remotion";
import { C, impact } from "./theme";

const S = timeline.sections;
const vo = (id: string) => voiceover.find((v) => v.id === id)!;

// Partie 1 : les règles du gentleman, sur de vraies photos
const GENTLEMAN: { id: "hook" | "r1" | "r2" | "r3"; photo: string; node: React.ReactNode }[] = [
  { id: "hook", photo: "photos/g-hook.jpg", node: <Hook /> },
  { id: "r1", photo: "photos/g-r1.jpg", node: <Rule n={1} statement={[1, 6]} punch={[7, 11]} /> },
  { id: "r2", photo: "photos/g-r2.jpg", node: <Rule n={2} statement={[1, 9]} punch={[10, 14]} /> },
  { id: "r3", photo: "photos/g-r3.jpg", node: <Rule n={3} statement={[1, 6]} punch={[7, 10]} /> },
];

// Partie 2 : l'edit Paradis Sucré
const CANDY: [keyof typeof S, React.FC][] = [
  ["intro", Intro], ["bonbons", Bonbons], ["carton", Carton], ["gateaux", Gateaux], ["fast", Fast], ["site", Site], ["logo", Logo],
];

const outline = (color: string, w = 11): React.CSSProperties => ({ WebkitTextStroke: `${w}px ${color}`, paintOrder: "stroke fill" });

const ComboOutro: React.FC = () => {
  const words = vo("outro").words;
  const at = (i: number) => S.outro.voOffset + Math.floor(words[i].start * 30 + 0.5);
  const lines = [
    { from: at(0), text: "ET C'EST POUR ÇA", size: 112, color: "#fff" },
    { from: at(4), text: "QU'IL FAUT", size: 120, color: "#fff" },
    { from: at(6), text: "TOUJOURS", size: 190, color: C.sun },
    { from: at(7), text: "COMMANDER", size: 190, color: "#fff" },
    { from: at(8), text: "CHEZ NOUS !", size: 200, color: C.pink },
  ];
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.ink, alignItems: "center", justifyContent: "center" }}>
      <Img src={staticFile("photos/e-dragees.jpg")} style={{ position: "absolute", inset: 0, width: 1080, height: 1920, objectFit: "cover", filter: "url(#rgb) blur(14px) brightness(0.55) saturate(1.3)", scale: 1.1 + f * 0.003 }} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", rotate: "-4deg" }}>
        {lines.map((l) => (
          <Slam key={l.text} at={l.from} from={2}>
            <div style={{ fontFamily: impact, fontSize: l.size, lineHeight: 1.02, color: l.color, ...outline(C.ink) }}>{l.text}</div>
          </Slam>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const Combo: React.FC = () => (
  <HitsContext.Provider value={timeline.hits as Hit[]}>
    <AbsoluteFill style={{ background: "#000" }}>
      <RgbFilter />
      <Camera>
        {GENTLEMAN.map((g) => {
          const s = S[g.id];
          return (
            <Sequence key={g.id} name={g.id} from={s.from} durationInFrames={s.durationInFrames} layout="absolute-fill">
              <Background photo={g.photo} />
              <WordsContext.Provider value={{ words: vo(g.id).words, voOffset: s.voOffset }}>{g.node}</WordsContext.Provider>
            </Sequence>
          );
        })}
        <Sequence name="cadre" from={0} durationInFrames={S.intro.from} layout="absolute-fill">
          <Frame label="LE CODE DU GENTLEMAN" />
        </Sequence>
        {CANDY.map(([id, Part]) => (
          <Sequence key={id} name={id} from={S[id].from} durationInFrames={S[id].durationInFrames} layout="absolute-fill">
            <Part />
          </Sequence>
        ))}
        <Sequence name="outro" from={S.outro.from} durationInFrames={S.outro.durationInFrames} layout="absolute-fill">
          <ComboOutro />
        </Sequence>
      </Camera>
      <Flash />
      <Grain />
      <Audio src={staticFile("combo/mix.wav")} />
    </AbsoluteFill>
  </HitsContext.Provider>
);
