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
    "title": "Apply",
    "desc": "Submit academic records, passport and English-test results with your applications; track each decision.",
    "time": "Month 3–4",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "title": "Offer & Student Visa",
    "desc": "Accept your offer, collect the admission notice and JW201/JW202 form, then prepare the X1 visa file.",
    "time": "Month 5–6",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "title": "Arrive & Settle",
    "desc": "Travel for your intake, complete university registration and apply for a study residence permit after arrival.",
    "time": "Month 7–8",
    "card": "bg-[#0B7A73] text-white"
  }
];

export default function AdmissionGuide() {
  return (
    <AdmissionGuideLayout
      milestones={MILESTONES}
      heading="Your China Admission Roadmap"
      description="Shortlist your program, apply, prepare your X1 student visa and plan your September start."
      helpText="Need help with your 2027–28 application?"
      buttonLabel="Free Plan"
    />
  );
}

