import AdmissionGuideLayout from "@/components/common/AdmissionGuideLayout";

const MILESTONES = [
  {
    "step": "01",
    "title": "Profile Assessment & Shortlisting",
    "desc": "We review your profile, budget and goals and shortlist Spanish programs.",
    "time": "Month 1–2",
    "card": "bg-[#6A48D6] text-white"
  },
  {
    "step": "02",
    "title": "SOP, Documents & Test Prep",
    "desc": "Prepare your SOP, LOR, transcripts, required tests and document apostille.",
    "time": "Month 3–4",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "title": "Application Filing & Admission Offer",
    "desc": "Submit applications, accept your offer and pay the tuition deposit.",
    "time": "Month 5–6",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "title": "Student Visa & Pre-Departure",
    "desc": "Prepare your student visa, funds proof, insurance, housing and travel.",
    "time": "Month 7–8",
    "card": "bg-[#0B7A73] text-white"
  }
];

export default function AdmissionGuide() {
  return (
    <AdmissionGuideLayout
      milestones={MILESTONES}
      heading="Spain Admission"
      description="From university shortlisting to your student visa and departure, explore the complete application roadmap."
      helpText="Need help with your 2027–28 application?"
      buttonLabel="Free Plan"
    />
  );
}
