const POINTS = [
  {
    title: 'Teach with structure',
    body: 'Course templates and a curriculum framework mean you focus on teaching, not building slides from scratch.',
  },
  {
    title: 'Reach motivated students',
    body: 'SkillUp students enroll to change careers — you spend your time with people who show up ready to work.',
  },
  {
    title: 'Get paid for outcomes',
    body: 'Cohort-based pay plus a bonus tied to student placements, paid out monthly.',
  },
];

/**
 * Left-hand brand panel for the instructor registration page.
 * Static content — no props required.
 */
export default function BrandPanel() {
  return (
    <div className="hero-grid relative flex h-full flex-col justify-between overflow-hidden bg-[var(--color-dark-section)] px-8 py-10 text-[var(--color-inverse)] sm:px-12 sm:py-14">
      <div>
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary)] font-[var(--font-display)] text-sm font-bold text-[var(--color-ink)]">
            N
          </span>
          <span className="font-[var(--font-display)] text-lg font-semibold tracking-tight">
            SkillUp
          </span>
        </div>

        <span className="type-caption mt-10 inline-block rounded-[var(--radius-pill)] border border-[var(--color-inverse-border)] px-3 py-1 font-medium tracking-wide text-[var(--color-primary)]">
          INSTRUCTOR APPLICATIONS
        </span>

        <h1 className="type-h2 mt-4 max-w-md text-[var(--color-inverse)]">
          Teach the skills that move careers forward.
        </h1>
        <p className="type-body-lg mt-4 max-w-sm text-[var(--color-inverse-muted)]">
          Join the instructors building SkillUp&rsquo;s hands-on courses, mentoring
          students from first line of code to job offer.
        </p>
      </div>

      <ul className="relative z-[1] mt-12 flex flex-col gap-6">
        {POINTS.map((point) => (
          <li key={point.title} className="flex gap-4">
            <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-[var(--color-primary)]" />
            <div>
              <p className="type-small font-semibold text-[var(--color-inverse)]">{point.title}</p>
              <p className="type-small mt-1 max-w-xs text-[var(--color-inverse-muted)]">{point.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
