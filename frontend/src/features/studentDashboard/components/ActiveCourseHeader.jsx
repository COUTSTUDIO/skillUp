import { Link } from 'react-router-dom';
import { Badge } from '../../../components/ui';
import { CourseThumb } from '../../courses';
import Icon from './Icon';

function Fact({ icon, label, children }) {
  return (
    <div>
      <dt className="type-caption flex items-center gap-1.5">
        <Icon name={icon} size={14} />
        {label}
      </dt>
      <dd className="mt-1 font-display text-body font-semibold tracking-[var(--tracking-heading)]">{children}</dd>
    </div>
  );
}

/**
 * ActiveCourseHeader — the top of the active-course page. Mirrors CourseHero's
 * layout (back link, eyebrow, h1, badge, fact grid, side thumbnail) but swaps
 * catalogue facts (price/duration/format) for enrollment facts.
 */
export default function ActiveCourseHeader({ course }) {
  const { title, category, instructor, status, nextClass, materials, image, accent } = course;

  return (
    <header>
      <Link
        to="/dashboard#my-courses"
        className="type-small inline-flex items-center gap-1.5 rounded-sm font-medium text-muted transition-colors duration-fast ease-standard hover:text-foreground"
      >
        <Icon name="arrowRight" size={16} className="rotate-180" />
        Back to my courses
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_26rem] lg:items-center xl:grid-cols-[minmax(0,1fr)_30rem]">
        <div className="min-w-0">
          <p className="type-caption font-semibold uppercase tracking-[0.1em] text-secondary-deep">{category}</p>
          <h1 className="mt-2 font-display text-h2 font-semibold leading-[var(--leading-heading)] tracking-[var(--tracking-heading)]">
            {title}
          </h1>

          <ul className="mt-4 flex flex-wrap gap-2">
            <li>
              <Badge>{status}</Badge>
            </li>
          </ul>

          <dl className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-5">
            <Fact icon="user" label="Instructor">
              {instructor}
            </Fact>
            <Fact icon="file" label="Content">
              {materials} {materials === 1 ? 'Module' : 'Modules'}
            </Fact>
            <Fact icon="clock" label="Next class">
              {nextClass}
            </Fact>
          </dl>
        </div>

        <CourseThumb image={image} accent={accent} className="aspect-[16/10] rounded-lg" />
      </div>
    </header>
  );
}
