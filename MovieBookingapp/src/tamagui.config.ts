import { createTamagui, createTokens } from 'tamagui';

const tokens = createTokens({
  space: {
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    8: 32,
    10: 40,
  },
  size: {
    1: 20,
    2: 28,
    3: 36,
    4: 44,
    5: 52,
  },
  radius: {
    2: 6,
    3: 10,
    4: 14,
    6: 20,
    10: 999,
  },
  color: {
    white: '#FFFFFF',
    black: '#000000',
  },
  zIndex: {
    1: 100,
    2: 200,
    3: 300,
    4: 400,
    5: 500,
  },
});

export const tamaguiConfig = createTamagui({
  tokens,
  themes: {
    dark: {
      bg: '#0F172A',
      color: '#FFFFFF',
    },
    light: {
      bg: '#FFFFFF',
      color: '#0F172A',
    },
  },
  media: {
    sm: { maxWidth: 767 },
    md: { minWidth: 768 },
  },
});

export default tamaguiConfig;