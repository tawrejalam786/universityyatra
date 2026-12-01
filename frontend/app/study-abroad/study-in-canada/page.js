import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInCanadaHero from '@/components/StudyAbroad/StudyInCanada/StudyInCanadaHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInCanada/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInCanada/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInCanada/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInCanada/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInCanada/UniversityCarousel";
import DegreeComparison from "@/components/StudyAbroad/StudyInCanada/DegreeComparison";
import CostOfStudyingIndia from "@/components/StudyAbroad/StudyInCanada/CostOfStudyingIndia";
import Testimonials from "@/components/StudyAbroad/StudyInCanada/Testimonials";
import AdmissionGuide from "@/components/StudyAbroad/StudyInCanada/AdmissionGuide";
import CanadaFAQ from "@/components/StudyAbroad/StudyInCanada/CanadaFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-canada" },
  title: 'Study in Canada | Top Universities & Admission Guide - University Yatra',
  description: 'Explore flexible online and on-campus degree programs from top NAAC A+ accredited Canadian universities. Complete Bachelor\'s, Master\'s, and Diploma programs while you work.',
  keywords: 'study in canada, online degree canada, Canadian universities, distance learning canada, online MBA canada, bachelor degree online Canada',
  openGraph: {
    title: 'Study in Canada - Flexible Learning with Recognized Degrees',
    description: 'Pursue Bachelor\'s and Master\'s programs from recognized Canadian universities. Compare multiple universities, WES-recognized options available.',
    type: 'website',
  },
};

export default function StudyInCanadaPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInCanadaHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <CanadaFAQ />

        {/* <DegreeComparison /> */}
        {/* <CostOfStudyingIndia />
        <Testimonials /> */}
        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
