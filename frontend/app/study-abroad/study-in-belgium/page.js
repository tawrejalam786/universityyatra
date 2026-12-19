import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInBelgiumHero from '@/components/StudyAbroad/StudyInBelgium/StudyInBelgiumHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInBelgium/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInBelgium/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInBelgium/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInBelgium/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInBelgium/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInBelgium/AdmissionGuide";
import BelgiumFAQ from "@/components/StudyAbroad/StudyInBelgium/BelgiumFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-belgium" },
  title: "Study in Belgium for Indian Students 2027–28 | Courses, Fees, Intakes | University Yatra",
  description: "Explore 53 programs at 4 institutions in Belgium. Compare fees, intakes and IELTS needs for Indian students, then talk to a University Yatra counsellor.",
  keywords: "study in Belgium, University of Antwerp, Thomas More, UBI Business School, UCLL, tuition fees",
};

export default function StudyInBelgiumPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInBelgiumHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <BelgiumFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
