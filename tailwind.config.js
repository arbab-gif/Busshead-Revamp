/** @type {import('tailwindcss').Config} */
// Busshead — Tailwind v3 bridge over src/styles/tokens.css.
// Every value points at a CSS variable, so theming happens at runtime
// (flip [data-theme]) and never needs a rebuild.
module.exports = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: ['./src/**/*.{js,jsx,ts,tsx,html}', './index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Inter var', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        // ---- primitives (escape hatch; prefer the semantic names below) ----
        gold: {
          50: 'var(--gold-50)', 100: 'var(--gold-100)', 200: 'var(--gold-200)',
          300: 'var(--gold-300)', 400: 'var(--gold-400)', 500: 'var(--gold-500)',
          600: 'var(--gold-600)', 700: 'var(--gold-700)', 800: 'var(--gold-800)',
          900: 'var(--gold-900)', 950: 'var(--gold-950)',
        },
        neutral: {
          0: 'var(--neutral-0)', 25: 'var(--neutral-25)', 50: 'var(--neutral-50)',
          100: 'var(--neutral-100)', 200: 'var(--neutral-200)', 300: 'var(--neutral-300)',
          400: 'var(--neutral-400)', 500: 'var(--neutral-500)', 600: 'var(--neutral-600)',
          700: 'var(--neutral-700)', 800: 'var(--neutral-800)', 900: 'var(--neutral-900)',
          950: 'var(--neutral-950)',
        },

        // ---- semantic ----
        canvas: 'var(--bg-canvas)',
        surface: {
          DEFAULT: 'var(--bg-surface)',
          raised: 'var(--bg-surface-raised)',
          sunken: 'var(--bg-surface-sunken)',
          inverse: 'var(--bg-inverse)',
        },
        subtle: {
          DEFAULT: 'var(--bg-subtle)',
          hover: 'var(--bg-subtle-hover)',
          active: 'var(--bg-subtle-active)',
        },
        brand: {
          DEFAULT: 'var(--bg-brand)',
          hover: 'var(--bg-brand-hover)',
          active: 'var(--bg-brand-active)',
          subtle: 'var(--bg-brand-subtle)',
          fg: 'var(--text-brand)',
          on: 'var(--text-on-brand)',
        },
        content: {
          DEFAULT: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          tertiary: 'var(--text-tertiary)',
          disabled: 'var(--text-disabled)',
          inverse: 'var(--text-inverse)',
          link: 'var(--text-link)',
        },
        success: { DEFAULT: 'var(--bg-success)', subtle: 'var(--bg-success-subtle)', fg: 'var(--text-success)' },
        warning: { DEFAULT: 'var(--bg-warning)', subtle: 'var(--bg-warning-subtle)', fg: 'var(--text-warning)' },
        danger:  { DEFAULT: 'var(--bg-danger)',  subtle: 'var(--bg-danger-subtle)',  fg: 'var(--text-danger)' },
        info:    { DEFAULT: 'var(--bg-info)',    subtle: 'var(--bg-info-subtle)',    fg: 'var(--text-info)' },
      },
      borderColor: {
        DEFAULT: 'var(--border-subtle)',
        subtle: 'var(--border-subtle)',
        default: 'var(--border-default)',
        strong: 'var(--border-strong)',
        brand: 'var(--border-brand)',
      },
      backgroundImage: {
        gold: 'var(--gradient-gold)',
        'gold-soft': 'var(--gradient-gold-soft)',
        'gold-metallic': 'var(--gradient-gold-metallic)',
        'gold-text': 'var(--gradient-gold-text)',
        'brand-glow': 'var(--gradient-brand-glow)',
      },
      boxShadow: {
        xs: 'var(--shadow-xs)',
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        brand: 'var(--shadow-brand)',
      },
      ringColor: { DEFAULT: 'var(--focus-ring)', brand: 'var(--focus-ring)' },
      ringOffsetColor: { DEFAULT: 'var(--focus-ring-offset)' },
    },
  },
  plugins: [],
};
