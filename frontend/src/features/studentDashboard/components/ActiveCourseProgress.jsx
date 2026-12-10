import { Button } from '../../../components/ui';
import Panel from './Panel';
import ProgressRing from './ProgressRing';

/**
 * ActiveCourseProgress — the completion ring plus a jump-back-in CTA. The CTA
 * is a real, working in-page link to the module list below, not a fake
 * "open lesson" action — there is no lesson player yet, so it doesn't pretend
 * there is one.
 */
export default function ActiveCourseProgress({ course }) {
  const { progress, completedModules, totalModules } = course;

  return (
    <Panel
      aria-labelledby="course-progress-title"
      className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-center gap-5">
        <ProgressRing value={progress} size={88} stroke={7} />
        <div>
          <p id="course-progress-title" className="type-caption font-medium uppercase tracking-wide text-muted">
            Course progress
          </p>
          <p className="mt-1 font-display text-h3 font-semibold tracking-[var(--tracking-heading)]">
            {progress}% complete
          </p>
          <p className="type-small mt-1 text-muted">
            {completedModules} of {totalModules} modules completed
          </p>
        </div>
      </div>

      <Button href="#course-modules-title" variant="primary" size="md" className="sm:shrink-0">
        {progress > 0 ? 'Continue learning' : 'Start learning'}
      </Button>
    </Panel>
  );
}