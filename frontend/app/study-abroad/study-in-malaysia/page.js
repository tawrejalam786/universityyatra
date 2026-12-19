import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInMalaysiaHero from '@/components/StudyAbroad/StudyInMalaysia/StudyInMalaysiaHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInMalaysia/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInMalaysia/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInMalaysia/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInMalaysia/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInMalaysia/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInMalaysia/AdmissionGuide";
import MalaysiaFAQ from "@/components/StudyAbroad/StudyInMalaysia/MalaysiaFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-malaysia" },
  title: "Study in Malaysia for Indian Students 2027–28 | Courses, Fees, Intakes | University Yatra",
  description: "Compare 184 programs in Malaysia for Indian students: fees, intakes and English test needs. Talk to a University Yatra counsellor.",
  keywords: "study in Malaysia, Malaysia institutes, Malaysia tuition fees, Malaysia student visa, scholarships in Malaysia",
};

export default function StudyInMalaysiaPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInMalaysiaHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <MalaysiaFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
