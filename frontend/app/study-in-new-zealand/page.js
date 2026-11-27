import Navbar from "@/components/layout/Navbar";
import UniversityFooter from "@/components/layout/UniversityFooter";
import StudyInNewZealandHero from "@/components/StudyInNewZealand/StudyInCanadaHero";
import OnlineDegreeSection from "@/components/StudyInNewZealand/OnlineDegreeSection";
import CoursesSlider from "@/components/StudyInNewZealand/CoursesSlider";
import UniversityCarousel from "@/components/StudyInNewZealand/UniversityCarousel";
import WhatItGetsYou from "@/components/StudyInNewZealand/WhatItGetsYou";
import HowUniversityYatraHelps from "@/components/StudyInNewZealand/HowUniversityYatraHelps";
import AdmissionGuide from "@/components/StudyInNewZealand/AdmissionGuide";
import NewZealandFAQ from "@/components/StudyInNewZealand/CanadaFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";

export const metadata = {
  title: "Study in New Zealand 2027 | Universities, Fees & PSWV",
  description: "Plan your study in New Zealand: programs, 2027 tuition in NZD, scholarships, work rights and post-study work visa. Book free counselling.",
};

export default function StudyInNewZealandPage() {
  return <><Navbar active="Destinations" /><main>
    <StudyInNewZealandHero/>
    <OnlineDegreeSection/>
    <CoursesSlider/>
    <UniversityCarousel country="new-zealand"/>
    <WhatItGetsYou/>
    <HowUniversityYatraHelps/>
    <AdmissionGuide/>
    <NewZealandFAQ/>
    <GlobalEducationCTA/>
  </main><UniversityFooter/></>;
}
