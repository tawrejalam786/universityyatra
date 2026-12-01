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
    "desc": "Craft compelling Statements of Purpose, secure faculty recommendations, and finalize English test scores (IELTS/TOEFL/PTE/Duolingo).",
    "time": "Month 3–4",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "title": "Application Filing & Offer Letter",
    "desc": "Submit applications before university deadlines, accept your Offer Letter, and pay the tuition deposit to confirm your seat.",
    "time": "Month 5–6",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "title": "Study Visa (AVATS) & Pre-Departure",
    "desc": "Arrange medical insurance and financial proof, submit your Irish 'D' Study Visa via AVATS/VFS, and book your flight.",
    "time": "Month 7–8",
    "card": "bg-[#0B7A73] text-white"
  }
];

export default function AdmissionGuide() {
  return (
    <AdmissionGuideLayout
      milestones={MILESTONES}
      heading="Ireland Admission"
      description="From university shortlisting to your final Irish Study Visa approval, explore the complete application roadmap."
      helpText="Need help with your 2027–28 application?"
      buttonLabel="Free Plan"
    />
  );
}
