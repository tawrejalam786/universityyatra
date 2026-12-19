import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInVietnamHero from '@/components/StudyAbroad/StudyInVietnam/StudyInVietnamHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInVietnam/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInVietnam/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInVietnam/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInVietnam/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInVietnam/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInVietnam/AdmissionGuide";
import VietnamFAQ from "@/components/StudyAbroad/StudyInVietnam/VietnamFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-vietnam" },
  title: "Study in Vietnam for Indian Students 2027–28 | Courses, Fees, Intakes | University Yatra",
  description: "Compare 53 programs in Vietnam for Indian students at RMIT, British University Vietnam, UEF and Keiser: fees, intakes and English test needs. Talk to a University Yatra counsellor.",
  keywords: "study in Vietnam, RMIT Vietnam, British University Vietnam, UEF, Keiser University Vietnam, tuition fees",
};

export default function StudyInVietnamPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInVietnamHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <VietnamFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
