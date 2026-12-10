import { Panel, Icon } from '../../../components/ui';

/**
 * CourseOverview — the long description plus what the programme includes.
 * `features` comes straight from the course data; nothing is hardcoded here.
 */
export default function CourseOverview({ course }) {
  const { description, features } = course;

  return (
    <Panel aria-labelledby="course-overview-title" className="p-6">
      <h2
        id="course-overview-title"
        className="font-display text-body font-semibold tracking-[var(--tracking-heading)]"
      >
        About this course
      </h2>
      <p className="type-small mt-3 max-w-measure text-muted">{description}</p>

      {features.length > 0 && (
        <>
          <h3 className="type-small mt-6 font-semibold">What&apos;s included</h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <li key={feature} className="type-small flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-pill bg-primary-tint text-foreground">
                  <Icon name="check" size={14} />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </>
      )}
    </Panel>
  );
}
