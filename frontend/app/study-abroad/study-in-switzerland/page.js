import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInSwitzerlandHero from '@/components/StudyAbroad/StudyInSwitzerland/StudyInSwitzerlandHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInSwitzerland/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInSwitzerland/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInSwitzerland/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInSwitzerland/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInSwitzerland/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInSwitzerland/AdmissionGuide";
import SwitzerlandFAQ from "@/components/StudyAbroad/StudyInSwitzerland/SwitzerlandFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-switzerland" },
  title: "Study in Switzerland for Indian Students 2027–28 | Courses, Fees, Intakes | University Yatra",
  description: "Explore 66 bachelor's, master's and diploma programs at 16 Swiss institutes for the 2027–28 intake. Compare tuition fees in CHF, campuses and intakes, and get free counselling from University Yatra.",
  keywords: "study in Switzerland, Swiss universities, Switzerland tuition fees, Switzerland student visa, scholarships in Switzerland",
};

export default function StudyInSwitzerlandPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInSwitzerlandHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <SwitzerlandFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
