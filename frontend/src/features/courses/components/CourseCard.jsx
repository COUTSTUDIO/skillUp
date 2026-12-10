import { Badge } from '../../../components/ui';
import CourseThumb from './CourseThumb';
import Icon from '../../../components/ui/Icon';
import { toSlug } from '../data/coursesData';
import { useLocation, useNavigate } from 'react-router-dom';
import { getVisitorId } from '../../../shared/visitor';
import { formatLabel } from '../utils/courseFormats';
/**
 * CourseCard — one course in the dashboard catalogue. The whole card is
 * clickable through a "stretched link" on the title: the title is the only
 * real link (so screen readers hear one link per card, named after the
 * course), and its ::after covers the card. The "View course" text is a
 * visual cue only.
 */
export default function CourseCard({ course, setIsEnquiryOpen, isEnrolled = false }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { title, category, description, level, duration, format, price, status, image, fallbackImage, accent } = course;
  const slug = course.slug ?? toSlug(title);
  const handleClick = () => {
    if (isEnrolled && course.id) {
      navigate(`/dashboard/my-courses/${encodeURIComponent(course.id)}`);
      return;
    }
    const visitorId = getVisitorId();
    if (!visitorId && setIsEnquiryOpen) {
      setIsEnquiryOpen(true);
      return;
    }
    const visitorQuery = visitorId ? `?id=${encodeURIComponent(visitorId)}` : '';
    const coursePath = encodeURIComponent(course.id ?? slug);
    navigate(`${pathname.startsWith('/dashboard') ? '/dashboard/courses' : '/courses'}/${coursePath}${visitorQuery}`);
  };

  return (
    <article onClick={handleClick} className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background transition-[border-color,transform] duration-normal ease-standard hover:-translate-y-1 hover:border-border-strong">
      <div className="p-2">
        <CourseThumb image={image} fallbackImage={fallbackImage} accent={accent} className="h-40 rounded-md">
          <span className="type-caption absolute left-2 top-2 inline-flex items-center gap-1 rounded-pill bg-background-translucent px-2.5 py-0.5 font-medium text-foreground backdrop-blur-sm">
            <Icon name="level" size={13} />
            {level}
          </span>
        </CourseThumb>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-2">
        <div className="flex items-center justify-between gap-2">
          <span className="type-caption font-semibold uppercase tracking-[0.1em] text-secondary-deep">
            {category}
          </span>
          <Badge>{isEnrolled ? 'Enrolled' : status}</Badge>
        </div>

        <h3 className="mt-3 line-clamp-2 font-display text-body font-semibold leading-snug tracking-[var(--tracking-heading)]">
          {title}
        </h3>

        <p className="type-small mt-2 line-clamp-2 text-muted">{description}</p>

        <dl className="type-caption mb-4 mt-3 flex flex-wrap gap-x-4 gap-y-1">
          <div className="flex items-center gap-1.5">
            <dt className="sr-only">Duration</dt>
            <Icon name="clock" size={14} className="text-muted" />
            <dd className="font-medium text-foreground">{duration}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt className="sr-only">Format</dt>
            <Icon name="monitor" size={14} className="text-muted" />
            <dd className="font-medium text-foreground">{formatLabel(format)}</dd>
          </div>
        </dl>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-3">
          <span className="font-display text-body font-semibold">{price}</span>
          <span aria-hidden="true" className="type-small inline-flex items-center gap-1.5 font-medium">
            <span className="border-b border-border-strong pb-0.5 transition-colors duration-fast ease-standard group-hover:border-foreground">
              {isEnrolled ? 'Go to course' : 'View course'}
            </span>
            <Icon name="arrowRight" size={14} className="transition-transform duration-normal ease-standard group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
