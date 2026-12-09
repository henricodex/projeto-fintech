/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        fin: {
          marinho: "#0A1240",
          petroleo: "#2A5568",
          fundo: "#E1E1E1",
          entrada: "#1F5C2E",
          saida: "#7A1A1A",
        },
      },
      fontFamily: {
        sans: ["Inter", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
