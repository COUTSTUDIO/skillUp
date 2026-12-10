export { default as DashboardNavbar } from './components/DashboardNavbar';
export { default as StudentDashboardPage } from './pages/StudentDashboardPage';
export { default as MyCoursesPage } from './pages/MyCoursesPage';
export { default as ExploreCoursesPage } from './pages/ExploreCoursesPage';
export { default as MyActiveCoursePage } from './pages/MyActiveCoursePage';
export {
  getStudentProfile,
  getStudentDashboard,
  getStudentCourses,
  getStudentCourse,
  withdrawFromCourse,
} from './api/api';
