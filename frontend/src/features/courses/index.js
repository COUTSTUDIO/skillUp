/**
 * Public surface of the courses feature. Anything outside this folder
 * imports from here, never from the feature's internals.
 */
export { default as CoursesSection } from './components/CoursesSection';
export { default as CourseDetailsPage } from './pages/CourseDetailsPage';
export { default as CourseCard } from './components/CourseCard';
export { default as CourseThumb } from './components/CourseThumb';
export { getCourses, getCourseById, onRequestLiveDemoLink } from './api/course';
export { getCourseBySlug } from './data/coursesData';
