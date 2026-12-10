import Icon from './Icon';
import Panel from './Panel';
import AssignmentSubmission from './AssignmentSubmission';

function formatDeadline(deadline) {
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(deadline));
}

/** One assignment prompt, deadline, and its current submission state. */
export default function AssignmentCard({ assignment, onSubmit }) {
  return (
    <Panel>
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-pill bg-surface text-foreground">
          <Icon name="file" size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-body font-semibold tracking-[var(--tracking-heading)]">
            {assignment.title}
          </h3>
          <p className="type-small mt-1 text-muted">{assignment.description}</p>
          <p className="type-caption mt-3 flex items-center gap-1.5 text-muted">
            <Icon name="clock" size={14} /> Deadline: {formatDeadline(assignment.deadline)}
          </p>
        </div>
      </div>
      <AssignmentSubmission
        submission={assignment.submission}
        onSubmit={(submission) => onSubmit(assignment.id, submission)}
      />
    </Panel>
  );
}
