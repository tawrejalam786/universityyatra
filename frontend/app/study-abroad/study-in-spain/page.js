import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInSpainHero from '@/components/StudyAbroad/StudyInSpain/StudyInSpainHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInSpain/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInSpain/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInSpain/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInSpain/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInSpain/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInSpain/AdmissionGuide";
import SpainFAQ from "@/components/StudyAbroad/StudyInSpain/SpainFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-spain" },
  title: "Study in Spain for Indian Students 2027: Programs, Fees & Visa – University Yatra",
  description: "Explore 21 bachelor's and master's programs in Spain: tuition in EUR, intakes, student visa and post-study options. Book free counselling.",
  keywords: "study in Spain, Spanish universities, Spain tuition fees, Spain residence permit, scholarships in Spain",
};

export default function StudyInSpainPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInSpainHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <SpainFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
