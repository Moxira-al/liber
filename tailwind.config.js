/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      container: {
        center: true,
        padding: "20px",
        screens: {
          lg: "1300px",
        }
      },
      colors: {
        primary: "#3F51B5",
        dark: "#242424",
        black: "#10182C",
        gray: "#AAA",
        whiteblue: "#EEF4FF",
        darkpurple: "#11142D"
      },
      fontFamily: {
        OpenSans: "Open Sans, sans-serif",
      },
      fontWeight: {
        regular: 400,
      },
    },
  },
  plugins: [],
}