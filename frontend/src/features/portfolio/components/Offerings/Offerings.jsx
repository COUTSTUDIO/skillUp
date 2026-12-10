import { Container, Reveal, Section } from '../../../../components/ui';
import { offerings } from '../../data/portfolioData';

const CARD_COLORS = [
  'var(--color-primary)',
  'var(--color-secondary)',
  'var(--color-pink-tint)',
  'var(--color-yellow-tint)',
];

/**
 * Offerings — the four programme benefits presented as bright, scannable cards.
 */
export default function Offerings() {
  return (
    <Section id="programmes" labelledBy="offerings-heading">
      <Container>
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-[calc(var(--header-height)+3rem)]">
              <h2 id="offerings-heading" className="type-h2 text-balance">
                What you actually get
              </h2>
              <p className="type-body-lg mt-5 max-w-measure-tight text-muted">
                Four things every SkillUp programme includes, whichever one you take.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0">
              {offerings.map((item, index) => (
                <li
                  key={item.title}
                  className="offering-card min-w-[min(82vw,20rem)] snap-start sm:min-w-0"
                  style={{ backgroundColor: CARD_COLORS[index] }}
                >
                  <span className="offering-card__number" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3 className="type-h3 mt-5 max-w-[18ch]">{item.title}</h3>
                  <p className="type-body mt-3 max-w-measure text-foreground/70">{item.description}</p>
                  <span className="type-caption mt-5 inline-flex rounded-pill bg-background/60 px-3 py-1 font-medium text-foreground">
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
