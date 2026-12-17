import AdmissionGuideLayout from "@/components/common/AdmissionGuideLayout";

const MILESTONES = [
  {
    "step": "01",
    "title": "Plan & Shortlist",
    "desc": "Review your profile, shortlist universities and choose a suitable intake.",
    "time": "Plan",
    "card": "bg-[#6A48D6] text-white"
  },
  {
    "step": "02",
    "title": "Apply",
    "desc": "Prepare documents and your SOP, submit the application and confirm your offer.",
    "time": "Apply",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "title": "Visa",
    "desc": "Prepare proof of funds and the visa or study-permit documents for your campus.",
    "time": "Visa",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "title": "Depart",
    "desc": "Arrange accommodation and travel, then attend university orientation.",
    "time": "Depart",
    "card": "bg-[#0B7A73] text-white"
  }
];

export default function AdmissionGuide() {
  return (
    <AdmissionGuideLayout
      milestones={MILESTONES}
      heading="Your Cyprus Admission Roadmap"
      description="Plan your Cyprus application for January, February, September or October."
      helpText="Need help with your 2027–28 application?"
      buttonLabel="Free Plan"
    />
  );
}

