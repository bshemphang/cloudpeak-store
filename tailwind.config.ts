import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Cinematic Field Journal palette. Teal is the only brand accent.
        // Amber is a functional signal only: warnings, dates, last-checked stamps.
        cloudPaper: '#FBFBF9',
        mistSurface: '#F2EFE9',
        mist: '#E8EEEA',
        warmStone: '#E8E1D5',
        stoneBorder: '#DDD7CC',
        pineInk: '#15221E',
        pineMuted: '#42524C',
        deepForest: '#0B211B',
        umngotTeal: '#0F6B5C',
        umngotTealDark: '#0A4E43',
        umngotTint: '#E6F2EF',
        sohraAmber: '#8F530B',
        sohraTint: '#FDF5E6',
        cautionClay: '#9B2C2C',
        cautionTint: '#FDECEC',

        // Safe light aliases so untouched routes (/privacy-policy, /terms-and-conditions, /shop) stay readable
        storeWhite: '#FBFBF9',
        cardGray: '#F2EFE9',
        borderGray: '#DDD7CC',
        midnightNavy: '#15221E',
        midnightNavyLight: '#243731',
        midnightNavyDark: '#0E1714',
        summitGold: '#0F6B5C',
        summitGoldLight: '#178775',
        summitGoldDark: '#0A4E43',
      },
      fontFamily: {
        display: ['var(--font-newsreader)', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['var(--font-plex-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      transitionTimingFunction: {
        expoOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      maxWidth: {
        measure: '65ch',
        wide: '1320px',
      },
    },
  },
  plugins: [],
};

export default config;
