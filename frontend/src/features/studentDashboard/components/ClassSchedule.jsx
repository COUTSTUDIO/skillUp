import Icon from './Icon';
import Panel from './Panel';
import SectionHeader from './SectionHeader';
import { getUpcomingClasses } from '../data/javaCoreCourseData';

const weekdayFormatter = (timeZone) =>
  new Intl.DateTimeFormat('en-IN', { weekday: 'long', timeZone });
const dateFormatter = (timeZone) =>
  new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', timeZone });
const timeFormatter = (timeZone) =>
  new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', timeZone });
const formatScheduleTime = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const hour12 = hours % 12 || 12;
  return `${hour12}:${String(minutes).padStart(2, '0')} ${period}`;
};

/** Weekly cadence and upcoming sessions generated from the course schedule. */
export default function ClassSchedule({ course }) {
  const upcoming = getUpcomingClasses(course.schedule, 4);

  return (
    <section aria-labelledby="class-schedule-title">
      <SectionHeader id="class-schedule-title" title="Class schedule" />
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel>
          <h3 className="font-display text-body font-semibold tracking-[var(--tracking-heading)]">Weekly schedule</h3>
          <p className="type-small mt-1 text-muted">Live classes on Google Meet</p>
          <ul className="mt-4 divide-y divide-border">
            {course.schedule.days.map((day) => (
              <li key={day} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                <span className="type-small font-medium">{day}</span>
                <span className="type-small flex items-center gap-2 text-muted">
                  <Icon name="clock" size={15} />
                  {formatScheduleTime(course.schedule.time)}
                </span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel>
          <h3 className="font-display text-body font-semibold tracking-[var(--tracking-heading)]">Upcoming classes</h3>
          {upcoming.length ? (
            <ul className="mt-4 divide-y divide-border">
              {upcoming.map((item) => (
                <li key={item.id} className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="type-small font-medium">{item.topic}</p>
                    <p className="type-caption mt-1 text-muted">
                      {weekdayFormatter(course.schedule.timeZone).format(item.startsAt)}
                      {' · '}
                      {dateFormatter(course.schedule.timeZone).format(item.startsAt)}
                    </p>
                  </div>
                  <span className="type-caption shrink-0 text-muted">
                    {timeFormatter(course.schedule.timeZone).format(item.startsAt)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="type-small mt-4 text-muted">No upcoming classes are scheduled.</p>
          )}
        </Panel>
      </div>
    </section>
  );
}
