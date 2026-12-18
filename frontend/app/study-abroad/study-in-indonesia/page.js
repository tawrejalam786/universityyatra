import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInIndonesiaHero from '@/components/StudyAbroad/StudyInIndonesia/StudyInIndonesiaHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInIndonesia/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInIndonesia/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInIndonesia/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInIndonesia/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInIndonesia/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInIndonesia/AdmissionGuide";
import IndonesiaFAQ from "@/components/StudyAbroad/StudyInIndonesia/IndonesiaFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-indonesia" },
  title: "Study in Indonesia for Indian Students 2027–28 | Courses, Fees, Intakes | University Yatra",
  description: "Explore 13 programs at 2 international campuses in Indonesia. Compare fees, intakes and IELTS/PTE needs for Indian students, then talk to a University Yatra counsellor.",
  keywords: "study in Indonesia, Indonesian universities, Indonesia tuition fees, Indonesia student visa, scholarships in Indonesia",
};

export default function StudyInIndonesiaPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInIndonesiaHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <IndonesiaFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
