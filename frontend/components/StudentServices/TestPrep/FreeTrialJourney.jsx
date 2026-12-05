"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarCheck, ChartColumn, Video } from "lucide-react";

const steps = [
  { title: "Book your seat", description: "Fill the short form. It takes about a minute.", Icon: CalendarCheck, color: "bg-[#F2FBF7] border-[#A7EACD]", accent: "bg-[#087D52]", connector: "border-[#35B98D]" },
  { title: "Join live classes for 5 days", description: "Sit in a live, interactive masterclass and see how the trainers teach. The trial also includes 1 AI-scored mock test.", Icon: Video, color: "bg-[#F0F7FF] border-[#BDD9FF]", accent: "bg-[#1765F5]", connector: "border-[#5D93F8]" },
  { title: "Get your diagnostic and plan", description: "Find your current level, see your gaps, and get a clear idea of where to focus before you choose a plan.", Icon: ChartColumn, color: "bg-[#F7F5FF] border-[#D6CDF6]", accent: "bg-[#102D55]" },
];
function TrialLink({ className }) {
  return (
    <Link href="#book-free-trial" className={`min-h-11 items-center justify-center gap-2 rounded-xl bg-[#1765F5] px-4 text-sm font-bold text-white hover:bg-[#1047AC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1047AC] ${className}`}>
      Book Free 5-Day Trial <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}

export default function FreeTrialJourney() {
  const reducedMotion = useReducedMotion();
  const reveal = reducedMotion ? undefined : { opacity: [0.7, 1], y: [8, 0] };

  return (
    <section aria-labelledby="free-trial-heading" className="bg-[#F7FAFF] px-4 py-6 text-[#102D55] sm:px-6 lg:py-9">
      <div className="mx-auto max-w-7xl">
        <motion.header initial={false} whileInView={reveal} viewport={{ once: true }} className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-extrabold tracking-[0.12em] text-[#1765F5]">FREE 5-DAY TRIAL</p>
            <h2 id="free-trial-heading" className="mt-1.5 text-[26px] font-extrabold leading-tight tracking-tight lg:text-[34px]">Try before you commit. Free for 5 days.</h2>
          </div>
          <TrialLink className="hidden shrink-0 lg:inline-flex" />
        </motion.header>

        <ol className="mt-5 grid gap-5 lg:mt-6 lg:gap-6">
          {steps.map(({ title, description, Icon, color, accent, connector }, index) => {
            const onRight = index % 2 === 1;
            return (
              <li key={title} className="relative flex odd:justify-start even:justify-end">
                <motion.article
                  initial={false}
                  whileInView={reveal}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: index * 0.08 }}
                  className={`relative z-10 w-[76%] rounded-[20px] border px-3.5 py-3.5 sm:w-[65%] sm:px-5 lg:w-[46%] lg:rounded-3xl lg:py-4 ${color}`}
                >
                  <div className="flex items-start gap-2.5 sm:items-center">
                    <span className={`grid size-7 shrink-0 place-items-center rounded-full text-white lg:size-9 ${accent}`}>
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <h3 className="min-w-0 text-sm font-extrabold leading-snug lg:text-lg">
                      <span className="mr-1.5 text-[#1047AC]">0{index + 1}</span>
                      {title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#40516A] sm:text-sm lg:pl-[46px]">{description}</p>
                </motion.article>
                {connector && (
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    whileInView={reducedMotion ? undefined : { opacity: [0, 1] }}
                    viewport={{ once: true }}
                    className="pointer-events-none absolute inset-x-[38%] top-full h-5 sm:inset-x-[32.5%] lg:inset-x-[23%] lg:h-6"
                  >
                    <span className={`absolute inset-x-0 top-1/2 border-t-2 border-dashed ${connector}`} />
                    <span className={`absolute top-0 h-1/2 border-l-2 border-dashed ${connector} ${onRight ? "right-0" : "left-0"}`} />
                    <span className={`absolute bottom-0 h-1/2 border-l-2 border-dashed ${connector} ${onRight ? "left-0" : "right-0"}`} />
                  </motion.span>
                )}
              </li>
            );
          })}
        </ol>
        <TrialLink className="mt-4 inline-flex w-full lg:hidden" />
      </div>
    </section>
  );
}
