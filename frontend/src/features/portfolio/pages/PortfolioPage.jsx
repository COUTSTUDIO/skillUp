import Hero from '../components/Hero';
import TrustSection from '../components/TrustSection';
import Offerings from '../components/Offerings';
import StudentMarquee from '../components/StudentMarquee';
import FeaturedCourses from '../components/FeaturedCourses';
import LearningExperience from '../components/LearningExperience';
import WhyPlatform from '../components/WhyPlatform';
import Projects from '../components/Projects';
import FinalCTA from '../components/FinalCTA';
import CareerSupport from '../components/CareerSupport';
import EnquiryPopupForm from '../components/EnquiryPopupForm';
import { useState,useEffect } from 'react';
import { onSubmitVisitorDetails } from '../api/portfolio';
import { hasVisitorDetails } from '../../../shared/visitor';
/**
 * PortfolioPage — composition only. Each section owns its own layout and
 * reads its own content, so sections can be reordered or removed from here
 * without touching anything else.
 */
export default function PortfolioPage() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [hasVisitor, setHasVisitor] = useState(hasVisitorDetails);
  useEffect(() => {
    if (!hasVisitorDetails()) {
      setIsEnquiryOpen(true);
    }
  }, []);

  const handleVisitorSubmit = async (payload) => {
    const data = await onSubmitVisitorDetails(payload);
    setHasVisitor(true);
    return data;
  };
  return (
    <>
      <EnquiryPopupForm
        isOpen={isEnquiryOpen}
        onSubmitSuccess={handleVisitorSubmit}
        onClose={() => setIsEnquiryOpen(false)}
      />
        <Hero />
        <TrustSection />
        <CareerSupport />
        <FeaturedCourses setIsEnquiryOpen={setIsEnquiryOpen} />
        <Offerings />
        <StudentMarquee />
        <WhyPlatform />
        <FinalCTA />
    </>
  );
}
