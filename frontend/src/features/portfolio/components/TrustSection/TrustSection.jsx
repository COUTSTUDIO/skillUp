import { Container, Reveal, Section } from '../../../../components/ui';
import { brand, trust } from '../../data/portfolioData';

/**
 * TrustSection — a factual introduction to the organisation and its learning
 * modes. The career-destination rail is text-only and does not imply hiring
 * partnerships.
 */
export default function TrustSection() {
  return (
    <Section id="about" tone="primary" size="compact" labelledBy="trust-heading" className="trust-section">
      <Container>
        <Reveal className="max-w-6xl">
          <h2 id="trust-heading" className="type-h3 trust-section__intro text-foreground">
            {brand.longDescription}
          </h2>
        </Reveal>
        <div className="mt-12 border-t border-foreground/20 pt-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="type-caption trust-section__label text-xl font-bold text-foreground">Helped students achieve their dream job at</p>
          </div>
          <div className="logo-marquee mt-6" aria-label="Example companies students prepare for">
            <div className="logo-marquee__track">
              {[0, 1].map((set) => (
                  <ul key={set} className="logo-marquee__set trust-section__set" aria-hidden={set === 1}>
                  {trust.partners.map((partner) => (
                    <li key={`${set}-${partner}`} className="logo-marquee__item trust-section__card logo-marquee__item--highlight">
                      <span>{partner}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
