import Panel from './Panel';
import SectionHeader from './SectionHeader';

function statusClasses(item) {
  if (item.status === 'Submitted') return 'bg-primary-tint text-foreground';
  if (item.urgency === 'high') return 'bg-danger-soft text-danger';
  return 'bg-yellow-tint text-foreground';
}

/** UpcomingAssignments — due dates, with urgency carried by colour and text. */
export default function UpcomingAssignments({ assignments }) {
  return (
    <Panel id="assignments" aria-labelledby="assignments-title" className="scroll-mt-10">
      <SectionHeader id="assignments-title" title="Upcoming assignments" hint="Work due soon across your courses" />

      <ul className="mt-4 divide-y divide-border">
        {assignments.map((item) => {
          const urgent = item.status === 'Pending' && item.urgency === 'high';
          return (
            <li key={item.id} className="py-3 first:pt-0 last:pb-0">
              <div className="flex items-start justify-between gap-3">
                <p className="type-small font-medium">{item.title}</p>
                <span className={`type-caption shrink-0 rounded-pill px-2.5 py-0.5 font-medium ${statusClasses(item)}`}>
                  {item.status}
                </span>
              </div>
              <div className="type-caption mt-1 flex items-center justify-between gap-3">
                <span>{item.course}</span>
                <span className={urgent ? 'font-medium text-danger' : ''}>{item.dueDate}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
