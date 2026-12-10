import Icon from './Icon';
import Panel from './Panel';
import ProgressRing from './ProgressRing';

/** Attendance is the sole source of course completion; syllabus stays separate. */
export default function AttendanceProgress({ attendance }) {
  const conducted = attendance?.conductedClasses ?? 0;
  const attended = attendance?.attendedClasses ?? 0;
  const missed = Math.max(conducted - attended, 0);
  const percentage = conducted ? Math.round((attended / conducted) * 100) : 0;
  const stats = [
    { label: 'Classes conducted', value: conducted, icon: 'calendar' },
    { label: 'Classes attended', value: attended, icon: 'check' },
    { label: 'Classes missed', value: missed, icon: 'clock' },
  ];

  return (
    <section aria-labelledby="attendance-progress-title">
      <h2 id="attendance-progress-title" className="font-display text-body font-semibold tracking-[var(--tracking-heading)]">
        Attendance &amp; progress
      </h2>
      <Panel className="mt-4">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <ProgressRing value={percentage} size={72} stroke={6} />
            <div>
              <p className="type-caption font-medium uppercase tracking-wide text-muted">Course completion</p>
              <p className="mt-1 font-display text-h3 font-semibold tracking-[var(--tracking-heading)]">{percentage}%</p>
              <p className="type-caption mt-1 text-muted">Based on live-class attendance</p>
            </div>
          </div>
          <dl className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-md bg-surface p-3">
                <dt className="type-caption flex items-center gap-1.5 text-muted">
                  <Icon name={stat.icon} size={14} /> {stat.label}
                </dt>
                <dd className="mt-1 font-display text-h3 font-semibold leading-none tracking-[var(--tracking-heading)]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Panel>
    </section>
  );
}
