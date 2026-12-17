import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInGeorgiaHero from '@/components/StudyAbroad/StudyInGeorgia/StudyInGeorgiaHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInGeorgia/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInGeorgia/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInGeorgia/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInGeorgia/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInGeorgia/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInGeorgia/AdmissionGuide";
import GeorgiaFAQ from "@/components/StudyAbroad/StudyInGeorgia/GeorgiaFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-georgia" },
  title: "Study in Georgia for Indian Students 2027–28 | Courses, Fees, Intakes | University Yatra",
  description: "Explore 51 programs at 9 universities in Georgia. Compare fees, intakes and IELTS/PTE needs for Indian students, then talk to a University Yatra counsellor.",
  keywords: "study in Georgia, Georgian universities, Georgia tuition fees, Georgia student visa, scholarships in Georgia",
};

export default function StudyInGeorgiaPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInGeorgiaHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <GeorgiaFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
