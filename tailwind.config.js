/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        dm: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        green: { DEFAULT: '#00c896', dark: '#00a37a' },
      },
      borderRadius: {
        pill: '100px',
        card: '20px',
      },
    },
  },
  plugins: [],
}
