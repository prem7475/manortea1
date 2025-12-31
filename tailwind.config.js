/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // --- LUXURY DARK THEME PALETTE ---
        
        // BACKGROUNDS
        manorBg: '#1A1A1A',       // Rich Charcoal Black (Main Background)
        manorLight: '#242424',    // Secondary Dark (Cards/Sections)
        manorCard: '#242424',     // Card Background
        manorPlate: '#1A1A1A',    // Deep Dark for specific elements
        
        // TEXT
        manorText: '#F5F5F5',     // Off-White (Main readability)
        manorMuted: '#A3A3A3',    // Muted Silver/Grey
        manorDark: '#F5F5F5',     // Mapped old "Dark Text" to Light for dark mode compatibility
        
        // ACCENTS (The Gold Standard)
        manorGold: '#D4AF37',     // Classic Luxury Gold
        manorGoldLight: '#E5C558', // Brighter Gold (Hover)
        manorGoldDark: '#AA8C2C',  // Deep Gold (Borders/Active)
        
        // BORDERS
        manorBorder: '#333333',   // Subtle dark borders
        
        // --- COMPATIBILITY MAPPINGS ---
        // (These ensure your existing code turns Gold/Dark automatically)
        manorOrange: '#D4AF37',       // Old Orange -> Now Gold
        manorOrangeHover: '#AA8C2C',  // Old Hover -> Now Dark Gold
        manorAccent: '#D4AF37',       // Old Accent -> Now Gold
        manorGreen: '#D4AF37',        // Old Green -> Now Gold
        accentGreen: '#D4AF37',       // Old Green -> Now Gold
        
        // TAILWIND OVERRIDES
        emerald: { 600: '#D4AF37', 700: '#AA8C2C' }, 
        green: { 500: '#D4AF37', 600: '#D4AF37', 700: '#AA8C2C' },
      },
      fontFamily: {
        // LUXURY FONTS
        // Serif -> Montserrat (High-end Headings)
        serif: ['Montserrat', 'Playfair Display', 'serif'], 
        // Sans -> Lato (Clean Professional Body)
        sans: ['Lato', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #AA8C2C 100%)',
        'gold-gradient-hover': 'linear-gradient(135deg, #E5C558 0%, #C5A028 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'bounce-in': 'bounceIn 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '50%': { transform: 'scale(1.02)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [require('daisyui')],
};