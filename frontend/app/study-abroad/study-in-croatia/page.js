import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInCroatiaHero from '@/components/StudyAbroad/StudyInCroatia/StudyInCroatiaHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInCroatia/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInCroatia/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInCroatia/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInCroatia/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInCroatia/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInCroatia/AdmissionGuide";
import CroatiaFAQ from "@/components/StudyAbroad/StudyInCroatia/CroatiaFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-croatia" },
  title: "Study in Croatia for Indian Students 2027–28 | Courses, Fees, Intakes | University Yatra",
  description: "Explore 4 programs at RIT Croatia in Zagreb and Dubrovnik. Compare fees, intake and IELTS needs for Indian students, then talk to a University Yatra counsellor.",
  keywords: "study in Croatia, Croatian universities, Croatia tuition fees, Croatia student visa, scholarships in Croatia",
};

export default function StudyInCroatiaPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInCroatiaHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <CroatiaFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
