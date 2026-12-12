"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const commitments = [
  { short: "PROFILE", title: "Profile-First Approach", text: "Your real academic journey and experiences guide every line.", place: "top-[21%] left-[24%] -rotate-30" },
  { short: "HUMAN", title: "100% Human-Written", text: "No AI-generated drafts. Genuine, original content, every time.", place: "top-[21%] right-[24%] rotate-30" },
  { short: "GUIDANCE", title: "Personalised Guidance", text: "We consider your programme, institution and individual requirements.", place: "top-[49%] right-[5%] rotate-90" },
  { short: "PRECISION", title: "Requirement-Based", text: "We follow the exact instructions of your target institution.", place: "bottom-[19%] right-[22%] -rotate-30" },
  { short: "ETHICS", title: "Ethical Documentation", text: "No fabricated achievements. No misleading claims. Ever.", place: "bottom-[19%] left-[23%] rotate-30" },
  { short: "CLARITY", title: "Clear Communication", text: "We help present your motivations and goals logically and simply.", place: "top-[49%] left-[7%] -rotate-90" },
];
const rotations = ["rotate-0", "rotate-60", "rotate-120", "rotate-180", "rotate-240", "rotate-300"];

export default function ProfileFirst() {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const select = direction => setActive(current => (current + direction + commitments.length) % commitments.length);
  const current = commitments[active];
  return (
    <section className="overflow-hidden bg-[#eff4fc] px-4 py-14 text-[#102d55] sm:px-6 lg:py-18" aria-labelledby="profile-first-title">
      <div className="mx-auto w-full max-w-[1240px] min-w-0">
        <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[1.8px] text-[#1765f5]">Why Choose University Yatra?</p>
        <h2 id="profile-first-title" className="text-[clamp(27px,3vw,38px)] leading-[1.15] font-extrabold tracking-tight">Your Profile Comes First. Always.</h2>
        <div className="mt-8 grid min-w-0 items-center gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <div className="relative mx-auto aspect-square w-full max-w-[330px] rounded-full bg-[repeating-conic-gradient(from_300deg,#dce8fc_0deg_58deg,#eff4fc_58deg_60deg)] sm:max-w-[390px]">
            <div className={`pointer-events-none absolute inset-0 rounded-full bg-[conic-gradient(from_300deg,#1765f5_0deg_58deg,transparent_58deg_360deg)] transition-transform duration-300 ${rotations[active]}`} />
            {commitments.map((item, index) => <button key={item.short} type="button" onClick={() => setActive(index)} aria-label={`Show ${item.title}`} aria-pressed={active === index} className={`absolute inset-0 z-10 [clip-path:polygon(50%_50%,7%_25%,13%_17%,25%_7%,50%_0%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765f5] ${rotations[index]}`} />)}
            {commitments.map((item, index) => <span key={item.short} className={`pointer-events-none absolute z-20 rounded-md px-1 py-1 text-[10px] font-extrabold tracking-wide sm:text-xs ${item.place} ${active === index ? "text-white" : "text-[#1749af]"}`}>{item.short}</span>)}
            <div className="pointer-events-none absolute inset-[26%] z-20 grid place-content-center rounded-full border-[6px] border-white bg-[#eff4fc] text-center text-[#1749af]"><span className="text-xs sm:text-sm">OUR FOCUS</span><strong className="text-3xl leading-none sm:text-4xl">YOU.</strong></div>
          </div>
          <div className="min-w-0">
            <AnimatePresence mode="wait" initial={false}><motion.div key={active} initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? undefined : { opacity: 0, y: -6 }} transition={{ duration: reducedMotion ? 0 : .22 }} className="rounded-xl bg-white p-5 lg:min-h-[150px] lg:bg-transparent lg:p-0"><h3 className="text-[24px] leading-[1.2] font-extrabold lg:text-[32px]">{current.title}</h3><p className="mt-4 text-[15px] leading-[1.5] text-[#536783] lg:text-[19px]">{current.text}</p></motion.div></AnimatePresence>
            <div className="mt-4 flex items-center justify-between lg:justify-start lg:gap-2"><button type="button" onClick={() => select(-1)} aria-label="Previous commitment" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#c7d3e5] px-4 text-sm font-bold text-[#1749af] hover:bg-white"><ArrowLeft size={17} /> <span className="lg:hidden">Previous</span></button><button type="button" onClick={() => select(1)} aria-label="Next commitment" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#c7d3e5] px-4 text-sm font-bold text-[#1749af] hover:bg-white"><span className="lg:hidden">Next</span><ArrowRight size={17} /></button></div>
            <div className="mt-5 hidden grid-cols-3 gap-1 lg:grid">{commitments.map((item, index) => <button key={item.short} type="button" onClick={() => setActive(index)} aria-pressed={active === index} className={`rounded-lg px-2 py-2.5 text-xs font-bold transition-colors ${active === index ? "bg-[#1749af] text-white" : "bg-white text-[#1749af] hover:bg-[#dce8fc]"}`}>{item.short}</button>)}</div>
          </div>
        </div>
        <p className="mt-8 border-t border-[#cbd8eb] pt-6 text-center font-serif text-[16px] italic text-[#1749af] sm:text-lg">&ldquo;Your story should be presented clearly and honestly — never exaggerated, and never written by a machine.&rdquo;</p>
      </div>
    </section>
  );
}
