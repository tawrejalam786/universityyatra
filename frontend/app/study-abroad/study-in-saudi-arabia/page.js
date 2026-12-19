import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInSaudiArabiaHero from '@/components/StudyAbroad/StudyInSaudiArabia/StudyInSaudiArabiaHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInSaudiArabia/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInSaudiArabia/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInSaudiArabia/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInSaudiArabia/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInSaudiArabia/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInSaudiArabia/AdmissionGuide";
import SaudiArabiaFAQ from "@/components/StudyAbroad/StudyInSaudiArabia/SaudiArabiaFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-saudi-arabia" },
  title: "Study in Saudi Arabia for Indian Students 2027–28 | Courses, Fees, Intakes | University Yatra",
  description: "Compare 14 healthcare and luxury business programs in Saudi Arabia for Indian students: fees, intakes and English test needs. Talk to a University Yatra counsellor.",
  keywords: "study in Saudi Arabia, Saudi Arabia institutes, healthcare degrees, luxury business courses, Saudi Arabia student visa",
};

export default function StudyInSaudiArabiaPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInSaudiArabiaHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <SaudiArabiaFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
