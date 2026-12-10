import { Container, Reveal, Section, SectionHeading } from '../../../../components/ui';
import { learningStages } from '../../data/portfolioData';

/**
 * LearningExperience — an ordered sequence, so the numbered markers and the
 * continuous spine encode real information: these five stages happen in this
 * order. The stage name is set at display scale and the body copy is held to
 * a narrow measure, which keeps it reading as an editorial spread rather than
 * a three-column feature grid.
 */
export default function LearningExperience() {
  return (
    <Section id="how-it-works" labelledBy="experience-heading">
      <Container>
        <SectionHeading
          id="experience-heading"
          title="Five stages, twelve weeks, one order"
          description="The sequence is fixed on purpose. Each stage assumes the one before it, which is what makes the final build possible."
        />

        <ol className="mt-20">
          {learningStages.map((item, index) => {
            const isLast = index === learningStages.length - 1;

            return (
              <li key={item.stage} className="relative grid grid-cols-[2.75rem_1fr] gap-x-6 sm:grid-cols-[4.5rem_1fr] sm:gap-x-10 lg:grid-cols-[6rem_minmax(0,1fr)] lg:gap-x-16">
                {/* Spine: number plus the rule connecting it to the next stage. */}
                <div className="relative flex flex-col items-center">
                  <span className="type-numeric z-10 flex h-11 w-11 items-center justify-center rounded-pill border border-border bg-background text-small font-semibold sm:h-12 sm:w-12">
                    {index + 1}
                  </span>
                  {!isLast && (
                    <span aria-hidden="true" className="w-px flex-1 bg-border" />
                  )}
                </div>

                <Reveal className={isLast ? 'pb-0' : 'pb-16 sm:pb-20'}>
                  <div className="grid grid-cols-1 gap-x-12 gap-y-4 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <h3 className="font-display text-[clamp(2rem,4.2vw,3rem)] font-semibold leading-none tracking-[-0.035em]">
                        {item.stage}
                      </h3>
                      <p className="type-body-lg mt-4 text-foreground">{item.summary}</p>
                    </div>
                    <p className="type-body max-w-measure text-muted lg:col-span-7 lg:pt-3">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}
