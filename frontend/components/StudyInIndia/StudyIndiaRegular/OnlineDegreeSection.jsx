
"use client";

import { useState } from "react";
import useMobileGuideAutoplay from "@/components/common/useMobileGuideAutoplay";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  GraduationCap,
  IndianRupee,
  BadgeCheck,
} from "lucide-react";

/* ==========================================
   STUDY IN INDIA - GUIDES
========================================== */

const guides = [
{
  "id": "01",
  "title": "What regular admission means",
  "shortTitle": "What regular admission means",
  "tag": "Full-time, on-campus study at an Indian university",
  "description": "Regular means you attend on campus, unlike an online degree. Our online degree options are on the Study in India online page.",
  "image": "/images/study-usa/3d/study-usa.png",
  "points": [
    {
      "text": "Classroom and campus learning"
    },
    {
      "text": "Programs from 3 to 5.5 years"
    },
    {
      "text": "Start in July, August or September"
    }
  ],
  icon: GraduationCap
},
{
  "id": "02",
  "title": "Costs in INR",
  "shortTitle": "Costs in INR",
  "tag": "Wide range, from about INR 1 lakh to 10+ lakh a year",
  "description": "Fees depend on program and year. Confirm the full cost, including hostel, before you pay.",
  "image": "/images/study-usa/3d/cost-studying.png",
  "points": [
    {
      "text": "State-private universities such as Apollo start near INR 1 lakh a year for some programs"
    },
    {
      "text": "Design and business schools run INR 5–11 lakh a year"
    },
    {
      "text": "Hostel and food are extra"
    }
  ],
  icon: IndianRupee
},
{
  "id": "03",
  "title": "Approval and recognition",
  "shortTitle": "Approval and recognition",
  "tag": "Check the regulator before you choose",
  "description": "Recognition can differ for each program, so ask us for the latest proof before you apply.",
  "image": "/images/study-usa/3d/job-career.png",
  "points": [
    {
      "text": "Universities are recognised by UGC; engineering, pharmacy, law and therapy programs may also need a council's approval"
    },
    {
      "text": "Each card shows approval details"
    }
  ],
  icon: BadgeCheck
},
{
  "id": "04",
  "title": "2027 intakes",
  "shortTitle": "2027 intakes",
  "tag": "Mostly July to September",
  "description": "Early deadlines can fall in spring or summer. Start in December 2026 to avoid a rush.",
  "image": "/images/study-usa/3d/scholarship.png",
  "points": [
    {
      "text": "Kalinga and ATLAS: July"
    },
    {
      "text": "UDIT: July"
    },
    {
      "text": "Apollo: September"
    },
    {
      "text": "Masters' Union: August onward"
    }
  ],
  icon: BookOpen
},
{
  "id": "05",
  "title": "Careers and placements",
  "shortTitle": "Careers and placements",
  "tag": "Skills, internships and industry links",
  "description": "Ask each university for its latest graduate-outcome data before you decide.",
  "image": "/images/study-usa/3d/job-career.png",
  "points": [
    {
      "text": "Universities publish placement data"
    },
    {
      "text": "Outcomes depend on your effort and the market"
    },
    {
      "text": "We do not promise jobs"
    }
  ],
  icon: GraduationCap
}
];

/* ==========================================
   GUIDE TAB
========================================== */

function GuideTab({
  guide,
  index,
  active,
  onActivate,
  onKeyDown,
}) {
  const Icon = guide.icon;

  return (
    <button
      type="button"
      role="tab"
      id={`india-guide-tab-${index}`}
      aria-label={guide.title}
      aria-selected={active}
      aria-controls="india-guide-panel"
      tabIndex={active ? 0 : -1}
      onClick={() => onActivate(index)}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          onActivate(index);
        }
      }}
      onKeyDown={onKeyDown}
      className={`group relative flex h-full w-full min-w-0 items-center gap-2 overflow-hidden rounded-xl border px-2.5 py-3 text-left transition-[background-color,border-color,box-shadow] duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1765F5]/50 lg:gap-3 lg:px-3.5 ${active ? "border-[#B4CFFA] bg-[#EDF5FF] shadow-[0_5px_20px_rgba(23,101,245,0.07)]" : "border-[#E5EDF9] bg-white hover:border-[#C5D9F9] hover:bg-[#F8FAFF]"}`}
    >
      {/* ACTIVE INDICATOR */}
      {active && (
        <span aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-1 bg-[#1765F5] lg:block" />
      )}

      {/* ICON */}
      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] transition-colors lg:h-9 lg:w-9 ${active ? "bg-[#1765F5] text-white" : "bg-[#EAF2FF] text-[#1765F5]"}`}>
        <Icon size={17} strokeWidth={2} />
      </span>

      {/* TITLE */}
      <span className="min-w-0 flex-1">
        <span className="block text-[9px] font-extrabold uppercase tracking-[0.08em] text-[#7390B4]">
          Guide {guide.id}
        </span>

        <span className={`block text-[11px] font-bold leading-[1.3] sm:text-[12px] lg:text-[13px] ${active ? "text-[#1765F5]" : "text-[#0C337B]"}`}>
          <span className="lg:hidden">
            {guide.shortTitle}
          </span>
          <span className="hidden lg:block">
            {guide.title}
          </span>
        </span>
      </span>

      <ChevronRight size={16} aria-hidden="true" className={`hidden shrink-0 transition-transform lg:block ${active ? "translate-x-0.5 text-[#1765F5]" : "text-[#9AAEC6]"}`} />
    </button>
  );
}

/* ==========================================
   GUIDE VISUAL - FIXED SIZE
========================================== */

function GuideVisual({ guide }) {
  const Icon = guide.icon;

  return (
    <div className="relative mx-auto flex h-[115px] w-full max-w-[340px] shrink-0 items-center justify-center sm:h-[130px] lg:h-[140px]">
      {guide.image ? (
        <div className="relative h-full w-full">
          <Image
            src={guide.image}
            alt={guide.title}
            fill
            sizes="(max-width: 639px) 280px, (max-width: 1023px) 340px, 340px"
            className="object-contain object-center"
          />
        </div>
      ) : (
        <div className="flex h-[110px] w-[110px] items-center justify-center">
          <Icon size={56} strokeWidth={1.35} className="text-[#1765F5]" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}

/* ==========================================
   HIGHLIGHT POINTS
   SAME HEIGHT + 3 COLUMNS
========================================== */

const mobileGuideCopy = [
  {
    "points": [
      "On-campus learning",
      "3 to 5.5 years",
      "July–September starts"
    ],
    "description": "Attend classes and labs on campus."
  },
  {
    "points": [
      "Some programs near INR 1 lakh/year",
      "Design and business: INR 5–11 lakh/year",
      "Hostel and food extra"
    ],
    "description": "Check the full cost, including hostel, before paying."
  },
  {
    "points": [
      "Check UGC recognition and council approval",
      "Approval details on each card"
    ],
    "description": "Check recognition for your specific program."
  },
  {
    "points": [
      "Kalinga, ATLAS and UDIT: July",
      "Apollo: September",
      "Masters’ Union: August onward"
    ],
    "description": "Start early to allow time for deadlines."
  },
  {
    "points": [
      "Check placement data",
      "Outcomes vary",
      "No job guarantees"
    ],
    "description": "Ask for the latest graduate-outcome data."
  }
];

function GuidePoints({ guide }) {
  return (
    <div className="grid w-full shrink-0 grid-cols-3 gap-1.5 sm:gap-2">
      {guide.points.map((point, index) => (
        <div
          key={`${guide.id}-${index}`}
          className="flex min-h-[76px] min-w-0 flex-col items-center justify-center gap-1.5 rounded-[11px] border border-[#DAE7FA] bg-white/85 px-1.5 py-2 text-center sm:min-h-[62px] sm:flex-row sm:gap-2 sm:px-2.5"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#1765F5]">
            <Check size={14} strokeWidth={2.6} />
          </span>

          <div className="min-w-0">
            {point.label && (
              <span className="block text-[10px] font-bold leading-[1.3] text-[#0C337B] sm:text-[11px]">
                {point.label}
              </span>
            )}

            <p className="break-words text-[10px] font-semibold leading-[1.4] text-[#526B8C] sm:text-[11px]">
              <span className="sm:hidden">{mobileGuideCopy[Number(guide.id) - 1]?.points[index] ?? point.text}</span>
              <span className="hidden sm:inline">{point.text}</span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ==========================================
   ACTIVE GUIDE CARD
   FIXED HEIGHT - NO LAYOUT SHIFT
========================================== */

function ActiveGuideCard({activeIndex,
  onSelect,
  reduceMotion, paused, onTogglePlayback }) {
  const guide = guides[activeIndex] ?? guides[0];
  if (!guide) return null;
  const Icon = guide.icon;

  return (
    <div
      id="india-guide-panel"
      role="tabpanel"
      aria-labelledby={`india-guide-tab-${activeIndex}`}
      className="relative order-2 flex min-w-0 flex-col overflow-hidden rounded-[20px] border border-[#CDDEFA] bg-gradient-to-br from-[#EDF5FF] via-white to-[#DDEAFF] p-3.5 shadow-[0_12px_35px_rgba(12,51,123,0.07)] min-[380px]:h-[485px] sm:h-[550px] sm:p-4 lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-[525px] lg:p-5"
    >
      {/* BACKGROUND DECORATIONS */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-[250px] w-[250px] rounded-full border border-[#1765F5]/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-[240px] w-[240px] rounded-full bg-[#A2C1FB]/20 blur-[55px]" />

      {/* GUIDE NUMBER */}
      <span aria-hidden="true" className="pointer-events-none absolute right-4 top-10 select-none text-[78px] font-black leading-none text-[#1765F5]/[0.06]">
        {guide.id}
      </span>

      {/* TOP BADGE - FIXED */}
      <div className="relative z-10 shrink-0">
        <span className="inline-flex rounded-full border border-[#C9DCFA] bg-white/90 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.06em] text-[#1765F5]">
          India Study Guides
        </span>
        {!reduceMotion && (
          <button
            type="button"
            onClick={onTogglePlayback}
            aria-label={paused ? "Resume automatic guide slides" : "Pause automatic guide slides"}
            className="shrink-0 rounded-lg px-2 py-1.5 text-[10px] font-bold text-[#1765F5] focus-visible:outline-2 focus-visible:outline-[#1765F5] sm:hidden"
          >
            {paused ? "Play" : "Pause"}
          </button>
        )}

      </div>

      {/* IMAGE - RESERVED HEIGHT */}
      <motion.div
        key={`visual-${guide.id}`}
        initial={reduceMotion ? false : { opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.3 }}
        className="relative z-10 mt-2 shrink-0"
      >
        <GuideVisual guide={guide} />
      </motion.div>

      {/* CONTENT AREA WITH STABLE HEIGHT */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col">

        {/* DYNAMIC CONTENT - FIXED AVAILABLE SPACE */}
        <div className="min-h-0 flex-1">
          <motion.div
            key={`content-${guide.id}`}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            className="text-center"
          >
            {/* TAG */}
            <span className="inline-flex items-center justify-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#1765F5]">
              <Icon size={13} className="shrink-0" />
              {guide.tag}
            </span>

            {/* HEADING */}
            <h3 className="mt-1 text-[19px] font-extrabold leading-[1.2] tracking-[-0.03em] text-[#0C337B] sm:text-[22px]">
              {guide.title}
            </h3>

            {/* DESCRIPTION */}
            <p className="mx-auto mt-2 max-w-[570px] text-[12px] leading-[1.65] text-[#526B8C]">
              <span className="sm:hidden">{mobileGuideCopy[Number(guide.id) - 1]?.description ?? guide.description}</span>
              <span className="hidden sm:inline">{guide.description}</span>
            </p>
          </motion.div>
        </div>

        {/* FIXED BOTTOM CONTENT */}
        <div className="mt-3 shrink-0">
          {/* 3 POINTS IN SAME ROW */}
          <GuidePoints guide={guide} />

          {/* READ MORE */}
          {/* */}
        </div>
      </div>

      {/* PROGRESS BARS - ALWAYS AT BOTTOM */}
      <div className="relative z-10 mt-3 flex shrink-0 items-center gap-1.5">
        {guides.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(index)}
            aria-label={`Go to guide ${item.id}: ${item.title}`}
            aria-current={index === activeIndex ? "step" : undefined}
            className="group flex-1 py-1"
          >
            <span className={`block h-[3px] rounded-full transition-colors ${index === activeIndex ? "bg-[#1765F5]" : "bg-[#B8CEEE] group-hover:bg-[#8FB2EC]"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ==========================================
   MAIN COMPONENT
========================================== */

export default function StudyIndiaGuides() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const { paused, togglePlayback, focusHandlers } = useMobileGuideAutoplay(
    activeIndex, setActiveIndex, guides.length, reduceMotion
  );

  /* KEYBOARD NAVIGATION */
  const handleKeyDown = (event) => {
    const direction = {
      ArrowDown: 1,
      ArrowRight: 1,
      ArrowUp: -1,
      ArrowLeft: -1,
    }[event.key];

    if (!direction) return;

    event.preventDefault();

    const next =
      (activeIndex + direction + guides.length) %
      guides.length;

    setActiveIndex(next);

    document
      .getElementById(`india-guide-tab-${next}`)
      ?.focus();
  };

  return (
    <section
{...focusHandlers}       aria-labelledby="india-guide-section-title"
      className="relative w-full overflow-hidden bg-white py-5 sm:py-7"
    >
      <div className="mx-auto w-full max-w-[1250px] px-3 sm:px-5 lg:px-6">

        {/* SECTION HEADING */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mx-auto mb-4 max-w-[720px] text-center"
        >
          <p className="mb-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#1765F5] sm:text-[11px]">
            YOUR 2027 STUDY GUIDE
          </p>

          <h2
            id="india-guide-section-title"
            className="text-balance text-[22px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#0C337B] sm:text-[27px] lg:text-[31px]"
          >
            Five Things to Know First
            <span className="text-[#1765F5]">
            </span>
          </h2>
        </motion.div>

        {/* GRID LAYOUT */}
        <div className="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:grid-rows-[minmax(0,1fr)_auto] lg:gap-x-5 lg:gap-y-3">

          {/* LEFT TABS */}
          <div
            role="tablist"
            aria-label="Your 2027 Study Guide"
            className="max-sm:[&>*:last-child:nth-child(odd)]:col-span-2 order-1 grid min-w-0 grid-cols-2 gap-2 sm:grid-cols-3 lg:order-none lg:col-start-1 lg:row-start-1 lg:grid-cols-1 lg:grid-rows-5"
          >
            {guides.map((guide, index) => (
              <div key={guide.id} className="min-h-0 min-w-0">
                <GuideTab
                  guide={guide}
                  index={index}
                  active={index === activeIndex}
                  onActivate={setActiveIndex}
                  onKeyDown={handleKeyDown}
                />
              </div>
            ))}
          </div>

          {/* RIGHT CONTENT CARD */}
          <ActiveGuideCard
            paused={paused} onTogglePlayback={togglePlayback}            
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
            reduceMotion={reduceMotion}
          />

          {/* COUNSELLING CTA */}
          <div className="relative order-3 flex min-w-0 flex-col items-start justify-between gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-br from-[#1765F5] to-[#5D93F8] p-3.5 text-white sm:flex-row sm:items-center lg:order-none lg:col-start-1 lg:row-start-2">

            <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10 blur-2xl" />

            <div className="relative min-w-0">
              <h3 className="text-[14px] font-bold">
                Ready to Choose Your University for 2027?
              </h3>
            </div>

            <Link
              href="/contact-us"
              className="group relative inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[12px] font-bold text-[#0C337B] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EDF5FF]"
            >
              Book a Free Counselling Session
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
