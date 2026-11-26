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
    "title": "SOP, LOR & Test Prep",
    "desc": "Craft compelling Statements of Purpose, secure faculty recommendations, and finalize test scores (IELTS/PTE).",
    "time": "Month 3–4",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "title": "Application Filing & CAS",
    "desc": "Submit applications before UCAS or university deadlines, track admission offers, and receive your official CAS (Confirmation of Acceptance for Studies).",
    "time": "Month 5–6",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "title": "Student Visa & Pre-Departure",
    "desc": "Pay the Immigration Health Surcharge (IHS), submit your UK Student Visa application, gather financial maintenance funds, and book your flight.",
    "time": "Month 7–8",
    "card": "bg-[#0B7A73] text-white"
  }
];

export default function AdmissionGuide() {
  return (
    <AdmissionGuideLayout
      milestones={MILESTONES}
      heading="UK Admission"
      description="From university shortlisting to your final UK Student Visa approval, explore the complete application roadmap."
      helpText="Need help with your 2025–26 application?"
      buttonLabel="Free Plan"
    />
  );
}
