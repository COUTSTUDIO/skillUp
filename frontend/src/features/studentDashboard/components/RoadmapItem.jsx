import { useState } from 'react';
import Icon from './Icon';

const STATE_CONFIG = {
  completed: { label: 'Completed', icon: 'check', className: 'bg-primary-tint text-foreground' },
  'in-progress': { label: 'In progress', icon: 'play', className: 'bg-secondary-wash text-secondary-deep' },
  upcoming: { label: 'Upcoming', icon: 'calendar', className: 'bg-surface text-foreground' },
  locked: { label: 'Locked', icon: 'lock', className: 'bg-surface text-muted' },
};

/** A single syllabus stop in the vertical course roadmap. */
export default function RoadmapItem({ item, isLast }) {
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const state = STATE_CONFIG[item.state] ?? STATE_CONFIG.upcoming;
  const resourcesId = `resources-${item.id}`;

  return (
    <li className="relative flex flex-wrap gap-4 pb-6 last:pb-0">
      {!isLast && <span aria-hidden="true" className="absolute bottom-0 left-[0.9375rem] top-8 w-px bg-border" />}
      <span className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-pill ${state.className}`}>
        <Icon name={state.icon} size={16} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-2 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <h3 className={`font-display text-body font-semibold tracking-[var(--tracking-heading)] ${item.state === 'locked' ? 'text-muted' : ''}`}>
            {item.title}
          </h3>
          {item.topics?.length > 0 && (
            <ul className="mt-2 grid list-disc gap-x-6 gap-y-1 pl-5 sm:grid-cols-2">
              {item.topics.map((topic) => (
                <li key={topic} className="type-caption text-muted">{topic}</li>
              ))}
            </ul>
          )}
        </div>
        <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
          <button
            type="button"
            aria-expanded={resourcesOpen}
            aria-controls={resourcesId}
            onClick={() => setResourcesOpen((open) => !open)}
            className="type-small font-medium text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-foreground"
          >
            Resources
          </button>
          <span className={`type-caption w-fit rounded-pill px-2.5 py-1 font-medium ${state.className}`}>
            {state.label}
          </span>
        </div>
      </div>
      <div
        id={resourcesId}
        hidden={!resourcesOpen}
        className="basis-full min-w-0 rounded-md border border-border bg-background p-3"
      >
          {item.resources?.length ? (
            <ul className="space-y-2">
              {item.resources.map((resource) => (
                <li key={resource.id} className="flex flex-wrap items-center justify-between gap-2">
                  <span className="type-small font-medium">{resource.title}</span>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noreferrer"
                    className="type-small font-medium underline decoration-border-strong underline-offset-4 hover:decoration-foreground"
                  >
                    Open {resource.type?.toUpperCase() ?? 'resource'}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="type-caption text-muted">No resources have been added to this module yet.</p>
          )}
      </div>
    </li>
  );
}
