import { featuredCourses } from './featuredCourses';

/** "UI/UX Design" -> "ui-ux-design" */
export const toSlug = (title) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const DEMO_VIDEOS = {
  'full-stack-development': null,
  'java-programming': null,
  'data-analytics': null,
  'ui-ux-design': null,
};

export const courses = featuredCourses.map((course) => {
  const slug = toSlug(course.title);

  return {
    ...course,
    id: slug,
    slug,
    status: course.seats,
    demoVideo: DEMO_VIDEOS[slug] ?? null,
  };
});

export const courseCategories = [...new Set(courses.map((course) => course.category))];
export const courseStatuses = [...new Set(courses.map((course) => course.status))];

export function getCourseBySlug(slug) {
  return courses.find((course) => course.slug === slug) ?? null;
}
