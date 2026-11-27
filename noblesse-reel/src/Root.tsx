import { Composition } from "remotion";
import { NoblesseReel } from "./NoblesseReel";
import timeline from "./timeline.json";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="NoblesseReel"
      component={NoblesseReel}
      durationInFrames={timeline.durationInFrames}
      fps={timeline.fps}
      width={1080}
      height={1920}
    />
  );
};
