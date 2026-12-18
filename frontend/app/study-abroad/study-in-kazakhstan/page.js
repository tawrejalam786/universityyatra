import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInKazakhstanHero from '@/components/StudyAbroad/StudyInKazakhstan/StudyInKazakhstanHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInKazakhstan/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInKazakhstan/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInKazakhstan/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInKazakhstan/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInKazakhstan/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInKazakhstan/AdmissionGuide";
import KazakhstanFAQ from "@/components/StudyAbroad/StudyInKazakhstan/KazakhstanFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-kazakhstan" },
  title: "Study in Kazakhstan for Indian Students 2027–28 | Courses, Fees, Intakes | University Yatra",
  description: "Explore 23 English-taught programs at Narxoz University in Almaty. Compare fees, intakes and IELTS needs for Indian students, then talk to a University Yatra counsellor.",
  keywords: "study in Kazakhstan, Narxoz University, Kazakhstan tuition fees, Kazakhstan student visa, scholarships in Kazakhstan",
};

export default function StudyInKazakhstanPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInKazakhstanHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <KazakhstanFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
