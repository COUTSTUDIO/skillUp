import Icon from './Icon';
import SectionHeader from './SectionHeader';

const STATE = {
  completed: { icon: 'check', label: 'Completed', badge: 'bg-primary-tint text-foreground' },
  'in-progress': { icon: 'play', label: 'In progress', badge: 'bg-secondary-wash text-secondary-deep' },
  locked: { icon: 'lock', label: 'Locked', badge: 'bg-surface text-muted-soft' },
};

function ModuleRow({ module, index }) {
  const meta = STATE[module.state];
  const locked = module.state === 'locked';

  return (
    <li className="flex items-center gap-4 p-4">
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-pill ${meta.badge}`}>
        <Icon name={meta.icon} size={16} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="type-caption">Module {String(index + 1).padStart(2, '0')}</p>
        <p className={`type-small mt-0.5 truncate font-medium ${locked ? 'text-muted-soft' : 'text-foreground'}`}>
          {module.title}
        </p>
      </div>
      <span className={`type-caption shrink-0 font-medium ${locked ? 'text-muted-soft' : ''}`}>{meta.label}</span>
    </li>
  );
}

/** ActiveCourseModules — the course curriculum, with completion state per module. */
export default function ActiveCourseModules({ modules }) {
  return (
    <section aria-labelledby="course-modules-title" className="scroll-mt-10">
      <SectionHeader
        id="course-modules-title"
        title="Course modules"
        hint={`${modules.length} modules in this course`}
      />
      <ul className="mt-4 divide-y divide-border overflow-hidden rounded-lg border border-border bg-background">
        {modules.map((module, index) => (
          <ModuleRow key={module.id} module={module} index={index} />
        ))}
      </ul>
    </section>
  );
}