/** @type {import('tailwindcss').Config} */

// MindSpace palette: warm paper + ink, sage green, clay accent.
// The app was first built dark, so the slate/gray scales are deliberately
// *reversed* here (slate-900 = paper, slate-300 = dark ink text). That turns
// every existing dark surface into a calm light one without touching each class.
const stone = {
  50: '#fbf8f3', 100: '#f4efe6', 200: '#e8e0d2', 300: '#d5cab7', 400: '#b2a690',
  500: '#8a7f6b', 600: '#6a6252', 700: '#4d473c', 800: '#35312a', 900: '#23201b', 950: '#16140f',
};
const reversed = {
  50: stone[950], 100: stone[900], 200: stone[800], 300: stone[700], 400: stone[600],
  500: stone[500], 600: stone[300], 700: stone[200], 800: stone[100], 900: stone[50], 950: stone[50],
};
const sage = {
  50: '#f1f5ef', 100: '#e0e9dc', 200: '#c4d4bd', 300: '#9fb895', 400: '#799a6f',
  500: '#5d7d55', 600: '#4b6745', 700: '#3d5439', 800: '#32442f', 900: '#293827',
};
// Accent scales are tuned for text on a light background: 300/400 (used as
// "light text on dark" before) now map to darker, readable shades.
const onLight = (s) => ({
  50: s[50], 100: s[100], 200: s[200], 300: s[700], 400: s[600],
  500: s[500], 600: s[600], 700: s[700], 800: s[800], 900: s[900],
});
const clay = {
  50: '#fbf1ec', 100: '#f5ddd2', 200: '#ebbca8', 300: '#df9a7f', 400: '#d07d5f',
  500: '#bf6446', 600: '#a45238', 700: '#86432f', 800: '#6b3727', 900: '#562d21',
};
const red = {
  50: '#fdf2f1', 100: '#fae0dd', 200: '#f3bdb6', 300: '#b3392b', 400: '#a6372a',
  500: '#c0473a', 600: '#a6372a', 700: '#8c2e23', 800: '#73271e', 900: '#5e2019',
};
const green = onLight(sage);
const amber = {
  50: '#fdf7ea', 100: '#f9ebc8', 200: '#f2d58f', 300: '#8a5a12', 400: '#9a6614',
  500: '#c48a22', 600: '#9a6614', 700: '#7a500f', 800: '#5f3f0d', 900: '#4c330b',
};

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: stone[900],
        paper: stone[50],
        stone,
        sage,
        clay,
        slate: reversed,
        gray: reversed,
        cyan: onLight(sage),
        teal: onLight(sage),
        blue: onLight(sage),
        indigo: onLight(clay),
        purple: onLight(clay),
        violet: onLight(clay),
        pink: onLight(clay),
        red,
        green,
        emerald: green,
        yellow: amber,
        orange: onLight(clay),
      },
      fontFamily: {
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(35,32,27,.06), 0 8px 24px -12px rgba(35,32,27,.18)',
      },
    },
  },
  plugins: [],
};
