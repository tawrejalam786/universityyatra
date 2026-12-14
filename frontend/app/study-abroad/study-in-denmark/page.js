import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInDenmarkHero from '@/components/StudyAbroad/StudyInDenmark/StudyInDenmarkHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInDenmark/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInDenmark/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInDenmark/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInDenmark/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInDenmark/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInDenmark/AdmissionGuide";
import DenmarkFAQ from "@/components/StudyAbroad/StudyInDenmark/DenmarkFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-denmark" },
  title: "Study in Denmark for Indian Students 2027–28: Programs, Fees & Permits – University Yatra",
  description: "Explore 27 bachelor's and master's programs in Denmark at SDU and VIA University College: tuition in EUR, August/September intake, residence permit and job-seeking options. Book free counselling.",
  keywords: "study in Denmark, Danish universities, Denmark tuition fees, Denmark student visa, scholarships in Denmark",
};

export default function StudyInDenmarkPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInDenmarkHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <DenmarkFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
