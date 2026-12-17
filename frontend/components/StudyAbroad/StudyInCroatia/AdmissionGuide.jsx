import AdmissionGuideLayout from "@/components/common/AdmissionGuideLayout";

const MILESTONES = [
  {
    "step": "01",
    "title": "Plan & Shortlist",
    "desc": "Evaluate your profile, choose the program and campus, and check entry requirements.",
    "time": "Plan",
    "card": "bg-[#6A48D6] text-white"
  },
  {
    "step": "02",
    "title": "Apply",
    "desc": "Prepare documents and your SOP, then apply for the September intake.",
    "time": "Apply",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "title": "Visa",
    "desc": "Arrange proof of funds, accommodation and insurance for your residence permit.",
    "time": "Visa",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "title": "Depart",
    "desc": "Arrange travel and housing, and attend your pre-departure briefing.",
    "time": "Depart",
    "card": "bg-[#0B7A73] text-white"
  }
];

export default function AdmissionGuide() {
  return (
    <AdmissionGuideLayout
      milestones={MILESTONES}
      heading="Your Croatia Admission Roadmap"
      description="Plan your RIT Croatia application for the September intake."
      helpText="Need help with your 2027–28 application?"
      buttonLabel="Free Plan"
    />
  );
}

