import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInPolandHero from '@/components/StudyAbroad/StudyInPoland/StudyInPolandHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInPoland/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInPoland/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInPoland/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInPoland/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInPoland/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInPoland/AdmissionGuide";
import PolandFAQ from "@/components/StudyAbroad/StudyInPoland/PolandFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-poland" },
  title: "Study in Poland for Indian Students 2027–28 | Courses, Fees, Intakes | University Yatra",
  description: "Explore 42 bachelor's and master's programs at 2 Polish universities for the 2027–28 intake. Compare tuition fees in EUR, campuses and intakes, and get free counselling from University Yatra.",
  keywords: "study in Poland, Polish universities, Poland tuition fees, Poland student visa, scholarships in Poland",
};

export default function StudyInPolandPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInPolandHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <PolandFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
