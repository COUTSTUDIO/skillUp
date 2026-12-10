import { INSTRUCTOR_ID } from '../config/instructorConfig';

/**
 * instructorApi — the only file in this feature that calls fetch().
 *
 * - Adds ?instructorId=... to every request.
 * - Handles JSON, multipart (file upload) and file download.
 * - Turns backend errors into short, readable messages.
 *
 * It deliberately does not use lib/api.js: that helper forces a JSON
 * Content-Type (breaks file upload), only reads JSON (breaks download) and
 * clears the student session on a 401.
 *
 * Auth uses the JWT issued by POST /auth/instructor/login. The instructor
 * database id remains a separate env setting because the backend login
 * response only exposes the related User id.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
const SESSION_KEY = 'skillup.instructor.session';

export function getInstructorSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
  } catch {
    return null;
  }
}

export function saveInstructorSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearInstructorSession() {
  localStorage.removeItem(SESSION_KEY);
}

export async function instructorLogin(credentials) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}/auth/instructor/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
  } catch {
    throw new Error(`Cannot reach the server at ${API_BASE_URL}. Check that the backend is running and allows this origin (CORS).`);
  }

  if (!response.ok) throw await toError(response);
  return response.json();
}

export async function instructorLogout() {
  try {
    await send('/auth/instructor/logout', { method: 'POST', includeInstructorId: false });
  } finally {
    clearInstructorSession();
  }
}

function buildUrl(path, params = {}) {
  const instructorId = getInstructorSession()?.instructorId || INSTRUCTOR_ID;
  if (!instructorId) {
    throw new Error(
      'Instructor session missing. Please sign in again.',
    );
  }

  const query = new URLSearchParams({ instructorId });
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, value);
    }
  });

  return `${API_BASE_URL}${path}?${query.toString()}`;
}

/**
 * The backend wraps errors in a few awkward shapes. This pulls out the
 * human-readable part (best effort):
 *   404 NOT_FOUND "Batch not found"            -> Batch not found
 *   ... default message [Batch name is required] -> Batch name is required
 */
function cleanMessage(raw) {
  const statusMatch = raw.match(/^\d{3}\s+[A-Z_]+\s+"([\s\S]*)"$/);
  if (statusMatch) return statusMatch[1];

  // Validation errors list each message after the field's own name,
  // so the real messages are the 2nd, 4th, 6th... "default message".
  const found = [...raw.matchAll(/default message \[([^\]]+)\]/g)].map((m) => m[1]);
  if (found.length) {
    const messages = found.filter((_, index) => index % 2 === 1);
    return (messages.length ? messages : [found[found.length - 1]]).join('. ');
  }

  return raw;
}

async function toError(response) {
  let raw = '';
  try {
    const body = await response.json();
    raw = body.message || body.error || '';
  } catch {
    // Some errors (like a 401) have no JSON body.
  }

  let message;
  if (raw) {
    message = cleanMessage(raw);
  } else if (response.status === 401 || response.status === 403) {
    message = `Access denied (${response.status}). The backend requires login for the instructor APIs.`;
  } else {
    message = `Request failed (${response.status})`;
  }

  const error = new Error(message);
  error.status = response.status;
  return error;
}

async function send(path, { method = 'GET', params, json, form, includeInstructorId = true } = {}) {
  const url = includeInstructorId ? buildUrl(path, params) : `${API_BASE_URL}${path}`;
  const options = { method, headers: {} };
  const session = getInstructorSession();
  if (session?.token) options.headers.Authorization = `Bearer ${session.token}`;

  if (json !== undefined) {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(json);
  }
  if (form) {
    // No Content-Type here: the browser adds it, including the file boundary.
    options.body = form;
  }

  let response;
  try {
    response = await fetch(url, options);
  } catch {
    throw new Error(
      `Cannot reach the server at ${API_BASE_URL}. Check that the backend is running and allows this origin (CORS).`,
    );
  }

  if (!response.ok) throw await toError(response);
  return response;
}

export async function instructorGet(path, params) {
  const response = await send(path, { params });
  return response.json();
}

export async function instructorPost(path, json) {
  const response = await send(path, { method: 'POST', json });
  return response.json();
}

export async function instructorPut(path, json) {
  const response = await send(path, { method: 'PUT', json });
  return response.json();
}

// DELETE answers 204 with no body.
export async function instructorDelete(path) {
  await send(path, { method: 'DELETE' });
  return null;
}

export async function instructorPostForm(path, form) {
  const response = await send(path, { method: 'POST', form });
  return response.json();
}

// Fetches a file and makes the browser save it under the given name.
export async function instructorDownload(path, fileName) {
  const response = await send(path);
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
