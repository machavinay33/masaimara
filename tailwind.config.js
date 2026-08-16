/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        savanna: {
          50: '#fbf7ef',
          100: '#f5ecd8',
          200: '#e9d5ac',
          300: '#dcb877',
          400: '#d19f4e',
          500: '#c68a35',
          600: '#a96e2a',
          700: '#875426',
          800: '#6f4525',
          900: '#5e3a22',
          950: '#331d10',
        },
        mara: {
          green: '#2f7d4f',
          greendark: '#1f5738',
          blue: '#1c5aa8',
          bluedark: '#123c72',
          red: '#c8402c',
          reddark: '#9c2f20',
          gold: '#e0a638',
          golddark: '#b5811f',
          night: '#0e0d0b',
          charcoal: '#1a1713',
          cream: '#faf5ea',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Poppins"', 'sans-serif'],
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.045'/%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-up': 'fadeUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 1.2s ease forwards',
        'marquee': 'marquee 32s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(40px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
