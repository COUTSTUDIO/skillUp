import { Icon, Panel, SectionHeader } from '../../../components/ui';

/** CourseResources — downloadable/linked material for the active course. */
export default function CourseResources({ resources }) {
  if (!resources?.length) return null;

  return (
    <section aria-labelledby="course-resources-title">
      <SectionHeader id="course-resources-title" title="Resources" />
      <Panel className="mt-4 p-0">
        <ul className="divide-y divide-border">
          {resources.map((resource) => (
            <li key={resource.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <span className="flex min-w-0 items-center gap-3">
                <Icon name="file" size={16} className="shrink-0 text-muted" />
                <span className="type-small truncate font-medium">{resource.title}</span>
                <span className="type-caption shrink-0 rounded-pill bg-surface px-2.5 py-1 uppercase text-muted">
                  {resource.type}
                </span>
              </span>
              <a
                href={resource.url}
                target="_blank"
                rel="noreferrer"
                className="type-small shrink-0 font-medium underline decoration-border-strong underline-offset-4 hover:decoration-foreground"
              >
                Open resource
              </a>
            </li>
          ))}
        </ul>
      </Panel>
    </section>
  );
}
