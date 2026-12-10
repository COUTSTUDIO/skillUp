export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  'http://localhost:8080';

export function apiUrl(path = '') {
  if (!path) return API_BASE_URL;
  return `${API_BASE_URL.replace(/\/$/, '')}/${String(path).replace(/^\//, '')}`;
}

export function mediaUrl(value) {
  if (!value) return '';
  if (/^(https?:|data:|blob:|\/\/)/i.test(value)) return value;
  return apiUrl(value);
}
