import AdmissionGuideLayout from "@/components/common/AdmissionGuideLayout";

const MILESTONES = [
  {
    "step": "01",
    "title": "Plan & Shortlist",
    "desc": "Free counselling, program and city shortlisting, test planning and document collection.",
    "time": "Month 1–2",
    "card": "bg-[#6A48D6] text-white"
  },
  {
    "step": "02",
    "title": "Apply & Interview",
    "desc": "Submit applications, complete required tests or interviews and receive offers.",
    "time": "Month 3–4",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "title": "Pre-Enrol & Prepare Funds",
    "desc": "Accept your offer, complete Universitaly where required, and prepare funds and any requested Declaration of Value.",
    "time": "Month 5–6",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "title": "Visa & Departure",
    "desc": "Book the visa appointment, submit your file and arrange insurance, accommodation and travel.",
    "time": "Month 7–8",
    "card": "bg-[#0B7A73] text-white"
  }
];

export default function AdmissionGuide() {
  return (
    <AdmissionGuideLayout
      milestones={MILESTONES}
      heading="Italy Admission"
      description="Plan your program, apply, complete pre-enrolment and prepare your visa and departure."
      helpText="Need help with your 2027–28 application?"
      buttonLabel="Free Plan"
    />
  );
}
