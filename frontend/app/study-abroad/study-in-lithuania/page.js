import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInLithuaniaHero from '@/components/StudyAbroad/StudyInLithuania/StudyInLithuaniaHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInLithuania/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInLithuania/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInLithuania/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInLithuania/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInLithuania/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInLithuania/AdmissionGuide";
import LithuaniaFAQ from "@/components/StudyAbroad/StudyInLithuania/LithuaniaFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-lithuania" },
  title: "Study in Lithuania for Indian Students 2027–28 | Courses, Fees, Intakes | University Yatra",
  description: "Compare 60 programs in Lithuania for Indian students: fees, September intake and English test needs. Talk to a University Yatra counsellor.",
  keywords: "study in Lithuania, Lithuania institutes, Lithuania tuition fees, Lithuania student visa, scholarships in Lithuania",
};

export default function StudyInLithuaniaPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInLithuaniaHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <LithuaniaFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
