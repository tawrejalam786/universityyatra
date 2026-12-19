import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInSriLankaHero from '@/components/StudyAbroad/StudyInSriLanka/StudyInSriLankaHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInSriLanka/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInSriLanka/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInSriLanka/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInSriLanka/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInSriLanka/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInSriLanka/AdmissionGuide";
import SriLankaFAQ from "@/components/StudyAbroad/StudyInSriLanka/SriLankaFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-sri-lanka" },
  title: "Study in Sri Lanka for Indian Students 2027–28 | Courses, Fees, Intakes | University Yatra",
  description: "Compare 66 programs in Sri Lanka for Indian students at SLIIT, Curtin Colombo and ECU: fees, intakes and English test needs. Talk to a University Yatra counsellor.",
  keywords: "study in Sri Lanka, SLIIT, Curtin University Colombo, ECU Sri Lanka, tuition fees, student visa",
};

export default function StudyInSriLankaPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInSriLankaHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <SriLankaFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
