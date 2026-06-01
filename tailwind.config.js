/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#070A0F",
        surface: "#0D1219",
        card: "#10171F",
        border: "#1C2730",
        neon: "#39FF8B",
        neon2: "#00E0FF",
        muted: "#8A98A5",
      },
      fontFamily: {
        display: ["var(--font-display)", "monospace"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      animation: {
        "grid-pulse": "gridPulse 8s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        gridPulse: {
          "0%, 100%": { opacity: "0.25" },
          "50%": { opacity: "0.45" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(57,255,139,0.15)" },
          "50%": { boxShadow: "0 0 40px rgba(57,255,139,0.35)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
