import { apiUrl } from '../../../shared/config/api';

async function request(path, options = {}) {
  const response = await fetch(apiUrl(path), {
    ...options,
    credentials: 'include',
  });
  const data = await response.json().catch(() => null);
  console.log('API Request:', path, 'Response:', data);
  if (!response.ok) {
    const error = new Error(data?.message || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }

  return data;
}

export const checkAuthorizationAdmin = () => request('/admin/authorize');

export const loginAdmin = (payload) => request('/admin/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload),
});
export const logoutAdmin = () => request('/admin/logout', { method: 'POST' });

export const getAllVisitors = () => request('/admin/visitor');
export const getAllStudents = () => request('/admin/student');
export const getAllInstructors = () => request('/admin/instructor');
export const updateInstructor = (id, payload) => request(`/instructor/${encodeURIComponent(id)}`, {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload),
});
export const deleteInstructor = (id) => request(`/instructor/${encodeURIComponent(id)}`, {
  method: 'DELETE',
  credentials: 'include',
});
export const getAllCourses = () => request('/courses/allCourse');
export const createCourse = (payload) => request('/courses', {
  method: 'POST',
  body: payload,
});
export const updateCourse = (id, payload) => request(`/courses/${encodeURIComponent(id)}`, {
  method: 'PUT',
  body: payload,
});
export const deleteCourse = (id) => request(`/courses/${encodeURIComponent(id)}`, {
  method: 'DELETE',
});
export const onBoardInstructor = (email) => request(
  `/admin/onBoardInstructor?email=${encodeURIComponent(email)}`
);
export const sendDemoClass = (visitorId, payload) => request(
  `/admin/sendDemoClass?id=${encodeURIComponent(visitorId)}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }
);
