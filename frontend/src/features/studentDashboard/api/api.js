import { apiRequest } from '../../../api';

const protectedRequest = (path, options = {}) =>
  apiRequest(path, { ...options, credentials: 'include' });

export const getStudentProfile = () => protectedRequest('/api/student/profile');
export const getStudentDashboard = () => protectedRequest('/api/student/dashboard');
export const getStudentCourses = () => protectedRequest('/api/student/courses');
export const getStudentCourse = (courseId) =>
  protectedRequest(`/api/student/courses/${encodeURIComponent(courseId)}`);
export const withdrawFromCourse = (courseId) =>
  protectedRequest(`/api/student/courses/${encodeURIComponent(courseId)}`, { method: 'DELETE' });
