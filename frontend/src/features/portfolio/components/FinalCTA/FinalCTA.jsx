import { Button, Container, Reveal, Section } from '../../../../components/ui';
import { brand, finalCta } from '../../data/portfolioData';

/**
 * FinalCTA — the only full-bleed lime field on the page, which is what makes
 * it read as the end of the story. Type stays black for contrast; the blue
 * appears once, as a soft shape behind the panel, so the two accents are not
 * given equal weight.
 */
export default function FinalCTA() {
  return (
    <Section id="contact" tone="primary" labelledBy="cta-heading" className="overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-[28rem] w-[28rem] rounded-full  blur-3xl"
      />

      <Container className="relative">
        <Reveal className="max-w-3xl">
          <h2 id="cta-heading" className="type-h1 text-balance">
            {finalCta.headline}
          </h2>
          <p className="type-body-lg mt-6 max-w-measure text-on-primary-muted">
            {finalCta.supporting}
          </p>

          <div className="mt-8 grid max-w-2xl gap-4 border-t border-foreground/15 pt-6 sm:grid-cols-2">
            <div>
              <p className="type-caption">Learning modes</p>
              <p className="type-small mt-2">{brand.learningModes.join(' & ')}</p>
            </div>
            <div>
              <p className="type-caption">Email</p>
              <p className="type-small mt-2">{brand.contact.email}</p>
            </div>
            <div>
              <p className="type-caption">Working hours</p>
              <p className="type-small mt-2">{brand.contact.hours}</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button href={finalCta.primaryCta.href} variant="solid" size="lg">
              {finalCta.primaryCta.label}
            </Button>
            <p className="type-small text-on-primary-muted">{finalCta.note}</p>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
