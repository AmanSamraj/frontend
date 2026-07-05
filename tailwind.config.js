/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172033",
        brand: "#2563eb",
        mint: "#0f9f8f",
        paper: "#f7f8fb"
      },
      boxShadow: {
        soft: "0 10px 35px rgba(21, 32, 58, 0.08)"
      }
    }
  },
  plugins: []
};
