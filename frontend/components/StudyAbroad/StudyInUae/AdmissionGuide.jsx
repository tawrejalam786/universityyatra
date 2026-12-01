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
    "desc": "Craft compelling Statements of Purpose, secure faculty recommendations, and finalize English proficiency scores (IELTS/TOEFL/PTE).",
    "time": "Month 3–4",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "title": "Application Filing & Offer Letter",
    "desc": "Submit applications before university deadlines, accept your Offer Letter, and pay the tuition deposit to initiate visa sponsorship.",
    "time": "Month 5–6",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "title": "Student Residence Visa & Pre-Departure",
    "desc": "Receive your Entry Permit through your university sponsor, complete medical fitness tests and Emirates ID registration upon arrival, and book your flight.",
    "time": "Month 7–8",
    "card": "bg-[#0B7A73] text-white"
  }
];

export default function AdmissionGuide() {
  return (
    <AdmissionGuideLayout
      milestones={MILESTONES}
      heading="UAE Admission"
      description="From university shortlisting to your final UAE Student Visa approval, explore the complete application roadmap."
      helpText="Need help with your 2027–28 application?"
      buttonLabel="Free Plan"
    />
  );
}
