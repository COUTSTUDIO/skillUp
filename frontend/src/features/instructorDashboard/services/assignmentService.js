import { instructorDownload, instructorGet, instructorPostForm } from './instructorApi';

const id = encodeURIComponent;

export function getAssignments(batchId) {
  return instructorGet(`/instructor/batches/${id(batchId)}/assignments`);
}

export function createAssignment(batchId, values) {
  const form = new FormData();
  form.append('title', values.title.trim());
  form.append('description', values.description.trim());
  form.append('dueDate', values.dueDate);
  form.append('file', values.file);
  return instructorPostForm(`/instructor/batches/${id(batchId)}/assignments`, form);
}

export function downloadAssignment(batchId, assignment) {
  return instructorDownload(
    `/instructor/batches/${id(batchId)}/assignments/${id(assignment.id)}/download`,
    assignment.originalFileName,
  );
}
