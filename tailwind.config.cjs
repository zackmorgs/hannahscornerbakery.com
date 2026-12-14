/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#fdf6e9",
        crust: "#4a2f1b",
        apron: "#4f52c2",
      },
      fontFamily: {
        display: ["Berkshire-Swash-Regular", "cursive"],
      },
    },
  },
  plugins: [],
};
