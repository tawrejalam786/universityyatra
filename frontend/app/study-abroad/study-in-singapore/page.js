import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInSingaporeHero from '@/components/StudyAbroad/StudyInSingapore/StudyInSingaporeHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInSingapore/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInSingapore/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInSingapore/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInSingapore/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInSingapore/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInSingapore/AdmissionGuide";
import SingaporeFAQ from "@/components/StudyAbroad/StudyInSingapore/SingaporeFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-singapore" },
  title: "Study in Singapore for Indian Students 2027–28 | University Yatra",
  description: "Study in Singapore 2027–28: 201 programs at 20 institutions, from NUS degrees to diplomas and certificates. Fees, intakes and scholarships. Free counselling.",
  keywords: "study in Singapore, Singapore universities, Singapore tuition fees, Singapore Student's Pass, scholarships in Singapore",
};

export default function StudyInSingaporePage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInSingaporeHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <SingaporeFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
