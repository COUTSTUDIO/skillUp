import { Badge } from '../../../components/ui';
import { Panel } from '../../../components/ui';
import { formatLabel } from '../utils/courseFormats';

const included = (value) => (value ? 'Included' : 'Not included');

function InfoItem({ label, children }) {
  return (
    <div>
      <dt className="type-caption">{label}</dt>
      <dd className="type-small mt-1 font-medium">{children}</dd>
    </div>
  );
}

/**
 * CourseInformation — the course's fact sheet. Label/value pairs are a
 * <dl>, which gives screen readers the relationship for free. Booleans from
 * the data (mentorship, careerSupport) are turned into readable words here,
 * so the data file stays free of display copy.
 */
export default function CourseInformation({ course }) {
  const { level, duration, format, certificate, mentorship, careerSupport, technologies } = course;

  return (
    <Panel aria-labelledby="course-information-title" className="p-6">
      <h2
        id="course-information-title"
        className="font-display text-body font-semibold tracking-[var(--tracking-heading)]"
      >
        Course details
      </h2>

      <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
        <InfoItem label="Level">{level}</InfoItem>
        <InfoItem label="Duration">{duration}</InfoItem>
        <InfoItem label="Available formats">{formatLabel(format)}</InfoItem>
        <InfoItem label="Certificate">{certificate}</InfoItem>
        <InfoItem label="Mentorship">{included(mentorship)}</InfoItem>
        <InfoItem label="Career assistance">{included(careerSupport)}</InfoItem>
      </dl>

      {technologies.length > 0 && (
        <>
          <h3 className="type-small mt-6 font-semibold">Technologies covered</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <li key={technology}>
                <Badge>{technology}</Badge>
              </li>
            ))}
          </ul>
        </>
      )}
    </Panel>
  );
}
