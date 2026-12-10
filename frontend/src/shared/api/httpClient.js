import { apiUrl } from '../config/api';

export async function httpRequest(path, options = {}) {
  const response = await fetch(apiUrl(path), {
    ...options,
    // Public endpoints are the default. Protected callers opt in explicitly.
    credentials: options.credentials ?? 'omit',
  });
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(data?.message || data?.error || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }

  return data;
}

export function jsonRequest(path, options = {}) {
  const headers = new Headers(options.headers || {});
  if (options.body != null && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  return httpRequest(path, { ...options, headers });
}
