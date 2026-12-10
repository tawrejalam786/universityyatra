"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import essentialsClay from "@/public/images/sop-essentials-clay.png";
import { ArrowDown, ArrowUp } from "lucide-react";
import { useReducedMotion } from "framer-motion";

const essentials = [
  { title: "A Specific Hook", text: 'Open with a real moment or turning point — not "I have always been passionate about…". The first two lines decide whether the reader leans in.' },
  { title: 'Clear "Why This Course & University"', text: "Name specific modules, labs, faculty or strengths — and connect them to your goals. Generic praise convinces no one." },
  { title: "Evidence Over Adjectives", text: 'Don\'t say "hardworking". Show it — a project you led, a problem you solved, a result you delivered. Show, don\'t tell.' },
  { title: "A Logical Thread", text: "Past → present → future should connect cleanly. The reader should understand why this course is the natural next step for you." },
  { title: "Honest Handling of Gaps", text: "Study gap, a low score, a career switch? Explain it calmly and factually. Honesty reads as maturity — hiding it reads as risk." },
  { title: "Right Structure & Word Limit", text: "Every university has its own prompt, format and word count. Following it exactly shows you can read instructions — a quiet but real signal." },
];

export default function SopEssentials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = setInterval(() => setActive(current => (current + 1) % essentials.length), 4500);
    return () => clearInterval(timer);
  }, [paused, reducedMotion]);

  const move = direction => setActive(current => (current + direction + essentials.length) % essentials.length);
  const current = essentials[active];

  return (
    <section className="overflow-hidden bg-[#f7faff] px-4 py-14 text-[#0c337b] sm:px-6 lg:py-20" aria-labelledby="sop-essentials-title">
      <div className="mx-auto w-full max-w-[1240px] min-w-0">
        <div className="mb-8 text-center lg:mb-10"><p className="mb-2 text-[11px] font-extrabold uppercase tracking-[1.8px] text-[#1d62f2]">The Essentials</p><h2 id="sop-essentials-title" className="text-[clamp(30px,3.5vw,46px)] leading-[1.1] font-extrabold tracking-tight">What Actually Makes an SOP Strong.</h2><p className="mx-auto mt-3 max-w-[650px] text-sm leading-[1.5] text-[#4b6382]">These are the things admissions officers quietly look for. We make sure your document delivers on all of them.</p></div>
        <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-16" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
          <div className="relative hidden h-[380px] w-full min-w-0 overflow-hidden rounded-3xl bg-[#dceaff] shadow-[0_18px_38px_#12396320] lg:block"><Image src={essentialsClay} alt="3D clay illustration of an SOP document surrounded by academic essentials" fill unoptimized sizes="(max-width: 1240px) 42vw, 500px" className="object-cover object-center" /></div>
          <div className="relative mx-auto w-full max-w-[450px] pt-10 pb-14 lg:hidden">
            <button type="button" onClick={() => move(-1)} aria-label="Previous essential" className="absolute top-0 left-1/2 z-20 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full border border-[#b8cfff] bg-white text-[#1d62f2] shadow-sm transition-colors hover:bg-[#e8f0ff]"><ArrowUp size={18} /></button>
            <div className="relative h-[280px] sm:h-[310px]">
              <div className="absolute inset-x-6 top-0 bottom-8 rounded-3xl bg-[#dce8ff] shadow-md" aria-hidden="true" />
              <div className="absolute inset-x-3 top-3 bottom-4 rounded-3xl bg-[#e9e3ff] shadow-md" aria-hidden="true" />
              <div key={active} className="absolute inset-x-0 top-6 bottom-0 flex flex-col rounded-3xl bg-white p-6 shadow-[0_20px_40px_#12396322] ring-1 ring-[#dce7fb] sm:p-8">
                <h3 className="mb-4 text-[25px] leading-[1.12] font-extrabold tracking-tight sm:text-[31px]">{current.title}</h3>
                <p className="text-sm leading-[1.55] text-[#4b6382] sm:text-[15px]">{current.text}</p>
                <div className="mt-auto flex gap-1.5 pt-4" aria-label={`Essential ${active + 1} of ${essentials.length}`}>{essentials.map((item, index) => <span key={item.title} className={`h-1 rounded-full transition-all ${index === active ? "w-8 bg-[#1d62f2]" : "w-3 bg-[#c9d8f1]"}`} />)}</div>
              </div>
            </div>
            <button type="button" onClick={() => move(1)} aria-label="Next essential" className="absolute bottom-0 left-1/2 z-20 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full border border-[#b8cfff] bg-white text-[#1d62f2] shadow-sm transition-colors hover:bg-[#e8f0ff]"><ArrowDown size={18} /></button>
          </div>
          <div className="hidden min-w-0 grid-cols-2 gap-x-6 gap-y-5 lg:grid" aria-label="SOP essentials">
            {essentials.map(item => <div key={item.title} className="min-w-0 border-l-[3px] border-[#c5d7fb] pl-4"><h3 className="text-[16px] leading-[1.2] font-bold">{item.title}</h3><p className="mt-2 text-[12px] leading-[1.4] text-[#60738e]">{item.text}</p></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
