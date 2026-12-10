import { Container, Section, SectionHeading } from '../../../components/ui';
import { careerSupport, mentorship } from '../data/portfolioData';

export default function CareerSupport() {
  return (
    <Section id="career-support" tone="background" labelledBy="career-heading">
      <Container>
        <SectionHeading
          id="career-heading"
          meta="Support beyond the classroom"
          title="Prepare for professional opportunities with guidance"
          description="Completing a course is one step. We help students improve their professional profile and prepare for interviews, jobs, and internships without promising employment."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-16">
          <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 lg:col-span-8 lg:grid lg:grid-cols-2 lg:gap-0 lg:overflow-visible lg:pb-0">
            {careerSupport.services.map((service, index) => (
              <li
                key={service.title}
                className={`group min-w-[min(82vw,20rem)] snap-start border-border py-5 transition-colors duration-normal ease-standard lg:min-w-0 lg:py-6 ${index > 1 ? 'lg:border-t' : ''} ${index % 2 === 1 ? 'lg:border-l lg:pl-8' : 'lg:pr-8'}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="type-h3">{service.title}</h3>
                  <span aria-hidden="true" className="mt-1.5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-surface text-[0.7rem] font-semibold text-muted transition-transform duration-normal ease-standard group-hover:translate-x-1">→</span>
                </div>
                <p className="type-body mt-3 text-muted">{service.description}</p>
              </li>
            ))}
          </ul>

          <aside id="mentorship" className="rounded-[1.5rem] border border-border-strong bg-primary p-6 shadow-lifted lg:col-span-4 sm:p-8">
            <p className="type-caption">Mentorship</p>
            <h3 className="type-h2 mt-4">{mentorship.headline}</h3>
            <p className="type-body mt-4 text-on-primary-muted">{mentorship.description}</p>
            <ul className="mt-7 space-y-3 border-t border-foreground/15 pt-6">
              {mentorship.sessionTypes.map((type) => (
                <li key={type} className="type-small flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-foreground" aria-hidden="true" />
                  {type}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Container>
    </Section>
  );
}