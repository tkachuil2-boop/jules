import React from 'react';
import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';

// Import Scenes
import { Opening } from './scenes/Opening';
import { TheProblem } from './scenes/TheProblem';
import { Convergence } from './scenes/Convergence';
import { HowItFeels } from './scenes/HowItFeels';
import { RealWorkflow } from './scenes/RealWorkflow';
import { Closing } from './scenes/Closing';

export const MainVideo: React.FC = () => {
  const { fps } = useVideoConfig();

  // Scene Durations (Total 60s * 30fps = 1800 frames)
  // Opening: 0-6s (180 frames)
  // TheProblem: 6-14s (240 frames)
  // Convergence: 14-24s (300 frames)
  // HowItFeels: 24-36s (360 frames)
  // RealWorkflow: 36-48s (360 frames)
  // Closing: 48-60s (360 frames)

  const s = fps; // frames per second

  return (
    <AbsoluteFill style={{ backgroundColor: '#FAFAFA' }}>
      {/* 0-6s */}
      <Sequence  durationInFrames={6 * s}>
        <Opening />
      </Sequence>

      {/* 6-14s */}
      <Sequence from={6 * s} durationInFrames={8 * s}>
        <TheProblem />
      </Sequence>

      {/* 14-24s */}
      <Sequence from={14 * s} durationInFrames={10 * s}>
        <Convergence />
      </Sequence>

      {/* 24-36s */}
      <Sequence from={24 * s} durationInFrames={12 * s}>
        <HowItFeels />
      </Sequence>

      {/* 36-48s */}
      <Sequence from={36 * s} durationInFrames={12 * s}>
        <RealWorkflow />
      </Sequence>

      {/* 48-60s */}
      <Sequence from={48 * s} durationInFrames={12 * s}>
        <Closing />
      </Sequence>
    </AbsoluteFill>
  );
};
