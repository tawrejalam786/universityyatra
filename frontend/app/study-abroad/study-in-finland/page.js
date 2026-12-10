import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInFinlandHero from '@/components/StudyAbroad/StudyInFinland/StudyInFinlandHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInFinland/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInFinland/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInFinland/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInFinland/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInFinland/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInFinland/AdmissionGuide";
import FinlandFAQ from "@/components/StudyAbroad/StudyInFinland/FinlandFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-finland" },
  title: "Study in Finland for Indian Students 2027: Programs, Fees & Work Permit – University Yatra",
  description: "Explore 29 bachelor's and master's programs in Finland: tuition in EUR, intakes, residence permit and 2-year post-study work permit. Book free counselling.",
  keywords: "study in Finland, Finnish universities, Finland tuition fees, Finland residence permit, scholarships in Finland",
};

export default function StudyInFinlandPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInFinlandHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <FinlandFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
