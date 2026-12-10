import { useEffect, useState } from 'react';
import { Container } from '../../../components/ui';
import { toCourseView } from '../../../api';
import MyActiveCourses from '../components/MyActiveCourses';
import { getStudentDashboard } from '../api/api';

export default function MyCoursesPage() {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getStudentDashboard()
      .then((data) => {
        if (active) {
          const enrolled = Array.isArray(data?.courses)
            ? data.courses.map((item) => toCourseView(item, true))
            : [];
          setCourses(enrolled);
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || 'Unable to load your active courses.');
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main id="main" className="min-h-[calc(100vh-var(--header-height))] bg-background">
      <h1 className="sr-only">My courses</h1>
      <Container className="pb-16 pt-8">
        {error && <p role="alert" className="mb-4 rounded-md border border-red-300 bg-red-50 p-4 text-small text-red-900">{error}</p>}
        {isLoading ? (
          <p role="status" className="py-8 text-small text-muted">Loading your active courses…</p>
        ) : (
          <MyActiveCourses courses={courses} showViewAll={false} />
        )}
      </Container>
    </main>
  );
}
