import Navbar from "@/components/layout/Navbar";
import UniversityFooter from "@/components/layout/UniversityFooter";
import StudyInNetherlandsHero from "@/components/StudyAbroad/StudyInNetherlands/StudyInNetherlandsHero";
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInNetherlands/OnlineDegreeSection";
import CoursesSlider from "@/components/StudyAbroad/StudyInNetherlands/CoursesSlider";
import UniversityCarousel from "@/components/StudyAbroad/StudyInNetherlands/UniversityCarousel";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInNetherlands/WhatItGetsYou";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInNetherlands/HowUniversityYatraHelps";
import AdmissionGuide from "@/components/StudyAbroad/StudyInNetherlands/AdmissionGuide";
import NetherlandsFAQ from "@/components/StudyAbroad/StudyInNetherlands/NetherlandsFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";

export const metadata = { title: "Study in the Netherlands 2027 | Courses, Fees, Visa", description: "Compare English-taught Dutch degrees for 2027: fees in EUR, visa steps and universities. Book a Free Counselling Session.", alternates: { canonical: "/study-abroad/study-in-netherlands" } };

export default function StudyInNetherlandsPage() {
  return <><Navbar active="Destinations" /><main>
    <StudyInNetherlandsHero />
    <OnlineDegreeSection />
    <CoursesSlider />
    <UniversityCarousel />
    <WhatItGetsYou />
    <HowUniversityYatraHelps />
    <AdmissionGuide />
    <NetherlandsFAQ />
    <GlobalEducationCTA />
  </main><UniversityFooter /></>;
}
