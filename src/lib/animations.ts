import { spring, interpolate, interpolateColors, Easing } from 'remotion';

// Constants for deterministic animation easing
const EASING_SOFT = Easing.bezier(0.25, 0.1, 0.25, 1);
const EASING_CINEMATIC = Easing.bezier(0.76, 0, 0.24, 1); // smooth in-out

/**
 * Standard smooth premium entry with a subtle scale and opacity reveal.
 */
export const smoothEntry = ({
  frame,
  fps,
  duration = 20,
  startScale = 0.95,
  endScale = 1,
  startOpacity = 0,
  endOpacity = 1,
}: {
  frame: number;
  fps: number;
  duration?: number;
  startScale?: number;
  endScale?: number;
  startOpacity?: number;
  endOpacity?: number;
}) => {
  const scale = spring({
    frame,
    fps,
    config: {
      damping: 100,
      stiffness: 100,
      mass: 0.5,
    },
    durationInFrames: duration,
  });

  const animatedScale = interpolate(scale, [0, 1], [startScale, endScale], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = interpolate(frame, [0, duration], [startOpacity, endOpacity], {
    easing: EASING_SOFT,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return { scale: animatedScale, opacity };
};

/**
 * Animated float offset for floating UI panels (creates gentle parallax).
 */
export const floatingOffset = ({
  frame,
  speed = 100,
  amplitude = 10,
  offset = 0,
}: {
  frame: number;
  speed?: number;
  amplitude?: number;
  offset?: number;
}) => {
  // Simple sine wave oscillation
  return Math.sin((frame + offset) / speed) * amplitude;
};

/**
 * Elegant directional wipe (from top/bottom/left/right) combined with blur.
 */
export const directionalWipe = ({
  frame,
  duration = 30,
  distance = 40,
  direction = 'up',
}: {
  frame: number;
  duration?: number;
  distance?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}) => {
  const progress = interpolate(frame, [0, duration], [0, 1], {
    easing: EASING_CINEMATIC,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const blurAmount = interpolate(frame, [0, duration / 2], [10, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const xOffset = direction === 'left' ? interpolate(progress, [0, 1], [distance, 0]) :
                  direction === 'right' ? interpolate(progress, [0, 1], [-distance, 0]) : 0;

  const yOffset = direction === 'up' ? interpolate(progress, [0, 1], [distance, 0]) :
                  direction === 'down' ? interpolate(progress, [0, 1], [-distance, 0]) : 0;

  return {
    transform: `translate(${xOffset}px, ${yOffset}px)`,
    filter: `blur(${blurAmount}px)`,
    opacity: progress
  };
};

/**
 * Simulate typing out a code string.
 */
export const typeWriter = ({
  frame,
  text,
  speed = 1, // frames per character
}: {
  frame: number;
  text: string;
  speed?: number;
}) => {
  const charsToShow = Math.floor(frame / speed);
  return text.slice(0, Math.max(0, charsToShow));
};

export const bgGradientShift = (frame: number, duration: number) => {
  const progress = (frame % duration) / duration;
  const color1 = interpolateColors(progress, [0, 0.5, 1], ['#FAFAFA', '#F4F4F4', '#FAFAFA']);
  const color2 = interpolateColors(progress, [0, 0.5, 1], ['#F1F1F1', '#EAEAEB', '#F1F1F1']);
  return `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`;
};
