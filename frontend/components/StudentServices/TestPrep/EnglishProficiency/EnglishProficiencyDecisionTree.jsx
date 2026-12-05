"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Circle, CircleCheck, Globe2, GraduationCap, Info, Laptop, MapPin } from "lucide-react";

const pathways = [
  {
    title: "University admission",
    context: "Canada, the UK, Australia, Ireland or New Zealand",
    exam: "IELTS Academic or PTE Academic",
    reason: "The two tests most commonly accepted for admission in these countries.",
    Icon: GraduationCap,
    color: "bg-[#E5EDFC] text-[#2358A0]",
  },
  {
    title: "University admission",
    context: "USA",
    exam: "TOEFL iBT or IELTS Academic, and Duolingo where the university accepts it",
    shortExam: "TOEFL iBT / IELTS Academic",
    reason: "TOEFL is built around US campus English, and many US universities also take IELTS.",
    Icon: Globe2,
    color: "bg-[#E0EFE4] text-[#32734D]",
  },
  {
    title: "Canadian PR or immigration",
    exam: "IELTS General Training, CELPIP or PTE Core",
    reason: "These are the general English tests used for Canadian immigration.",
    Icon: MapPin,
    color: "bg-[#F6EAD6] text-[#98671F]",
  },
  {
    title: "Short on time or unable to reach a test centre",
    exam: "Duolingo English Test",
    reason: "You take it online from home. Use it only if every university on your list accepts it.",
    Icon: Laptop,
    color: "bg-[#E9E2F7] text-[#7051A6]",
  },
];

const countries = [
  ["Canada", "canada"], ["UK", "uk"], ["Australia", "australia"],
  ["Ireland", "ireland"], ["New Zealand", "new-zealand"], ["USA", "usa"],
];

export default function EnglishProficiencyDecisionTree() {
  const [selection, setSelection] = useState(0);
  const reducedMotion = useReducedMotion();
  const selected = pathways[selection];
  const reveal = reducedMotion ? undefined : { opacity: [0.8, 1], y: [5, 0] };

  return (
    <section aria-labelledby="english-test-fit-heading" className="bg-[#F8FAFD] px-4 py-7 text-[#102D55] sm:px-6 lg:py-10">
      <div className="mx-auto max-w-7xl">
        <motion.header initial={false} whileInView={reveal} viewport={{ once: true }} className="lg:text-center">
          <h2 id="english-test-fit-heading" className="text-[26px] font-extrabold leading-tight tracking-tight lg:text-[35px]">Which English test is right for you?</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#526477] lg:text-base">Start with where you are applying. Then confirm with your university&apos;s own requirement.</p>
        </motion.header>

        <div className="mx-auto mt-4 flex w-fit items-center gap-2 rounded-xl bg-[#102D55] px-4 py-3 text-sm font-bold text-white lg:mt-6 lg:px-6">
          <GraduationCap size={21} aria-hidden="true" /> What are you applying for?
        </div>

        <div aria-hidden="true" className="relative mx-[calc(25%_-_2.5px)] h-6 border-b border-[#A2B9DA] lg:mx-[calc(12.5%_-_6px)] lg:h-8">
          <span className="absolute left-1/2 h-full border-l border-[#A2B9DA]" />
        </div>

        <div className="grid grid-cols-2 gap-x-2.5 lg:grid-cols-4 lg:gap-x-4">
          <span aria-hidden="true" className="mx-auto h-3 border-l border-[#A2B9DA]" />
          <span aria-hidden="true" className="mx-auto h-3 border-l border-[#A2B9DA]" />
          <span aria-hidden="true" className="mx-auto hidden h-3 border-l border-[#A2B9DA] lg:block" />
          <span aria-hidden="true" className="mx-auto hidden h-3 border-l border-[#A2B9DA] lg:block" />
        </div>

        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-4">
          {pathways.map(({ title, context, exam, shortExam, reason, Icon, color }, index) => {
            const active = selection === index;
            return (
              <motion.div key={exam} initial={false} whileInView={reveal} viewport={{ once: true }} transition={{ delay: index * 0.04 }} className={`flex min-w-0 flex-col rounded-xl ${color}`}>
                <button
                  type="button"
                  aria-pressed={active}
                  aria-controls="english-test-recommendation"
                  onClick={() => setSelection(index)}
                  className={`flex flex-1 flex-col rounded-xl border-2 p-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1047AC] motion-reduce:transition-none sm:p-3 lg:hidden ${active ? "border-[#1765F5]" : "border-[#DCE5F0]"}`}
                >
                  <span className="flex w-full items-center justify-between gap-1">
                    <Icon size={19} aria-hidden="true" />
                    {active ? <CircleCheck size={17} className="text-[#1765F5]" aria-hidden="true" /> : <Circle size={17} className="text-[#64748B]" aria-hidden="true" />}
                  </span>
                  <span className="mt-1.5 text-[13px] font-extrabold leading-tight text-[#102D55]">{title}</span>
                  {context && <span className="mt-1 text-[11px] leading-snug text-[#405777]">{context}</span>}
                  <span className="mt-auto w-full pt-2"><span className="block border-t border-[#A2B9DA]/60 pt-1.5 text-[13px] font-bold leading-snug text-[#102D55]">{shortExam ?? exam}</span></span>
                </button>
                <article className="hidden flex-1 flex-col rounded-xl border border-[#DCE5F0] p-4 lg:flex">
                  <Icon size={24} aria-hidden="true" />
                  <h3 className="mt-2 text-base font-extrabold leading-tight text-[#102D55]">{title}</h3>
                  {context && <p className="mt-1 text-xs leading-relaxed text-[#405777]">{context}</p>}
                  <div className="mt-auto pt-3">
                    <p className="rounded-lg bg-white/85 px-3 py-2 text-base font-extrabold leading-snug text-[#102D55]">{exam}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#405777]">{reason}</p>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>

        <div className="lg:hidden">
          <ArrowDown size={17} className="mx-auto my-2 text-[#1765F5]" aria-hidden="true" />
          <div id="english-test-recommendation" aria-live="polite" aria-atomic="true" className="min-h-[140px] rounded-xl border border-[#BCD1F4] bg-white p-3.5">
            <motion.div key={selected.exam} initial={reducedMotion ? false : { opacity: 0.75, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.22 }}>
              <h3 className="text-base font-extrabold leading-tight">{selected.exam}</h3>
              <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-[#1047AC]"><Info size={14} aria-hidden="true" /> Why this test?</p>
              <p className="mt-1 text-[13px] leading-relaxed text-[#405777]">{selected.reason}</p>
            </motion.div>
          </div>
        </div>

        <div className="mt-4 text-xs leading-relaxed text-[#526477] sm:text-sm">
          <p>This is a starting point, not a rule. Acceptance depends on the university, the course and the visa category. Your University Yatra counsellor will confirm yours before you book any test.</p>
          <p className="mt-1.5">See also: {countries.map(([label, country], index) => (
            <span key={country}>
              {index > 0 && ", "}
              <Link href={`/study-abroad/study-in-${country}`} className="font-semibold text-[#1047AC] underline-offset-2 hover:underline">{label}</Link>
            </span>
          ))}.</p>
        </div>
      </div>
    </section>
  );
}
