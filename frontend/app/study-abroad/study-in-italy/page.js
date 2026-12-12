import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInItalyHero from '@/components/StudyAbroad/StudyInItaly/StudyInItalyHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInItaly/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInItaly/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInItaly/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInItaly/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInItaly/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInItaly/AdmissionGuide";
import ItalyFAQ from "@/components/StudyAbroad/StudyInItaly/ItalyFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-italy" },
  title: "Study in Italy for Indian Students 2027: Programs, Fees & Visa – University Yatra",
  description: "Explore 64 bachelor's and master's programs in Italy: tuition in EUR, intakes, student visa and post-study options. Book free counselling.",
  keywords: "study in Italy, Italian universities, Italy tuition fees, Italy student visa, scholarships in Italy",
};

export default function StudyInItalyPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInItalyHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <ItalyFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
