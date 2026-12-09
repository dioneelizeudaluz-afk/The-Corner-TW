export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        corner: {
          black: '#0B0B0B',
          red: '#D52B20',
          darkred: '#8E1712',
          orange: '#FF7A00',
          yellow: '#FFC107',
          gray: '#F3F3F3',
          white: '#FFFFFF'
        }
      },
      fontFamily: {
        display: ['Bebas Neue', 'Impact', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        card: '0 8px 28px -12px rgba(0,0,0,0.35)',
        glow: '0 0 0 2px rgba(213,43,32,0.6)',
        orangeGlow: '0 0 0 2px rgba(255,122,0,0.6)'
      },
      keyframes: {
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' }
        },
        pop: {
          '0%': { transform: 'scale(0.7)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        }
      },
      animation: {
        floaty: 'floaty 5s ease-in-out infinite',
        pop: 'pop 0.25s ease-out'
      }
    }
  },
  plugins: []
}
