import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';
import StudyInMauritiusHero from '@/components/StudyAbroad/StudyInMauritius/StudyInMauritiusHero';
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInMauritius/OnlineDegreeSection";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInMauritius/WhatItGetsYou";
import CoursesSlider from "@/components/StudyAbroad/StudyInMauritius/CoursesSlider";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInMauritius/HowUniversityYatraHelps";
import UniversityCarousel from "@/components/StudyAbroad/StudyInMauritius/UniversityCarousel";
import AdmissionGuide from "@/components/StudyAbroad/StudyInMauritius/AdmissionGuide";
import MauritiusFAQ from "@/components/StudyAbroad/StudyInMauritius/MauritiusFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";


export const metadata = {
  alternates: { canonical: "/study-abroad/study-in-mauritius" },
  title: "Study in Mauritius for Indian Students 2027–28 | Courses, Fees, Intakes | University Yatra",
  description: "Compare 73 programs in Mauritius for Indian students: fees, intakes and IELTS needs. Talk to a University Yatra counsellor.",
  keywords: "study in Mauritius, Mauritius institutes, Mauritius tuition fees, Mauritius student visa, scholarships in Mauritius",
};

export default function StudyInMauritiusPage() {
  return (
    <>
      <Navbar active="Destinations" />
      <main>
        <StudyInMauritiusHero />

        <OnlineDegreeSection />

        <CoursesSlider />

        <UniversityCarousel />

        <WhatItGetsYou />

        <HowUniversityYatraHelps />

        <AdmissionGuide />

        <MauritiusFAQ />

        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
