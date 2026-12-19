import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInSouthKoreaHero from '@/components/StudyAbroad/StudyInSouthKorea/StudyInSouthKoreaHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInSouthKorea/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInSouthKorea/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInSouthKorea/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInSouthKorea/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInSouthKorea/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInSouthKorea/AdmissionGuide";
import SouthKoreaFAQ from "@/components/StudyAbroad/StudyInSouthKorea/SouthKoreaFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-south-korea" },
  title: "Study in South Korea for Indian Students 2027–28 | Courses, Fees, Intakes | University Yatra",
  description: "Compare 51 programs in South Korea for Indian students: fees, intakes and English test needs. Talk to a University Yatra counsellor.",
  keywords: "study in South Korea, South Korea institutes, South Korea tuition fees, South Korea student visa, scholarships in South Korea",
};

export default function StudyInSouthKoreaPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInSouthKoreaHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <SouthKoreaFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
