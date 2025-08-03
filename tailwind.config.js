/** @type {import('tailwindcss').Config} */

const defaultTheme = require("tailwindcss/defaultTheme");

// Custom color with css variable color in __theme_color.scss
function customColors(cssVar) {
  return ({ opacityVariable, opacityValue }) => {
    if (opacityValue !== undefined) {
      return `rgba(var(${cssVar}), ${opacityValue})`;
    }
    if (opacityVariable !== undefined) {
      return `rgba(var(${cssVar}), var(${opacityVariable}, 1))`;
    }
    return `rgb(var(${cssVar}))`;
  };
}

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  darkMode: "class",
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        "2xl": "128px",
      },
    },
    fontFamily: {
      serif: ["Playfair Display", "DM Serif Display", ...defaultTheme.fontFamily.serif],
      sans: ["Inter", "Work Sans", ...defaultTheme.fontFamily.sans],
      display: ["Playfair Display", "DM Serif Display", ...defaultTheme.fontFamily.serif],
      body: ["Inter", "Work Sans", ...defaultTheme.fontFamily.sans],
      nav: ["Satoshi", "Inter", "Work Sans", ...defaultTheme.fontFamily.sans],
    },

    extend: {
      colors: {
        primary: {
          50: customColors("--c-primary-50"),
          100: customColors("--c-primary-100"),
          200: customColors("--c-primary-200"),
          300: customColors("--c-primary-300"),
          400: customColors("--c-primary-400"),
          500: customColors("--c-primary-500"),
          6000: customColors("--c-primary-600"),
          700: customColors("--c-primary-700"),
          800: customColors("--c-primary-800"),
          900: customColors("--c-primary-900"),
        },
        accent: {
          50: customColors("--c-accent-50"),
          100: customColors("--c-accent-100"),
          200: customColors("--c-accent-200"),
          300: customColors("--c-accent-300"),
          400: customColors("--c-accent-400"),
          500: customColors("--c-accent-500"),
          600: customColors("--c-accent-600"),
          700: customColors("--c-accent-700"),
          800: customColors("--c-accent-800"),
          900: customColors("--c-accent-900"),
        },
        secondary: {
          50: customColors("--c-secondary-50"),
          100: customColors("--c-secondary-100"),
          200: customColors("--c-secondary-200"),
          300: customColors("--c-secondary-300"),
          400: customColors("--c-secondary-400"),
          500: customColors("--c-secondary-500"),
          6000: customColors("--c-secondary-600"),
          700: customColors("--c-secondary-700"),
          800: customColors("--c-secondary-800"),
          900: customColors("--c-secondary-900"),
        },
        neutral: {
          50: customColors("--c-neutral-50"),
          100: customColors("--c-neutral-100"),
          200: customColors("--c-neutral-200"),
          300: customColors("--c-neutral-300"),
          400: customColors("--c-neutral-400"),
          500: customColors("--c-neutral-500"),
          6000: customColors("--c-neutral-600"),
          700: customColors("--c-neutral-700"),
          800: customColors("--c-neutral-800"),
          900: customColors("--c-neutral-900"),
        },
      },
      animation: {
        'gradient-x': 'gradient-x 15s ease infinite',
        'float-1': 'float 3s ease-in-out infinite',
        'float-2': 'float 3s ease-in-out infinite 0.1s',
        'float-3': 'float 3s ease-in-out infinite 0.2s',
        'float-4': 'float 3s ease-in-out infinite 0.3s',
        'float-5': 'float 3s ease-in-out infinite 0.4s',
        'float-6': 'float 3s ease-in-out infinite 0.5s',
        'float-7': 'float 3s ease-in-out infinite 0.6s',
        'float-8': 'float 3s ease-in-out infinite 0.7s',
        'float-9': 'float 3s ease-in-out infinite 0.8s',
        'float-10': 'float 3s ease-in-out infinite 0.9s',
        'float-11': 'float 3s ease-in-out infinite 1s',
        'float-12': 'float 3s ease-in-out infinite 1.1s',
        'float-13': 'float 3s ease-in-out infinite 1.2s',
        'float-14': 'float 3s ease-in-out infinite 1.3s',
        'float-15': 'float 3s ease-in-out infinite 1.4s',
        'float-16': 'float 3s ease-in-out infinite 1.5s',
        'float-17': 'float 3s ease-in-out infinite 1.6s',
        'float-18': 'float 3s ease-in-out infinite 1.7s',
        'float-19': 'float 3s ease-in-out infinite 1.8s',
        'float-20': 'float 3s ease-in-out infinite 1.9s',
        'float-21': 'float 3s ease-in-out infinite 2s',
        'float-22': 'float 3s ease-in-out infinite 2.1s',
        'float-23': 'float 3s ease-in-out infinite 2.2s',
        'float-24': 'float 3s ease-in-out infinite 2.3s',
        'float-25': 'float 3s ease-in-out infinite 2.4s',
        'float-26': 'float 3s ease-in-out infinite 2.5s',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
        float: {
          '0%, 100%': {
            transform: 'translateY(0)',
          },
          '50%': {
            transform: 'translateY(-5px)',
          },
        },
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("@tailwindcss/forms"),
    require("@tailwindcss/aspect-ratio"),
    function({ addUtilities }) {
      const newUtilities = {
        '.hover-scale': {
          '@apply hover:scale-[1.02] transition-transform duration-300 ease-in-out': {}
        },
        '.primary-gradient': {
          '@apply bg-gradient-to-r from-primary-700 to-accent-400': {}
        }
      }
      addUtilities(newUtilities)
    }
  ],
};
