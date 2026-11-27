import { Composition } from "remotion";
import { Edit } from "./Edit";
import timeline from "./timeline.json";

export const RemotionRoot: React.FC = () => (
  <Composition id="BonbonEdit" component={Edit} durationInFrames={timeline.durationInFrames} fps={timeline.fps} width={1080} height={1920} />
);
