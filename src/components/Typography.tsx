import React from 'react';
import { theme } from '../lib/theme';

export const Headline: React.FC<{ readonly children: React.ReactNode; readonly style?: React.CSSProperties }> = ({ children, style }) => (
  <h1
    style={{
      fontFamily: theme.typography.fonts.sans,
      fontSize: theme.typography.sizes.xl,
      fontWeight: theme.typography.weights.semibold,
      color: theme.colors.text.graphite,
      letterSpacing: theme.typography.tracking.tight,
      margin: 0,
      lineHeight: 1.1,
      ...style,
    }}
  >
    {children}
  </h1>
);

export const Subheadline: React.FC<{ readonly children: React.ReactNode; readonly style?: React.CSSProperties }> = ({ children, style }) => (
  <h2
    style={{
      fontFamily: theme.typography.fonts.sans,
      fontSize: theme.typography.sizes.lg,
      fontWeight: theme.typography.weights.medium,
      color: theme.colors.text.charcoal,
      letterSpacing: theme.typography.tracking.normal,
      margin: 0,
      lineHeight: 1.2,
      ...style,
    }}
  >
    {children}
  </h2>
);

export const Body: React.FC<{ readonly children: React.ReactNode; readonly style?: React.CSSProperties }> = ({ children, style }) => (
  <p
    style={{
      fontFamily: theme.typography.fonts.sans,
      fontSize: theme.typography.sizes.md,
      fontWeight: theme.typography.weights.regular,
      color: theme.colors.text.charcoal,
      margin: 0,
      lineHeight: 1.5,
      ...style,
    }}
  >
    {children}
  </p>
);

export const CodeText: React.FC<{ readonly children: React.ReactNode; readonly style?: React.CSSProperties }> = ({ children, style }) => (
  <span
    style={{
      fontFamily: theme.typography.fonts.mono,
      fontSize: theme.typography.sizes.sm,
      color: theme.colors.ui.codeText,
      ...style,
    }}
  >
    {children}
  </span>
);

export const Label: React.FC<{ readonly children: React.ReactNode; readonly style?: React.CSSProperties }> = ({ children, style }) => (
  <span
    style={{
      fontFamily: theme.typography.fonts.sans,
      fontSize: theme.typography.sizes.xs,
      fontWeight: theme.typography.weights.bold,
      textTransform: 'uppercase',
      letterSpacing: theme.typography.tracking.wide,
      color: theme.colors.text.light,
      ...style,
    }}
  >
    {children}
  </span>
);
