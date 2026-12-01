import AdmissionGuideLayout from "@/components/common/AdmissionGuideLayout";

const MILESTONES = [
  {
    "step": "01",
    "title": "Shortlist and early applications",
    "desc": "Book counselling, check eligibility and pick campuses.",
    "time": "December 2026 to January 2027",
    "card": "bg-[#6A48D6] text-white"
  },
  {
    "step": "02",
    "title": "Documents, tests and scholarships",
    "desc": "Prepare transcripts, statements and English tests where needed.",
    "time": "January to March 2027",
    "card": "bg-[#C81E73] text-white"
  },
  {
    "step": "03",
    "title": "Offers and fee payment",
    "desc": "Compare offers, confirm scholarships in writing and pay through official channels.",
    "time": "March to June 2027",
    "card": "bg-[#FFC72C] text-[#102440]"
  },
  {
    "step": "04",
    "title": "Arrival and orientation",
    "desc": "Start dates depend on the campus; international students also finish visa steps.",
    "time": "July to September 2027",
    "card": "bg-[#0B7A73] text-white"
  }
];

const CAMPUS_DATES = [
  ["UNSW Bengaluru", "August 2027 start; offers issued from 1 December 2026"],
  ["University of Liverpool, Bengaluru", "Semester 1 from July–September 2027; applications open; no deadline published"],
  ["University of Bristol, Mumbai", "Round 1 closed 30 November 2026; confirm later rounds"],
  ["University of York, Mumbai", "Round 1 closed 15 November 2026; applications for 2027 still open"],
  ["University of Aberdeen, Mumbai", "2027 applications open; no dates published"],
  ["Illinois Institute of Technology, Mumbai", "Rolling admissions; scholarship priority round 21 December 2026"],
  ["University of Western Australia, Mumbai and Chennai", "2027–28 intake; dates not yet published"],
  ["Deakin University, GIFT City", "July 2027 intake; applications open"],
  ["University of Wollongong, GIFT City", "July–August 2027 intake; applications open"],
];

export default function AdmissionGuide() {
  return (
    <><AdmissionGuideLayout
      milestones={MILESTONES}
      heading="Your 2027 Admission Guide"
      description="Start in December 2026 if you want a 2027 seat. Several early rounds have already closed, so ask us about later rounds and rolling admissions. Dates change. Confirm each date on the campus's official page before you plan."
      helpText="Ready to plan your 2027 degree in India?"
      buttonLabel="Book a Free Counselling Session"
    />
    <div className="mx-auto max-w-[1180px] px-4 pb-10">
      <details className="rounded-2xl border border-[#D8E5FF] bg-[#F5F9FF] p-5 text-[#0C337B]">
        <summary className="cursor-pointer font-bold">Campus dates published as of 1 December 2026</summary>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">{CAMPUS_DATES.map(([campus, date]) => <div key={campus} className="rounded-xl bg-white p-3"><dt className="font-semibold">{campus}</dt><dd className="mt-1 text-sm">{date}</dd></div>)}</dl>
      </details>
    </div></>
  );
}
