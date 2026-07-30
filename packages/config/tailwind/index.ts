import type { Config } from 'tailwindcss';

export const baseTailwindConfig: Partial<Config> = {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}']
};
