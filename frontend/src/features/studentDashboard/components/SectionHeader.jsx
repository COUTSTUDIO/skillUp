import Icon from './Icon';

/**
 * SectionHeader — title, optional hint glyph, optional "view all" link.
 * The hint is exposed to screen readers as text and to pointer users as a
 * native tooltip; it is not interactive.
 */
export default function SectionHeader({ id, title, hint, action }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2
        id={id}
        className="flex items-center gap-2 font-display text-body font-semibold tracking-[var(--tracking-heading)]"
      >
        {title}
        {hint && (
          <span title={hint} className="inline-flex text-muted-soft">
            <Icon name="info" size={15} />
            <span className="sr-only">{hint}</span>
          </span>
        )}
      </h2>

      {action && (
        <a
          href={action.href}
          className="type-small font-medium underline decoration-border-strong underline-offset-4 transition-colors duration-fast ease-standard hover:decoration-foreground"
        >
          {action.label}
        </a>
      )}
    </div>
  );
}
