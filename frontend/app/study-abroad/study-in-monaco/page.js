import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInMonacoHero from '@/components/StudyAbroad/StudyInMonaco/StudyInMonacoHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInMonaco/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInMonaco/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInMonaco/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInMonaco/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInMonaco/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInMonaco/AdmissionGuide";
import MonacoFAQ from "@/components/StudyAbroad/StudyInMonaco/MonacoFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-monaco" },
  title: "Study in Monaco for Indian Students 2027–28 | Courses, Fees, Intakes | University Yatra",
  description: "Compare 12 business, finance and luxury management programs in Monaco for Indian students: fees, intakes and duration. Talk to a University Yatra counsellor.",
  keywords: "study in Monaco, Monaco institutes, Monaco tuition fees, Monaco student visa, scholarships in Monaco",
};

export default function StudyInMonacoPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInMonacoHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <MonacoFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
