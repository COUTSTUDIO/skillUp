/**
 * Section — vertical rhythm plus the semantic <section> landmark.
 *
 * `tone` selects a surface from the theme rather than accepting arbitrary
 * colours, which keeps section backgrounds inside the design system.
 */
const TONES = {
  default: 'bg-background text-foreground',
  surface: 'bg-surface text-foreground',
  inverse: 'bg-foreground text-inverse',
  primary: 'bg-primary text-foreground',
};

export default function Section({
  id,
  tone = 'default',
  size = 'normal',
  className = '',
  labelledBy,
  children,
}) {
  const padding = size === 'compact' ? 'py-section-sm' : 'py-section';

  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative ${TONES[tone]} ${padding} ${className}`}
    >
      {children}
    </section>
  );
}
