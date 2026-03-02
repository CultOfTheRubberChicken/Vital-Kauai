/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        basalt: "#121617",
        forest: "#0b1f17",
        ocean: "#1d2e33",
        mist: "#cfd8d6",
        sand: "#e7dccb",
        ember: "#6e3c2b",
        gold: "#c8b27a"
      },
      fontFamily: {
        serif: ["'Playfair Display'", "ui-serif", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(200,178,122,0.15), 0 18px 60px rgba(0,0,0,0.35)",
        soft: "0 12px 40px rgba(0,0,0,0.25)"
      }
    },
  },
  plugins: [],
};
