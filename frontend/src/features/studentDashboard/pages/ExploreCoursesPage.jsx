import { useEffect, useState } from 'react';
import { Container } from '../../../components/ui';
import CoursesSection from '../../courses/components/CoursesSection';
import { getStudentDashboard } from '../api/api';

export default function ExploreCoursesPage() {
  const [enrolledCourseIds, setEnrolledCourseIds] = useState(new Set());
  const [isLoadingEnrollments, setIsLoadingEnrollments] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getStudentDashboard()
      .then((data) => {
        if (active) {
          const ids = Array.isArray(data?.courses) ? data.courses.map((course) => course.id) : [];
          setEnrolledCourseIds(new Set(ids));
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || 'Unable to check your enrollments.');
      })
      .finally(() => {
        if (active) setIsLoadingEnrollments(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main id="main" className="min-h-[calc(100vh-var(--header-height))] bg-background">
      <h1 className="sr-only">Explore courses</h1>
      <Container className="pb-16 pt-8">
        {error && <p role="alert" className="mb-4 rounded-md border border-red-300 bg-red-50 p-4 text-small text-red-900">{error}</p>}
        {isLoadingEnrollments ? (
          <p role="status" className="py-8 text-small text-muted">Loading courses…</p>
        ) : (
          <CoursesSection enrolledCourseIds={enrolledCourseIds} />
        )}
      </Container>
    </main>
  );
}
