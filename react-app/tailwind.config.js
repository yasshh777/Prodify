/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary:{
          500: '#a855f7',      // base purple - purple-500
          300: '#d8b4fe',  // light purple  - purple-300 
          600:'#9333ea ',     // puple-600
          700: '#7e22ce',         // dark purple - purple-700
          800:"#5B21B6",
          text: '#7e22ce',         // same as dark
          bgFrom: '#e9d5ff',         // 200
          bgTo: '#c084fc',       // 400
        },
          white: '#ffffff',
      },

      fontFamily: {
        brand: ['Inter', 'sans-serif'], // ✅ This must match the class name `font-inter`
      },

      keyframes: {
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        repeatPulse: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.2)' },
        },
        brainPulse: {
          '0%, 100%': { transform: 'scale(1)', opacity: 1 },
          '50%': { transform: 'scale(1.1)', opacity: 0.8 },
        },
      },
      animation: {
        spinSlow: 'spinSlow 4s linear infinite',
        repeatPulse: 'repeatPulse 1.5s ease-in-out infinite',
        brainPulse: 'brainPulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

