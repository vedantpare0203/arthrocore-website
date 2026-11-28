import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3949AB',
        primaryLight: '#5C6BC0',
        primarySoft: '#E8EAF6',
        teal: '#00897B',
        tealSoft: '#E0F2F1',
        accent: '#FF8A65',
        background: '#F8F9FF',
        ink: '#1A1B2E',
        muted: '#6B6F87',
        success: '#43A047',
      },
      fontFamily: {
        sans: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
