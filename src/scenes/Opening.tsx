import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { bgGradientShift } from '../lib/animations';
import { Headline, Subheadline } from '../components/Typography';
import { AnimatedText } from '../components/AnimatedText';
import { CodeText } from '../components/Typography';
import { theme } from '../lib/theme';

export const Opening: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: bgGradientShift(frame, 300), justifyContent: 'center', alignItems: 'center' }}>
      {/* Subtle background code fragments */}
      <div style={{ position: 'absolute', opacity: 0.05, top: '20%', left: '10%' }}>
        <CodeText style={{ fontSize: 16 }}>import {`{ AI }`} from '@claude/core';</CodeText>
      </div>
      <div style={{ position: 'absolute', opacity: 0.03, bottom: '25%', right: '15%' }}>
        <CodeText style={{ fontSize: 18 }}>await analyzeWorkspace();</CodeText>
      </div>
      <div style={{ position: 'absolute', opacity: 0.04, top: '60%', left: '70%' }}>
        <CodeText style={{ fontSize: 14 }}>const logic = extract() =&gt; process();</CodeText>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
        <AnimatedText
          text="What is Claude Code?"
          delay={10}
          staggerDelay={4}
          Component={(props) => <Headline style={{ color: theme.colors.text.graphite, ...props.style }}>{props.children}</Headline>}
        />
        <AnimatedText
          text="An AI-native way to work with code."
          delay={40}
          staggerDelay={2}
          maskDirection="down"
          Component={(props) => <Subheadline style={{ color: theme.colors.text.light, ...props.style }}>{props.children}</Subheadline>}
        />
      </div>
    </AbsoluteFill>
  );
};
