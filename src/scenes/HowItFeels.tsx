import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { Label, CodeText } from '../components/Typography';
import { FloatingPanel, CodeBlock } from '../components/UIComponents';
import { typeWriter } from '../lib/animations';
import { theme } from '../lib/theme';

export const HowItFeels: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animation to simulate scanning files and highlighting functions
  const scanPosition = spring({ frame: frame - 40, fps, config: { damping: 50, stiffness: 60 }, durationInFrames: 60 });
  const highlightWidth = interpolate(scanPosition, [0, 1], [0, 400], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const highlightOpacity = interpolate(frame, [0, 40, 60], [0, 0, 1]);

  return (
    <AbsoluteFill style={{ background: theme.colors.background.primary, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>

      {/* Top Labels indicating feature highlights */}
      <div style={{ position: 'absolute', top: 100, display: 'flex', gap: 40, opacity: interpolate(frame, [0, 30], [0, 1]) }}>
        <Label style={{ color: theme.colors.accent.blue }}>Understands Context</Label>
        <Label style={{ color: theme.colors.accent.sage }}>Works Across Files</Label>
        <Label style={{ color: theme.colors.accent.lavender }}>More Than Autocomplete</Label>
      </div>

      {/* Main Diff / Edit View Simulation */}
      <FloatingPanel delay={10} offset={200} speed={150} amplitude={6} width={800} height={400} style={{ position: 'relative' }}>
          <div style={{ display: 'flex', gap: 20, height: '100%' }}>
              <div style={{ flex: 1, borderRight: `1px solid ${theme.colors.ui.border}` }}>
                  <Label style={{ marginBottom: 12, display: 'block' }}>Before</Label>
                  <CodeBlock lines={['function calculate() {', '  return x + y;', '}']} />
              </div>

              <div style={{ flex: 1, position: 'relative' }}>
                  <Label style={{ marginBottom: 12, display: 'block', color: theme.colors.accent.sage }}>Suggested Edit</Label>
                  <CodeBlock lines={['function calculate(x, y) {', '  // added params', '  return x + y;', '}']} style={{ background: `${theme.colors.accent.sage}22` }} />

                  {/* Highlight sweep effect */}
                  <div style={{
                      position: 'absolute',
                      top: 40,
                      left: 0,
                      height: 120,
                      width: highlightWidth,
                      background: `linear-gradient(90deg, transparent, ${theme.colors.accent.glow}, transparent)`,
                      opacity: highlightOpacity,
                      pointerEvents: 'none'
                  }} />
              </div>
          </div>
      </FloatingPanel>

      {/* Typing simulation below */}
      <div style={{ position: 'absolute', bottom: 120, background: theme.colors.ui.codeBg, padding: '16px 24px', borderRadius: 8, boxShadow: theme.shadows.soft }}>
        <CodeText style={{ color: theme.colors.ui.codeKeyword }}>&gt; </CodeText>
        <CodeText>{typeWriter({ frame: Math.max(0, frame - 100), text: 'claude fix this function context', speed: 2 })}</CodeText>
      </div>

    </AbsoluteFill>
  );
};