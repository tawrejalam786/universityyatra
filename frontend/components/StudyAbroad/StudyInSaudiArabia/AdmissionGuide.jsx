import AdmissionGuideLayout from "@/components/common/AdmissionGuideLayout";

const MILESTONES = [
  {
    "step": "01",
    "title": "Plan & Shortlist",
    "desc": "Share your marks and budget, shortlist programs and confirm the September intake.",
    "time": "Plan",
    "card": "bg-[#6A48D6] text-white"
  },
  {
    "step": "02",
    "title": "Apply",
    "desc": "Submit documents, complete any English test and apply to the institute.",
    "time": "Apply",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "title": "Visa",
    "desc": "After your offer and fee payment, prepare your student visa application with institute support.",
    "time": "Visa",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "title": "Depart",
    "desc": "Arrange accommodation and travel, then join campus orientation.",
    "time": "Depart",
    "card": "bg-[#0B7A73] text-white"
  }
];

export default function AdmissionGuide() {
  return (
    <AdmissionGuideLayout
      milestones={MILESTONES}
      heading="Your Saudi Arabia Admission Roadmap"
      description="Plan your Saudi Arabia application for the September intake."
      helpText="Need help with your 2027–28 application?"
      buttonLabel="Free Plan"
    />
  );
}

