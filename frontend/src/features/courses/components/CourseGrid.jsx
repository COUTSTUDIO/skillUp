import CourseCard from './CourseCard';

/** Placeholder with the same silhouette as CourseCard, so the layout doesn't jump when data arrives. */
function CourseCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background motion-safe:animate-pulse"
    >
      <div className="p-2">
        <div className="h-40 rounded-md bg-surface" />
      </div>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-2">
        <div className="h-3 w-24 rounded-sm bg-surface" />
        <div className="mt-4 h-5 w-3/4 rounded-sm bg-surface" />
        <div className="mt-3 h-3 w-full rounded-sm bg-surface" />
        <div className="mt-2 h-3 w-2/3 rounded-sm bg-surface" />
        <div className="mt-auto flex items-center justify-between border-t border-border pt-3">
          <div className="h-5 w-16 rounded-sm bg-surface" />
          <div className="h-4 w-24 rounded-sm bg-surface" />
        </div>
      </div>
    </div>
  );
}

/**
 * CourseGrid — 1 column on mobile, 2 on tablet, 3 on laptops, 4 on wide
 * desktops. While `isLoading` is true it shows skeletons instead of cards
 * and tells assistive tech the list is busy.
 */
export default function CourseGrid({ courses, isLoading = false, skeletonCount = 4, enrolledCourseIds }) {
  if (!isLoading && courses.length === 0) return null;

  const items = isLoading
    ? Array.from({ length: skeletonCount }, (_, index) => ({ id: `skeleton-${index}` }))
    : courses;

  return (
    <ul
      aria-label="Available courses"
      aria-busy={isLoading}
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {isLoading && <li className="sr-only">Loading courses…</li>}
      {items.map((item) => (
        <li key={item.id} className="min-w-0">
          {isLoading ? <CourseCardSkeleton /> : <CourseCard course={item} isEnrolled={Boolean(enrolledCourseIds?.has(item.id))} />}
        </li>
      ))}
    </ul>
  );
}