import { apiRequest, toCourseView } from '../../../api';
import { jsonRequest } from '../../../shared/api/httpClient';

export async function getCourses() {
  const response = await apiRequest('/courses/allCourse');
  if (!Array.isArray(response)) {
    throw new Error('The courses endpoint returned an invalid response.');
  }
  return response.map((course) => toCourseView(course));
}

export async function getCourseById(id) {
  const response = await apiRequest(`/courses/${encodeURIComponent(id)}`);
  if (!response || typeof response !== 'object') {
    throw new Error('The course endpoint returned an invalid response.');
  }
  return toCourseView(response);
}

export const onRequestLiveDemoLink = async (courseId, visitorId) => {
    if (!visitorId) {
      throw new Error('Visitor details are required before requesting a demo.');
    }

    return jsonRequest(`/public/visitor/demoClass?id=${encodeURIComponent(visitorId)}`, {
        method: 'POST',
        body: JSON.stringify({ courseId, visitorId }),
    });
};
export const onEnrollCourse = async (id) => {

}                                     
