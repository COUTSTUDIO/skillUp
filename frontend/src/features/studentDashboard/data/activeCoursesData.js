import { getCourseBySlug } from '../../courses';
import { javaCoreCourseData } from './javaCoreCourseData';

/**
 * Enrollment-only facts for the courses a student has actually started.
 * Everything the catalogue already knows about a course — title, image,
 * accent, category, duration, format, price — is pulled in from
 * coursesData by slug instead of being duplicated here.
 */
const enrollments = [
  {
    slug: 'java-programming',
    instructor: 'Neeraj Sir',
    ...javaCoreCourseData,
    modules: javaCoreCourseData.syllabus,
  },
];

export const activeCourses = enrollments.map((enrollment) => {
  const course = getCourseBySlug(enrollment.slug);
  const modules = enrollment.modules ?? [];
  const completedModules = modules.filter((module) => module.state === 'completed').length;
  const progress = enrollment.attendance
    ? Math.round((enrollment.attendance.attendedClasses / enrollment.attendance.conductedClasses) * 100)
    : 0;

  return {
    ...course,
    ...enrollment,
    progress,
    materials: enrollment.resources?.length ?? modules.length,
    modules,
    completedModules,
    totalModules: modules.length,
    status: progress > 0 ? 'In progress' : 'Not started',
  };
});

export function getActiveCourseBySlug(slug) {
  return activeCourses.find((course) => course.slug === slug) ?? null;
}
