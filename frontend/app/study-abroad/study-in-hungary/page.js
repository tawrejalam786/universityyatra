import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInHungaryHero from '@/components/StudyAbroad/StudyInHungary/StudyInHungaryHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInHungary/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInHungary/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInHungary/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInHungary/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInHungary/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInHungary/AdmissionGuide";
import HungaryFAQ from "@/components/StudyAbroad/StudyInHungary/HungaryFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-hungary" },
  title: "Study in Hungary for Indian Students 2027: Programs, Fees & Visa – University Yatra",
  description: "Explore 60 bachelor's, master's and PhD programs in Hungary: tuition in EUR, September intake, residence permit and post-study options. Book free counselling.",
  keywords: "study in Hungary, Hungarian universities, Hungary tuition fees, Hungary student visa, scholarships in Hungary",
};

export default function StudyInHungaryPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInHungaryHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <HungaryFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
