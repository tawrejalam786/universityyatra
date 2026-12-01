import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyIndiaHero from '@/components/StudyInIndia/ForeignUniversityCampuses/StudyInIndiaHero';
import OnlineDegreeSection from '@/components/StudyInIndia/ForeignUniversityCampuses/OnlineDegreeSection';
import CoursesSlider from '@/components/StudyInIndia/ForeignUniversityCampuses/CoursesSlider';
import UniversityCarousel from '@/components/StudyInIndia/ForeignUniversityCampuses/UniversityCarousel';
import WhatItGetsYou from '@/components/StudyInIndia/ForeignUniversityCampuses/WhatItGetsYou';
import HowUniversityYatraHelps from '@/components/StudyInIndia/ForeignUniversityCampuses/HowUniversityYatraHelps';
import CostOfStudyingIndia from '@/components/StudyInIndia/ForeignUniversityCampuses/CostOfStudyingIndia';
import AdmissionGuide from '@/components/StudyInIndia/ForeignUniversityCampuses/AdmissionGuide';
import DegreeComparison from '@/components/StudyInIndia/ForeignUniversityCampuses/DegreeComparison';
import Testimonials from '@/components/StudyInIndia/ForeignUniversityCampuses/Testimonials';
import GlobalEducationCTA from '@/components/common/GlobalEducationCTA';

export const metadata = {
  title: 'Foreign University Campuses in India 2027 | University Yatra',
  description: 'Earn a UK, Australian or US degree on an approved campus in India. Compare programs, fees in INR and 2027 intakes. Book a free counselling session.',
  keywords: 'foreign university campuses in India, UK university campus in India, Australian university in India, study abroad degree in India, UGC approved foreign university',
  alternates: { canonical: '/study-in-india/foreign-university-campuses' },
};

export default function ForeignUniversityCampusesPage() {
  return <>
    <Navbar active="Destinations" />
    <main>
      <StudyIndiaHero />
      <OnlineDegreeSection />
      <CoursesSlider />
      <UniversityCarousel />
      <WhatItGetsYou />
      <HowUniversityYatraHelps />
      <DegreeComparison />
      <CostOfStudyingIndia />
      {/* <AdmissionGuide /> */}
      <Testimonials />
      <GlobalEducationCTA />
    </main>
    <UniversityFooter />
  </>;
}
