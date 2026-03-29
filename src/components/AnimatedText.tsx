import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export const AnimatedText: React.FC<{
  readonly text: string;
  readonly delay?: number;
  readonly style?: React.CSSProperties;
  readonly Component?: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }>;
  readonly staggerDelay?: number;
  readonly maskDirection?: 'up' | 'down';
}> = ({ text, delay = 0, style, Component = React.Fragment, staggerDelay = 2, maskDirection = 'up' }) => {
  const frame = useCurrentFrame();

  // Split text by space to animate word by word
  const words = text.split(' ');

  return (
    <div style={{ display: 'inline-block', whiteSpace: 'nowrap', ...style }}>
      {words.map((word, i) => {
        const wordDelay = delay + i * staggerDelay;
        const startFrame = Math.max(0, frame - wordDelay);

        const opacity = interpolate(startFrame, [0, 10], [0, 1], {
          extrapolateRight: 'clamp',
        });

        const yOffset = maskDirection === 'up'
          ? interpolate(startFrame, [0, 15], [30, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' })
          : interpolate(startFrame, [0, 15], [-30, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

        const blur = interpolate(startFrame, [0, 10], [5, 0], {
          extrapolateRight: 'clamp',
          extrapolateLeft: 'clamp',
        });

        const wordStyle = {
          display: 'inline-block',
          opacity,
          transform: `translateY(${yOffset}px)`,
          filter: `blur(${blur}px)`,
          marginRight: i !== words.length - 1 ? '0.3em' : '0',
        };

        // If a wrapper Component like Headline/Subheadline is passed
        if (Component !== React.Fragment) {
          return (
            <div key={i} style={wordStyle}>
               <Component>{word}</Component>
            </div>
          );
        }

        return (
          <span key={i} style={wordStyle}>
            {word}
          </span>
        );
      })}
    </div>
  );
};
