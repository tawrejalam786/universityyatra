import Navbar from "@/components/layout/Navbar";
import UniversityFooter from "@/components/layout/UniversityFooter";
import SopLorHero from "@/components/StudentServices/SopLor/SopLorHero";
import MoreThanDocuments from "@/components/StudentServices/SopLor/MoreThanDocuments";
import OurServices from "@/components/StudentServices/SopLor/OurServices";
import NoAiPromise from "@/components/StudentServices/SopLor/NoAiPromise";
import SopEssentials from "@/components/StudentServices/SopLor/SopEssentials";
import SampleWritingStudio from "@/components/StudentServices/SopLor/SampleWritingStudio";
import SopMistakes from "@/components/StudentServices/SopLor/SopMistakes";
import DocumentTypes from "@/components/StudentServices/SopLor/DocumentTypes";
import AcademicPathways from "@/components/StudentServices/SopLor/AcademicPathways";
import ApplicationProcess from "@/components/StudentServices/SopLor/ApplicationProcess";
import VisaSupport from "@/components/StudentServices/SopLor/VisaSupport";
import ProfileFirst from "@/components/StudentServices/SopLor/ProfileFirst";
import WhoCanBenefit from "@/components/StudentServices/SopLor/WhoCanBenefit";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";
import SopLorFAQ from "@/components/StudentServices/SopLor/SopLorFAQ";
import SopLorConsultationForm from "@/components/StudentServices/SopLor/SopLorConsultationForm";

export const metadata = {
  title: "SOP, LOR & Research Proposal Support | University Yatra",
  description: "Personalised, human guidance for your statement of purpose, letters of recommendation, research proposal and application essays.",
  alternates: { canonical: "/student-services/sop-lor-research-proposal-support" },
};

export default function SopLorSupportPage() {
  return (
    <main>
      <Navbar active="Student Services" />
      <SopLorHero />
      <MoreThanDocuments />
      <OurServices />
      <NoAiPromise />
      <SopEssentials />
      <SampleWritingStudio />
      <SopMistakes />
      <DocumentTypes />
      <AcademicPathways />
      <ApplicationProcess />
      <VisaSupport />
      <ProfileFirst />
      <WhoCanBenefit />
      <SopLorFAQ />
      <div id="consult" className="scroll-mt-24"><SopLorConsultationForm /></div>
      <GlobalEducationCTA sopLorSupport />
      <UniversityFooter />
    </main>
  );
}
