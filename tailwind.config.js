/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        hilton: {
          blue: '#003580',
          gold: '#C5A028',
          light: '#e8f0fe',
          dark: '#001a42',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'typing': 'typing 1s infinite',
        'shimmer': 'shimmer 1.5s infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { transform: 'translateY(16px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        typing: { '0%,100%': { opacity: '0.3' }, '50%': { opacity: '1' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      backgroundImage: {
        'tashkent': "linear-gradient(120deg, rgba(255,255,255,0.23), rgba(200,240,255,0.24)), url('./public/images/Toshkent.avif')",
        'samarkand': "url('./public/images/Samarqand.jpg')",
        'bukhara': "linear-gradient(120deg, rgba(255,255,255,0.34), rgba(240,230,200,0.28)), url('./public/images/Buhoro2.jpg')",
      },
    },
  },
  plugins: [],
};
