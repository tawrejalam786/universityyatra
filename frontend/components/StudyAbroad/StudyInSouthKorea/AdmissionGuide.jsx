import AdmissionGuideLayout from "@/components/common/AdmissionGuideLayout";

const MILESTONES = [
  {
    "step": "01",
    "title": "Plan & Shortlist",
    "desc": "Review your profile, shortlist institutes and choose a suitable intake.",
    "time": "Plan",
    "card": "bg-[#6A48D6] text-white"
  },
  {
    "step": "02",
    "title": "Apply",
    "desc": "Prepare documents and your SOP, then apply and confirm the offer and fee.",
    "time": "Apply",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "title": "Visa",
    "desc": "Prepare funds and documents for the D-2 student visa with university admission documents.",
    "time": "Visa",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "title": "Depart",
    "desc": "Arrange housing and travel, then attend university orientation.",
    "time": "Depart",
    "card": "bg-[#0B7A73] text-white"
  }
];

export default function AdmissionGuide() {
  return (
    <AdmissionGuideLayout
      milestones={MILESTONES}
      heading="Your South Korea Admission Roadmap"
      description="Plan your South Korea application for your program’s intake."
      helpText="Need help with your 2027–28 application?"
      buttonLabel="Free Plan"
    />
  );
}

