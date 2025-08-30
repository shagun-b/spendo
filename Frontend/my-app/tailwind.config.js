/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      minHeight: {
        '128': '32rem',
        '110': '27.5rem',
        '98': '24rem' // example custom height
      },
      height: {
        '145': '36rem',
        '110': '27rem',
        // example custom height
      },
      width: {
        '110': '27.5rem',
        '230': '57rem',
        '130': '32.5rem',
        '120': '30rem',
        '170': '42rem',
        
      },
      fontFamily: {
        fraunces: ['Fraunces', 'serif'],
      },
      
    }
  },
  plugins: [],
}

