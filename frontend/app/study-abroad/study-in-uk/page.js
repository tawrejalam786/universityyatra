import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInUkHero from '@/components/StudyAbroad/StudyInUk/StudyInUkHero';
import OnlineGuideSection from "@/components/StudyAbroad/StudyInUk/OnlineGuideSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInUk/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInUk/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInUk/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInUk/UniversityCarousel";
import CostOfStudyingUk from "@/components/StudyAbroad/StudyInUk/CostOfStudyingUk";
import Testimonials from "@/components/StudyAbroad/StudyInUk/Testimonials";
import AdmissionGuide from "@/components/StudyAbroad/StudyInUk/AdmissionGuide";
import FaqUK from "@/components/StudyAbroad/StudyInUk/USAFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";



export const metadata = {
  title: "Study in UK | Top Universities & Admission Guide - University Yatra",
  description:
    "Explore study opportunities in the UK with University Yatra. Compare universities, undergraduate and postgraduate programs, admission requirements, study destinations, and choose the right pathway for your academic goals.",
  keywords:
    "study in UK, UK universities, study abroad UK, bachelors in UK, masters in UK, UK admission guide, study in United Kingdom, higher education UK, University Yatra",
  openGraph: {
    title: "Study in UK | Universities, Programs & Admission Guidance",
    description:
      "Explore universities, degree programs, and study opportunities across the UK with guidance from University Yatra.",
    type: "website",
  },
};


export default function StudyInUkPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInUkHero />

        <OnlineGuideSection />
        
        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <FaqUK />
        {/* <DegreeComparison /> */}
        {/* <CostOfStudyingUk /> */}
        {/* <Testimonials /> */}
        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
