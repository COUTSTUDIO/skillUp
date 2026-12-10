/**
 * instructorConfig — the single source of "who is the current instructor".
 *
 * The backend currently has no endpoint that maps the authenticated user to
 * an instructor profile, so instructorId is configured in .env.local.
 */

// Text copied from the setup instructions starts with "paste-".
// Treat that as "not filled in yet".
const PLACEHOLDER_PREFIX = 'paste-';

function readEnv(value) {
  const text = (value || '').trim();
  return text.startsWith(PLACEHOLDER_PREFIX) ? '' : text;
}

// instructors.id from the MySQL "instructors" table (not the user id).
export const INSTRUCTOR_ID = readEnv(import.meta.env.VITE_INSTRUCTOR_ID);

// The layout uses this to show a "finish setup" notice instead of a broken page.
export const isInstructorConfigured = INSTRUCTOR_ID !== '';
