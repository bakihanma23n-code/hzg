import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import timeline from "./timeline.json";
import voiceover from "./voiceover.json";
import { Background } from "./components/Background";
import { Frame } from "./components/Frame";
import { WordsContext } from "./components/Words";
import { Hook } from "./scenes/Hook";
import { Rule } from "./scenes/Rule";
import { Cta } from "./scenes/Cta";
import { Site } from "./scenes/Site";

const SCENES: Record<string, React.ReactNode> = {
  hook: <Hook />,
  r1: <Rule n={1} statement={[1, 6]} punch={[7, 11]} />,
  r2: <Rule n={2} statement={[1, 9]} punch={[10, 14]} />,
  r3: <Rule n={3} statement={[1, 5]} punch={[6, 8]} />,
  site: <Site />,
  cta: <Cta />,
};

export const NoblesseReel: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
      <Audio src={staticFile("soundtrack.wav")} volume={1} />
      {timeline.scenes.map((s) => {
        const vo = voiceover.find((v) => v.id === s.id)!;
        return (
          <Sequence key={s.id} name={s.id} from={s.from} durationInFrames={s.durationInFrames} layout="absolute-fill">
            <WordsContext.Provider value={{ words: vo.words, voOffset: s.voOffset }}>
              {SCENES[s.id]}
            </WordsContext.Provider>
            <Sequence from={s.voOffset} layout="none">
              <Audio src={staticFile(`vo/${s.id}.mp3`)} volume={1} />
            </Sequence>
          </Sequence>
        );
      })}
      <Frame />
    </AbsoluteFill>
  );
};
