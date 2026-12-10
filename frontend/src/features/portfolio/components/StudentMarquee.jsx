import { Container, Section } from '../../../components/ui';
import { studentMarquee } from '../data/portfolioData';

export default function StudentMarquee() {
  const marqueeImages = [...studentMarquee.images, ...studentMarquee.images];

  return (
    <Section id="students" tone="surface" size="compact" labelledBy="students-heading" className="student-marquee overflow-hidden">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="type-caption font-semibold uppercase tracking-[0.12em] text-secondary-deep">Student community</p>
          <h2 id="students-heading" className="type-h2 mt-3">{studentMarquee.headline}</h2>
          <p className="type-body mt-4 text-muted">{studentMarquee.description}</p>
        </div>
      </Container>

      <div className="logo-marquee mt-10" aria-label="Students learning with SkillUp">
        <div className="logo-marquee__track">
          {[0, 1].map((set) => (
            <div key={set} className="logo-marquee__set" aria-hidden={set === 1}>
              {marqueeImages.map((student, index) => (
                <figure key={`${set}-${student.id}-${index}`} className="student-marquee__card">
                  <img src={student.src} alt={set === 1 ? '' : student.alt} className="student-marquee__image" />
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
