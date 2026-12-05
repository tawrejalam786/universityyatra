import Navbar from "@/components/layout/Navbar";
import UniversityFooter from "@/components/layout/UniversityFooter";
import AptitudeEntranceHero from "@/components/StudentServices/TestPrep/AptitudeEntrance/AptitudeEntranceHero";
import AptitudeExamTiles from "@/components/StudentServices/TestPrep/AptitudeEntrance/AptitudeExamTiles";
import AptitudeDecisionTree from "@/components/StudentServices/TestPrep/AptitudeEntrance/AptitudeDecisionTree";
import AptitudeTestComparison from "@/components/StudentServices/TestPrep/AptitudeEntrance/AptitudeTestComparison";
import AptitudeBookingGuide from "@/components/StudentServices/TestPrep/AptitudeEntrance/AptitudeBookingGuide";
import AptitudeEntranceFAQ from "@/components/StudentServices/TestPrep/AptitudeEntrance/AptitudeEntranceFAQ";
import AptitudeAlsoExplore from "@/components/StudentServices/TestPrep/AptitudeEntrance/AptitudeAlsoExplore";
import AcademicYatraDashboardSection from "@/components/StudentServices/TestPrep/AcademicYatraDashboardSection";
import FreeTrialSection from "@/components/StudentServices/TestPrep/EnglishProficiency/FreeTrialSection";
import FinalTrialForm from "@/components/StudentServices/TestPrep/EnglishProficiency/FinalTrialForm";

const aptitudeExams = ["dMAT (Germany)", "GRE", "GMAT", "Digital SAT"];

export const metadata = {
  title: "Which Aptitude Test? GRE, GMAT, SAT, dMAT | University Yatra",
  description: "Find the right test for your degree: GRE, GMAT, Digital SAT or dMAT for Germany. See what each test is, then try a free 5-day live class.",
  alternates: { canonical: "/student-services/test-prep-language-training/aptitude-entrance" },
};

export default function AptitudeEntrancePage() {
  return (
    <>
      <Navbar active="Student Services" />
      <main>
        <AptitudeEntranceHero />
        <AptitudeDecisionTree />
        <AptitudeTestComparison />
        <AptitudeExamTiles />
        <AptitudeBookingGuide />
        <AcademicYatraDashboardSection heading="Prepare with your own dashboard" videoId="" posterSrc="/images/test-prep/student_dashboard_widescreen.webp" />
        <FreeTrialSection trialHref="#book-free-trial" liveClassImage="/images/text-prepration.jpg" />
        <AptitudeEntranceFAQ />
        <AptitudeAlsoExplore />
        <FinalTrialForm exams={aptitudeExams} />
      </main>
      <UniversityFooter />
    </>
  );
}
