"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Flag, Globe2, GraduationCap, Info } from "lucide-react";

const destinations = [
  {
    id: "canada",
    name: "Canada",
    flag: "ca",
    admission: ["IELTS Academic", "PTE Academic", "TOEFL", "Duolingo"],
    admissionNote: "Duolingo (varies by college)",
    immigration: ["IELTS General", "CELPIP", "PTE Core"],
    alsoCheck: "French (Quebec and PR points), GRE or GMAT for some programs",
  },
  {
    id: "usa",
    name: "USA",
    flag: "us",
    admission: ["TOEFL", "IELTS Academic", "PTE Academic", "Duolingo"],
    alsoCheck: "GRE or GMAT for many MS and MBA programs, Digital SAT for undergraduate",
  },
  {
    id: "uk",
    name: "UK",
    flag: "gb",
    admission: ["IELTS Academic", "PTE Academic", "TOEFL"],
    admissionNote: "TOEFL (depends on the university)",
    alsoCheck: "Visa rules may need a specific approved test version. Confirm before booking.",
  },
  {
    id: "australia",
    name: "Australia",
    flag: "au",
    admission: ["IELTS Academic", "PTE Academic", "TOEFL"],
    alsoCheck: "Visa rules apply. Confirm before booking.",
  },
  {
    id: "germany",
    name: "Germany",
    flag: "de",
    admission: ["IELTS", "TOEFL", "German"],
    admissionNote: "IELTS or TOEFL for English-taught programs, German for German-taught programs",
    alsoCheck: "dMAT for selected Master's applicants, GRE or GMAT for some programs",
  },
  {
    id: "france",
    name: "France",
    flag: "fr",
    admission: ["French", "IELTS", "TOEFL"],
    admissionNote: "French for French-taught programs, IELTS or TOEFL for English-taught programs",
  },
  {
    id: "ireland",
    name: "Ireland",
    flag: "ie",
    admission: ["IELTS Academic", "PTE Academic", "TOEFL", "Duolingo"],
  },
  {
    id: "new-zealand",
    name: "New Zealand",
    flag: "nz",
    admission: ["IELTS Academic", "PTE Academic", "TOEFL", "Duolingo"],
  },
];

function CountryFlag({ code, name, large = false }) {
  const [failed, setFailed] = useState(false);
  const size = large ? "h-[42px] w-14" : "h-[21px] w-7 lg:h-[27px] lg:w-9";

  if (failed) {
    return <span className={`inline-flex shrink-0 items-center justify-center rounded-[4px] bg-[#E8F0FE] text-[#1765F5] ${size}`} role="img" aria-label={`${name} flag unavailable`}><Flag size={large ? 22 : 15} aria-hidden="true" /></span>;
  }

  return (
    // The flag CDN is already used by the navbar; native img also allows an on-error fallback.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/80x60/${code}.png`}
      srcSet={`https://flagcdn.com/160x120/${code}.png 2x`}
      width={large ? 56 : 36}
      height={large ? 42 : 27}
      alt=""
      onError={() => setFailed(true)}
      className={`shrink-0 rounded-[4px] object-cover ring-1 ring-black/5 ${size}`}
      loading="lazy"
    />
  );
}

function ExamGroup({ title, icon: Icon, exams, note }) {
  return (
    <div className="border-b border-[#E4EBF5] pb-4 last:border-b-0 last:pb-0">
      <div className="flex items-center gap-2 text-[#0C337B]"><Icon size={18} aria-hidden="true" /><h4 className="text-[14px] font-bold sm:text-[15px]">{title}</h4></div>
      <div className="mt-2.5 flex flex-wrap gap-1.5 sm:gap-2">
        {exams.map((exam) => <span key={exam} className="rounded-full border border-[#C8DBFB] bg-[#F2F7FF] px-2.5 py-1 text-[11px] font-semibold text-[#0C337B] sm:text-xs">{exam}</span>)}
      </div>
      {note && <p className="mt-2.5 text-[12px] leading-5 text-[#64748B] sm:text-[13px]">{note}</p>}
    </div>
  );
}

export default function DestinationExamExplorer() {
  const [selectedId, setSelectedId] = useState("canada");
  const reduceMotion = useReducedMotion();
  const selected = destinations.find((destination) => destination.id === selectedId);

  return (
    <section aria-labelledby="destination-exam-heading" className="bg-[#F3F6FC] px-3 py-7 text-[#102D55] min-[390px]:px-4 sm:px-6 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-[760px]">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.13em] text-[#1765F5]">Destination-wise exam guide</p>
          <h2 id="destination-exam-heading" className="mt-1.5 text-[25px] font-extrabold leading-[1.15] tracking-[-0.025em] sm:text-[32px] lg:text-[36px]">Which exam do you need for your destination?</h2>
          <p className="mt-2 text-[13px] leading-[1.55] text-[#64748B] sm:text-[15px]">The right test depends on your country, university and course. Use this as a starting point, then let your counsellor confirm.</p>
        </div>

        <div className="mt-5 grid gap-3.5 lg:mt-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-start lg:gap-5 xl:gap-6">
          <div className="rounded-2xl border border-[#D8E3F1] bg-white p-2.5 sm:p-4 lg:p-5">
            <div className="mb-3 flex items-center justify-between gap-2 px-0.5">
              <h3 className="text-[15px] font-bold text-[#0C337B] sm:text-base">Explore destinations</h3>
              {/* <span className="text-[11px] font-semibold text-[#64748B]">08 countries</span> */}
            </div>
            <div role="group" aria-label="Select a destination" className="grid grid-cols-2 gap-1.5 sm:gap-2.5 lg:gap-3">
              {destinations.map((destination) => {
                const active = destination.id === selectedId;
                return (
                  <button
                    key={destination.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedId(destination.id)}
                    className={`group flex min-w-0 min-h-12 items-center gap-2 rounded-xl border px-2 py-2 text-left transition-[transform,border-color,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#8AB4FA] hover:shadow-[0_3px_10px_rgba(12,51,123,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5] sm:px-3 lg:min-h-[60px] ${active ? "border-[#1765F5] bg-[#EDF4FF]" : "border-[#D8E3F1] bg-white"}`}
                  >
                    <CountryFlag code={destination.flag} name={destination.name} />
                    <span className="min-w-0 flex-1">
                      <span className={`block text-[12px] font-bold leading-tight sm:text-[14px] ${active ? "text-[#0C337B]" : "text-[#102D55]"}`}>{destination.name}</span>
                      <span className="mt-0.5 hidden text-[11px] text-[#64748B] lg:block">Exam guide</span>
                    </span>
                    {active && <Check size={15} strokeWidth={2.5} className="shrink-0 text-[#1765F5]" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 px-0.5 text-[11px] text-[#64748B] sm:text-xs">Select a country to view its exam guide.</p>
          </div>

          <div aria-live="polite" className="overflow-hidden rounded-2xl border border-[#D8E3F1] bg-white">
            <div className="flex items-center gap-3 border-b border-[#D8E3F1] bg-[#EDF4FF] px-3.5 py-3 sm:px-5 sm:py-4">
              <CountryFlag key={selected.flag} code={selected.flag} name={selected.name} large />
              <div><p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#1765F5]">Your destination</p><h3 className="text-[19px] font-bold leading-tight text-[#0C337B] sm:text-[22px]">Study in {selected.name}</h3></div>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selected.id}
                initial={reduceMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="space-y-4 px-3.5 py-4 sm:px-5 sm:py-5"
              >
                <ExamGroup title="For university admission" icon={GraduationCap} exams={selected.admission} note={selected.admissionNote} />
                {selected.immigration && <ExamGroup title="For immigration or PR" icon={Globe2} exams={selected.immigration} />}
                {selected.alsoCheck && <div className="rounded-xl bg-[#EDF4FF] px-3 py-3 sm:px-4"><div className="flex items-center gap-2 text-[#0C337B]"><Info size={18} aria-hidden="true" /><h4 className="text-[14px] font-bold sm:text-[15px]">Also check</h4></div><p className="mt-1.5 text-[12px] leading-5 text-[#526B8C] sm:text-[13px]">{selected.alsoCheck}</p></div>}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <p className="mt-4 rounded-lg border border-[#D8E3F1] bg-white px-3.5 py-3 text-[12px] leading-5 text-[#526B8C] sm:mt-5 sm:text-[13px]">Requirements differ by university, course and intake, and they change. Your University Yatra counsellor will confirm what applies to you.</p>
      </div>
    </section>
  );
}
