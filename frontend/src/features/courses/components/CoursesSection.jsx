import { useEffect, useState } from 'react';
import { SectionHeader } from '../../../components/ui';
import CourseEmptyState from './CourseEmptyState';
import CourseGrid from './CourseGrid';
import CoursesHeader from './CoursesHeader';
import { getCourses } from '../api/course';

/**
 * CoursesSection — the dashboard's course catalogue: heading, filters and
 * the grid. `isLoading` is false today (data is local); it exists so an API
 * hook can drive the skeleton later without touching the children.
 */
export default function CoursesSection({ enrolledCourseIds } = {}) {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState(null);
  const [category, setCategory] = useState(null);
  const statuses = [...new Set(courses.map((course) => course.status).filter(Boolean))];
  const categories = [...new Set(courses.map((course) => course.category).filter(Boolean))];

  useEffect(() => {
    let active = true;

    getCourses()
      .then((results) => {
        if (active) setCourses(results);
        console.log('Courses fetched successfully:', results);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || 'Unable to load courses.');
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const visibleCourses = courses.filter(
    (course) => (status === null || course.status === status) && (category === null || course.category === category),
  );
  const isFiltered = status !== null || category !== null;

  const resetFilters = () => {
    setStatus(null);
    setCategory(null);
  };

  return (
    <section id="courses" aria-labelledby="courses-title" className="scroll-mt-10">
      <SectionHeader id="courses-title" title="Explore courses" hint="Programmes offered by SkillUp" />

      <div className="mt-4">
        <CoursesHeader
          statuses={statuses}
          categories={categories}
          activeStatus={status}
          activeCategory={category}
          onStatusChange={setStatus}
          onCategoryChange={setCategory}
          resultCount={visibleCourses.length}
        />
      </div>

      <div className="mt-4">
        {error && (
          <p role="alert" className="mb-4 rounded-md border border-red-300 bg-red-50 p-4 text-small text-red-900">
            {error}
          </p>
        )}
        {!isLoading && !error && visibleCourses.length === 0 ? (
          <CourseEmptyState isFiltered={isFiltered} onReset={resetFilters} />
        ) : !error ? (
          <CourseGrid courses={visibleCourses} isLoading={isLoading} enrolledCourseIds={enrolledCourseIds} />
        ) : null}
      </div>
    </section>
  );
}
