import Icon from './Icon';
import Panel from './Panel';

const STATS = [
  { key: 'completed', icon: 'check', label: 'Modules completed' },
  { key: 'remaining', icon: 'layers', label: 'Modules remaining' },
  { key: 'status', icon: 'info', label: 'Status' },
];

/** ActiveCourseStats — three at-a-glance numbers drawn from the course's module list. */
export default function ActiveCourseStats({ course }) {
  const { completedModules, totalModules, status } = course;
  const values = {
    completed: completedModules,
    remaining: totalModules - completedModules,
    status,
  };

  return (
    <Panel as="dl" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {STATS.map((stat) => (
        <div key={stat.key} className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-pill bg-surface text-foreground">
            <Icon name={stat.icon} size={18} />
          </span>
          <div className="min-w-0">
            <dt className="type-caption">{stat.label}</dt>
            <dd className="mt-0.5 font-display text-h3 font-semibold leading-none tracking-[var(--tracking-heading)]">
              {values[stat.key]}
            </dd>
          </div>
        </div>
      ))}
    </Panel>
  );
}