const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/components/**/*.{ts,tsx}', './src/app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
      },
      // Defined for light and dark mode in src/styles/globals.css.
      // "visual" and "audio" are the two signals TRICON-AV compares.
      colors: {
        bg: token("bg"),
        surface: token("surface"),
        line: token("line"),
        fg: token("fg"),
        muted: token("muted"),
        visual: token("visual"),
        audio: token("audio"),
        action: token("action"),
        danger: token("danger"),
      },
    },
  },
  darkMode: "class",
};
