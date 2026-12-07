import AdmissionGuideLayout from "@/components/common/AdmissionGuideLayout";

const MILESTONES = [
  {
    "step": "01",
    "time": "December 2026 to February 2027",
    "title": "Shortlist and early applications",
    "desc": "Book counselling, check eligibility and choose universities.",
    "card": "bg-[#6A48D6] text-white"
  },
  {
    "step": "02",
    "time": "February to April 2027",
    "title": "Entrance tests and documents",
    "desc": "Prepare tests such as JEE, CUET or the university's own exam, where they apply.",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "time": "April to June 2027",
    "title": "Offers and fee payment",
    "desc": "Compare offers, confirm scholarships in writing and pay through official channels.",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "time": "July to September 2027",
    "title": "Joining and orientation",
    "desc": "Start dates depend on the university.",
    "card": "bg-[#0B7A73] text-white"
  }
];

const CAMPUS_DATES = [
  [
    "Kalinga University",
    "July · In 2026 the application deadline was 15 April; confirm the 2027 date"
  ],
  [
    "ATLAS SkillTech University",
    "July · In 2026 the deadline was 1 June; confirm the 2027 date"
  ],
  [
    "UDIT",
    "July · Round 1 for 2027 closed 30 November 2026; ask about later rounds"
  ],
  [
    "Masters' Union",
    "June to September, by program · 2026 deadlines were in May to September; confirm 2027 dates"
  ],
  [
    "The Apollo University",
    "September · In 2026 the deadline was 1 August; confirm the 2027 date"
  ],
  [
    "MAHE Pre-Medical",
    "January and August · Deadlines 1 December and 1 July in the 2026 cycle"
  ]
];

export default function AdmissionGuide() {
  return (
    <><AdmissionGuideLayout
      milestones={MILESTONES}
      heading="Your 2027 Admission"
      description="Most Indian universities start in July to September. Deadlines can fall in spring and summer, and some close earlier for scholarships, so start in December 2026."
      helpText="Ready to Choose Your University for 2027?"
      buttonLabel="Book a Free Counselling Session"
    />
    <div className="mx-auto max-w-[1180px] px-4 pb-10">
      <details className="rounded-2xl border border-[#D8E5FF] bg-[#F5F9FF] p-5 text-[#0C337B]">
        <summary className="cursor-pointer font-bold">Intake we see for 2027</summary>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">{CAMPUS_DATES.map(([campus, date]) => <div key={campus} className="rounded-xl bg-white p-3"><dt className="font-semibold">{campus}</dt><dd className="mt-1 text-sm">{date}</dd></div>)}</dl>
        <p className="mt-3 text-sm">Dates change. Confirm each date on the university&apos;s official page before you plan.</p>
      </details>
    </div></>
  );
}
