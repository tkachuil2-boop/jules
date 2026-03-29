import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { Subheadline } from '../components/Typography';
import { AnimatedText } from '../components/AnimatedText';
import { FloatingPanel, CodeBlock, Cursor } from '../components/UIComponents';
import { theme } from '../lib/theme';

export const TheProblem: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: theme.colors.background.secondary, overflow: 'hidden' }}>
      {/* Background elements */}
      <AbsoluteFill style={{ opacity: 0.5, filter: 'blur(2px)' }}>
        <FloatingPanel delay={5} offset={0} style={{ left: 100, top: 100 }} width={400} height={250}>
           <div style={{ height: 20, width: '60%', background: theme.colors.ui.border, marginBottom: 12, borderRadius: 4 }} />
           <div style={{ height: 12, width: '80%', background: theme.colors.ui.border, marginBottom: 8, borderRadius: 4 }} />
           <div style={{ height: 12, width: '70%', background: theme.colors.ui.border, marginBottom: 8, borderRadius: 4 }} />
        </FloatingPanel>

        <FloatingPanel delay={15} offset={50} speed={120} style={{ right: 50, top: 200 }} width={350} height={300}>
            <CodeBlock lines={['function fixBug() {', '  // where is the context?', '  return null;', '}']} />
        </FloatingPanel>

        <FloatingPanel delay={25} offset={100} speed={80} style={{ left: 300, bottom: 50 }} width={450} height={200}>
           <div style={{ color: theme.colors.text.light, fontSize: 14 }}>Terminal</div>
           <div style={{ color: theme.colors.text.charcoal, fontSize: 12, fontFamily: theme.typography.fonts.mono, marginTop: 8 }}>
             &gt; npm run test <br/>
             <span style={{color: '#D4A5A5'}}>Error: module not found</span>
           </div>
        </FloatingPanel>
      </AbsoluteFill>

      {/* Foreground typography */}
      <div style={{ position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 10, textAlign: 'center' }}>
          <AnimatedText
            text="Coding is not just writing lines."
            delay={30}
            staggerDelay={3}
            Component={(props) => <Subheadline style={{ color: theme.colors.text.graphite, ...props.style }}>{props.children}</Subheadline>}
          />
          <div style={{ height: 24 }} />
          <AnimatedText
            text="It’s reading, searching, fixing, testing, deciding."
            delay={70}
            staggerDelay={2}
            maskDirection="down"
            Component={(props) => <Subheadline style={{ color: theme.colors.text.charcoal, fontSize: 20, ...props.style }}>{props.children}</Subheadline>}
          />
      </div>

      {/* Animated Cursor moving erratically to show context switching */}
      <Cursor style={{
          left: interpolate(frame, [0, 60, 120, 180], [400, 800, 300, 900], {extrapolateRight: 'clamp'}),
          top: interpolate(frame, [0, 60, 120, 180], [300, 200, 600, 500], {extrapolateRight: 'clamp'}),
          opacity: interpolate(frame, [0, 30], [0, 1])
      }}/>

    </AbsoluteFill>
  );
};