import { useEffect, useState } from 'react';
import { Container } from '../../../components/ui';
import MyActiveCourses from '../components/MyActiveCourses';
import { CoursesSection } from '../../courses';
import DefaultLayout from '../../../app/layouts/DefaultLayout';
import { brand, footer, navLinks } from '../../portfolio';
import { getStudentDashboard } from '../api/api';
import { toCourseView } from '../../../api';

export default function StudentDashboardPage() {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getStudentDashboard()
      .then((data) => {
        if (!active) return;
        const enrolled = Array.isArray(data?.courses) ? data.courses.map((item) => toCourseView(item, true)) : [];
        setCourses(enrolled);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || 'Unable to load your enrolled courses.');
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const enrolledCourseIds = new Set(courses.map((course) => course.id));

  return (
    <DefaultLayout brand={brand} navLinks={navLinks} footer={footer}>
      <div className="min-h-screen bg-background">
        <h1 className="sr-only">Student dashboard</h1>
        <Container className="pb-16 pt-28">
          <div className="mt-10">
            {error && (
              <p role="alert" className="mb-4 rounded-md border border-red-300 bg-red-50 p-4 text-small text-red-900">
                {error}
              </p>
            )}
            {isLoading ? (
              <p role="status" className="py-8 text-small text-muted">Loading your enrolled courses…</p>
            ) : (
              <MyActiveCourses courses={courses} />
            )}
          </div>

          <div className="mt-10">
            <CoursesSection enrolledCourseIds={enrolledCourseIds} />
          </div>
        </Container>
      </div>
    </DefaultLayout>
  );
}
