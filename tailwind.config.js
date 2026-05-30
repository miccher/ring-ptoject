/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        be: {
          navy:       '#0D1B2A',
          'navy-dark':'#060E1A',
          'navy-mid': '#142235',
          'navy-light':'#1E3048',
          cream:      '#F5F0E8',
          'cream-dark':'#EDE8DF',
          'cream-mid':'#D9D3C8',
          gold:       '#C4A265',
          'gold-light':'#D4B577',
          'gold-dark':'#A8895A',
          'gold-subtle':'rgba(196,162,101,0.15)',
          muted:      '#8A8A8A',
          'muted-dark':'#5A5A6A',
          'muted-light':'#B0B0BA',
          charcoal:   '#2A2A3A',
          'text-dim': 'rgba(245,240,232,0.6)',
          'text-faint':'rgba(245,240,232,0.35)',
        },
        category: {
          restaurant: '#F4845F',
          bar:        '#9B5DE5',
          wellness:   '#2CC990',
          outdoor:    '#3B97D3',
          architecture:'#C4A265',
          art:        '#E34C67',
          events:     '#FF6B35',
          shops:      '#8D5B4C',
          hidden:     '#4D96FF',
          work:       '#6C757D',
          family:     '#7ED957',
          date:       '#E63946',
          morning:    '#FFB703',
          weekend:    '#219EBC',
        }
      },
      fontFamily: {
        serif:  ['"Cormorant Garamond"', 'Georgia', 'Cambria', 'serif'],
        sans:   ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up':     'fadeUp 0.6s ease forwards',
        'fade-in':     'fadeIn 0.5s ease forwards',
        'slide-right': 'slideRight 0.5s ease forwards',
        'pulse-soft':  'pulseSoft 3s ease-in-out infinite',
        'float':       'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideRight: {
          '0%':   { opacity: 0, transform: 'translateX(-20px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
        pulseSoft: {
          '0%,100%': { opacity: 1 },
          '50%':     { opacity: 0.6 },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-8px)' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-gold':   'linear-gradient(135deg, #C4A265 0%, #D4B577 50%, #A8895A 100%)',
        'gradient-navy':   'linear-gradient(180deg, #060E1A 0%, #0D1B2A 50%, #142235 100%)',
      },
      boxShadow: {
        'gold':     '0 0 30px rgba(196,162,101,0.25)',
        'gold-sm':  '0 0 12px rgba(196,162,101,0.15)',
        'card':     '0 8px 32px rgba(0,0,0,0.3)',
        'card-lg':  '0 16px 48px rgba(0,0,0,0.4)',
        'inner-gold':'inset 0 0 20px rgba(196,162,101,0.1)',
      },
      letterSpacing: {
        'ultra': '0.25em',
        'wide-xl':'0.18em',
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      }
    },
  },
  plugins: [],
}
