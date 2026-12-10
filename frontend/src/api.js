import { apiUrl, API_BASE_URL, mediaUrl } from './shared/config/api';

export { apiUrl, API_BASE_URL, mediaUrl };

export async function apiRequest(path, options = {}) {
  const headers = new Headers(options.headers || {});

  if (options.body != null && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  const response = await fetch(apiUrl(path), {
    ...options,
    // Public requests should not send cookies. Protected callers opt in with
    // `credentials: 'include'`.
    credentials: options.credentials ?? 'omit',
    headers,
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const body = await response.json();
      message = body.message || body.error || message;
    } catch {
      // Some errors have no JSON body.
    }
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  if (response.status === 204) return null;
  return response.json();
}

export function toCourseView(course, enrolled = false) {
  const data = course.course ? { ...course.course, ...course } : course;
  const id = data.courseId || data.id;
  const image = data.image || data.thumbnailUrl || data.thumbnail || data.imageUrl || null;
  const rawDemoVideo = data.demoVideo || data.demoVideoUrl || data.videoUrl || data.video || null;
  const demoVideo = typeof rawDemoVideo === 'string'
    ? { src: rawDemoVideo }
    : rawDemoVideo
      ? { ...rawDemoVideo, src: rawDemoVideo.src || rawDemoVideo.url || rawDemoVideo.videoUrl }
      : null;

  return {
    ...data,
    id,
    slug: id,
    image,
    status: data.status || (enrolled ? 'ACTIVE' : 'Available'),
    accent: data.accent || 'primary',
    features: Array.isArray(data.features) ? data.features : [],
    technologies: Array.isArray(data.technologies) ? data.technologies : [],
    demoVideo,
    location: data.location || data.format || 'Online',
    certificate: data.certificate || 'Course certificate',
    mentorship: data.mentorship ?? false,
    careerSupport: data.careerSupport ?? false,
    instructor: data.instructor || 'SkillUp Instructor',
    materials: data.materials ?? data.resources?.length ?? data.syllabus?.length ?? 0,
    nextClass: data.nextClass || 'Not scheduled',
    progress: data.progress || 0,
    syllabus: Array.isArray(data.syllabus) ? data.syllabus : [],
    courseOutcomes: Array.isArray(data.courseOutcomes) ? data.courseOutcomes : [],
    assignments: Array.isArray(data.assignments) ? data.assignments : [],
  };
}
