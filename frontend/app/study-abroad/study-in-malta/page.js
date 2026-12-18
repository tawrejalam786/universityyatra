import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInMaltaHero from '@/components/StudyAbroad/StudyInMalta/StudyInMaltaHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInMalta/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInMalta/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInMalta/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInMalta/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInMalta/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInMalta/AdmissionGuide";
import MaltaFAQ from "@/components/StudyAbroad/StudyInMalta/MaltaFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-malta" },
  title: "Study in Malta for Indian Students 2027–28 | Courses, Fees, Intakes | University Yatra",
  description: "Compare 119 programs in Malta for Indian students: fees, intakes and IELTS needs. Talk to a University Yatra counsellor.",
  keywords: "study in Malta, Malta institutes, Malta tuition fees, Malta student visa, scholarships in Malta",
};

export default function StudyInMaltaPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInMaltaHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <MaltaFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
