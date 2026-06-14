/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0f172a',    // Deep slate
          gray: '#334155',    // Steel gray
          light: '#f8fafc',   // Soft background gray
          primary: '#0284c7', // Professional construction blue
          accent: '#d97706',  // Safety orange/amber
          success: '#10b981', // Safe green
          danger: '#ef4444',  // Danger red
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
