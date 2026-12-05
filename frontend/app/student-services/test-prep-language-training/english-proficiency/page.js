import Navbar from "@/components/layout/Navbar";
import UniversityFooter from "@/components/layout/UniversityFooter";
import EnglishProficiencyHero from "@/components/StudentServices/TestPrep/EnglishProficiency/EnglishProficiencyHero";
import EnglishProficiencyDecisionTree from "@/components/StudentServices/TestPrep/EnglishProficiency/EnglishProficiencyDecisionTree";
import EnglishTestComparison from "@/components/StudentServices/TestPrep/EnglishProficiency/EnglishTestComparison";
import CheckBeforeBooking from "@/components/StudentServices/TestPrep/EnglishProficiency/CheckBeforeBooking";
import AcademicYatraDashboardSection from "@/components/StudentServices/TestPrep/EnglishProficiency/AcademicYatraDashboardSection";
import FreeTrialSection from "@/components/StudentServices/TestPrep/EnglishProficiency/FreeTrialSection";
import TestPrepFAQ from "@/components/StudentServices/TestPrep/EnglishProficiency/TestPrepFAQ";
import AlsoExplore from "@/components/StudentServices/TestPrep/EnglishProficiency/AlsoExplore";
import FinalTrialForm from "@/components/StudentServices/TestPrep/EnglishProficiency/FinalTrialForm";

export const metadata = {
  title: "Which English Test? IELTS, PTE, TOEFL | University Yatra",
  description: "Compare IELTS Academic, PTE Academic, TOEFL and Duolingo, see which one your country and university accept, and try a free 5-day live class with Academic Yatra.",
  alternates: { canonical: "/student-services/test-prep-language-training/english-proficiency" },
};

export default function EnglishProficiencyPage() {
  return (
    <>
      <Navbar active="Student Services" />
      <main>
        <EnglishProficiencyHero />
        <EnglishProficiencyDecisionTree />
        <EnglishTestComparison />
        <CheckBeforeBooking />
        <AcademicYatraDashboardSection />
        <FreeTrialSection />
        <TestPrepFAQ />
        <AlsoExplore />
        <FinalTrialForm />
      </main>
      <UniversityFooter />
    </>
  );
}
