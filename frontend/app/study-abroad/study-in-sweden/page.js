import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInSwedenHero from '@/components/StudyAbroad/StudyInSweden/StudyInSwedenHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInSweden/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInSweden/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInSweden/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInSweden/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInSweden/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInSweden/AdmissionGuide";
import SwedenFAQ from "@/components/StudyAbroad/StudyInSweden/SwedenFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-sweden" },
  title: "Study in Sweden for Indian Students 2027–28 | Courses, Fees, Intakes | University Yatra",
  description: "Explore 61 bachelor's and master's programs at 8 Swedish universities for the 2027–28 intake. Compare tuition fees, campuses and August intake, and get free counselling from University Yatra.",
  keywords: "study in Sweden, Swedish universities, Sweden tuition fees, Sweden student visa, scholarships in Sweden",
};

export default function StudyInSwedenPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInSwedenHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <SwedenFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
