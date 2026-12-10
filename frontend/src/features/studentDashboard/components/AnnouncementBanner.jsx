import Icon from './Icon';

/** AnnouncementBanner — a single, dismiss-free product notice on a mint wash. */
export default function AnnouncementBanner({ announcement }) {
  const { tag, title, body, cta } = announcement;

  return (
    <section aria-label="Announcement" className="mt-8 rounded-lg bg-primary-wash px-5 py-4 sm:px-6">
      <div className="flex items-center gap-3">
        <span className="type-caption rounded-sm bg-foreground px-2.5 py-0.5 font-medium text-inverse">{tag}</span>
        <h2 className="type-small font-display font-semibold">{title}</h2>
      </div>
      <p className="type-small mt-2 text-muted">
        {body}{' '}
        <a
          href={cta.href}
          className="group inline-flex items-center gap-1 whitespace-nowrap font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors duration-fast ease-standard hover:decoration-foreground"
        >
          {cta.label}
          <Icon name="arrowRight" size={14} className="transition-transform duration-normal ease-standard group-hover:translate-x-0.5" />
        </a>
      </p>
    </section>
  );
}
