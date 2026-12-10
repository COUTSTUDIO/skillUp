import { Link, useNavigate } from 'react-router-dom';
import { Badge, Button } from '../../../components/ui';
import CourseThumb from './CourseThumb';
import Icon from '../../../components/ui/Icon';
import { featuredCourses } from '../data/featuredCourses';
import { formatLabel } from '../utils/courseFormats';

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
 * CourseHero — the top of the course page. It renders the page's <h1>.
 * The image is decorative (the title sits right beside it), so CourseThumb's
 * empty alt is correct here.
 */
export default function CourseHero({ course, isEnrolled = false, isEnrolling = false, onEnroll, backTo = '/' }) {
  const { title, category, level, status, duration, format, price, image, accent } = course;
  const fallbackImage = featuredCourses.find((featuredCourse) =>
    featuredCourse.category === category
  )?.image;
  const navigate = useNavigate();

  const handleEnrollCourse = () => {
    if (isEnrolled) {
      navigate(`/dashboard/my-courses/${encodeURIComponent(course.id)}`);
      return;
    }
    onEnroll?.();
  };

  return (
    <header>
      <Link
        to={backTo}
        className="type-small inline-flex items-center gap-1.5 rounded-sm font-medium text-muted transition-colors duration-fast ease-standard hover:text-foreground"
      >
        <Icon name="arrowRight" size={16} className="rotate-180" />
        Back to courses
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_26rem] lg:items-center xl:grid-cols-[minmax(0,1fr)_30rem]">
        <div className="min-w-0">
          <p className="type-caption font-semibold uppercase tracking-[0.1em] text-secondary-deep">{category}</p>
          <h1 className="mt-2 font-display text-h2 font-semibold leading-[var(--leading-heading)] tracking-[var(--tracking-heading)]">
            {title}
          </h1>

          <ul className="mt-4 flex flex-wrap gap-2">
            <li>
              <Badge className="gap-1.5">
                <Icon name="level" size={13} />
                {level}
              </Badge>
            </li>
            <li>
              <Badge>{isEnrolled ? 'Enrolled' : status}</Badge>
            </li>
          </ul>

          <dl className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-5">
            <Fact icon="clock" label="Duration">
              {duration}
            </Fact>
            <Fact icon="monitor" label="Format">
              {formatLabel(format)}
            </Fact>
            <Fact icon="file" label="Fee">
              {price}
            </Fact>
          </dl>
          <Button onClick={handleEnrollCourse} disabled={isEnrolling} className="mt-6">
            {isEnrolled ? 'Go to course' : isEnrolling ? 'Processing…' : 'Enroll Now'}
          </Button>
        </div>

        <CourseThumb image={image} fallbackImage={fallbackImage} accent={accent} className="aspect-[16/10] rounded-lg" />
      </div>
    </header>
  );
}
