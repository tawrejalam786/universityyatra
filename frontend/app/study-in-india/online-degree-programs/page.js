import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyIndiaHero from '@/components/StudyInIndia/OnlineDegreePrograms/StudyInIndiaHero';
import OnlineDegreeSection from "@/components/StudyInIndia/OnlineDegreePrograms/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyInIndia/OnlineDegreePrograms/WhatItGetsYou";
import CoursesSlider from "@/components/StudyInIndia/OnlineDegreePrograms/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyInIndia/OnlineDegreePrograms/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyInIndia/OnlineDegreePrograms/UniversityCarousel";
import DegreeComparison from "@/components/StudyInIndia/OnlineDegreePrograms/DegreeComparison";
import CostOfStudyingIndia from "@/components/StudyInIndia/OnlineDegreePrograms/CostOfStudyingIndia";
import Testimonials from "@/components/StudyInIndia/OnlineDegreePrograms/Testimonials";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  title: 'Study in India | Top Universities & Admission Guide - University Yatra',
  description: 'Explore flexible online and on-campus degree programs from top NAAC A+ accredited Indian universities. Complete Bachelor\'s, Master\'s, and Diploma programs while you work.',
  keywords: 'study in india, online degree india, indian universities, distance learning india, online MBA india, bachelor degree online india',
  openGraph: {
    title: 'Study in India - Flexible Learning with Recognized Degrees',
    description: 'Pursue Bachelor\'s and Master\'s programs from recognized Indian universities. Compare multiple universities, WES-recognized options available.',
    type: 'website',
  },
};

export default function StudyInIndiaPage() {
  return (
    <>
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
        <Testimonials />
        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
