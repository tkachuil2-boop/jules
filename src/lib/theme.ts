/**
 * Premium, minimal design system.
 * Emphasizes neutral calm colors, large whitespace, thin lines, soft shadows.
 */
export const theme = {
  colors: {
    background: {
      primary: '#FAFAFA', // warm off-white
      secondary: '#F1F1F1', // light gray
      mist: '#EAEAEB',
      stone: '#E0E0E0',
    },
    accent: {
      blue: '#6C8DBB', // muted blue
      lavender: '#A19DC9', // pale lavender
      sage: '#A5B5A5', // soft sage
      sand: '#D6CDBA', // light sand
      glow: 'rgba(108, 141, 187, 0.1)',
    },
    text: {
      graphite: '#2D2D2D', // dark graphite
      charcoal: '#4A4A4A', // soft charcoal
      light: '#888888',
    },
    ui: {
      border: 'rgba(0,0,0,0.06)',
      panel: 'rgba(255,255,255,0.7)', // frosted glass capable
      codeBg: '#1E1E1E', // standard premium terminal
      codeKeyword: '#D4A5A5', // muted syntax highlighting
      codeText: '#D1D1D1',
      codeComment: '#6F6F6F',
    },
  },
  shadows: {
    soft: '0 4px 20px rgba(0,0,0,0.04)',
    medium: '0 8px 40px rgba(0,0,0,0.06)',
    deep: '0 16px 80px rgba(0,0,0,0.08)',
  },
  typography: {
    fonts: {
      sans: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      mono: '"SF Mono", "Fira Code", "Menlo", monospace',
    },
    weights: {
      light: 300,
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    sizes: {
      xs: 12,
      sm: 16,
      md: 24,
      lg: 48,
      xl: 80,
      xxl: 120,
    },
    tracking: {
      tight: '-0.02em',
      normal: '0em',
      wide: '0.02em',
    },
  },
  layout: {
    radius: {
      sm: 6,
      md: 12,
      lg: 24,
      xl: 32,
    },
    stroke: 1, // hairline
  },
};
