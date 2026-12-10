import { Container, Section, SectionHeading } from '../../../../components/ui';
import { testimonials } from '../../data/portfolioData';

/**
 * Testimonials — three quotes, all visible at once.
 *
 * No carousel: with three items a carousel hides two-thirds of the evidence
 * behind an interaction and adds keyboard and screen-reader complexity for
 * nothing. The middle column is offset on large screens to break the row.
 */
export default function Testimonials() {
  return (
    <Section tone="surface" labelledBy="testimonials-heading">
      <Container>
        <SectionHeading
          id="testimonials-heading"
          title="What graduates say when nobody is selling"
          description="Collected six months after finishing, once the programme has had time to prove itself or not."
        />

        <ul className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((item, index) => (
            <li key={item.name} className={index === 1 ? 'lg:mt-12' : ''}>
              <figure className="flex h-full flex-col rounded-lg border border-border bg-background p-7 sm:p-8">
                <blockquote className="type-body-lg flex-1 text-balance">
                  {item.quote}
                </blockquote>

                <figcaption className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                  <span
                    aria-hidden="true"
                    className="type-numeric flex h-11 w-11 shrink-0 items-center justify-center rounded-pill bg-secondary-tint text-small font-semibold text-secondary-deep"
                  >
                    {item.initials}
                  </span>
                  <span className="min-w-0">
                    <span className="type-small block font-medium">{item.name}</span>
                    <span className="type-caption block">{item.role}</span>
                    <span className="type-caption block text-muted-soft">{item.programme}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
