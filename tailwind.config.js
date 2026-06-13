/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        horizon: {
          violet: "#6366F1",
          light: "#818CF8",
          dark: "#1E1B4B",
        },
        cyan: {
          electric: "#22D3EE",
          deep: "#06B6D4",
        },
        background: {
          base: "#0A0A0A",
          card: "#111111",
          elevated: "#18181B",
        },
        surface: {
          border: "#27272A",
          soft: "#E4E4E7",
          medium: "#A1A1AA",
          dark: "#52525B",
        },
        success: "#10B981",
        warning: "#F59E0B",
        error: "#EF4444",
      },
    },
  },
  plugins: [],
};