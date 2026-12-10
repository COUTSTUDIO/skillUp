import { Link } from 'react-router-dom';
import { CourseThumb } from '../../courses';
import Icon from './Icon';
import ProgressRing from './ProgressRing';
import SectionHeader from './SectionHeader';
import { getNextLiveClass } from '../data/javaCoreCourseData';
import { formatLabel } from '../../courses/utils/courseFormats';

function formatNextClass(course) {
  if (!Array.isArray(course.schedule?.days) || !course.schedule?.time) return course.nextClass ?? 'Not scheduled';
  const nextClass = getNextLiveClass(course.schedule);
  if (!nextClass) return 'Not scheduled';

  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: course.schedule.timeZone,
  }).format(nextClass);
}

function CourseRow({ course }) {
  const started = course.progress > 0;

  return (
    <li className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-4 p-4 xl:grid-cols-[minmax(0,1fr)_auto_auto]">
      <div className="col-start-1 row-start-1 flex min-w-0 items-center gap-4">
        <CourseThumb
          image={course.image}
          accent={course.accent}
          position={course.imagePosition}
          className="h-16 w-[5.5rem] shrink-0 rounded-md"
        />
        <div className="min-w-0">
          <p className="type-caption flex items-center gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-sm bg-secondary-wash text-secondary-deep">
              <Icon name="layers" size={13} />
            </span>
            <span>Course</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{course.instructor}</span>
          </p>
          <h3
            title={course.title}
            className="mt-1 line-clamp-2 font-display text-body font-semibold leading-snug tracking-[var(--tracking-heading)]"
          >
            {/* The only real link in the row: stretched over the whole <li> via the
                positioned ancestor + after:inset-0, same technique as CourseCard. */}
            <Link to={`/dashboard/my-courses/${course.slug}`} className="rounded-sm after:absolute after:inset-0">
              {course.title}
            </Link>
          </h3>
          {course.enrollmentFormat && <p className="type-caption mt-1 text-secondary-deep">Enrolled format: {formatLabel(course.enrollmentFormat)}</p>}
        </div>
      </div>

      <dl className="col-span-2 row-start-2 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 xl:col-span-1 xl:col-start-2 xl:row-start-1 xl:flex">
        <div className="xl:w-28">
          <dt className="type-caption">Content</dt>
          <dd className="type-small mt-1 flex items-center gap-1.5 font-medium">
            <Icon name="file" size={15} className="text-muted" />
            {course.materials} {course.materials === 1 ? 'Material' : 'Materials'}
          </dd>
        </div>
        <div className="xl:w-[6.25rem]">
          <dt className="type-caption">Completion</dt>
          <dd className="type-small mt-1 flex items-center gap-2 font-medium">
            {started ? (
              <>
                <ProgressRing value={course.progress} size={20} stroke={3} />
                {course.progress}%
              </>
            ) : (
              '-'
            )}
          </dd>
        </div>
        <div className="xl:w-[8.5rem]">
          <dt className="type-caption">Next class</dt>
          <dd className="type-small mt-1 flex items-center gap-1.5 font-medium">
            <Icon name="clock" size={15} className="text-muted" />
            {formatNextClass(course)}
          </dd>
        </div>
      </dl>

      {/* Decorative only — the row's real navigation is the stretched Link above,
          exactly like CourseCard's "View course" affordance. */}
      <span
        aria-hidden="true"
        className="col-start-2 row-start-1 inline-flex h-10 w-[6.5rem] items-center justify-center rounded-pill border border-border-strong px-4 text-small font-medium max-sm:col-span-2 max-sm:col-start-1 max-sm:row-start-3 max-sm:w-full xl:col-start-3"
      >
        {started ? 'Continue' : 'Start'}
      </span>
    </li>
  );
}

/** MyActiveCourses — the student's enrolled courses as a hairline-divided list. */
export default function MyActiveCourses({ courses, showViewAll = true }) {
  return (
    <section id="my-courses" aria-labelledby="my-courses-title" className="scroll-mt-10">
      <SectionHeader
        id="my-courses-title"
        title="My active courses"
        hint="Courses you're currently enrolled in"
        action={showViewAll ? { label: 'View all', href: '/dashboard/my-courses' } : undefined}
      />
      <ul className="mt-4 divide-y divide-border overflow-hidden rounded-lg border border-border bg-background">
        {courses.length ? courses.map((course) => (
          <CourseRow key={course.id} course={course} />
        )) : (
          <li className="p-6 text-small text-muted">
            You do not have any active courses yet. <Link to="/dashboard/courses" className="font-medium text-foreground underline underline-offset-4">Explore courses</Link>
          </li>
        )}
      </ul>
    </section>
  );
}
