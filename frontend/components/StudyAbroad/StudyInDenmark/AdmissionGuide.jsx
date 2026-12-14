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
    "desc": "Prepare academic records, CV and SOP; submit institution applications and pay an application fee where required.",
    "time": "Month 3–4",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "title": "Offer & Tuition",
    "desc": "Receive the admission letter, pay the required tuition, explore scholarships and arrange funds.",
    "time": "Month 5–6",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "title": "Permit & Departure",
    "desc": "Pay the immigration fee, submit the residence permit application and biometrics, then arrange accommodation, insurance and travel.",
    "time": "Month 7–8",
    "card": "bg-[#0B7A73] text-white"
  }
];

export default function AdmissionGuide() {
  return (
    <AdmissionGuideLayout
      milestones={MILESTONES}
      heading="Your Denmark Admission Roadmap"
      description="Shortlist your program, apply, prepare your residence permit and plan your August or September start."
      helpText="Need help with your 2027–28 application?"
      buttonLabel="Free Plan"
    />
  );
}

