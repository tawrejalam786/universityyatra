"use client";

import { useState } from "react";
import { BriefcaseBusiness, GraduationCap, Microscope, Plus, Minus, School, Sparkles, UserRound } from "lucide-react";

const profiles = [
  { title: "Undergraduate Applicants", short: "Undergraduate", text: "Students applying for bachelor's programmes in India or abroad.", icon: GraduationCap, color: "bg-[#dce8fb]" },
  { title: "Postgraduate Applicants", short: "Postgraduate", text: "Graduates pursuing master's and advanced coursework programmes.", icon: School, color: "bg-[#e1f1ec]" },
  { title: "MBA & Management Applicants", short: "Management", text: "Students applying to competitive management programmes.", icon: BriefcaseBusiness, color: "bg-[#f3e8d7]" },
  { title: "Research & PhD Applicants", short: "Research & PhD", text: "Applicants who need a focused SOP and research proposal.", icon: Microscope, color: "bg-[#e8e1f5]" },
  { title: "Scholarship Applicants", short: "Scholarship", text: "Students who need strong scholarship essays and statements.", icon: Sparkles, color: "bg-[#f7e4dc]" },
  { title: "Working Professionals", short: "Professionals", text: "Professionals planning their next academic or career step.", icon: UserRound, color: "bg-[#dfeaf0]" },
];

export default function WhoCanBenefit() {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-[#f3f6fc] px-4 py-14 text-[#102d55] sm:px-6 lg:py-18" aria-labelledby="who-can-benefit-title">
      <div className="mx-auto w-full max-w-[1240px] min-w-0">
        <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[1.8px] text-[#1765f5]">Who Can Benefit?</p>
        <h2 id="who-can-benefit-title" className="mb-6 text-[clamp(27px,3vw,38px)] leading-[1.15] font-extrabold tracking-tight">Every Academic Journey Has a Different Story.</h2>

        <div className="hidden h-[325px] min-w-0 gap-2 lg:flex" aria-label="Applicant profiles">
          {profiles.map((profile, index) => {
            const Icon = profile.icon;
            const selected = active === index;
            return <button key={profile.title} type="button" onClick={() => setActive(index)} aria-expanded={selected} className={`relative flex min-w-0 flex-col overflow-hidden rounded-xl p-4 text-left transition-[flex] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765f5] ${selected ? "flex-[5] bg-[#1749af] text-white" : `flex-1 text-[#102d55] hover:brightness-[.97] ${profile.color}`}`}>
              {selected ? <><Icon size={34} strokeWidth={1.7} aria-hidden="true" /><div className="mt-auto"><h3 className="text-[25px] leading-[1.2] font-extrabold">{profile.title}</h3><p className="mt-3 max-w-[440px] text-[17px] leading-[1.4] text-[#e4edff]">{profile.text}</p></div></> : <><Icon size={24} strokeWidth={1.8} aria-hidden="true" /><span className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[14px] font-bold [writing-mode:vertical-rl] rotate-180">{profile.short}</span></>}
            </button>;
          })}
        </div>

        <div className="space-y-2.5 lg:hidden" aria-label="Applicant profiles">
          {profiles.map((profile, index) => <div key={profile.title} className={`overflow-hidden rounded-xl ${active === index ? "bg-[#1749af] text-white" : "bg-white text-[#102d55]"}`}>
            <button type="button" onClick={() => setActive(index)} aria-expanded={active === index} aria-controls={`profile-detail-${index}`} className="flex min-h-[62px] w-full items-center justify-between gap-3 px-4 py-3 text-left text-[16px] font-bold focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1765f5]"><span>{profile.title}</span>{active === index ? <Minus size={18} aria-hidden="true" /> : <Plus size={18} className="text-[#1765f5]" aria-hidden="true" />}</button>
            <p id={`profile-detail-${index}`} hidden={active !== index} className="px-4 pb-4 text-[14px] leading-[1.5] text-[#e4edff]">{profile.text}</p>
          </div>)}
        </div>
      </div>
    </section>
  );
}
