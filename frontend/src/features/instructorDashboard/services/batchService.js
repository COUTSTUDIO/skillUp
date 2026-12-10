import {
  instructorDelete,
  instructorGet,
  instructorPost,
} from './instructorApi';

/**
 * batchService — batches and the students inside them.
 * One function per backend endpoint (BatchController, /instructor/batches).
 *
 * Shapes the backend returns:
 *   batch   -> { id, name, instructorId, createdAt }
 *   student -> { id, fullName, email, phoneNumber }
 */

const id = encodeURIComponent;

// GET /instructor/courses
export function getAssignedCourses() {
  return instructorGet('/instructor/courses');
}

// GET /instructor/batches
export function getBatches() {
  return instructorGet('/instructor/batches');
}

// GET /instructor/batches/{batchId}
export function getBatch(batchId) {
  return instructorGet(`/instructor/batches/${id(batchId)}`);
}

// POST /instructor/batches   body: { name }
export function createBatch(name, courseId, format) {
  return instructorPost('/instructor/batches', { name: name.trim(), courseId, format });
}

// GET /instructor/batches/{batchId}/students
export function getBatchStudents(batchId) {
  return instructorGet(`/instructor/batches/${id(batchId)}/students`);
}

// GET /instructor/batches/{batchId}/eligible-students
export function getEligibleBatchStudents(batchId) {
  return instructorGet(`/instructor/batches/${id(batchId)}/eligible-students`);
}

// POST /instructor/batches/{batchId}/students/{studentId}
export function addStudentToBatch(batchId, studentId) {
  return instructorPost(
    `/instructor/batches/${id(batchId)}/students/${id(studentId.trim())}`,
  );
}

// DELETE /instructor/batches/{batchId}/students/{studentId}
export function removeStudentFromBatch(batchId, studentId) {
  return instructorDelete(`/instructor/batches/${id(batchId)}/students/${id(studentId)}`);
}
