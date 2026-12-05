"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpenCheck, MessagesSquare } from "lucide-react";

const brands = [
  {
    id: "university",
    name: "University Yatra",
    description: "Study abroad counselling, university admissions and student visa guidance.",
  },
  {
    id: "academic",
    name: "Academic Yatra",
    label: "Your classes happen here",
    description: "Test preparation and language training: IELTS, PTE, TOEFL, GRE, GMAT, German, French and more.",
  },
  {
    id: "medico",
    name: "Medico Yatra",
    description: "MBBS abroad admissions.",
  },
];

const connectorPaths = [
  "M 450 0 V 17 H 150 V 40",
  "M 450 0 V 40",
  "M 450 0 V 17 H 750 V 40",
];

function BrandMark({ brand, compact = false }) {
  if (brand.id === "university") {
    return (
      <span className={`inline-flex items-center justify-center rounded-lg bg-white ${compact ? "h-8 w-[74px] px-1" : "h-10 px-2.5"}`}>
        <Image src="/images/logo/university-yatra-logo-f.png" alt="University Yatra logo" width={116} height={33} className={compact ? "h-auto w-[68px]" : "h-auto w-[116px]"} />
      </span>
    );
  }

  if (brand.id === "academic") {
    return (
      <span className={`inline-flex items-center justify-center rounded-lg bg-white ${compact ? "h-8 w-[74px] px-1" : "h-12 w-[128px] px-2"}`}>
        <Image src="/images/logo/academic-yatra-logo.webp" alt="Academic Yatra logo" width={1600} height={444} className="max-h-full w-full object-contain" />
      </span>
    );
  }

  if (brand.id === "medico") {
    return (
      <span className={`inline-flex items-center justify-center rounded-lg bg-white ${compact ? "h-8 w-[74px] px-1" : "h-12 w-[128px] px-2"}`}>
        <Image src="/images/logo/medico-yatra-blue.png" alt="Medico Yatra logo" width={2482} height={1182} className="max-h-full w-full object-contain" />
      </span>
    );
  }

  return null;
}

function Connectors({ active, mobile = false, reduceMotion }) {
  return (
    <svg className={`mx-auto block w-full overflow-visible ${mobile ? "h-[30px]" : "h-[42px]"}`} viewBox="0 0 900 42" preserveAspectRatio="none" aria-hidden="true">
      {connectorPaths.map((path, index) => {
        const selected = brands[index].id === active;
        return (
          <motion.path
            key={brands[index].id}
            d={path}
            fill="none"
            stroke={selected ? "#1765F5" : "#B8CAE6"}
            strokeWidth={selected ? 2.5 : 1.6}
            initial={reduceMotion ? false : { pathLength: 0 }}
            whileInView={reduceMotion ? undefined : { pathLength: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.55, delay: index * 0.1 }}
            className="transition-colors duration-200"
          />
        );
      })}
    </svg>
  );
}

export default function ConnectedBrandJourney() {
  const [activeMobile, setActiveMobile] = useState("academic");
  const [hoveredDesktop, setHoveredDesktop] = useState(null);
  const reduceMotion = useReducedMotion();
  const activeBrand = brands.find((brand) => brand.id === activeMobile);
  const entrance = reduceMotion ? {} : { initial: { opacity: 0, y: 10 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.25 } };

  return (
    <section aria-labelledby="brand-journey-heading" className="bg-[#F2F6FC] px-3 py-7 text-[#102D55] min-[390px]:px-4 sm:px-6 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <motion.div {...entrance} transition={{ duration: 0.4 }} className="mx-auto max-w-[810px] text-center">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#1765F5]">The Future Yatra Family</p>
          <h2 id="brand-journey-heading" className="mt-1.5 text-[25px] font-extrabold leading-[1.13] tracking-[-0.025em] sm:text-[32px] lg:text-[36px]">One group. Three focused brands.</h2>
          <p className="mt-2 text-[13px] leading-[1.55] text-[#64748B] sm:text-[14px]">All three are part of Future Yatra Private Limited. University Yatra counsellors help you choose the right exam for your admission plan, and Academic Yatra trains you for it.</p>
        </motion.div>

        <motion.div {...entrance} transition={{ duration: 0.4, delay: 0.12 }} className="mx-auto mt-5 flex w-fit flex-col items-center rounded-xl border border-[#D5DFED] bg-white px-4 py-2.5 text-center shadow-[0_9px_22px_rgba(12,51,123,0.08)] sm:mt-6">
          <Image src="/images/logo/future-yatra-logo.png" alt="Future Yatra logo" width={640} height={130} className="h-auto w-[180px] sm:w-[210px]" />
          <span className="mt-1 text-xs font-semibold text-[#0C337B]">Private Limited</span>
        </motion.div>

        <div className="mx-auto max-w-[900px]">
          <div className="hidden lg:block"><Connectors active={hoveredDesktop || "academic"} reduceMotion={reduceMotion} /></div>
          <div className="hidden grid-cols-3 gap-4 lg:grid xl:gap-5">
            {brands.map((brand, index) => {
              const highlighted = brand.id === "academic";
              return (
                <motion.article
                  key={brand.id}
                  {...entrance}
                  transition={{ duration: 0.35, delay: 0.18 + index * 0.08 }}
                  onMouseEnter={() => setHoveredDesktop(brand.id)}
                  onMouseLeave={() => setHoveredDesktop(null)}
                  className={`group flex h-full flex-col items-center rounded-2xl border px-5 py-5 text-center transition-[box-shadow,border-color,transform] duration-200 hover:-translate-y-1 hover:shadow-[0_12px_25px_rgba(12,51,123,0.13)] ${highlighted ? "border-[#1765F5] bg-[#1D497C] text-white" : "border-[#D5DFED] bg-white hover:border-[#1765F5]"}`}
                >
                  <span className="transition-transform duration-200 group-hover:scale-105"><BrandMark brand={brand} /></span>
                  <h3 className="mt-2 text-[21px] font-bold leading-6">{brand.name}</h3>
                  {brand.label && <span className="mt-1 text-[13px] font-semibold">{brand.label}</span>}
                  <p className={`mt-2 text-[14px] leading-[1.5] ${highlighted ? "text-white/90" : "text-[#64748B]"}`}>{brand.description}</p>
                </motion.article>
              );
            })}
          </div>

          <div className="lg:hidden">
            <Connectors active={activeMobile} mobile reduceMotion={reduceMotion} />
            <div role="group" aria-label="Future Yatra brands" className="grid grid-cols-3 gap-1.5 sm:gap-2">
              {brands.map((brand) => {
                const selected = brand.id === activeMobile;
                return (
                  <button
                    key={brand.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveMobile(brand.id)}
                    className={`flex min-w-0 min-h-[78px] flex-col items-center justify-center gap-1 rounded-xl border px-1.5 py-2 text-center text-[11px] font-bold leading-[1.2] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5] sm:text-xs ${selected ? "border-[#1765F5] bg-[#1765F5] text-white" : "border-[#D5DFED] bg-white text-[#0C337B]"}`}
                  >
                    <BrandMark brand={brand} compact />
                    <span>{brand.name}</span>
                  </button>
                );
              })}
            </div>
            <div aria-live="polite" className="mt-3 grid min-h-[158px] rounded-xl bg-white p-4 sm:min-h-[130px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={activeBrand.id} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduceMotion ? undefined : { opacity: 0 }} transition={{ duration: 0.16 }} className="self-center">
                  <h3 className="text-[17px] font-bold text-[#0C337B]">{activeBrand.name}</h3>
                  {activeBrand.label && <p className="mt-0.5 text-[12px] font-semibold text-[#1765F5]">{activeBrand.label}</p>}
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#64748B]">{activeBrand.description}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <motion.div {...entrance} transition={{ duration: 0.4, delay: 0.2 }} className="mt-5 border-t border-[#D5DFED] pt-4 sm:mt-6">
          <p className="text-center text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#64748B]">Your test preparation journey</p>
          <div className="mx-auto mt-3 flex max-w-[760px] items-stretch gap-1.5 sm:gap-3">
            <div className="flex min-w-0 flex-1 flex-col items-center justify-center rounded-xl border border-[#D5DFED] bg-white px-1.5 py-3 text-center sm:px-4">
              <MessagesSquare className="mb-1.5 text-[#1765F5]" size={19} aria-hidden="true" />
              <strong className="text-[12px] leading-[1.25] sm:text-[15px]">Choose the right exam</strong>
              <span className="mt-1 text-[11px] text-[#64748B] sm:text-[13px]">University Yatra</span>
            </div>
            <div className="relative flex w-7 shrink-0 items-center justify-center text-[#1765F5] sm:w-16" aria-hidden="true">
              <span className="absolute left-0 right-0 h-px bg-[#1765F5]" />
              {!reduceMotion && <motion.span className="absolute left-0 h-2 w-2 rounded-full bg-[#1765F5]" animate={{ x: [0, 18, 0] }} transition={{ duration: 3, ease: "easeInOut", repeat: Infinity, repeatDelay: 1 }} />}
              <ArrowRight className="absolute right-0 bg-[#F2F6FC]" size={20} strokeWidth={2} />
            </div>
            <div className="flex min-w-0 flex-1 flex-col items-center justify-center rounded-xl border border-[#B9D0FA] bg-[#E8F0FE] px-1.5 py-3 text-center sm:px-4">
              <BookOpenCheck className="mb-1.5 text-[#1765F5]" size={19} aria-hidden="true" />
              <strong className="text-[12px] leading-[1.25] sm:text-[15px]">Prepare for your exam</strong>
              <span className="mt-1 text-[11px] text-[#64748B] sm:text-[13px]">Academic Yatra</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
