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
    "desc": "Craft compelling Statements of Purpose, secure faculty recommendations, and finalize test scores (IELTS/TOEFL/DELF/TCF).",
    "time": "Month 3–4",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "title": "Application Filing & Campus France",
    "desc": "Submit applications, receive your Admission Letter, and complete your Études en France (EEF) file validation and Campus France interview.",
    "time": "Month 5–6",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "title": "VLS-TS Visa & Pre-Departure",
    "desc": "Submit your France-Visas application, attend your VFS Global biometrics appointment, arrange accommodation and financial proof, and book your flight.",
    "time": "Month 7–8",
    "card": "bg-[#0B7A73] text-white"
  }
];

export default function AdmissionGuide() {
  return (
    <AdmissionGuideLayout
      milestones={MILESTONES}
      heading="France Admission"
      description="Your complete application roadmap, from university shortlisting to your VLS-TS student visa."
      helpText="Need help with your application?"
      buttonLabel="Get Free Plan"
    />
  );
}
