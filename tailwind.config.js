/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // ⬅️ WAJIB agar class "dark" dikenali
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
