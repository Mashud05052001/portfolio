const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      // Defined for light and dark mode in src/styles/globals.css.
      // "visual" and "audio" are the two signals TRICON-AV compares.
      colors: {
        bg: token("bg"),
        surface: token("surface"),
        sunk: token("sunk"),
        line: token("line"),
        faint: token("faint"),
        fg: token("fg"),
        body: token("body"),
        muted: token("muted"),
        accent: token("accent"),
        visual: token("visual"),
        audio: token("audio"),
        action: token("action"),
        danger: token("danger"),
      },
    },
  },
  darkMode: "class",
};
