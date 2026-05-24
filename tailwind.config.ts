import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.{ts,tsx}'], theme: { extend: { colors: { navy: '#0b1f3a', brand: '#0f766e', skybrand: '#2563eb' } } }, plugins: [] };
export default config;
