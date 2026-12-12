"use client";

import { motion, useReducedMotion } from "framer-motion";

const notes = [
  { title: "Your academic interests", text: "The interests and experiences behind your academic choices.", color: "bg-[#fff0ad]" },
  { title: "Why this course", text: "Why this course and university fit your goals.", color: "bg-[#bdebf2]" },
  { title: "Your future goals", text: "How your experience connects to what comes next.", color: "bg-[#f8cce2]" },
  { title: "Your unique journey", text: "What makes your story relevant to the programme.", color: "bg-[#d6efbf]" },
  { title: "The real you", text: "A genuine, motivated student behind the application.", color: "bg-[#dcd0fa]" },
];

export default function MoreThanDocuments() {
  const reducedMotion = useReducedMotion();
  return (
    <section className="overflow-hidden bg-gradient-to-b from-[#dceafe] to-[#e9f1ff] px-4 py-12 text-[#092550] sm:px-6" aria-labelledby="more-than-documents-title">
      <div className="mx-auto w-full max-w-[1240px] min-w-0">
        <div className="mx-auto mb-6 max-w-[790px] text-center">
          <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[2px] text-[#1d62f2]">Your story matters</p>
          <h2 id="more-than-documents-title" className="mb-3 text-[clamp(20px,4vw,48px)] leading-[1.08] font-extrabold tracking-[-1px] min-[360px]:whitespace-nowrap">More Than Just <span className="text-[#1d62f2]">Documents.</span></h2>
          <p className="text-[13px] leading-[1.4] text-[#315077] sm:text-[15px]">Your records show what you achieved. Your application shows who you are, why this programme fits, and where you want to go.</p>
        </div>
        <p className="mb-4 text-center text-sm leading-[1.3] font-bold text-[#0c337b]">Help universities see the person behind the application:</p>
        <div className="grid min-w-0 grid-cols-1 gap-3 min-[390px]:grid-cols-2 lg:grid-cols-6 lg:gap-4">
          {notes.map((note, index) => (
            <motion.article key={note.title} className={`relative min-w-0 min-h-[170px] p-4 shadow-[0_12px_24px_#1d458b21] lg:col-span-2 lg:min-h-[185px] lg:p-5 ${index === 3 ? "lg:col-start-2" : ""} ${note.color}`}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }} whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: .45, delay: index * .06 }} whileHover={reducedMotion ? undefined : { y: -4 }}>
              <span className="absolute top-2 left-1/2 h-3 w-3 rounded-full border-[3px] border-[#b7ccfa] bg-[#1d62f2]" aria-hidden="true" />
              <span className="mt-2 mb-2 block text-3xl leading-none font-extrabold text-[#1d62f2]">{String(index + 1).padStart(2, "0")}.</span>
              <h3 className="mb-2 text-base leading-[1.1] font-extrabold text-[#0c337b] lg:text-lg">{note.title}</h3>
              <p className="text-xs leading-[1.35] text-[#315077] lg:text-[13px]">{note.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
