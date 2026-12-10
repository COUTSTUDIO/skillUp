import { Badge } from '../../../components/ui';
import { CourseThumb } from '../../courses';
import Icon from './Icon';
import SectionHeader from './SectionHeader';

/** NewEnrollment — recently enrolled courses that have not been started yet. */
export default function NewEnrollment({ items }) {
  return (
    <section id="new-enrollment" aria-labelledby="new-enrollment-title" className="scroll-mt-10">
      <SectionHeader
        id="new-enrollment-title"
        title="New enrollment"
        hint="Courses you enrolled in recently"
        action={{ label: 'View all', href: '#new-enrollment' }}
      />

      <ul className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {items.map((item) => (
          <li key={item.id}>
            <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background transition-[border-color,transform] duration-normal ease-standard hover:-translate-y-1 hover:border-border-strong">
              <div className="p-2">
                <CourseThumb image={item.image} accent={item.accent} position={item.imagePosition} className="h-36 rounded-md">
                  <span className="type-caption absolute left-2 top-2 rounded-sm bg-foreground px-2 py-0.5 font-medium text-inverse">
                    {item.materials} materials
                  </span>
                </CourseThumb>
              </div>

              <div className="flex flex-1 flex-col px-4 pb-4 pt-2">
                <p className="type-caption flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-sm bg-secondary-wash text-secondary-deep">
                    <Icon name="layers" size={13} />
                  </span>
                  Course
                </p>
                <h3 className="mt-2 line-clamp-2 font-display text-body font-semibold tracking-[var(--tracking-heading)]">
                  {item.title}
                </h3>

                <ul className="mt-3 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <li key={tag}>
                      <Badge>{tag}</Badge>
                    </li>
                  ))}
                </ul>

                <p className="type-caption mt-auto pt-5 font-medium text-foreground">{item.status}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
