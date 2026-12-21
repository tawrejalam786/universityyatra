import Navbar from "@/components/layout/Navbar";
import UniversityFooter from "@/components/layout/UniversityFooter";
import AdmissionHero from "@/components/StudentServices/AddmissionApplication/AdmissionHero";
import AbroadChecklist from "@/components/StudentServices/AddmissionApplication/AbroadChecklist";
import AdmissionSupport from "@/components/StudentServices/AddmissionApplication/AdmissionSupport";
import WhyUniversityYatra from "@/components/StudentServices/AddmissionApplication/WhyUniversityYatra";
import VideoLed from "@/components/StudentServices/AddmissionApplication/VideoLed";
import AdmissionFAQ from "@/components/StudentServices/AddmissionApplication/AdmissionFAQ";
import AssessmentForm from "@/components/StudentServices/AddmissionApplication/AssessmentForm";


export const metadata = {
  title: "University Admissions, Visa & Immigration Assistance | University Yatra",
  description:
    "Get personalised support for university applications, admission documents, student visas and immigration planning with University Yatra.",
  keywords: [
    "university admission support",
    "student visa assistance",
    "application documentation",
    "immigration guidance",
    "University Yatra",
  ],
};

export default function AdmissionApplicationPage() {
  return (
    <main className="w-full">
      <Navbar />

      {/*1 Hero Section */}
      <AdmissionHero />
      
      <AbroadChecklist />

      <AdmissionSupport />

      <WhyUniversityYatra />

      <VideoLed />

      <AdmissionFAQ />

      <AssessmentForm />
      
      <UniversityFooter />
    </main>
  );
}
