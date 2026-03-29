import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { Subheadline, Label } from '../components/Typography';
import { FloatingPanel, CodeBlock } from '../components/UIComponents';
import { theme } from '../lib/theme';

export const RealWorkflow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Sequential Entrance
  const step1 = spring({ frame: frame - 10, fps, config: { damping: 100, stiffness: 100 }, durationInFrames: 30 });
  const step2 = spring({ frame: frame - 60, fps, config: { damping: 100, stiffness: 100 }, durationInFrames: 30 });
  const step3 = spring({ frame: frame - 110, fps, config: { damping: 100, stiffness: 100 }, durationInFrames: 30 });
  const step4 = spring({ frame: frame - 160, fps, config: { damping: 100, stiffness: 100 }, durationInFrames: 30 });

  return (
    <AbsoluteFill style={{ background: theme.colors.background.secondary, padding: 60, display: 'flex', flexDirection: 'column', gap: 40, justifyContent: 'center' }}>

      {/* 4 Steps: Read, Reason, Edit, Iterate */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 30, flex: 1 }}>

        {/* Step 1: Read */}
        <div style={{ opacity: interpolate(step1, [0, 1], [0, 1]), transform: `translateY(${interpolate(step1, [0, 1], [40, 0])}px)` }}>
            <Label style={{ color: theme.colors.text.graphite, marginBottom: 16, display: 'block', fontSize: 16 }}>Read.</Label>
            <FloatingPanel width="100%" height={250} delay={0} speed={100} amplitude={2} style={{ position: 'relative' }}>
                <CodeBlock lines={['// Analyzing repository...', 'scan(\'./src\');', 'buildDependencyGraph();']} />
                {/* Simulated progress bar */}
                <div style={{ height: 4, width: '80%', background: theme.colors.accent.blue, marginTop: 24, borderRadius: 2 }} />
            </FloatingPanel>
        </div>

        {/* Step 2: Reason */}
        <div style={{ opacity: interpolate(step2, [0, 1], [0, 1]), transform: `translateY(${interpolate(step2, [0, 1], [40, 0])}px)` }}>
            <Label style={{ color: theme.colors.text.graphite, marginBottom: 16, display: 'block', fontSize: 16 }}>Reason.</Label>
            <FloatingPanel width="100%" height={250} delay={0} speed={120} amplitude={3} style={{ position: 'relative' }}>
                <div style={{ padding: 16, color: theme.colors.text.charcoal, fontSize: 14 }}>
                   Found a potential memory leak in `useEffect` cleanup. Suggesting dependency array update.
                </div>
            </FloatingPanel>
        </div>

        {/* Step 3: Edit */}
        <div style={{ opacity: interpolate(step3, [0, 1], [0, 1]), transform: `translateY(${interpolate(step3, [0, 1], [40, 0])}px)` }}>
            <Label style={{ color: theme.colors.text.graphite, marginBottom: 16, display: 'block', fontSize: 16 }}>Edit.</Label>
            <FloatingPanel width="100%" height={250} delay={0} speed={110} amplitude={2} style={{ position: 'relative' }}>
                <CodeBlock lines={['+ return () => cleanup();', '- // missing cleanup']} style={{ background: `${theme.colors.accent.sage}22` }} />
            </FloatingPanel>
        </div>

        {/* Step 4: Iterate */}
        <div style={{ opacity: interpolate(step4, [0, 1], [0, 1]), transform: `translateY(${interpolate(step4, [0, 1], [40, 0])}px)` }}>
            <Label style={{ color: theme.colors.text.graphite, marginBottom: 16, display: 'block', fontSize: 16 }}>Iterate.</Label>
            <FloatingPanel width="100%" height={250} delay={0} speed={130} amplitude={4} style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ background: theme.colors.accent.lavender, color: '#fff', padding: '12px 24px', borderRadius: 24, fontWeight: 'bold' }}>
                   Run Tests
                </div>
            </FloatingPanel>
        </div>

      </div>

      {/* Center text pulling it together */}
      <div style={{ textAlign: 'center', marginTop: 40, opacity: interpolate(frame, [180, 210], [0, 1], { extrapolateRight: 'clamp' }) }}>
        <Subheadline style={{ color: theme.colors.text.graphite }}>From idea to implementation — faster.</Subheadline>
      </div>

    </AbsoluteFill>
  );
};