import AdmissionGuideLayout from "@/components/common/AdmissionGuideLayout";

const MILESTONES = [
  {
    "step": "01",
    "time": "10 to 12 months",
    "title": "Shortlist programs",
    "desc": "Book counselling and start language test preparation.",
    "card": "bg-[#6A48D6] text-white"
  },
  {
    "step": "02",
    "time": "8 to 10 months",
    "title": "Prepare and apply",
    "desc": "Collect documents, take your English test and apply via Studielink and the university portal.",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "time": "6 to 8 months",
    "title": "Review offers",
    "desc": "Accept your offer and check scholarship eligibility.",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "time": "4 to 6 months",
    "title": "Prepare for your permit",
    "desc": "Prepare proof of funds. Your university applies to the IND.",
    "card": "bg-[#0B7A73] text-white"
  },
  {
    "step": "05",
    "time": "2 to 3 months",
    "title": "Confirm housing and travel",
    "desc": "Collect your MVV and arrange housing, insurance and flights.",
    "card": "bg-[#6A48D6] text-white"
  },
  {
    "step": "06",
    "time": "Arrival month",
    "title": "Complete arrival steps",
    "desc": "Collect your permit, take a TB test if required and attend orientation.",
    "card": "bg-[#C81E73] text-white"
  }
];

export default function AdmissionGuide() {
  return (
    <AdmissionGuideLayout
      milestones={MILESTONES}
      heading="2027 Admission Timeline & Planning"
      description="Plan backwards from your intake. Confirm your dates with your counsellor."
      helpText="Ready to plan your dates?"
      buttonLabel="Book a Free Counselling Session"
    />
  );
}
