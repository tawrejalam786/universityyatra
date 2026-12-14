import AdmissionGuideLayout from "@/components/common/AdmissionGuideLayout";

const MILESTONES = [
  {
    "step": "01",
    "title": "Plan & Shortlist",
    "desc": "Profile evaluation, field and level selection, university shortlisting and English test check.",
    "time": "Month 1–2",
    "card": "bg-[#6A48D6] text-white"
  },
  {
    "step": "02",
    "title": "Apply & Interview",
    "desc": "Prepare academic records, CV, motivation letter and SOP; submit applications and pay fees where required.",
    "time": "Month 3–4",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "title": "Offer & Funding",
    "desc": "Receive the admission certificate, confirm tuition terms, explore scholarships and arrange bank statements.",
    "time": "Month 5–6",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "title": "Visa & Departure",
    "desc": "Book the Hungary residence permit appointment, submit admission, accommodation and insurance proof, then plan departure.",
    "time": "Month 7–8",
    "card": "bg-[#0B7A73] text-white"
  }
];

export default function AdmissionGuide() {
  return (
    <AdmissionGuideLayout
      milestones={MILESTONES}
      heading="Your Hungary Admission Roadmap"
      description="Plan your program, apply, complete pre-enrolment and prepare your visa and departure."
      helpText="Need help with your 2027–28 application?"
      buttonLabel="Free Plan"
    />
  );
}

