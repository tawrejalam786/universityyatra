
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  LayoutGrid,
  GraduationCap,
  Languages,
  BookOpen,
} from "lucide-react";

export default function AlsoExplore() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: reduceMotion
      ? false
      : {
          opacity: 0,
          y: 14,
        },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.15,
    },

    transition: {
      duration: reduceMotion ? 0 : 0.45,
      delay: reduceMotion ? 0 : delay,
      ease: "easeOut",
    },
  });

  return (
    <section
      id="also-explore"
      aria-labelledby="also-explore-heading"
      className="relative isolate w-full overflow-hidden bg-[#F7F9FC] py-7 sm:py-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">

        {/* =====================================
            SECTION HEADING
        ====================================== */}

        <motion.div {...reveal()}>
          <h2
            id="also-explore-heading"
            className="text-[25px] font-extrabold leading-tight tracking-[-0.035em] text-[#102D55] sm:text-[30px] lg:text-[36px]"
          >
            Also explore
          </h2>
        </motion.div>

        {/* =====================================
            EXPLORE CARDS GRID
        ====================================== */}

        <div className="mt-5 grid grid-cols-1 items-stretch gap-3 sm:mt-6 lg:grid-cols-3 lg:gap-5">

          {/* ===================================
              APTITUDE & ENTRANCE TESTS
          ==================================== */}

          <motion.div
            {...reveal(0.05)}
            className="min-w-0"
          >
            <Link
              href="/test-preparation/aptitude-entrance-tests"
              className="group relative flex h-full min-w-0 items-stretch gap-3 overflow-hidden rounded-[16px] bg-[#DCE8FC] p-2.5 outline-none transition-shadow duration-300 hover:shadow-[0_12px_30px_rgba(16,45,85,0.10)] focus-visible:ring-2 focus-visible:ring-[#1765F5] focus-visible:ring-offset-4 sm:rounded-[20px] lg:flex-col lg:gap-0 lg:p-0"
            >

              {/* CARD IMAGE */}

              <div className="relative w-[30%] min-w-[84px] max-w-[110px] shrink-0 self-stretch overflow-hidden rounded-[10px] lg:aspect-video lg:w-full lg:min-w-0 lg:max-w-none lg:self-auto lg:rounded-none">
                <img
                  src="/images/test-prep/aptitude-entrance.webp"
                  alt="Students preparing for university entrance tests"
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={450}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                />
              </div>

              {/* CARD CONTENT */}

              <div className="flex min-w-0 flex-1 flex-col py-1 pr-1 lg:p-6">
                <h3 className="text-[15px] font-bold leading-[1.3] tracking-[-0.025em] text-[#102D55] sm:text-[17px] lg:text-[21px]">
                  Aptitude & Entrance Tests
                </h3>

                <p className="mt-2 text-[11px] font-medium leading-relaxed text-[#526A8B] sm:text-[13px] lg:text-[14px]">
                  GRE · GMAT · Digital SAT · dMAT
                </p>

                {/* CTA ROW */}

                <div className="mt-auto flex items-center justify-between gap-2 pt-3 lg:pt-5">
                  <span className="text-[11px] font-semibold text-[#1765F5] sm:text-[13px] lg:text-[14px]">
                    Explore tests
                  </span>

                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1765F5] text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-9 sm:w-9 lg:h-10 lg:w-10 motion-reduce:transform-none"
                  >
                    <ArrowUpRight
                      size={18}
                      strokeWidth={2}
                    />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* ===================================
              FOREIGN LANGUAGE TRAINING
          ==================================== */}

          <motion.div
            {...reveal(0.12)}
            className="min-w-0"
          >
            <Link
              href="/test-preparation/foreign-language-training"
              className="group relative flex h-full min-w-0 items-stretch gap-3 overflow-hidden rounded-[16px] bg-[#E2EDE5] p-2.5 outline-none transition-shadow duration-300 hover:shadow-[0_12px_30px_rgba(16,45,85,0.10)] focus-visible:ring-2 focus-visible:ring-[#176B70] focus-visible:ring-offset-4 sm:rounded-[20px] lg:flex-col lg:gap-0 lg:p-0"
            >

              {/* CARD IMAGE */}

              <div className="relative w-[30%] min-w-[84px] max-w-[110px] shrink-0 self-stretch overflow-hidden rounded-[10px] lg:aspect-video lg:w-full lg:min-w-0 lg:max-w-none lg:self-auto lg:rounded-none">
                <img
                  src="/images/test-prep/foreign-language.webp"
                  alt="International students learning foreign languages"
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={450}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                />
              </div>

              {/* CARD CONTENT */}

              <div className="flex min-w-0 flex-1 flex-col py-1 pr-1 lg:p-6">
                <h3 className="text-[15px] font-bold leading-[1.3] tracking-[-0.025em] text-[#173E31] sm:text-[17px] lg:text-[21px]">
                  Foreign Language Training
                </h3>

                {/* LANGUAGE FLAGS */}

                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">

                  {/* GERMAN */}

                  <div className="flex items-center gap-1.5">
                    <img
                      src="https://flagcdn.com/w40/de.png"
                      alt=""
                      width={20}
                      height={14}
                      loading="lazy"
                      className="h-[13px] w-[19px] rounded-[2px] object-cover"
                    />

                    <span className="text-[11px] font-medium text-[#456355] sm:text-[13px] lg:text-[14px]">
                      German
                    </span>
                  </div>

                  {/* FRENCH */}

                  <div className="flex items-center gap-1.5">
                    <img
                      src="https://flagcdn.com/w40/fr.png"
                      alt=""
                      width={20}
                      height={14}
                      loading="lazy"
                      className="h-[13px] w-[19px] rounded-[2px] object-cover"
                    />

                    <span className="text-[11px] font-medium text-[#456355] sm:text-[13px] lg:text-[14px]">
                      French
                    </span>
                  </div>
                </div>

                {/* CTA ROW */}

                <div className="mt-auto flex items-center justify-between gap-2 pt-3 lg:pt-5">
                  <span className="text-[11px] font-semibold text-[#176B70] sm:text-[13px] lg:text-[14px]">
                    Explore languages
                  </span>

                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#176B70] text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-9 sm:w-9 lg:h-10 lg:w-10 motion-reduce:transform-none"
                  >
                    <ArrowUpRight
                      size={18}
                      strokeWidth={2}
                    />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* ===================================
              BACK TO ALL TEST PREP
          ==================================== */}

          <motion.div
            {...reveal(0.19)}
            className="min-w-0"
          >
            <Link
              href="/test-preparation"
              className="group relative isolate flex h-full min-w-0 items-center gap-3 overflow-hidden rounded-[16px] bg-[#1047AC] p-4 outline-none transition-colors duration-300 hover:bg-[#103F99] focus-visible:ring-2 focus-visible:ring-[#1765F5] focus-visible:ring-offset-4 sm:rounded-[20px] lg:flex-col lg:items-stretch lg:gap-0 lg:p-0"
            >

              {/* MOBILE ICON */}

              <div
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[#DCE8FC] sm:h-14 sm:w-14 lg:hidden"
              >
                <LayoutGrid
                  size={26}
                  strokeWidth={1.7}
                />
              </div>

              {/* ===============================
                  DESKTOP DECORATIVE VISUAL
              ================================ */}

              <div
                aria-hidden="true"
                className="relative hidden aspect-video w-full items-center justify-center overflow-hidden lg:flex"
              >

                {/* DECORATIVE ORBIT RINGS */}

                <div className="absolute h-[135px] w-[135px] rounded-full border border-white/10 xl:h-[155px] xl:w-[155px]" />

                <div className="absolute h-[175px] w-[175px] rounded-full border border-white/10 xl:h-[195px] xl:w-[195px]" />

                <div className="absolute h-[215px] w-[215px] rounded-full border border-white/10 xl:h-[235px] xl:w-[235px]" />

                {/* FLOATING ACADEMIC ICONS */}

                <div className="relative flex h-[145px] w-[220px] items-center justify-center xl:h-[170px] xl:w-[250px]">

                  {/* GRADUATION ICON */}

                  <div className="absolute left-5 top-3 flex h-[68px] w-[68px] -rotate-[14deg] items-center justify-center rounded-[16px] border border-white/30 bg-white/10 text-[#DCE8FC] shadow-lg transition-transform duration-500 group-hover:-rotate-[20deg] motion-reduce:transition-none xl:top-4 xl:h-[78px] xl:w-[78px]">
                    <GraduationCap
                      size={32}
                      strokeWidth={1.5}
                    />
                  </div>

                  {/* LANGUAGE ICON */}

                  <div className="absolute right-5 top-4 flex h-[68px] w-[68px] rotate-[14deg] items-center justify-center rounded-[16px] border border-white/30 bg-white/10 text-[#DCE8FC] shadow-lg transition-transform duration-500 group-hover:rotate-[20deg] motion-reduce:transition-none xl:top-5 xl:h-[78px] xl:w-[78px]">
                    <Languages
                      size={30}
                      strokeWidth={1.5}
                    />
                  </div>

                  {/* CENTRAL BOOK ICON */}

                  <div className="relative z-10 mt-10 flex h-[82px] w-[82px] flex-col items-center justify-center gap-2 rounded-[20px] border border-white/50 bg-[#DCE8FC] text-[#1047AC] shadow-[0_15px_30px_rgba(0,0,0,0.15)] transition-transform duration-500 group-hover:-translate-y-2 motion-reduce:transform-none xl:h-[94px] xl:w-[94px]">
                    <BookOpen
                      size={34}
                      strokeWidth={1.6}
                    />

                    <div className="flex gap-1">
                      <span className="h-1 w-1 rounded-full bg-[#1047AC]/40" />

                      <span className="h-1 w-1 rounded-full bg-[#1047AC]" />

                      <span className="h-1 w-1 rounded-full bg-[#1047AC]/40" />
                    </div>
                  </div>
                </div>
              </div>

              {/* HUB CONTENT */}

              <div className="relative z-10 flex min-w-0 flex-1 flex-col lg:p-6">
                <h3 className="text-[15px] font-bold leading-[1.3] tracking-[-0.025em] text-white sm:text-[17px] lg:text-[21px]">
                  Back to all test prep
                </h3>

                {/* MOBILE DESCRIPTION */}

                <p className="mt-1.5 text-[11px] leading-relaxed text-[#DCE8FC] sm:text-[13px] lg:hidden">
                  Explore the complete hub
                </p>

                {/* DESKTOP DESCRIPTION */}

                <p className="mt-2 hidden text-[14px] leading-relaxed text-[#DCE8FC] lg:block">
                  Test Preparation & Language Training Hub
                </p>

                {/* DESKTOP CTA */}

                <div className="mt-auto hidden items-center justify-between gap-2 pt-5 lg:flex">
                  <span className="text-[14px] font-semibold text-white">
                    Explore the hub
                  </span>

                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#1047AC] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  >
                    <ArrowUpRight
                      size={18}
                      strokeWidth={2}
                    />
                  </span>
                </div>
              </div>

              {/* MOBILE CTA ARROW */}

              <ArrowUpRight
                aria-hidden="true"
                size={22}
                strokeWidth={1.8}
                className="shrink-0 text-white lg:hidden"
              />
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
