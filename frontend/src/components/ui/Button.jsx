/**
 * Button — renders as <a> when given href, otherwise <button>.
 * Variants map to the colour roles: lime for primary action, outline for
 * secondary, solid for a black-on-lime closing action, and ghost for low
 * emphasis header links.
 */
const VARIANTS = {
  primary:
    'bg-primary text-foreground border border-transparent hover:brightness-95 active:brightness-90',
  outline:
    'bg-transparent text-foreground border border-border-strong hover:border-foreground hover:bg-surface',
  solid:
    'bg-foreground text-background border border-transparent hover:opacity-85 active:opacity-75',
  ghost:
    'bg-transparent text-foreground border border-transparent hover:bg-surface',
};

const SIZES = {
  sm: 'h-10 px-4 text-small',
  md: 'h-12 px-6 text-small',
  lg: 'h-14 px-8 text-body',
};

export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}) {
  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-pill font-medium',
    'transition-[background-color,border-color,filter,transform] duration-fast ease-standard',
    'active:translate-y-px whitespace-nowrap',
    VARIANTS[variant],
    SIZES[size],
    className,
  ].join(' ');

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
