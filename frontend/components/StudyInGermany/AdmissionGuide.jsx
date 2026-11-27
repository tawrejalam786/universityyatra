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
    "title": "SOP, LOR & Language Prep",
    "desc": "Craft compelling Statements of Purpose, secure faculty recommendations, and finalize English/German test scores (IELTS/TOEFL/TestDaF).",
    "time": "Month 3–4",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "title": "Application Filing & Admission Letter",
    "desc": "Submit applications via uni-assist or direct university portals, track deadlines, and receive your official University Admission Letter.",
    "time": "Month 5–6",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "title": "Blocked Account & Visa Process",
    "desc": "Set up your Sperrkonto (Blocked Account) for financial proof, book your German embassy visa appointment, and plan your pre-departure.",
    "time": "Month 7–8",
    "card": "bg-[#0B7A73] text-white"
  }
];

export default function AdmissionGuide() {
  return (
    <AdmissionGuideLayout
      milestones={MILESTONES}
      heading="Germany Admission"
      description="From university shortlisting to your final German student visa approval, explore the complete application roadmap."
      helpText="Need help with your 2027–28 application?"
      buttonLabel="Free Plan"
    />
  );
}
