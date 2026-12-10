import { Button } from '../../../components/ui';
import Icon from './Icon';
import Panel from './Panel';
import { getNextLiveClass } from '../data/javaCoreCourseData';

const dateFormatter = (timeZone, options) =>
  new Intl.DateTimeFormat('en-IN', { ...options, timeZone });

/** The next scheduled live session and its Google Meet entry point. */
export default function NextLiveClass({ course }) {
  const hasSchedule = Array.isArray(course.schedule?.days) && course.schedule?.time;
  const startsAt = hasSchedule ? getNextLiveClass(course.schedule) : null;
  const liveClass = course.liveClass;

  return (
    <Panel aria-labelledby="next-live-class-title" className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
      <div className="flex min-w-0 items-start gap-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-pill bg-secondary-wash text-secondary-deep">
          <Icon name="calendar" size={18} />
        </span>
        <div className="min-w-0">
          <p id="next-live-class-title" className="type-caption font-medium uppercase tracking-wide text-muted">
            Next live class
          </p>
          <h2 className="mt-1 font-display text-body font-semibold tracking-[var(--tracking-heading)]">
            {liveClass?.topic || 'Class schedule unavailable'}
          </h2>
          {startsAt ? (
            <p className="type-small mt-1 text-muted">
              {dateFormatter(course.schedule?.timeZone || 'Asia/Kolkata', { weekday: 'long', month: 'long', day: 'numeric' }).format(startsAt)}
              {' · '}
              {dateFormatter(course.schedule?.timeZone || 'Asia/Kolkata', { hour: 'numeric', minute: '2-digit' }).format(startsAt)}
            </p>
          ) : (
            <p className="type-small mt-1 text-muted">No upcoming class is scheduled.</p>
          )}
          {liveClass && <p className="type-caption mt-1 text-muted">with {course.instructor} · {liveClass.platform}</p>}
        </div>
      </div>
      {liveClass?.meetUrl && (
        <Button
          href={liveClass.meetUrl}
          target="_blank"
          rel="noreferrer"
          variant="primary"
          size="sm"
          className="w-full shrink-0 sm:w-auto"
        >
          Join {liveClass.platform || 'live class'}
        </Button>
      )}
    </Panel>
  );
}
