import Navbar from "@/components/layout/Navbar";
import UniversityFooter from "@/components/layout/UniversityFooter";
import StudyInNewZealandHero from "@/components/StudyAbroad/StudyInNewZealand/StudyInCanadaHero";
import OnlineDegreeSection from "@/components/StudyAbroad/StudyInNewZealand/OnlineDegreeSection";
import CoursesSlider from "@/components/StudyAbroad/StudyInNewZealand/CoursesSlider";
import UniversityCarousel from "@/components/StudyAbroad/StudyInNewZealand/UniversityCarousel";
import WhatItGetsYou from "@/components/StudyAbroad/StudyInNewZealand/WhatItGetsYou";
import HowUniversityYatraHelps from "@/components/StudyAbroad/StudyInNewZealand/HowUniversityYatraHelps";
import AdmissionGuide from "@/components/StudyAbroad/StudyInNewZealand/AdmissionGuide";
import NewZealandFAQ from "@/components/StudyAbroad/StudyInNewZealand/CanadaFAQ";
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
