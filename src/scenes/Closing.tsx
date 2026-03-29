import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { Headline, Subheadline } from '../components/Typography';
import { AnimatedText } from '../components/AnimatedText';
import { bgGradientShift } from '../lib/animations';
import { theme } from '../lib/theme';

export const Closing: React.FC = () => {
  const frame = useCurrentFrame();

  // Slow confident push-in scale for the final composition
  const finalScale = interpolate(frame, [0, 300], [0.95, 1], { extrapolateRight: 'clamp' });
  const finalOpacity = interpolate(frame, [0, 40], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: bgGradientShift(frame, 400), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>

      {/* Background soft glow representing intelligence/AI */}
      <div style={{
          position: 'absolute',
          width: 800,
          height: 800,
          background: `radial-gradient(circle, ${theme.colors.accent.glow} 0%, transparent 60%)`,
          opacity: 0.5,
          filter: 'blur(100px)',
          transform: `scale(${finalScale})`,
      }} />

      <div style={{ opacity: finalOpacity, transform: `scale(${finalScale})`, textAlign: 'center' }}>
          <AnimatedText
            text="Claude Code"
            delay={10}
            staggerDelay={0}
            Component={(props) => <Headline style={{ color: theme.colors.text.graphite, fontSize: 80, ...props.style }}>{props.children}</Headline>}
          />

          <div style={{ height: 24 }} />

          <AnimatedText
            text="AI for serious development workflows."
            delay={40}
            staggerDelay={3}
            maskDirection="down"
            Component={(props) => <Subheadline style={{ color: theme.colors.text.charcoal, fontSize: 24, ...props.style }}>{props.children}</Subheadline>}
          />

          <div style={{ height: 48 }} />

          {/* Minimal branding representation - a single glowing prompt indicator */}
          <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              padding: '16px 32px',
              borderRadius: 32,
              border: `1px solid ${theme.colors.ui.border}`,
              background: 'rgba(255,255,255,0.8)',
              backdropFilter: 'blur(20px)',
              boxShadow: theme.shadows.medium,
              opacity: interpolate(frame, [100, 130], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' }),
              transform: `translateY(${interpolate(frame, [100, 130], [20, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' })}px)`
          }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: theme.colors.text.graphite }} />
              <Subheadline style={{ fontSize: 18, color: theme.colors.text.graphite }}>Ready.</Subheadline>
          </div>
      </div>

    </AbsoluteFill>
  );
};