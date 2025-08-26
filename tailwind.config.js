/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode:'class',
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      screens:
      {
        sm : {'min' : '340px' , 'max' : '1200px'},
        md : '800px'
        
      }
    },
  },
  plugins: [],
}

