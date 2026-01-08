/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'rgb(30 74 182)',
          light: 'rgb(147 197 253)',
          dark: 'rgb(20 52 140)',
        },
        secondary: 'rgb(99 102 241)',
        accent: 'rgb(59 130 246)',
      },
    },
  },
  plugins: [],
};