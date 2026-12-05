import Navbar from "@/components/layout/Navbar";
import UniversityFooter from "@/components/layout/UniversityFooter";
import TestPrepHero from "@/components/StudentServices/TestPrep/TestPrepHero";
import ConnectedBrandJourney from "@/components/StudentServices/TestPrep/ConnectedBrandJourney";
import DestinationExamExplorer from "@/components/StudentServices/TestPrep/DestinationExamExplorer";
import EnglishProficiencyTests from "@/components/StudentServices/TestPrep/EnglishProficiencyTests";
import AptitudeEntranceTests from "@/components/StudentServices/TestPrep/AptitudeEntranceTests";
import ForeignLanguageTraining from "@/components/StudentServices/TestPrep/ForeignLanguageTraining";
import AcademicYatraDashboardSection from "@/components/StudentServices/TestPrep/AcademicYatraDashboardSection";
import FreeTrialJourney from "@/components/StudentServices/TestPrep/FreeTrialJourney";
import AcademicYatraExperience from "@/components/StudentServices/TestPrep/AcademicYatraExperience";
import TestPrepFAQ from "@/components/StudentServices/TestPrep/TestPrepFAQ";
import FinalTrialForm from "@/components/StudentServices/TestPrep/FinalTrialForm";

export const metadata = {
  title: "Test Preparation & Language Training for Study Abroad | University Yatra",
  description: "Find the right test for your country and course, then try a live class free for 5 days with Academic Yatra.",
  alternates: { canonical: "/student-services/test-prep-language-training" },
};

export default function TestPrepLanguageTrainingPage() {
  return <>
    <Navbar active="Student Services" />
    <main>
      <TestPrepHero />
      <ConnectedBrandJourney />
      <DestinationExamExplorer />
      <EnglishProficiencyTests />
      <AptitudeEntranceTests />
      <ForeignLanguageTraining />
      <AcademicYatraDashboardSection videoId="" posterSrc="/images/test-prep/student_dashboard_widescreen.webp" />
      <FreeTrialJourney />
      <AcademicYatraExperience />
      <TestPrepFAQ />
      <FinalTrialForm />
    </main>
    <UniversityFooter />
  </>;
}
