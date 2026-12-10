import { useEffect, useState } from 'react';
import { Container, Section, SectionHeading } from '../../../../components/ui';
import { CourseCard, getCourses } from '../../../courses';
import { featuredCourses } from '../../../courses/data/featuredCourses';

function addThumbnailFallback(course) {
  const fallback = featuredCourses.find((featuredCourse) =>
    featuredCourse.category === course.category
  )?.image;

  return fallback ? { ...course, fallbackImage: fallback } : course;
}

/**
 * FeaturedCourses — the programme showcase.
 * `meta` states the real seat situation rather than acting as an eyebrow.
 */
export default function FeaturedCourses({ setIsEnquiryOpen }) {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const categories = [...new Set(courses.map((course) => course.category).filter(Boolean))];
  const visibleCourses = activeCategory === 'all'
    ? courses
    : courses.filter((course) => course.category === activeCategory);

  useEffect(() => {
    let active = true;

    getCourses()
      .then((results) => {
        if (active) setCourses(results.map(addThumbnailFallback));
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

  return (
    <Section id="courses" tone="surface" labelledBy="courses-heading" className="section-grid course-catalog">
      <Container>
        <div className="flex flex-col items-center text-center">
          <SectionHeading
            id="courses-heading"
            meta="Online and offline programmes"
            title="Pick the one that matches the work you want to do"
            description="Compare course content, learning mode, duration, fees, and the practical support included in each program."
            className="max-w-4xl"
          />
        </div>

        <ul className="course-catalog__filters mt-10 flex flex-wrap justify-center gap-2" aria-label="Course categories">
          <li>
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              aria-pressed={activeCategory === 'all'}
              className={`type-small inline-flex rounded-pill border px-4 py-2 font-medium transition-[background-color,border-color,color,box-shadow] duration-fast ease-standard ${activeCategory === 'all' ? 'border-primary bg-primary text-foreground shadow-lifted' : 'border-border-strong bg-background text-muted hover:border-foreground hover:text-foreground'}`}
            >
              All Courses
            </button>
          </li>
          {categories.map((category) => (
            <li key={category}>
              <button
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`type-small inline-flex rounded-pill border px-4 py-2 font-medium transition-[background-color,border-color,color,box-shadow] duration-fast ease-standard ${activeCategory === category ? 'border-primary bg-primary text-foreground shadow-lifted' : 'border-border-strong bg-background text-muted hover:border-foreground hover:text-foreground'}`}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>

        {error && (
          <p role="alert" className="mt-6 text-center text-small text-red-700">
            {error}
          </p>
        )}
        {isLoading && (
          <p role="status" className="mt-10 text-center text-small text-muted">
            Loading courses…
          </p>
        )}
        {!isLoading && !error && visibleCourses.length === 0 && (
          <p role="status" className="mt-10 text-center text-small text-muted">
            No courses are available right now.
          </p>
        )}
        <ul className="mt-10 grid  max-w-full gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {visibleCourses.map((course, index) => (
            <li key={course.title}>
              <CourseCard course={course} index={index} setIsEnquiryOpen={setIsEnquiryOpen} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
