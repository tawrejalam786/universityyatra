"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const STAGES = [
  { label: "Documents required", image: "/images/section-journeys/loan-documents-required.webp", alt: "Financial documents laid out beside a laptop" },
  { label: "Eligibility criteria", image: "/images/section-journeys/education-loan-documents.webp", alt: "Advisor reviewing financial eligibility with a prospective borrower" },
  { label: "Loan amount & repayment", image: "/images/section-journeys/loan-repayment.webp", alt: "Calculator and financial paperwork used to plan loan repayment" },
  { label: "Interest & conditions", image: "/images/section-journeys/loan-interest-conditions.webp", alt: "Person reviewing and signing agreement terms" },
];

const PRIMARY_HREF = "#assessment";
const WHATSAPP_HREF =
  "https://wa.me/919286844550?text=Hi%20University%20Yatra%2C%20I%20would%20like%20to%20know%20more%20about%20the%20documents%20and%20eligibility%20for%20an%20education%20loan.";

/* ==========================================
   MAIN SECTION
========================================== */

export default function LoanDocumentationVideo() {
  const reduceMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);

  const fade = (delay = 0, y = 16) => ({
    initial: reduceMotion ? false : { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: reduceMotion ? 0 : 0.5, delay, ease: "easeOut" },
  });

  return (
    <section
      id="loan-documentation-eligibility"
      aria-labelledby="loan-documentation-heading"
      className="relative isolate w-full overflow-hidden bg-gradient-to-b from-white to-[#EEF4FF] py-10 lg:py-12"
    >
      {/* soft background shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-8 -z-10 h-64 w-64 rounded-full bg-[#DCEAFF]/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-64 w-64 rounded-full bg-[#DCEAFF]/70"
      />

      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Mobile: heading, image, CTAs; desktop: text left, image right */}
        <div className="grid items-center gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:grid-rows-[auto_auto] lg:gap-x-10 lg:gap-y-0">
          {/* ===== HEADING ===== */}
          <motion.div
            {...fade(0)}
            className="order-1 text-center lg:col-start-1 lg:row-start-1 lg:self-end lg:text-left"
          >
            <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#1765F5] sm:text-[12px]">
              Education Loan Documentation &amp; Eligibility
            </p>

            <h2
              id="loan-documentation-heading"
              className="text-balance text-[26px] font-extrabold leading-[1.15] tracking-[-0.035em] text-[#0C337B] sm:text-[32px] lg:text-[36px]"
            >
              Understand the Documents &amp; Requirements for{" "}
              <span className="text-[#1765F5]">Your Education Loan.</span>
            </h2>

            <p className="mx-auto mt-2.5 max-w-[620px] text-[13px] leading-[1.7] text-[#526B8C] sm:text-[14px] lg:mx-0">
              Explore the documents required, eligibility
              criteria, loan amounts, repayment terms, interest options and
              important conditions involved in applying for an education loan.
            </p>
          </motion.div>

          {/* ===== LOAN IMAGE ===== */}
          <motion.div
            {...fade(0.1, 22)}
            className="relative order-2 lg:col-start-2 lg:row-span-2 lg:row-start-1"
          >
            {/* offset shape behind the image */}
            <span
              aria-hidden="true"
              className="absolute -bottom-2.5 -right-2.5 -z-10 h-[92%] w-[92%] rounded-[28px] bg-[#C9DCFA]"
            />

            <div className="relative aspect-video w-full overflow-hidden rounded-[24px] bg-[#0C337B] shadow-[0_22px_50px_-18px_rgba(12,51,123,0.6)] lg:rounded-[28px]">
              <Image
                src={STAGES[activeStage].image}
                alt={STAGES[activeStage].alt}
                fill
                sizes="(max-width: 1023px) 100vw, 55vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C337B]/85 to-transparent px-4 pb-4 pt-12 text-white sm:px-6 sm:pb-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">Topic {activeStage + 1} of {STAGES.length}</p>
                <p aria-live="polite" className="mt-1 text-lg font-bold sm:text-xl">{STAGES[activeStage].label}</p>
              </div>
            </div>
          </motion.div>

          {/* ===== TOPICS + CTAs ===== */}
          <motion.div
            {...fade(0.2)}
            className="order-3 flex flex-col items-center gap-4 lg:col-start-1 lg:row-start-2 lg:items-start lg:self-start lg:pt-5"
          >
            {/* Select a loan topic */}
            <ol className="m-0 flex list-none flex-wrap justify-center gap-1.5 p-0 lg:justify-start">
              {STAGES.map((stage, i) => (
                <li key={stage.label}>
                  <button
                    type="button"
                    onClick={() => setActiveStage(i)}
                    aria-pressed={activeStage === i}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1765F5]/50 sm:text-[12px] ${activeStage === i ? "border-[#1765F5] bg-[#EDF5FF] text-[#0C337B]" : "border-[#C9DCFA] bg-white text-[#0C337B] hover:border-[#1765F5] hover:bg-[#EDF5FF]"}`}
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1765F5] text-[10px] font-extrabold text-white">
                      {i + 1}
                    </span>
                    {stage.label}
                  </button>
                </li>
              ))}
            </ol>

            {/* CTAs */}
            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:gap-3">
              <Link
                href="#evaluation"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#1765F5] bg-[#1765F5] px-5 py-3 text-[13px] font-bold text-white shadow-[0_8px_24px_rgba(23,101,245,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0C337B] hover:bg-[#0C337B]"
              >
                <span>Book a Free Consultation</span>
                <ArrowRight
                  size={16}
                  strokeWidth={2.4}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366] bg-white px-5 py-3 text-[13px] font-bold text-[#0C337B] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#25D366] hover:text-white"
              >
                <svg
                  aria-hidden="true"
                  className="h-[18px] w-[18px] fill-[#25D366] transition-colors group-hover:fill-white"
                  viewBox="0 0 24 24"
                >
                  <path d="M21 11.6a9 9 0 0 1-13.3 7.9L3 21l1.5-4.5A9 9 0 1 1 21 11.6Z" />
                </svg>
                <span>Chat On WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
