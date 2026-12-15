import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInChinaHero from '@/components/StudyAbroad/StudyInChina/StudyInChinaHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInChina/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInChina/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInChina/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInChina/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInChina/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInChina/AdmissionGuide";
import ChinaFAQ from "@/components/StudyAbroad/StudyInChina/ChinaFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-china" },
  title: "Study in China for Indian Students 2027–28: Programs, Fees & Work Rules – University Yatra",
  description: "Explore 64 English-taught bachelor's and master's programs in China at 3 universities: fees, September intake, student visa and work rules. Book free counselling.",
  keywords: "study in China, China universities, China tuition fees, China student visa, scholarships in China",
};

export default function StudyInChinaPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInChinaHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <ChinaFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
