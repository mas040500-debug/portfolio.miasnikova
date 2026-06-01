import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      screens: {
        'lg': '1201px',
        'wide': '1440px',
      },
      colors: {
        accent: '#579ce5',
        'text-primary': '#25253b',
        'text-secondary': 'rgba(37,37,59,0.6)',
        'text-placeholder': 'rgba(37,37,59,0.4)',
        'text-on-accent': '#ffffff',
        'bg-base': '#ffffff',
        'bg-card': '#f7f7f5',
        'bg-dark': '#eff0f2',
        'bg-blur': 'rgba(255,255,255,0.4)',
        'border-default': '#e8e8e8',
        'border-chip': 'rgba(37,37,59,0.1)',
        'border-card': 'rgba(37,37,59,0.07)',
      },
      fontFamily: {
        primary: ['Inter', 'sans-serif'],
        logo: ['Muller', 'sans-serif'],
      },
      fontSize: {
        // Desktop
        'hero': ['48px', { lineHeight: '48px', fontWeight: '700' }],
        'h1': ['40px', { lineHeight: '46px', fontWeight: '700' }],
        'h2': ['32px', { lineHeight: '36px', fontWeight: '700' }],
        'h3': ['24px', { lineHeight: '34px', fontWeight: '500' }],
        'stat': ['36px', { lineHeight: '36px', fontWeight: '700' }],
        'nav': ['16px', { lineHeight: '20px', fontWeight: '500', letterSpacing: '1px' }],
        'section-label': ['16px', { lineHeight: '18px', fontWeight: '500' }],
        'body': ['16px', { lineHeight: '22px', fontWeight: '400' }],
        'body-medium': ['16px', { lineHeight: '20px', fontWeight: '500' }],
        'body-large': ['20px', { lineHeight: '24px', fontWeight: '400', letterSpacing: '1px' }],
        'btn': ['16px', { lineHeight: '20px', fontWeight: '400' }],
        'marquee': ['22px', { lineHeight: '24px', fontWeight: '700' }],
        'label': ['14px', { lineHeight: '18px', fontWeight: '400' }],
        // Tablet (768–1200px) — Figma Tablet/* text styles
        'tablet-hero': ['36px', { lineHeight: '46px', fontWeight: '700' }],
        'tablet-h1': ['24px', { lineHeight: '36px', fontWeight: '700' }],
        'tablet-h2': ['24px', { lineHeight: '34px', fontWeight: '700' }],
        'tablet-h3': ['20px', { lineHeight: '24px', fontWeight: '700' }],
        'tablet-body-large': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'tablet-body': ['14px', { lineHeight: '22px', fontWeight: '400' }],
        'tablet-body-medium': ['14px', { lineHeight: '20px', fontWeight: '400' }],
        'tablet-stat': ['24px', { lineHeight: '36px', fontWeight: '700' }],
        'tablet-section-label': ['14px', { lineHeight: '18px', fontWeight: '500' }],
        'tablet-marquee': ['16px', { lineHeight: '24px', fontWeight: '700' }],
        'tablet-btn': ['16px', { lineHeight: '20px', fontWeight: '400' }],
        'tablet-nav': ['16px', { lineHeight: '20px', fontWeight: '500' }],
        'tablet-label': ['14px', { lineHeight: '18px', fontWeight: '400' }],
        // Mobile tokens (<768px) — Figma Mobile/* text styles
        'mobile-hero': ['24px', { lineHeight: '34px', fontWeight: '700' }],
        'mobile-h1': ['20px', { lineHeight: '24px', fontWeight: '700' }],
        'mobile-h2': ['16px', { lineHeight: '20px', fontWeight: '700' }],
        'mobile-h3': ['16px', { lineHeight: '22px', fontWeight: '700' }],
        'mobile-body-large': ['16px', { lineHeight: '22px', fontWeight: '400' }],
        'mobile-body': ['14px', { lineHeight: '21px', fontWeight: '400' }],
        'mobile-body-medium': ['12px', { lineHeight: '18px', fontWeight: '400' }],
        'mobile-stat': ['24px', { lineHeight: '34px', fontWeight: '700' }],
        'mobile-section-label': ['14px', { lineHeight: '18px', fontWeight: '500' }],
        'mobile-marquee': ['16px', { lineHeight: '22px', fontWeight: '700' }],
        'mobile-btn': ['14px', { lineHeight: '16px', fontWeight: '400' }],
        'mobile-nav': ['14px', { lineHeight: '20px', fontWeight: '500' }],
        'mobile-label': ['11px', { lineHeight: '16px', fontWeight: '400' }],
      },
      borderRadius: {
        card: '20px',
        button: '10px',
        chip: '100px',
      },
      spacing: {
        // Responsive via CSS variables (Figma Space tokens)
        'section-x': 'var(--spacing-section-x)',
        'section-y': 'var(--spacing-section-y)',
        'card-gap': 'var(--spacing-card-gap)',
        'card-padding': 'var(--spacing-card-padding)',
        'sp-16': 'var(--sp-16)',
        'sp-20': 'var(--sp-20)',
        'sp-24': 'var(--sp-24)',
        'sp-32': 'var(--sp-32)',
        'sp-40': 'var(--sp-40)',
        'sp-60': 'var(--sp-60)',
        // Fixed tokens
        'nav-gap': '40px',
        'btn-x': 'var(--spacing-button-x)',
        'btn-y': 'var(--spacing-button-y)',
        'chip-x': 'var(--spacing-chip-x)',
        'chip-y': 'var(--spacing-chip-y)',
      },
      boxShadow: {
        card: '0px 2px 8px 0px rgba(37,37,59,0.06)',
        badge: '0px 2px 4px rgba(37,37,59,0.06)',
        nav: '0px 1px 4px 0px rgba(12,12,13,0.1), 0px 1px 4px 0px rgba(12,12,13,0.05)',
      },
      backdropBlur: {
        card: '4px',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
