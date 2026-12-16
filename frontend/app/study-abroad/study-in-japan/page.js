import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInJapanHero from '@/components/StudyAbroad/StudyInJapan/StudyInJapanHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInJapan/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInJapan/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInJapan/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInJapan/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInJapan/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInJapan/AdmissionGuide";
import JapanFAQ from "@/components/StudyAbroad/StudyInJapan/JapanFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-japan" },
  title: "Study in Japan for Indian Students 2027–28 | Courses, Fees, Intakes | University Yatra",
  description: "Explore 11 bachelor's and master's programs at 3 universities in Japan for the 2027–28 intake. Compare tuition fees, campuses and intakes, and get free counselling from University Yatra.",
  keywords: "study in Japan, Japanese universities, Japan tuition fees, Japan student visa, scholarships in Japan",
};

export default function StudyInJapanPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInJapanHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <JapanFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
