/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        base: {
          950: '#05050c',
          900: '#0a0a16',
          850: '#0d0d1e',
          800: '#12122a',
          700: '#1a1a35',
          600: '#252547',
        },
        neon: {
          purple: '#a855f7',
          violet: '#8b5cf6',
          blue: '#3b82f6',
          cyan: '#22d3ee',
          pink: '#ec4899',
        },
      },
      backgroundImage: {
        'grid-glow': 'radial-gradient(circle at 50% 0%, rgba(139,92,246,0.18), transparent 60%)',
        'aurora': 'linear-gradient(120deg, #7c3aed 0%, #2563eb 45%, #06b6d4 100%)',
      },
      boxShadow: {
        'neon-purple': '0 0 20px rgba(168,85,247,0.45), 0 0 60px rgba(168,85,247,0.15)',
        'neon-blue': '0 0 20px rgba(59,130,246,0.45), 0 0 60px rgba(59,130,246,0.15)',
        'neon-cyan': '0 0 20px rgba(34,211,238,0.45), 0 0 60px rgba(34,211,238,0.15)',
        'glass': '0 8px 32px rgba(0,0,0,0.37)',
        'glass-light': '0 8px 32px rgba(15,23,42,0.08)',
        'glow-lift': '0 20px 40px -12px rgba(139,92,246,0.35)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        floatSlow: {
          '0%,100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-25px) rotate(4deg)' },
        },
        pulseGlow: {
          '0%,100%': { opacity: 0.6 },
          '50%': { opacity: 1 },
        },
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-500px 0' },
          '100%': { backgroundPosition: '500px 0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        floatSlow: 'floatSlow 9s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        gradientShift: 'gradientShift 8s ease infinite',
        shimmer: 'shimmer 1.6s linear infinite',
      },
    },
  },
  plugins: [],
}
