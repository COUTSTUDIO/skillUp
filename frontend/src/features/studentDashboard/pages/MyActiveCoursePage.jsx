import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Container } from '../../../components/ui';
import ActiveCourseHeader from '../components/ActiveCourseHeader';
import AttendanceProgress from '../components/AttendanceProgress';
import Assignments from '../components/Assignments';
import NextLiveClass from '../components/NextLiveClass';
import SyllabusRoadmap from '../components/SyllabusRoadmap';
import { getStudentCourse, withdrawFromCourse } from '../api/api';
import { toCourseView } from '../../../api';

function ActiveCourseNotFound() {
  const navigate = useNavigate();

  return (
    <div className="mx-auto flex max-w-measure-tight flex-col items-center py-16 text-center">
      <h1 className="font-display text-h3 font-semibold tracking-[var(--tracking-heading)]">Course not found</h1>
      <p className="type-small mt-2 text-muted">
        This course isn't one of your active enrollments, or is no longer available.
      </p>
      <Button variant="outline" className="mt-6" onClick={() => navigate('/dashboard#my-courses')}>
        Back to my courses
      </Button>
    </div>
  );
}

export default function MyActiveCoursePage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setCourse(null);
    setError('');
    setIsLoading(true);

    getStudentCourse(courseId)
      .then((data) => {
        if (active) setCourse(toCourseView(data, true));
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    window.scrollTo(0, 0);
    return () => {
      active = false;
    };
  }, [courseId]);

  const withdraw = async () => {
    setIsWithdrawing(true);
    setError('');
    try {
      await withdrawFromCourse(courseId);
      navigate('/dashboard#my-courses');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsWithdrawing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-pill focus:bg-foreground focus:px-5 focus:py-3 focus:text-small focus:text-background"
      >
        Skip to content
      </a>

      <main id="main">
        <Container className="pb-16 pt-28">
          {error && (
            <p role="alert" className="mb-6 rounded-md border border-red-300 bg-red-50 p-4 text-small text-red-900">
              {error}
            </p>
          )}
          {isLoading ? (
            <p role="status" className="py-16 text-center text-muted">Loading your course…</p>
          ) : course ? (
            <div key={course.id} className="space-y-10">
              <ActiveCourseHeader course={course} />

              <div className="flex justify-end">
                <Button variant="outline" onClick={withdraw} disabled={isWithdrawing}>
                  {isWithdrawing ? 'Withdrawing…' : 'Withdraw from course'}
                </Button>
              </div>

              <NextLiveClass course={course} />
              <AttendanceProgress attendance={course.attendance} />
              <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.42fr)]">
                <div className="lg:col-start-1 lg:row-start-1">
                  <SyllabusRoadmap syllabus={course.syllabus} outcomes={course.courseOutcomes} />
                </div>
                <div className="order-first lg:col-start-2 lg:row-start-1 lg:order-none">
                  <Assignments assignments={course.assignments} />
                </div>
              </div>
            </div>
          ) : !error ? (
            <ActiveCourseNotFound />
          ) : null}
        </Container>
      </main>
    </div>
  );
}
