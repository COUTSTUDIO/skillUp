/**
 * validators — client-side copies of the backend's validation rules,
 * so users see a clear message before any request is sent.
 *
 * Every validateX() returns an object of errors keyed by field name:
 *   {}                              -> valid
 *   { name: 'Batch name is required' } -> show under the "name" field
 */

// ---- Rules shared with the backend ----
export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // spring.servlet.multipart.max-file-size
export const ALLOWED_FILE_EXTENSIONS = ['pdf', 'doc', 'docx']; // AssignmentFileType
export const ASSIGNMENT_FILE_ACCEPT = ALLOWED_FILE_EXTENSIONS.map((ext) => `.${ext}`).join(',');

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MEET_LINK_PATTERN = /^https:\/\/meet\.google\.com\/\S+$/; // MeetLinkRequest

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}

// Title rule used by both assignments and live classes (required, max 200).
function checkTitle(value, errors) {
  const text = (value || '').trim();
  if (!text) errors.title = 'Title is required';
  else if (text.length > 200) errors.title = 'Title must not exceed 200 characters';
}

export function validateBatch({ name }) {
  const errors = {};
  const text = (name || '').trim();
  if (!text) errors.name = 'Batch name is required';
  else if (text.length > 100) errors.name = 'Batch name must not exceed 100 characters';
  return errors;
}

export function validateStudentId({ studentId }) {
  const errors = {};
  const text = (studentId || '').trim();
  if (!text) errors.studentId = 'Student ID is required';
  else if (!UUID_PATTERN.test(text)) errors.studentId = 'Enter a valid Student ID (a UUID)';
  return errors;
}

export function validateMeetLink({ meetLink }) {
  const errors = {};
  const text = (meetLink || '').trim();
  if (!text) errors.meetLink = 'Google Meet link is required';
  else if (!MEET_LINK_PATTERN.test(text)) {
    errors.meetLink = 'Enter a valid Google Meet link (https://meet.google.com/...)';
  }
  return errors;
}

// dueDate is the value of <input type="datetime-local">, e.g. "2026-11-20T10:30".
// file is the File object from <input type="file">.
export function validateAssignment({ title, description, dueDate, file }) {
  const errors = {};

  checkTitle(title, errors);

  if ((description || '').length > 1000) {
    errors.description = 'Description must not exceed 1000 characters';
  }

  if (!dueDate) errors.dueDate = 'Due date is required';
  else if (new Date(dueDate).getTime() <= Date.now()) {
    errors.dueDate = 'Due date must be in the future';
  }

  if (!file) {
    errors.file = 'File is required';
  } else {
    const extension = file.name.split('.').pop().toLowerCase();
    if (!ALLOWED_FILE_EXTENSIONS.includes(extension)) {
      errors.file = 'Only PDF, DOC or DOCX files are allowed';
    } else if (file.size === 0) {
      errors.file = 'The selected file is empty';
    } else if (file.size > MAX_FILE_SIZE_BYTES) {
      errors.file = 'File must be 10 MB or smaller';
    }
  }

  return errors;
}

// classDate is "yyyy-mm-dd"; startTime and endTime are "HH:mm" (from <input type="time">).
export function validateLiveClass({ title, classDate, startTime, endTime }) {
  const errors = {};

  checkTitle(title, errors);

  if (!classDate) errors.classDate = 'Class date is required';
  if (!startTime) errors.startTime = 'Start time is required';
  if (!endTime) errors.endTime = 'End time is required';

  // "HH:mm" strings compare correctly as text.
  if (startTime && endTime && endTime <= startTime) {
    errors.endTime = 'End time must be after start time';
  }

  return errors;
}