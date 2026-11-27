import AdmissionGuideLayout from "@/components/common/AdmissionGuideLayout";

const MILESTONES = [
  {
    "step": "01",
    "title": "Profile Assessment & Shortlisting",
    "desc": "Review your marks and goals, then shortlist ambitious, target and safe New Zealand universities and programs.",
    "time": "Month 1–2",
    "card": "bg-[#6A48D6] text-white"
  },
  {
    "step": "02",
    "title": "SOP, Recommendations & English Tests",
    "desc": "Prepare your statement of purpose, recommendations and IELTS, PTE or another accepted English test.",
    "time": "Month 3–4",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "title": "Applications & Offer of Place",
    "desc": "Submit applications, track offers and accept an Offer of Place from an approved New Zealand institution.",
    "time": "Month 5–6",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "title": "Funds, Visa, Insurance & Travel",
    "desc": "Plan tuition and living funds, complete visa requirements, arrange health and travel insurance, then book travel.",
    "time": "Month 7–8",
    "card": "bg-[#0B7A73] text-white"
  }
];

export default function AdmissionGuide() {
  return (
    <AdmissionGuideLayout
      milestones={MILESTONES}
      heading="New Zealand Admission"
      description="Plan your February or July 2027 intake, from shortlisting to your Offer of Place, student visa and travel."
      helpText="Need help with your 2027 application?"
      buttonLabel="Free Plan"
    />
  );
}
