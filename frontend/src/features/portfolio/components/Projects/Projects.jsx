import { Container, Section, SectionHeading } from '../../../../components/ui';
import { projects } from '../../data/portfolioData';
import ProjectVisual from './ProjectVisual';

/**
 * Projects — a gallery of graduate work, not a testimonial strip.
 *
 * The grid is deliberately asymmetric: spans come from the data so the page
 * reads like a curated portfolio wall rather than four equal tiles. Visuals
 * are drawn compositions, which stand in for screenshots without pretending
 * to be real product imagery.
 */

const SPAN = {
  wide: 'lg:col-span-7',
  tall: 'lg:col-span-5',
  standard: 'lg:col-span-6',
};

export default function Projects() {
  if (projects.length === 0) {
    return (
      <Section id="projects" labelledBy="projects-heading">
        <Container>
          <SectionHeading
            id="projects-heading"
            meta="Verified student work"
            title="Projects will be added as they are approved"
            description="We will publish project names, descriptions, technologies, contributors, and links once verified project information is available."
          />
        </Container>
      </Section>
    );
  }

  return (
    <Section id="projects" labelledBy="projects-heading">
      <Container>
        <SectionHeading
          id="projects-heading"
          meta="Final builds from the last three cohorts"
          title="Work that shipped and stayed shipped"
          description="Verified project records will include the problem, solution, technologies, contributors, and links supplied by the client."
        />

        <ul className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-12 lg:gap-8 lg:overflow-visible lg:pb-0">
          {projects.map((project, index) => (
            <li key={project.title} className={`min-w-[min(82vw,22rem)] snap-start lg:min-w-0 ${SPAN[project.size]}`}>
              <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background transition-[border-color] duration-normal ease-standard hover:border-border-strong">
                <ProjectVisual accent={project.accent} size={project.size} variant={index} />

                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <p className="type-caption">{project.category}</p>
                  <h3 className="type-h3 mt-3">{project.title}</h3>
                  <p className="type-body mt-3 max-w-measure text-muted">{project.description}</p>

                  <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-6 type-small">
                    <span className="font-medium">{project.student}</span>
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-border-strong" />
                    <span className="text-muted">{project.programme}</span>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
