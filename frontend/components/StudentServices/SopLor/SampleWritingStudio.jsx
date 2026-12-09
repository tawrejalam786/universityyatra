"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CircleCheck, CircleX, FileText, Info } from "lucide-react";

const examples = [
  {
    title: "SOP Opening",
    label: "EXAMPLE 1 · SOP OPENING",
    weak: '"I am a hardworking and passionate student. Since childhood I have always dreamed of studying abroad for a bright future and achieving my goals in life."',
    weakWhy: "Says nothing specific. Could belong to any student, for any course, anywhere.",
    strong: '"During my final-year project on water treatment, I realised my real interest wasn\'t the equipment — it was how small design changes could cut costs for rural plants. That is exactly why I am applying for the MSc in Environmental Engineering at [University]."',
    strongWhy: "A real moment, a specific interest, and a direct link to the course.",
  },
  {
    title: '"Why This University"',
    label: 'EXAMPLE 2 · "WHY THIS UNIVERSITY"',
    weak: '"Your university is one of the best in the world with an excellent reputation and world-class faculty, which is why I want to study there."',
    weakWhy: "Flattery with zero substance. The reader already knows their own reputation.",
    strong: '"The \'Applied Data Systems\' module and Dr. Rao\'s work on edge-computing match the exact area I want to specialise in after my internship at a logistics startup, where latency was our biggest problem."',
    strongWhy: "Specific module + faculty + a personal reason rooted in real experience.",
  },
  {
    title: "Academic LOR (Illustrative Snippet)",
    label: "EXAMPLE 3 · ACADEMIC LOR (ILLUSTRATIVE SNIPPET)",
    strong: '"As Priya\'s project supervisor, I watched her redesign our survey methodology after spotting a sampling flaw the rest of the team had missed. She is among the top 5% of students I have mentored in eight years — not for memorisation, but for the way she questions assumptions."',
    strongWhy: "Specific role, a concrete example, and a measured ranking — exactly what a university trusts. We guide your recommender to write in this style, in their own words.",
  },
];

function WritingPanel({ kind, example, lor = false }) {
  const strong = kind === "strong";
  const Icon = strong ? CircleCheck : CircleX;
  return (
    <article className={`flex min-w-0 flex-col rounded-2xl p-5 sm:p-6 ${strong ? "bg-[#E9F4ED]" : "bg-[#F8EEEE]"}`}>
      <h4 className={`flex items-center gap-2 text-sm font-extrabold sm:text-base ${strong ? "text-[#267B57]" : "text-[#A34E4E]"}`}><Icon size={19} aria-hidden="true" />{lor ? "A Credible Recommendation Reads Like This" : strong ? "Strong & Specific" : "Weak & Generic"}</h4>
      <blockquote className="mt-5 text-[15px] leading-[1.65] italic text-[#102D55]">{strong ? example.strong : example.weak}</blockquote>
      <div className={`mt-auto border-t pt-4 text-sm leading-[1.5] text-[#536783] ${strong ? "border-[#b8d8c4]" : "border-[#e7caca]"}`}><strong className={strong ? "text-[#267B57]" : "text-[#A34E4E]"}>{strong ? "Why it works:" : "Why it fails:"}</strong> {strong ? example.strongWhy : example.weakWhy}</div>
    </article>
  );
}

export default function SampleWritingStudio() {
  const [selected, setSelected] = useState(0);
  const [version, setVersion] = useState("strong");
  const tabRefs = useRef([]);
  const reducedMotion = useReducedMotion();
  const example = examples[selected];
  const transition = reducedMotion ? { duration: 0 } : { duration: 0.25 };

  const selectTab = index => { setSelected(index); setVersion("strong"); };
  const onTabKeyDown = event => {
    const next = event.key === "ArrowRight" ? (selected + 1) % examples.length : event.key === "ArrowLeft" ? (selected - 1 + examples.length) % examples.length : event.key === "Home" ? 0 : event.key === "End" ? examples.length - 1 : null;
    if (next === null) return;
    event.preventDefault();
    selectTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="sample-writing" className="scroll-mt-24 bg-[#F3F6FC] px-4 py-14 text-[#102D55] sm:px-6 lg:py-16" aria-labelledby="sample-writing-title">
      <div className="mx-auto w-full max-w-[1280px] min-w-0">
        <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[1.8px] text-[#1765F5]">See The Difference</p>
        <h2 id="sample-writing-title" className="mb-3 max-w-[850px] text-[clamp(25px,3vw,38px)] leading-[1.15] font-extrabold tracking-tight">Sample Writing — So You Know What &quot;Good&quot; Looks Like.</h2>
        <p className="mb-7 max-w-[930px] text-sm leading-[1.6] text-[#536783]">The examples below are <strong>illustrative teaching samples only</strong>. They show the difference strong writing makes — your actual SOP, LOR or proposal is built <strong>entirely around your own story</strong>. We never reuse samples or templates in a real document.</p>

        <div className="overflow-hidden rounded-[20px] border border-[#D8E2F0] bg-white shadow-[0_8px_24px_#102d550d]">
          <div className="relative flex h-11 items-center justify-between bg-[#102D55] px-4 text-white">
            <div className="flex gap-1.5" aria-hidden="true"><span className="h-2.5 w-2.5 rounded-full bg-[#e97e7e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#efc266]" /><span className="h-2.5 w-2.5 rounded-full bg-[#76c9a0]" /></div>
            <span className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-semibold sm:text-xs">University Yatra · Writing Studio</span>
            <FileText size={17} aria-hidden="true" />
          </div>
          <div className="grid grid-cols-3 gap-1 bg-[#EDF2F9] p-1.5 sm:gap-2 sm:p-2" role="tablist" aria-label="Sample writing examples" onKeyDown={onTabKeyDown}>
            {examples.map((item, index) => <button key={item.label} ref={node => { tabRefs.current[index] = node; }} type="button" role="tab" id={`writing-tab-${index}`} aria-controls="writing-panel" aria-selected={selected === index} tabIndex={selected === index ? 0 : -1} onClick={() => selectTab(index)} className={`relative min-w-0 rounded-lg px-1 py-2.5 text-[10px] leading-tight font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5] sm:text-sm ${selected === index ? "text-white" : "text-[#102D55] hover:bg-white/70"}`}>
              {selected === index && <motion.span layoutId="active-writing-tab" className="absolute inset-0 rounded-lg bg-[#1765F5]" transition={transition} aria-hidden="true" />}
              <span className="relative z-10"><span className="sm:hidden">{index === 1 ? "University" : index === 2 ? "Academic LOR" : "SOP Opening"}</span><span className="hidden sm:inline">{index === 2 ? "Academic LOR" : item.title}</span></span>
            </button>)}
          </div>
          <div className="p-4 sm:p-6 lg:p-8" id="writing-panel" role="tabpanel" aria-labelledby={`writing-tab-${selected}`} tabIndex={0}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={selected} initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? undefined : { opacity: 0, y: -6 }} transition={transition}>
                <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[1.2px] text-[#1765F5]">{example.label}</p>
                <h3 className="mb-5 text-lg font-extrabold sm:text-xl">{example.title}</h3>
                {selected !== 2 && <div className="mb-4 grid grid-cols-2 gap-1 rounded-lg bg-[#EDF2F9] p-1 md:hidden" aria-label="Writing version">{["weak", "strong"].map(kind => <button key={kind} type="button" aria-pressed={version === kind} onClick={() => setVersion(kind)} className={`rounded-md px-2 py-2 text-xs font-bold focus-visible:outline-2 focus-visible:outline-[#1765F5] ${version === kind ? "bg-[#1765F5] text-white" : "text-[#102D55]"}`}>{kind === "weak" ? "Weak Example" : "Strong Example"}</button>)}</div>}
                {selected === 2 ? <WritingPanel kind="strong" example={example} lor /> : <>
                  <div className="hidden grid-cols-2 gap-4 md:grid"><WritingPanel kind="weak" example={example} /><WritingPanel kind="strong" example={example} /></div>
                  <div className="md:hidden"><AnimatePresence mode="wait" initial={false}><motion.div key={`${selected}-${version}`} initial={reducedMotion ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? undefined : { opacity: 0, y: -6 }} transition={transition}><WritingPanel kind={version} example={example} /></motion.div></AnimatePresence></div>
                </>}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <p className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#D8E2F0] bg-[#F0F5FC] p-4 text-[13px] leading-[1.5] text-[#536783]"><Info size={18} className="mt-0.5 shrink-0 text-[#1765F5]" aria-hidden="true" /><span><strong className="text-[#102D55]">Important:</strong> These are teaching examples to show you the <em>approach</em>. We never copy them into a student&apos;s document — reused samples get flagged for similarity, which is the very risk we help you avoid.</span></p>
      </div>
    </section>
  );
}
