import { useState } from 'react';
import AssignmentCard from './AssignmentCard';
import SectionHeader from './SectionHeader';

/** Assignment list with frontend-only submission state. */
export default function Assignments({ assignments = [] }) {
  const [items, setItems] = useState(assignments);

  function recordSubmission(id, submission) {
    setItems((current) => current.map((item) => (
      item.id === id ? { ...item, submission } : item
    )));
  }

  if (!items.length) return null;

  return (
    <section aria-labelledby="assignments-title">
      <SectionHeader id="assignments-title" title="Assignments" />
      <div className="mt-4 grid gap-4">
        {items.map((assignment) => (
          <AssignmentCard key={assignment.id} assignment={assignment} onSubmit={recordSubmission} />
        ))}
      </div>
    </section>
  );
}
