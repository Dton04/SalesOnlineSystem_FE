/** @type {import('tailwindcss').Config} */
module.exports = {
   content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
   ],
   theme: {
      extend: {
         colors: {
            primary: {
               DEFAULT: 'hsl(250, 84%, 54%)',
               light: 'hsl(250, 84%, 64%)',
               dark: 'hsl(250, 84%, 44%)',
            },
            secondary: {
               DEFAULT: 'hsl(190, 84%, 54%)',
               light: 'hsl(190, 84%, 64%)',
               dark: 'hsl(190, 84%, 44%)',
            },
            accent: {
               pink: 'hsl(330, 84%, 54%)',
               orange: 'hsl(25, 95%, 53%)',
               green: 'hsl(142, 71%, 45%)',
            },
            background: {
               DEFAULT: 'hsl(230, 21%, 11%)',
               elevated: 'hsl(230, 21%, 15%)',
               card: 'hsl(230, 21%, 18%)',
               hover: 'hsl(230, 21%, 22%)',
            },
         },
         fontFamily: {
            sans: ['Inter', 'system-ui', 'sans-serif'],
         },
         boxShadow: {
            'glow': '0 0 20px rgba(99, 102, 241, 0.4)',
         },
         animation: {
            'fade-in': 'fadeIn 0.25s ease-out',
            'slide-up': 'slideUp 0.25s ease-out',
            'slide-down': 'slideDown 0.25s ease-out',
            'scale-in': 'scaleIn 0.25s ease-out',
         },
         keyframes: {
            fadeIn: {
               '0%': { opacity: '0' },
               '100%': { opacity: '1' },
            },
            slideUp: {
               '0%': { opacity: '0', transform: 'translateY(20px)' },
               '100%': { opacity: '1', transform: 'translateY(0)' },
            },
            slideDown: {
               '0%': { opacity: '0', transform: 'translateY(-20px)' },
               '100%': { opacity: '1', transform: 'translateY(0)' },
            },
            scaleIn: {
               '0%': { opacity: '0', transform: 'scale(0.9)' },
               '100%': { opacity: '1', transform: 'scale(1)' },
            },
         },
      },
   },
   plugins: [],
}
