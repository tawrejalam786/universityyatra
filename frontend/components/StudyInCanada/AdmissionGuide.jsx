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
    "desc": "Craft compelling Statements of Purpose, secure faculty recommendations, and finalize test scores (IELTS/TOEFL/PTE).",
    "time": "Month 3–4",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "title": "Application Filing, LOA & PAL",
    "desc": "Submit applications before university deadlines, track admission offers, and receive your official Letter of Acceptance (LOA) and Provincial Attestation Letter (PAL).",
    "time": "Month 5–6",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "title": "Study Permit & Pre-Departure",
    "desc": "Secure your GIC and pay first-year tuition, submit your Study Permit application, complete biometrics and medicals, and organize your travel arrangements.",
    "time": "Month 7–8",
    "card": "bg-[#0B7A73] text-white"
  }
];

export default function AdmissionGuide() {
  return (
    <AdmissionGuideLayout
      milestones={MILESTONES}
      heading="Canada Admission"
      description="From university shortlisting to your final Study Permit approval, explore the complete application roadmap."
      helpText="Need help with your 2027–28 application?"
      buttonLabel="Free Plan"
    />
  );
}
