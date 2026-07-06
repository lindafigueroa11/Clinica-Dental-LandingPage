/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        dental: {
          50: "#effbff",
          100: "#d9f3fb",
          200: "#ace7f6",
          300: "#72d3ed",
          400: "#36b9dc",
          500: "#159ec5",
          600: "#0d7ea0",
          700: "#106680",
          800: "#14566a",
          900: "#14485a"
        },
        mint: {
          50: "#effdf7",
          100: "#d9f9ec",
          200: "#b6f1da",
          300: "#84e4c0",
          400: "#4fcfa1",
          500: "#29b686"
        }
      },
      boxShadow: {
        soft: "0 18px 45px rgba(20, 72, 90, 0.10)",
        card: "0 12px 30px rgba(15, 103, 130, 0.08)"
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ]
      }
    }
  },
  plugins: []
};
