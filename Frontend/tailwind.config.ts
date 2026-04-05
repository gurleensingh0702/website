import type { Config } from "tailwindcss"

export default {

  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {

      spacing: {
        section: "6rem",
        "section-lg": "8rem",
      },

      maxWidth: {
        container: "1200px",
      },

      colors: {

        primary: "#f97316",
        navy: "#1e3a8a",
        surface: "#f8fafc"

      }

    },
  },

  plugins: [],

} satisfies Config