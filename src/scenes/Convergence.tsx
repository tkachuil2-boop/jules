import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { Subheadline } from '../components/Typography';
import { AnimatedText } from '../components/AnimatedText';
import { FloatingPanel, CodeBlock } from '../components/UIComponents';
import { theme } from '../lib/theme';

export const Convergence: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Elements coming together to the center
  const convergeScale = spring({ frame: frame - 20, fps, config: { damping: 120, stiffness: 80 }, durationInFrames: 60 });
  const scale = interpolate(convergeScale, [0, 1], [1.5, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const blur = interpolate(convergeScale, [0, 1], [15, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

  return (
    <AbsoluteFill style={{ background: theme.colors.background.primary }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity, filter: `blur(${blur}px)`, transform: `scale(${scale})`, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>

        {/* Central Clean UI representing Claude Code */}
        <FloatingPanel delay={0} offset={0} speed={200} amplitude={5} width={900} height={600} style={{ boxShadow: theme.shadows.deep, border: `1px solid ${theme.colors.accent.lavender}33` }}>
            <div style={{ display: 'flex', height: '100%' }}>
                {/* File Tree Left */}
                <div style={{ width: 220, borderRight: `1px solid ${theme.colors.ui.border}`, padding: 16 }}>
                   <div style={{ height: 12, width: '40%', background: theme.colors.ui.border, marginBottom: 12, borderRadius: 2 }} />
                   <div style={{ height: 8, width: '70%', background: theme.colors.accent.glow, marginBottom: 8, borderRadius: 2 }} />
                   <div style={{ height: 8, width: '60%', background: theme.colors.ui.border, marginBottom: 8, borderRadius: 2 }} />
                   <div style={{ height: 8, width: '80%', background: theme.colors.ui.border, marginBottom: 8, borderRadius: 2 }} />
                </div>

                {/* Editor/Assistant Right */}
                <div style={{ flex: 1, padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div style={{ flex: 1 }}>
                        <CodeBlock lines={['function optimizeProcess(data) {', '  // The assistant is analyzing this', '  const chunks = splitData(data);', '  return processParallel(chunks);', '}']} />
                    </div>
                    {/* Assistant Chat Panel */}
                    <div style={{ height: 150, background: theme.colors.background.mist, borderRadius: 8, padding: 16 }}>
                        <div style={{ color: theme.colors.accent.blue, fontSize: 14, fontWeight: 'bold', marginBottom: 8 }}>Claude</div>
                        <div style={{ height: 8, width: '90%', background: theme.colors.ui.border, marginBottom: 8, borderRadius: 2 }} />
                        <div style={{ height: 8, width: '75%', background: theme.colors.ui.border, marginBottom: 8, borderRadius: 2 }} />
                    </div>
                </div>
            </div>
        </FloatingPanel>

      </div>

      <div style={{ position: 'absolute', bottom: '15%', left: 0, right: 0, textAlign: 'center' }}>
          <AnimatedText
            text="Claude Code brings reasoning into the workflow."
            delay={50}
            staggerDelay={2}
            Component={(props) => <Subheadline style={{ color: theme.colors.text.graphite, fontSize: 32, ...props.style }}>{props.children}</Subheadline>}
          />
      </div>

    </AbsoluteFill>
  );
};