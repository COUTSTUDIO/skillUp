import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Container } from '../../../components/ui';
import CourseHero from '../components/CourseHero';
import CourseInformation from '../components/CourseInformation';
import CourseOverview from '../components/CourseOverview';
import DemoVideoCard from '../components/DemoVideoCard';
import LiveDemoRequestCard from '../components/LiveDemoRequestCard';
import { getCourseById } from '../api/course';
import EnquiryPopupForm from '../../portfolio/components/EnquiryPopupForm';
import { onSubmitVisitorDetails } from '../../portfolio/api/portfolio';
import { hasVisitorDetails } from '../../../shared/visitor';
import { getCurrentUser } from '../../auth/api/auth';
import { getStudentCourses } from '../../studentDashboard';
import { EnrollPaymentCard, usePayment } from '../../payment';

function VisitorRequired({ onOpen }) {
    return (
        <div className="mx-auto flex max-w-measure-tight flex-col items-center py-16 text-center">
            <h1 className="font-display text-h3 font-semibold tracking-[var(--tracking-heading)]">Submit your details to continue</h1>
            <p className="type-small mt-2 text-muted">Complete the visitor form to view course information and request a live demo.</p>
            <Button className="mt-6" onClick={onOpen}>Open visitor form</Button>
        </div>
    );
}

/** Shown when the URL names a course that is not in the catalogue. */
function CourseNotFound() {
    const navigate = useNavigate();

    return (
        <div className="mx-auto flex max-w-measure-tight flex-col items-center py-16 text-center">
            <h1 className="font-display text-h3 font-semibold tracking-[var(--tracking-heading)]">Course not found</h1>
            <p className="type-small mt-2 text-muted">
                This course does not exist or is no longer available. Head back to see all courses.
            </p>
            <Button variant="outline" className="mt-6" onClick={() => navigate('/')}>
                Back to courses
            </Button>
        </div>
    );
}

/**
 * CourseDetailsPage — /courses/:slug. It owns the page shell and composes
 * course details, live demo request, and Razorpay enrollment payment.
 */
export default function CourseDetailsPage() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [hasVisitor, setHasVisitor] = useState(hasVisitorDetails);
    const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
    const [authUser, setAuthUser] = useState(null);
    const [authChecked, setAuthChecked] = useState(false);
    const [isEnrolled, setIsEnrolled] = useState(false);

    const payment = usePayment({
        onSuccess: () => {
            setIsEnrolled(true);
            navigate('/dashboard#my-courses');
        },
    });

    const handleVisitorSubmit = async (payload) => {
        const data = await onSubmitVisitorDetails(payload);
        setHasVisitor(true);
        setIsEnquiryOpen(false);
        return data;
    };

    useEffect(() => {
        let active = true;

        getCurrentUser()
            .then((data) => {
                if (!active) return;
                if (data?.authenticated && data?.user && (!data.user.role || data.user.role === 'STUDENT')) {
                    setAuthUser(data.user);
                } else {
                    setAuthUser(null);
                }
            })
            .catch(() => {
                if (active) setAuthUser(null);
            })
            .finally(() => {
                if (active) setAuthChecked(true);
            });

        return () => {
            active = false;
        };
    }, []);

    useEffect(() => {
        if (!authChecked) return undefined;

        let active = true;
        const canViewCourse = Boolean(authUser) || hasVisitorDetails();

        if (!canViewCourse) {
            setHasVisitor(false);
            setIsEnquiryOpen(true);
            setIsLoading(false);
            return () => {
                active = false;
            };
        }

        setError('');
        setCourse(null);
        setIsLoading(true);

        const coursePromise = getCourseById(slug);
        const enrollmentsPromise = authUser ? getStudentCourses().catch(() => []) : Promise.resolve([]);

        Promise.all([coursePromise, enrollmentsPromise])
            .then(([result, enrollments]) => {
                if (!active) return;
                setCourse(result);
                const enrolled = Array.isArray(enrollments) && enrollments.some(
                    (item) => (item.courseId || item.id) === result.id,
                );
                setIsEnrolled(enrolled);
            })
            .catch((requestError) => {
                if (active) setError(requestError.message || 'Unable to load this course.');
            })
            .finally(() => {
                if (active) setIsLoading(false);
            });

        return () => {
            active = false;
        };
    }, [slug, hasVisitor, authUser, authChecked]);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    const prefill = authUser
        ? {
            name: authUser.fullName || '',
            email: authUser.email || '',
            contact: authUser.phoneNumber || '',
        }
        : undefined;

    const handleEnrollAction = () => {
        if (isEnrolled && course) {
            navigate(`/dashboard/my-courses/${encodeURIComponent(course.id)}`);
            return;
        }
        if (!authUser) {
            navigate('/login');
            return;
        }
        if (course) document.getElementById('enroll-payment')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    const canViewCourse = Boolean(authUser) || hasVisitor;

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
                    {authChecked && !canViewCourse ? (
                        <VisitorRequired onOpen={() => setIsEnquiryOpen(true)} />
                    ) : error && (
                        <p role="alert" className="mb-6 rounded-md border border-red-300 bg-red-50 p-4 text-small text-red-900">
                            {error}
                        </p>
                    )}
                    {(!authChecked || (canViewCourse && isLoading)) ? (
                        <p role="status" className="py-16 text-center text-muted">Loading course…</p>
                    ) : canViewCourse && (course ? (
                        <div key={course.slug} className="space-y-10">
                            <CourseHero
                                course={course}
                                isEnrolled={isEnrolled}
                                isEnrolling={payment.isBusy}
                                onEnroll={handleEnrollAction}
                                backTo={authUser ? '/dashboard#courses' : '/'}
                            />

                            <div className="grid gap-4 lg:grid-cols-2">
                                <CourseOverview course={course} />
                                <CourseInformation course={course} />
                            </div>

                            <section aria-label="Enrollment options" className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
                                <DemoVideoCard course={course} />
                                <div className="space-y-4">
                                    {isEnrolled ? (
                                        <section className="rounded-lg border border-border bg-background p-6">
                                            <h2 className="font-display text-body font-semibold">You are enrolled</h2>
                                            <p className="type-small mt-1 text-muted">
                                                This course is active on your student dashboard.
                                            </p>
                                            <Button
                                                className="mt-5 w-full"
                                                onClick={() => navigate(`/dashboard/my-courses/${encodeURIComponent(course.id)}`)}
                                            >
                                                Go to course
                                            </Button>
                                        </section>
                                    ) : authUser ? (
                                        <EnrollPaymentCard
                                            course={course}
                                            prefill={prefill}
                                            payment={payment}
                                        />
                                    ) : (
                                        <section className="rounded-lg border border-border bg-background p-6">
                                            <h2 className="font-display text-body font-semibold">Ready to enroll?</h2>
                                            <p className="type-small mt-1 text-muted">
                                                Sign in as a student to pay and unlock this course on your dashboard.
                                            </p>
                                            <Button className="mt-5 w-full" onClick={() => navigate('/login')}>
                                                Sign in to pay &amp; enroll
                                            </Button>
                                        </section>
                                    )}
                                    {!authUser && (
                                        <LiveDemoRequestCard onRequireVisitor={() => setIsEnquiryOpen(true)} />
                                    )}
                                </div>
                            </section>
                        </div>
                    ) : (
                        <CourseNotFound />
                    ))}
                </Container>
            </main>
            <EnquiryPopupForm
                isOpen={isEnquiryOpen}
                onSubmitSuccess={handleVisitorSubmit}
                onClose={() => setIsEnquiryOpen(false)}
            />
        </div>
    );
}
