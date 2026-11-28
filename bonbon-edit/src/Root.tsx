import { Composition } from "remotion";
import { Edit } from "./Edit";
import { Combo } from "./Combo";
import timeline from "./timeline.json";
import combo from "./combo-timeline.json";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="BonbonEdit" component={Edit} durationInFrames={timeline.durationInFrames} fps={timeline.fps} width={1080} height={1920} />
    <Composition id="GentlemanCombo" component={Combo} durationInFrames={combo.durationInFrames} fps={combo.fps} width={1080} height={1920} />
  </>
);
