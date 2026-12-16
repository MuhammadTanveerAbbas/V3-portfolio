/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        fg: "var(--fg)",
        muted: "var(--muted)",
        body: "var(--body-text)",
        label: "var(--label)",
        line: "var(--line)",
        surface: "var(--surface)",
        "surface-hover": "var(--surface-hover)",
        card: "var(--card)",
        primary: "var(--primary)",
        "primary-fg": "var(--primary-fg)",
        hover: "var(--hover-bg)",
        dotted: "var(--dotted)",
        page: "var(--page)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
      },
      borderRadius: {
        card: "16px",
        control: "8px",
      },
    },
  },
  plugins: [],
};
