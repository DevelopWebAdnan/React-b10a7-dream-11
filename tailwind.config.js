/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        'banner-shadow': "url('/src/assets/bg-shadow.png')"
      },
      colors: {
        btn_bpl_dream_11: 'rgba(231, 254, 41, 1)'
      }
    },
  },
  plugins: [],
}

