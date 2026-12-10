import Reveal from './Reveal';

/**
 * SectionHeading — the standard opening of a section.
 *
 * `meta` is optional and only used where a section genuinely has a count or
 * status worth stating; it is not a decorative eyebrow label.
 */
export default function SectionHeading({ id, title, description, meta, className = '' }) {
  return (
    <Reveal className={`max-w-3xl ${className}`}>
      {meta ? (
        <p className="type-small mb-4 inline-flex max-w-full rounded-pill border border-primary bg-brand-soft px-2.5 py-1.5 font-semibold uppercase leading-none tracking-[0.08em] text-foreground sm:px-3 sm:tracking-[0.12em]">
          {meta}
        </p>
      ) : null}
      <h2 id={id} className="type-h2 max-w-[14ch] leading-[0.96] sm:max-w-none">
        {title}
      </h2>
      {description ? (
        <p className="type-body-lg mt-5 max-w-measure text-muted">{description}</p>
      ) : null}
    </Reveal>
  );
}
