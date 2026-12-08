import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        maroon: {
          50: "#FBF1F2",
          100: "#F4DADD",
          500: "#8B1A2B",
          600: "#6B0F1A",
          700: "#560B15",
          800: "#420810",
          900: "#2E050B",
        },
        gold: {
          100: "#F7EDCB",
          200: "#EEDB9B",
          300: "#E3C66A",
          400: "#D4AF37",
          500: "#C9A227",
          600: "#A8841A",
        },
        cream: "#FBF6EC",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #E3C66A 0%, #C9A227 50%, #A8841A 100%)",
        "royal-gradient": "linear-gradient(135deg, #6B0F1A 0%, #420810 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
