import tailwindcss from '@tailwindcss/vite'
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Scans all relevant files in the 'src' folder
  ],
  theme: {
    extend: {},
  },
  plugins: [tailwindcss(),],
}