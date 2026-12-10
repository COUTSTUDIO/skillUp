/**
 * Tailwind is deliberately thin here: it consumes the CSS custom properties
 * declared in src/styles/theme.css instead of re-declaring design decisions.
 * Changing a token in theme.css updates Tailwind utilities and raw CSS alike.
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: 'var(--color-brand)',
        'brand-soft': 'var(--color-brand-soft)',
        blue: 'var(--color-blue)',
        'blue-soft': 'var(--color-blue-soft)',
        pink: 'var(--color-pink)',
        'pink-soft': 'var(--color-pink-soft)',
        yellow: 'var(--color-yellow)',
        'yellow-soft': 'var(--color-yellow-soft)',
        ink: 'var(--color-ink)',
        primary: 'var(--color-primary)',
        'primary-deep': 'var(--color-primary-deep)',
        'primary-tint': 'var(--color-primary-tint)',
        secondary: 'var(--color-secondary)',
        'secondary-deep': 'var(--color-secondary-deep)',
        'secondary-tint': 'var(--color-secondary-tint)',
        'secondary-wash': 'var(--color-secondary-wash)',
        'on-primary-muted': 'var(--color-on-primary-muted)',
        'background-translucent': 'var(--color-background-translucent)',
        background: 'var(--color-background)',
        foreground: 'var(--color-foreground)',
        surface: 'var(--color-surface)',
        'surface-strong': 'var(--color-surface-strong)',
        muted: 'var(--color-muted)',
        'muted-soft': 'var(--color-muted-soft)',
        border: 'var(--color-border)',
        'border-strong': 'var(--color-border-strong)',
        'dark-section': 'var(--color-dark-section)',
        inverse: 'var(--color-inverse)',
        'inverse-muted': 'var(--color-inverse-muted)',
        'inverse-border': 'var(--color-inverse-border)',
      },
      fontFamily: {
        display: 'var(--font-display)',
        body: 'var(--font-body)',
      },
      fontSize: {
        display: 'var(--text-display)',
        h1: 'var(--text-h1)',
        h2: 'var(--text-h2)',
        h3: 'var(--text-h3)',
        'body-lg': 'var(--text-body-lg)',
        body: 'var(--text-body)',
        small: 'var(--text-small)',
        caption: 'var(--text-caption)',
      },
      maxWidth: {
        container: 'var(--container-max-width)',
        measure: 'var(--measure)',
        'measure-tight': 'var(--measure-tight)',
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        pill: 'var(--radius-pill)',
      },
      spacing: {
        gutter: 'var(--space-gutter)',
        section: 'var(--space-section)',
        'section-sm': 'var(--space-section-sm)',
      },
      transitionTimingFunction: {
        standard: 'var(--ease-standard)',
        entrance: 'var(--ease-entrance)',
      },
      transitionDuration: {
        fast: 'var(--duration-fast)',
        normal: 'var(--duration-normal)',
        slow: 'var(--duration-slow)',
      },
      boxShadow: {
        lifted: 'var(--shadow-lifted)',
      },
    },
  },
  plugins: [],
};
