import {Composition} from "remotion";
import {NordicLaunchDemo, NordicLaunchThumbnail} from "./video";

export const RemotionRoot = () => (
  <>
    <Composition id="NordicLaunchDemo" component={NordicLaunchDemo} durationInFrames={2160} fps={30} width={1920} height={1080} />
    <Composition id="NordicLaunchThumbnail" component={NordicLaunchThumbnail} durationInFrames={1} fps={30} width={1500} height={1000} />
  </>
);
