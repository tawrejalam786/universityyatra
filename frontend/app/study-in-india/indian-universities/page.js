import Navbar from "@/components/layout/Navbar";
import UniversityFooter from "@/components/layout/UniversityFooter";
import StudyInIndiaHero from "@/components/StudyInIndia/StudyIndiaRegular/StudyInIndiaHero";
import OnlineDegreeSection from "@/components/StudyInIndia/StudyIndiaRegular/OnlineDegreeSection";
import CoursesSlider from "@/components/StudyInIndia/StudyIndiaRegular/CoursesSlider";
import UniversityCarousel from "@/components/StudyInIndia/StudyIndiaRegular/UniversityCarousel";
import DegreeComparison from "@/components/StudyInIndia/StudyIndiaRegular/DegreeComparison";
import WhatItGetsYou from "@/components/StudyInIndia/StudyIndiaRegular/WhatItGetsYou";
import HowUniversityYatraHelps from "@/components/StudyInIndia/StudyIndiaRegular/HowUniversityYatraHelps";
import CostOfStudyingIndia from "@/components/StudyInIndia/StudyIndiaRegular/CostOfStudyingIndia";
import AdmissionGuide from "@/components/StudyInIndia/StudyIndiaRegular/AdmissionGuide";
import Testimonials from "@/components/StudyInIndia/StudyIndiaRegular/Testimonials";
import RegularAdmissionsFAQ from "@/components/StudyInIndia/StudyIndiaRegular/RegularAdmissionsFAQ";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";

export const metadata = {
  title: "Study in India 2027: Regular Admission in Top Universities | University Yatra",
  description: "Compare regular on-campus programs at private universities in India. Fees in INR, 2027 intakes and approval details. Book a free counselling session.",
  alternates: { canonical: "/study-in-india/indian-universities" },
};

export default function IndianUniversitiesPage() {
  return (
    <>
      <Navbar />
      <main>
        <StudyInIndiaHero />
        <OnlineDegreeSection />
        <CoursesSlider />
        <UniversityCarousel />
        <DegreeComparison />
        <WhatItGetsYou />
        <AdmissionGuide />
        <HowUniversityYatraHelps />
        <CostOfStudyingIndia />
        <Testimonials />
        <RegularAdmissionsFAQ />
        <GlobalEducationCTA />
      </main>
      <UniversityFooter />
    </>
  );
}
