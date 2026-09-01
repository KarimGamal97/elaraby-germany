import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/components/**/*.{js,vue,ts}',
    './app/layouts/**/*.vue',
    './app/pages/**/*.vue',
    './app/features/**/*.{js,vue,ts}',
    './app/app.vue',
    './app/error.vue',
  ],

  theme: {
    extend: {
      /**
       * ElAraby Germany Semantic Color Palette
       * All colors reference CSS variables from styles/tokens.css.
       * Never use arbitrary color values inside components.
       */
      colors: {
        // ─── Brand ───────────────────────────────────────────────
        primary: {
          DEFAULT: 'var(--color-primary)',
          hover: 'var(--color-primary-hover)',
          10: 'var(--color-primary-10)',
          15: 'var(--color-primary-15)',
          25: 'var(--color-primary-25)',
          40: 'var(--color-primary-40)',
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)',
        },

        // ─── Background ──────────────────────────────────────────
        background: 'var(--color-background)',
        surface: {
          DEFAULT: 'var(--color-surface)',
          hover: 'var(--color-surface-hover)',
        },

        // ─── Text ────────────────────────────────────────────────
        'text-default': 'var(--color-text)',
        'text-muted': 'var(--color-text-muted)',
        'text-inverted': 'var(--color-text-inverted)',

        // ─── Border ──────────────────────────────────────────────
        border: {
          DEFAULT: 'var(--color-border)',
          accent: 'var(--color-border-accent)',
        },

        // ─── Focus / Light ────────────────────────────────────────
        focus: 'var(--color-focus)',

        // ─── States ───────────────────────────────────────────────
        success: 'var(--color-success)',
        warning: 'var(--color-warning)',
        danger: 'var(--color-danger)',
      },

      /**
       * Typography
       */
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        noto: ['"Noto Sans"', 'system-ui', 'sans-serif'],
      },

      fontSize: {
        xs: ['0.75rem', { lineHeight: '1rem' }],
        sm: ['0.875rem', { lineHeight: '1.25rem' }],
        base: ['1rem', { lineHeight: '1.5rem' }],
        lg: ['1.125rem', { lineHeight: '1.75rem' }],
        xl: ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['2rem', { lineHeight: '2.5rem' }],
        '4xl': ['2.5rem', { lineHeight: '3rem' }],
        '5xl': ['3rem', { lineHeight: '3.75rem' }],
      },

      /**
       * Border Radius — from Figma
       */
      borderRadius: {
        none: '0',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        card: 'var(--radius-card)',
        badge: 'var(--radius-badge)',
        button: 'var(--radius-button)',
        full: '9999px',
      },

      /**
       * Box Shadows — from Figma
       */
      boxShadow: {
        card: 'var(--shadow-card)',
        icon: 'var(--shadow-icon)',
      },

      /**
       * Container
       * max-w set per breakpoint, centered.
       */
      container: {
        center: true,
        padding: {
          DEFAULT: 'var(--container-padding-x-sm)',
          md: 'var(--container-padding-x-md)',
          xl: 'var(--container-padding-x)',
        },
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1440px',
        },
      },

      /**
       * Animations
       */
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slide: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.4s ease forwards',
        slide: 'slide 40s linear infinite',
      },
    },
  },

  plugins: [],
}

export default config
