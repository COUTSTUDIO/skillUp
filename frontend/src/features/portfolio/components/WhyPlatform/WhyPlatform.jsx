import { Container, Reveal, Section } from '../../../../components/ui';
import { differentiators } from '../../data/portfolioData';

/**
 * WhyPlatform — the one inverted section on the page. Black carries the
 * argument, lime marks each point, and nothing else competes with the type.
 */
export default function WhyPlatform() {
  return (
    <Section id="one-stop-platform" tone="inverse" labelledBy="why-heading">
      <Container>
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-[calc(var(--header-height)+3rem)]">
              <h2 id="why-heading" className="type-h2 text-balance">
                {differentiators.headline}
              </h2>
              <p className="type-body-lg mt-6 max-w-measure text-inverse-muted">
                {differentiators.description}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 lg:block lg:overflow-visible lg:pb-0">
              {differentiators.points.map((point, index) => (
                <li
                  key={point.title}
                  className={`group min-w-[min(82vw,20rem)] snap-start py-6 transition-colors duration-normal ease-standard sm:py-8 lg:min-w-0 ${index === 0 ? '' : 'lg:border-t lg:border-inverse-border'}`}
                >
                  <div className="flex items-start gap-5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-sm bg-primary transition-transform duration-normal ease-standard group-hover:translate-x-1"
                    />
                    <div>
                      <h3 className="type-h3 transition-transform duration-normal ease-standard group-hover:translate-x-1">
                        {point.title}
                      </h3>
                      <p className="type-body mt-3 max-w-measure text-inverse-muted">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
