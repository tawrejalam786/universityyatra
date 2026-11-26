import AdmissionGuideLayout from "@/components/common/AdmissionGuideLayout";

const MILESTONES = [
  {
    "step": "01",
    "title": "Profile Assessment & Shortlisting",
    "desc": "Evaluate your academic eligibility (such as NEET/PCM/PCB scores), budget, and goals to curate your Russian university list.",
    "time": "Month 1–2",
    "card": "bg-[#6A48D6] text-white"
  },
  {
    "step": "02",
    "title": "Document Translation & Verification",
    "desc": "Prepare academic transcripts, passport copies, notarized translations, and required admission applications.",
    "time": "Month 3–4",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "title": "Application Filing & Official Invitation",
    "desc": "Submit your application, secure admission confirmation, and receive your official Ministry (MVD) / University Invitation Letter.",
    "time": "Month 5–6",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "title": "Student Visa & Pre-Departure",
    "desc": "Complete medical clearances (including HIV test), submit your Russian student visa application through VFS, and book your travel.",
    "time": "Month 7–8",
    "card": "bg-[#0B7A73] text-white"
  }
];

export default function AdmissionGuide() {
  return (
    <AdmissionGuideLayout
      milestones={MILESTONES}
      heading="Russia Admission"
      description="From university shortlisting to your final Russian Student Visa approval, explore the complete application roadmap."
      helpText="Need help with your 2025–26 application?"
      buttonLabel="Free Plan"
    />
  );
}
