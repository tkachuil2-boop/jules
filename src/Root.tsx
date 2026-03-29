import { Composition } from 'remotion';
import { MainVideo } from './Video';

// Define core project settings
export const FPS = 30;
export const DURATION_IN_FRAMES = 60 * FPS; // 60 seconds

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Main"
        component={MainVideo}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
