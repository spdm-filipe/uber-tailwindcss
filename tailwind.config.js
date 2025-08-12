/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
    backgroundImage:{
        'uber':"url('./imagens/bguber.png')",
        'city':"url('./imagens/bg-city.png')"
    }
    }
  },
  plugins: []
}