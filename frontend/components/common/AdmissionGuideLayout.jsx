"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function AdmissionGuideLayout({ milestones, heading, description, helpText, buttonLabel }) {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.45, delay },
  });

  const scrollToHelp = () => {
    const el =
      document.getElementById("usa-faq") || document.querySelector("footer");

    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="admission-guide"
      className="relative isolate w-full overflow-hidden bg-[#06162F] py-4 sm:py-5"
    >
      <div className="mx-auto w-full max-w-[1140px] px-3 sm:px-5">
        {/* SECTION HEADER */}

        <motion.div {...fadeUp()} className="mx-auto max-w-2xl text-center">
          <span className="block text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#A2C1FB] sm:text-[11px]">
            Step-by-step roadmap
          </span>

          <h2 className="mt-1 text-[22px] font-extrabold leading-[1.15] tracking-[-0.03em] text-white sm:text-[30px]">
            {heading} <span className="text-[#83B3FF]">Guide</span>
          </h2>

          <p className="mx-auto mt-1 max-w-2xl text-[12px] leading-snug text-[#B8C9DF] sm:text-[13.5px]">
            {description}
          </p>
        </motion.div>

        {/* STACKED FOLDER CARDS */}

        <ol className="m-0 mt-3 list-none p-0 sm:mt-4">
          {milestones.map((item, index) => (
            <motion.li
              key={item.step}
              {...fadeUp(index * 0.08)}
              className={`relative rounded-t-[20px] px-4 pb-[26px] pt-2.5 shadow-[0_-6px_16px_rgba(6,22,47,0.18)] sm:rounded-t-[24px] sm:px-7 sm:pb-[34px] sm:pt-3.5 ${
                index > 0 ? "-mt-[16px] sm:-mt-[20px]" : ""
              } ${
                index === milestones.length - 1
                  ? "rounded-b-[20px] !pb-3 sm:rounded-b-[24px] sm:!pb-4"
                  : ""
              } ${item.card}`}
            >
              <div className="grid grid-cols-1 items-center gap-1 md:grid-cols-[110px_minmax(0,1fr)_minmax(0,1.5fr)] md:gap-6">
                {/* STEP NUMBER + TIME */}

                <div className="flex items-baseline gap-3 md:flex-col md:items-start md:gap-0.5">
                  <span className="text-[22px] font-extrabold leading-none md:text-[32px]">
                    <span className="sr-only">Step </span>
                    {item.step}
                  </span>

                  <span className="text-[11px] font-extrabold sm:text-[12px]">
                    {item.time}
                  </span>
                </div>

                {/* TITLE */}

                <h3 className="text-[14px] font-extrabold leading-[1.3] sm:text-[17px]">
                  {item.title}
                </h3>

                {/* DESCRIPTION */}

                <p className="text-[11.5px] font-medium leading-[1.45] sm:text-[13px]">
                  {item.desc}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>

        {/* BOTTOM CTA */}

        <motion.div
          {...fadeUp()}
          className="mt-3 flex items-center justify-between gap-3 rounded-[16px] border border-white/15 bg-white/[0.08] px-4 py-2.5 sm:px-6"
        >
          <p className="text-[12.5px] font-extrabold text-white sm:text-[15px]">
            {helpText}
          </p>

          <button
            type="button"
            onClick={scrollToHelp}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-white px-4 text-[12px] sm:px-5 sm:text-[13px] font-extrabold text-[#0C337B] transition-colors hover:bg-[#E8F0FE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {buttonLabel}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
