import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import timeline from "./timeline.json";
import { Camera, Flash, Grain, RgbFilter } from "./fx";
import { Drop, Fast, Intro, Logo, Outro, Site, Spin } from "./scenes/Parts";

const PARTS: Record<string, React.FC> = { intro: Intro, drop: Drop, fast: Fast, spin: Spin, site: Site, outro: Outro, logo: Logo };

export const Edit: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <RgbFilter />
    <Camera>
      {Object.entries(timeline.sections).map(([id, s]) => {
        const Part = PARTS[id];
        return (
          <Sequence key={id} name={id} from={s.from} durationInFrames={s.durationInFrames} layout="absolute-fill">
            <Part />
          </Sequence>
        );
      })}
    </Camera>
    <Flash />
    <Grain />
    <Audio src={staticFile("sfx.wav")} />
  </AbsoluteFill>
);
