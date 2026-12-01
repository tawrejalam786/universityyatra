import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInFranceHero from '@/components/StudyAbroad/StudyInFrance/StudyInFranceHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInFrance/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInFrance/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInFrance/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInFrance/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInFrance/UniversityCarousel";
import DegreeComparison from "@/components/StudyAbroad/StudyInFrance/DegreeComparison";
import CostOfStudyingIndia from "@/components/StudyAbroad/StudyInFrance/CostOfStudyingIndia";
import Testimonials from "@/components/StudyAbroad/StudyInFrance/Testimonials";
import AdmissionGuide from "@/components/StudyAbroad/StudyInFrance/AdmissionGuide";
import FranceFAQ from "@/components/StudyAbroad/StudyInFrance/FranceFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  title: 'Study in France | Top Universities & Admission Guide - University Yatra',
  description: 'Explore France\'s prestigious universities, diverse academic programmes, and rich culture. Complete Bachelor\'s, Master\'s, and PhD programs with LMD framework recognition.',
  keywords: 'study in france, french universities, grandes écoles, study abroad france, master in france, bachelor degree france, french education',
  openGraph: {
    title: 'Study in France - Excellence in Education and Culture',
    description: 'Pursue Bachelor\'s and Master\'s programs from prestigious French universities. LMD framework, research excellence, and European academic exposure.',
    type: 'website',
  },
};

export default function StudyInFrancePage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInFranceHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <FranceFAQ />

        {/* <DegreeComparison /> */}
        {/* <CostOfStudyingIndia />
        <Testimonials /> */}
        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
