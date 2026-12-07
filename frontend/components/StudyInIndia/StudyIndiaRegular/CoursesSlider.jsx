
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import { programs as programRows } from "./content";

/* =========================================
   CATEGORY FILTERS
========================================= */

const tabs = [
  { id: "all", label: "All Programs" },
  
  { id: "masters", label: "Master's" },
  { id: "bachelors", label: "Bachelor's" },
  { id: "pathway", label: "Pathway" },
];

/* =========================================
   STUDY IN INDIA DEGREE PROGRAMS
========================================= */


const courseImages = [
  "data-science-ms",
  "data-science-ai-phd",
  "robotics-automation-ms",
  "cybersecurity-ms",
  "computer-science-bs",
  "computer-artificial-science-ms",
  "educational-leadership-learning-phd",
  "computer-science-analytics-phd",
  "cyber-studies-phd",
  "public-health-ms",
  "kinesiology-health",
  "pharmaceutical-health",
  "chemical-public-health-phd",
  "clinical-psychology-phd",
  "business-administration-bs",
  "computer-science-engineering-phd",
  "computer-science-mathematics-bs",
  "marketing-business-administration-phd",
  "finance-ms",
  "concentration-health-hospitality-ms",
  "computer-science-ms",
  "bachelor-civil-engineering",
  "bach-business-administration-bs",
  "business-administration-finance-phd",
  "business-administration-phd",
  "game-design-ms",
  "sustainable-design-engineering-ms",
  "sustainable-design-engineering-phd",
  "business-administration-supply-bs",
  "computer-science-phd",
  "finance-bs",
  "ba-psychology-bs",
  "adult-profesional-community-phd",
  "pre-medicine-bs",
  "Computer-Science",
  "information-computer-science-phd",
  "co-op-management-ms",
  "public-health",
  "health-information-manegement-bs",
  "master-accounting-ms",
  "experimental-psychology-thes-phd",
  "business-analytics-ms",
  "dual-mba-phd",
  "mba-international-business-ms",
  "finance-business-administration-bs",
  "computer-electrical-engineering-phd",
  "kinesiology-studies-health-phd",
  "applied-computing-ms",
  "international-business-administration-bs",
  "aerospace-engineerings-bs",
  "new-business-administration-phd",
  "anatomy-lab",
  "global-management-ms",
  "bachelor-criminology-bs",
  "dba-business-analytics-phd",
  "hospitality-management-ms"
];

const courseCards = programRows.map(([category, universityName, course, duration, fee, intake], index) => ({
  id: index + 1, course, cardTitle: course, category, universityName, duration,
  totalFee: fee.replace(/^About /, "About INR "),
  location: intake, mode: category === "pathway" ? null : "Regular", color: "#1765F5",
  image: "/images/courses/canada/" + courseImages[index] + ".webp",
}));

/* =========================================
   COMPACT CATEGORY PILL
========================================= */

function CategoryPill({ tab, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`inline-flex h-[34px] shrink-0 items-center justify-center whitespace-nowrap rounded-full border px-3 text-[10px] font-semibold transition-all duration-300 sm:h-[40px] sm:px-5 sm:text-[12px] ${
        selected
          ? "border-[#1765F5] bg-[#1765F5] text-white shadow-[0_4px_12px_rgba(23,101,245,0.15)]"
          : "border-[#DCE6F3] bg-white text-[#0C337B] hover:border-[#1765F5] hover:text-[#1765F5]"
      }`}
    >
      {tab.label}
    </button>
  );
}

/* =========================================
   MAIN COURSES SLIDER
========================================= */

export default function CoursesSlider() {
  const swiperRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const [activeTab, setActiveTab] = useState("all");
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  /* FILTER COURSES */
  const filteredCourses = courseCards.filter((item) => {
    if (activeTab === "all") return true;
    return item.category === activeTab;
  });

  /* CATEGORY CHANGE */
  const changeTab = (tabId) => {
    if (activeTab === tabId) return;

    setActiveTab(tabId);
    setIsBeginning(true);
    setIsEnd(false);
    swiperRef.current = null;
  };

  /* PREVIOUS SLIDE */
  const handlePrev = () => {
    swiperRef.current?.slidePrev();
  };

  /* NEXT SLIDE */
  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  /* UPDATE NAVIGATION STATE */
  const updateNavigation = (swiper) => {
    if (!swiper || swiper.destroyed) return;

    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  /* CATEGORY TITLE */
  const categoryTitle =
    activeTab === "masters"
      ? "Master's programs"
      : activeTab === "bachelors"
        ? "Bachelor's programs"
        : activeTab === "pathway" ? "Pathway and global-degree programs" : "Explore Popular Programs at Indian Universities";

  return (
    <section className="relative w-full overflow-hidden bg-white py-6 sm:py-8 md:py-9">

      {/* BACKGROUND DECORATIONS */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-16 h-[280px] w-[280px] rounded-full bg-[#1765F5]/[0.06] blur-[90px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-[300px] w-[300px] rounded-full bg-[#0C337B]/[0.05] blur-[100px]"
      />

      {/* MAIN CONTAINER */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-3.5 sm:px-5 lg:px-6">

        {/* =====================================
            SECTION HEADING
        ===================================== */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mb-5"
        >
          <h2 className="text-[26px] font-bold leading-[1.15] tracking-[-0.035em] text-[#0C337B] sm:text-[32px] md:text-[36px]">
            Explore Popular Programs{" "}
            <span className="text-[#1765F5]">at Indian Universities</span>
          </h2>

          {/* ACCENT DECORATION */}
          <div className="mt-2 flex items-center gap-1.5">
            <span className="h-[4px] w-[4px] rounded-full bg-[#18B8B5]" />
            <span className="h-[4px] w-[4px] rounded-full bg-[#18B8B5]/65" />
            <span className="h-[4px] w-[4px] rounded-full bg-[#18B8B5]/35" />
            <span className="h-[4px] w-12 rounded-full bg-[#18B8B5]" />
          </div>
        </motion.div>

        {/* =====================================
            CATEGORY FILTERS + SLIDER ARROWS

            MOBILE:
            3 TABS IN ONE ROW
            ARROWS BELOW ON RIGHT

            DESKTOP:
            TABS LEFT
            ARROWS RIGHT
        ===================================== */}

        <div className="mb-4 flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">

          {/* CATEGORY BUTTONS */}
          <div className="flex w-full min-w-0 flex-wrap items-center justify-start gap-1.5 sm:w-auto sm:flex-1 sm:gap-2.5">

            {tabs.map((tab) => (
              <CategoryPill
                key={tab.id}
                tab={tab}
                selected={activeTab === tab.id}
                onClick={() => changeTab(tab.id)}
              />
            ))}

          </div>

          {/* SLIDER NAVIGATION */}
          <div className="flex w-full shrink-0 items-center justify-end gap-2 sm:w-auto">

            {/* PREVIOUS */}
            <button
              type="button"
              onClick={handlePrev}
              disabled={isBeginning}
              aria-label="Previous course"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D9E4ED] bg-white text-[#063B72] shadow-[0_4px_12px_rgba(12,51,123,0.06)] transition-all duration-300 hover:border-[#1765F5] hover:bg-[#1765F5] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 sm:h-10 sm:w-10"
            >
              <ChevronLeft size={17} strokeWidth={2.1} />
            </button>

            {/* NEXT */}
            <button
              type="button"
              onClick={handleNext}
              disabled={isEnd}
              aria-label="Next course"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D9E4ED] bg-white text-[#063B72] shadow-[0_4px_12px_rgba(12,51,123,0.06)] transition-all duration-300 hover:border-[#1765F5] hover:bg-[#1765F5] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 sm:h-10 sm:w-10"
            >
              <ChevronRight size={17} strokeWidth={2.1} />
            </button>

          </div>
        </div>

        {/* =====================================
            SELECTED CATEGORY TITLE
        ===================================== */}

        <div className="mb-2">
          <h3 className="text-[16px] font-bold text-[#063B72] sm:text-[19px]">
            {categoryTitle}
          </h3>
        </div>

        {/* =====================================
            COURSES SWIPER

            DESKTOP: 3.5 CARDS
            TABLET: 2.1 / 2.5 CARDS
            MOBILE: 1.15 CARDS
        ===================================== */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="relative w-full min-w-0"
        >
          <Swiper
            key={activeTab}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              updateNavigation(swiper);
            }}
            onSlideChange={updateNavigation}
            onReachBeginning={updateNavigation}
            onReachEnd={updateNavigation}
            slidesPerView={1.15}
            spaceBetween={12}
            speed={550}
            grabCursor={true}
            watchOverflow={true}
            breakpoints={{
              480: {
                slidesPerView: 1.4,
                spaceBetween: 14,
              },
              640: {
                slidesPerView: 2.1,
                spaceBetween: 16,
              },
              768: {
                slidesPerView: 2.5,
                spaceBetween: 18,
              },
              1024: {
                slidesPerView: 3.5,
                spaceBetween: 18,
              },
            }}
            className="!overflow-hidden !bg-transparent !pb-4 !pt-4"
          >
            {filteredCourses.map((item) => (
              <SwiperSlide
                key={item.id}
                className="!h-auto"
              >
                <CourseCard item={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
        <p className="mt-2 text-xs leading-relaxed text-slate-500">{"Note on Masters' Union fees: these are total program fees, not per year. Dates are from the 2026 cycle, so confirm 2027 dates. Note on pathways: these are not regular Indian degrees. Ask us what each one leads to before you apply. Fee note: Figures shown are approximate ranges for reference only. Verify current fees directly with the institution before making financial decisions. Scholarship availability, eligibility criteria and amounts change frequently. Verify all details directly with the institution before applying. "}</p>
      </div>
    </section>
  );
}

/* =========================================
   INDIVIDUAL COURSE CARD

   SAME LAYOUT AS STUDY IN USA
========================================= */

function CourseCard({ item }) {
  const accreditation = item.accreditations?.match(/NAAC(?:\s+[A-Z]\+{0,2})?/)?.[0];
  const details = [
    ["University", item.universityName],
    [item.category === "pathway" ? "How it works" : "Duration", item.duration],
    [item.totalFee.includes("total") ? "Total Fee" : "Fee (INR)", item.totalFee],
    ["2027 intake", item.location],
  ];

  return (
    <article
      className="group relative flex h-full min-h-[355px] flex-col overflow-hidden rounded-[20px] border border-[#DCE5EC] bg-white shadow-[0_8px_24px_rgba(6,59,114,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--card-color)] hover:shadow-[0_15px_32px_rgba(6,59,114,0.13)]"
      style={{
        "--card-color": item.color,
      }}
    >

      {/* COLORED TOP BORDER */}
      <div className="absolute inset-x-0 top-0 z-20 h-[5px] bg-[var(--card-color)]" />

      {/* COURSE IMAGE */}
      <div className="relative mx-3.5 mt-3.5 h-[140px] shrink-0 overflow-hidden rounded-[14px] sm:h-[150px]">

        <Image
          src={item.image}
          alt={`${item.cardTitle} degree`}
          fill
          sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 28vw"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.055]"
        />

        {/* IMAGE OVERLAY */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#031A30]/15 via-transparent to-transparent"
        />

        {accreditation && (
          <span className="absolute right-2.5 top-2.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-extrabold text-[#0C337B] shadow-sm">
            {accreditation}
          </span>
        )}

      </div>

      {/* CARD BODY */}
      <div className="relative flex flex-1 flex-col px-4 pb-4 pt-3">

        {/* COURSE HEADING */}
        <h3 className="text-[18px] font-bold leading-[1.25] tracking-[-0.025em] text-[#0C337B] sm:text-[19px]">
          {item.cardTitle}
        </h3>

        {/* DYNAMIC ACCENT LINE */}
        <div className="mt-2 h-[3px] w-10 rounded-full bg-[var(--card-color)]" />

        <p className="mt-1.5 text-xs font-semibold text-[#40556A]">{item.mode && <>Mode: {item.mode}</>}</p>
        <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-3 text-xs">
          {details.map(([label, value], index) => (
            <div key={label} className={`min-w-0 ${index % 2 === 0 ? "text-left" : "text-right"}`}>
              <dt className="text-[#61758A]">{label}</dt>
              <dd className="mt-1 break-words font-semibold leading-relaxed text-[#0C337B]">{value}</dd>
            </div>
          ))}
        </dl>


        {/* EXPLORE COURSE BUTTON */}
        <Link
          href="/contact-us"
          aria-label={`Enquire about ${item.cardTitle}`}
          className="relative z-10 mt-3 flex min-h-[40px] w-full items-center justify-between gap-3 rounded-[10px] border border-[#E8EDF4] bg-[#F4F7FA] px-3.5 py-2.5 text-left text-[12px] font-bold text-[#0C337B] transition-all duration-300 hover:border-[var(--card-color)] hover:bg-[var(--card-color)] hover:text-white group-hover:border-[var(--card-color)] group-hover:bg-[var(--card-color)] group-hover:text-white"
        >
          <span>Explore Course</span>

          <ArrowRight
            size={17}
            strokeWidth={2}
            className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>

      </div>
    </article>
  );
}
