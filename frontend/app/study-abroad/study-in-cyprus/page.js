import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInCyprusHero from '@/components/StudyAbroad/StudyInCyprus/StudyInCyprusHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInCyprus/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInCyprus/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInCyprus/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInCyprus/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInCyprus/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInCyprus/AdmissionGuide";
import CyprusFAQ from "@/components/StudyAbroad/StudyInCyprus/CyprusFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-cyprus" },
  title: "Study in Cyprus for Indian Students 2027–28 | Courses, Fees, Intakes | University Yatra",
  description: "Explore 75 programs at 4 universities in Cyprus. Compare fees, intakes and IELTS/PTE needs for Indian students, then talk to a University Yatra counsellor.",
  keywords: "study in Cyprus, Cypriot universities, Cyprus tuition fees, Cyprus student visa, scholarships in Cyprus",
};

export default function StudyInCyprusPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInCyprusHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <CyprusFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
