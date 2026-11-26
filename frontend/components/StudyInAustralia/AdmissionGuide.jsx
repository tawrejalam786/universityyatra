import AdmissionGuideLayout from "@/components/common/AdmissionGuideLayout";

const MILESTONES = [
  {
    "step": "01",
    "title": "Profile Assessment & Shortlisting",
    "desc": "Evaluate your GPA, budget, and academic goals to curate an ambitious, target, and safe university list.",
    "time": "Month 1–2",
    "card": "bg-[#6A48D6] text-white"
  },
  {
    "step": "02",
    "title": "GS Statement, LOR & Test Prep",
    "desc": "Craft your Genuine Student (GS) responses, secure faculty recommendations, and finalize English test scores (IELTS/PTE/TOEFL).",
    "time": "Month 3–4",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "title": "Application Filing & CoE",
    "desc": "Submit applications before university deadlines, accept your Offer Letter, pay the tuition deposit, and receive your official Confirmation of Enrolment (CoE).",
    "time": "Month 5–6",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "title": "Student Visa (Subclass 500) & Pre-Departure",
    "desc": "Arrange OSHC (Overseas Student Health Cover), lodge your Subclass 500 visa application, complete biometrics and medicals, and book your flight.",
    "time": "Month 7–8",
    "card": "bg-[#0B7A73] text-white"
  }
];

export default function AdmissionGuide() {
  return (
    <AdmissionGuideLayout
      milestones={MILESTONES}
      heading="Australia Admission"
      description="From university shortlisting to your final Australian Student Visa approval, explore the complete application roadmap."
      helpText="Need help with your 2025–26 application?"
      buttonLabel="Free Plan"
    />
  );
}
