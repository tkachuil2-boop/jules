import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../lib/theme';

interface FloatingPanelProps {
  readonly children: React.ReactNode;
  readonly width?: number;
  readonly height?: number;
  readonly style?: React.CSSProperties;
  readonly delay?: number;
  readonly offset?: number;
  readonly speed?: number;
  readonly amplitude?: number;
}

export const FloatingPanel: React.FC<FloatingPanelProps> = ({
  children,
  width = 300,
  height = 200,
  style,
  delay = 0,
  offset = 0,
  speed = 100,
  amplitude = 10,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const startFrame = Math.max(0, frame - delay);

  // Entrance animation
  const opacity = interpolate(startFrame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const scale = spring({
    frame: startFrame,
    fps,
    config: { damping: 100, stiffness: 100, mass: 0.5 },
    durationInFrames: 30,
  });

  const animatedScale = interpolate(scale, [0, 1], [0.95, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const blur = interpolate(startFrame, [0, 15], [20, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const yEntrace = interpolate(startFrame, [0, 30], [50, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

  // Continuous floating
  const floatY = Math.sin((frame + offset) / speed) * amplitude;

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: theme.colors.ui.panel,
        borderRadius: theme.layout.radius.md,
        boxShadow: theme.shadows.medium,
        border: `1px solid ${theme.colors.ui.border}`,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        opacity,
        filter: `blur(${blur}px)`,
        transform: `translateY(${yEntrace + floatY}px) scale(${animatedScale})`,
        overflow: 'hidden',
        position: 'absolute',
        display: 'flex',
        flexDirection: 'column',
        ...style,
      }}
    >
      {/* Title Bar */}
      <div
        style={{
          height: 32,
          borderBottom: `1px solid ${theme.colors.ui.border}`,
          display: 'flex',
          alignItems: 'center',
          padding: '0 12px',
          backgroundColor: 'rgba(255,255,255,0.4)',
        }}
      >
        <div style={{ display: 'flex', gap: 6 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#E0E0E0' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#E0E0E0' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#E0E0E0' }} />
        </div>
      </div>
      {/* Content Area */}
      <div style={{ flex: 1, padding: 16 }}>
        {children}
      </div>
    </div>
  );
};

export const CodeBlock: React.FC<{
  readonly lines: string[];
  readonly style?: React.CSSProperties;
}> = ({ lines, style }) => {
  return (
    <div
      style={{
        backgroundColor: theme.colors.ui.codeBg,
        borderRadius: theme.layout.radius.sm,
        padding: 16,
        fontFamily: theme.typography.fonts.mono,
        fontSize: theme.typography.sizes.xs,
        color: theme.colors.ui.codeText,
        lineHeight: 1.6,
        ...style,
      }}
    >
      {lines.map((line, i) => (
        <div key={i} style={{ whiteSpace: 'pre-wrap', color: line.startsWith('//') ? theme.colors.ui.codeComment : undefined }}>
          {line || '\n'}
        </div>
      ))}
    </div>
  );
};

export const Cursor: React.FC<{ readonly style?: React.CSSProperties }> = ({ style }) => {
    return (
        <div style={{
            width: 24,
            height: 24,
            position: 'absolute',
            zIndex: 100,
            ...style
        }}>
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.5 2.5V20.5L11.5 14.5H19.5L5.5 2.5Z" fill="#111111" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
        </div>
    )
}
