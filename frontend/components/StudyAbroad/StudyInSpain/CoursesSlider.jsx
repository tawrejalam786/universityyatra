
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

/* =========================================
   CATEGORY FILTERS
========================================= */

const tabs = [
  { id: "all", label: "All Programs" },
  { id: "masters", label: "Master's" },
  { id: "bachelors", label: "Bachelor's" },
];

/* =========================================
   USA DEGREE PROGRAMS
========================================= */

const courseCards = [
  {
    "id": 1,
    "course": "Bachelor in Product Design",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/sustainable-design-engineering-ms.webp",
    "color": "#1765F5",
    "universityName": "Instituto Europeo di Design (IED)",
    "city": "Barcelona",
    "duration": "4 years",
    "tuitionCostYearly": "€ 14,600",
    "intake": "September",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 2,
    "course": "Bachelor's Degree in Aerospace and Aircraft Engineering",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/aerospace-engineerings-bs.webp",
    "color": "#0B7A73",
    "universityName": "Universidad Europea",
    "city": "Madrid",
    "duration": "4 years",
    "tuitionCostYearly": "€ 15,180",
    "intake": "September",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 3,
    "course": "Bachelor's Degree in Biomedical Engineering",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/biomedical-engineering-bs.webp",
    "color": "#B7791F",
    "universityName": "Universidad Europea",
    "city": "Madrid",
    "duration": "4 years",
    "tuitionCostYearly": "€ 14,700",
    "intake": "September",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 4,
    "course": "B.S. in Mechanical Engineering (Madrid)",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/mechanical-engineering-bs.webp",
    "color": "#7654C4",
    "universityName": "Saint Louis University, Madrid",
    "city": "Madrid",
    "duration": "4 years",
    "tuitionCostYearly": "€ 27,000",
    "intake": "January, September",
    "entryRequirement": "IELTS 6.5 / PTE 54"
  },
  {
    "id": 5,
    "course": "B.S. in Engineering – Electrical (start Madrid, finish St. Louis)",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/ireland/electrical-engineering-bs.webp",
    "color": "#C81E73",
    "universityName": "Saint Louis University, Madrid",
    "city": "Madrid",
    "duration": "4 years",
    "tuitionCostYearly": "€ 27,000",
    "intake": "January, August",
    "entryRequirement": "IELTS 6.5 / PTE 54"
  },
  {
    "id": 6,
    "course": "Bachelor's Degree in Computer Engineering",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/computer-engineering-ms.webp",
    "color": "#1765F5",
    "universityName": "Universidad Europea",
    "city": "Madrid, Málaga",
    "duration": "4 years",
    "tuitionCostYearly": "€ 15,180",
    "intake": "September",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 7,
    "course": "Bachelor's Degree in Industrial Systems Engineering – Speciality in Mechanics",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/engineering-industrial-ms.webp",
    "color": "#0B7A73",
    "universityName": "Universidad Europea",
    "city": "Madrid",
    "duration": "4 years",
    "tuitionCostYearly": "€ 16,980",
    "intake": "September",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 8,
    "course": "Bachelor's Degree in Biomedicine",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/biological-sciences-bs.webp",
    "color": "#B7791F",
    "universityName": "Universidad Europea",
    "city": "Madrid",
    "duration": "4 years",
    "tuitionCostYearly": "€ 15,000",
    "intake": "September",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 9,
    "course": "Bachelor's Degree in Physical Activity and Sports Sciences",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/kinesiology-health.webp",
    "color": "#7654C4",
    "universityName": "Universidad Europea",
    "city": "Madrid",
    "duration": "4 years",
    "tuitionCostYearly": "€ 13,680",
    "intake": "September",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 10,
    "course": "Bachelor's Degree in Dentistry",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/medicine-science-health.webp",
    "color": "#C81E73",
    "universityName": "Universidad Europea",
    "city": "Madrid, Valencia",
    "duration": "5 years",
    "tuitionCostYearly": "€ 25,080",
    "intake": "September",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 11,
    "course": "Bachelor's Degree in Physiotherapy",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/wellness-health-ms.webp",
    "color": "#1765F5",
    "universityName": "Universidad Europea",
    "city": "Madrid",
    "duration": "4 years",
    "tuitionCostYearly": "€ 15,000",
    "intake": "September",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 12,
    "course": "B.S. in Nursing (start Madrid, finish St. Louis)",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/nurse-clinic-health.webp",
    "color": "#0B7A73",
    "universityName": "Saint Louis University, Madrid",
    "city": "Madrid",
    "duration": "4 years",
    "tuitionCostYearly": "€ 27,000",
    "intake": "September",
    "entryRequirement": "IELTS 6.5 / PTE 54"
  },
  {
    "id": 13,
    "course": "Bachelor in Dentistry",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/pre-medicine-bs.webp",
    "color": "#B7791F",
    "universityName": "Adema University School",
    "city": "Palma",
    "duration": "5 years",
    "tuitionCostYearly": "€ 14,000",
    "intake": "September",
    "entryRequirement": "MOI accepted; English test waiver available*"
  },
  {
    "id": 14,
    "course": "B.A. in Women's and Gender Studies (start Madrid, finish St. Louis)",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/women-gender-studies-bs.webp",
    "color": "#7654C4",
    "universityName": "Saint Louis University, Madrid",
    "city": "Madrid",
    "duration": "4 years",
    "tuitionCostYearly": "€ 27,000",
    "intake": "January",
    "entryRequirement": "IELTS 6.5 / PTE 54"
  },
  {
    "id": 15,
    "course": "Master in Strategic Design Management",
    "category": "masters",
    "stem": false,
    "image": "/images/courses/canada/architecture.webp",
    "color": "#C81E73",
    "universityName": "Instituto Europeo di Design (IED)",
    "city": "Barcelona",
    "duration": "11 months",
    "tuitionCostYearly": "€ 18,500",
    "intake": "September",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 16,
    "course": "Master's Degree in Sports Training and Nutrition",
    "category": "masters",
    "stem": false,
    "image": "/images/courses/canada/kinesiology-studies-health-phd.webp",
    "color": "#1765F5",
    "universityName": "Universidad Europea",
    "city": "Madrid",
    "duration": "9 months",
    "tuitionCostYearly": "€ 17,350",
    "intake": "October",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 17,
    "course": "Private Master's Degree in Medicine and Exercise Sciences",
    "category": "masters",
    "stem": false,
    "image": "/images/courses/canada/psychological-health-sciences.webp",
    "color": "#0B7A73",
    "universityName": "Universidad Europea",
    "city": "Madrid",
    "duration": "9 months",
    "tuitionCostYearly": "€ 24,000",
    "intake": "November",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 18,
    "course": "Master in Digital Healthcare",
    "category": "masters",
    "stem": false,
    "image": "/images/courses/canada/health-information-manegement-bs.webp",
    "color": "#B7791F",
    "universityName": "Swiss Tech School (STS)",
    "city": "Barcelona",
    "duration": "9 months",
    "tuitionCostYearly": "€ 17,500",
    "intake": "October, March",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 19,
    "course": "Master in International Health Management",
    "category": "masters",
    "stem": false,
    "image": "/images/courses/canada/public-health-ms.webp",
    "color": "#7654C4",
    "universityName": "Berlin School of Business and Innovation (BSBI)",
    "city": "Barcelona",
    "duration": "18 months",
    "tuitionCostYearly": "€ 10,000",
    "intake": "October, March",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 20,
    "course": "Master's Degree in Digital Dentistry",
    "category": "masters",
    "stem": false,
    "image": "/images/courses/canada/anatomy-lab.webp",
    "color": "#C81E73",
    "universityName": "Adema University School",
    "city": "Palma",
    "duration": "12 months",
    "tuitionCostYearly": "€ 20,700",
    "intake": "October",
    "entryRequirement": "MOI accepted; English test waiver available*"
  },
  {
    "id": 21,
    "course": "International Private Master's Degree in Sports Law, LLM",
    "category": "masters",
    "stem": false,
    "image": "/images/courses/canada/masters-law-ms.webp",
    "color": "#1765F5",
    "universityName": "Universidad Europea",
    "city": "Madrid",
    "duration": "9 months",
    "tuitionCostYearly": "€ 22,050",
    "intake": "October",
    "entryRequirement": "English test waiver available*"
  }
];




/* =========================================
   COMPACT CATEGORY PILL
========================================= */

function CategoryPill({ tab, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`inline-flex h-[34px] shrink-0 items-center justify-center whitespace-nowrap rounded-full border px-3 text-[10px] font-semibold transition-all duration-300 sm:h-[40px] sm:px-5 sm:text-[12px] ${selected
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
      ? "Master's Degree Programs for Indian Students"
      : activeTab === "bachelors"
        ? "Bachelor's Degree Programs for Indian Students"
        : "Programs for Indian Students";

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
            Explore Programs{" "}
            <span className="text-[#1765F5]">
              in Spain
            </span>
          </h2>

          {/* ACCENT DECORATION */}
          <div className="mt-2 flex items-center gap-1.5">
            <span className="h-[4px] w-[4px] rounded-full bg-[#1765F5]" />
            <span className="h-[4px] w-[4px] rounded-full bg-[#1765F5]/65" />
            <span className="h-[4px] w-[4px] rounded-full bg-[#1765F5]/35" />
            <span className="h-[4px] w-12 rounded-full bg-[#1765F5]" />
          </div>
        </motion.div>

        {/* =====================================
            CATEGORY FILTERS + SLIDER ARROWS

            MOBILE:
            - ALL 3 TABS IN ONE LINE
            - ARROWS BELOW, RIGHT ALIGNED

            DESKTOP:
            - TABS LEFT
            - ARROWS RIGHT
        ===================================== */}

        <div className="mb-4 flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">

          {/* CATEGORY BUTTONS - NO SCROLL */}
          <div className="flex w-full min-w-0 flex-nowrap items-center justify-start gap-1.5 sm:w-auto sm:flex-1 sm:gap-2.5">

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
          <div className="flex w-full shrink-0 items-center justify-end gap-2 sm:w-auto sm:gap-2">

            {/* PREVIOUS */}
            <button
              type="button"
              onClick={handlePrev}
              disabled={isBeginning}
              aria-label="Previous course"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D9E4ED] bg-white text-[#0C337B] shadow-[0_4px_12px_rgba(12,51,123,0.06)] transition-all duration-300 hover:border-[#1765F5] hover:bg-[#1765F5] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#D9E4ED] disabled:hover:bg-white disabled:hover:text-[#0C337B] sm:h-10 sm:w-10"
            >
              <ChevronLeft size={17} strokeWidth={2.1} />
            </button>

            {/* NEXT */}
            <button
              type="button"
              onClick={handleNext}
              disabled={isEnd}
              aria-label="Next course"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D9E4ED] bg-white text-[#0C337B] shadow-[0_4px_12px_rgba(12,51,123,0.06)] transition-all duration-300 hover:border-[#1765F5] hover:bg-[#1765F5] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#D9E4ED] disabled:hover:bg-white disabled:hover:text-[#0C337B] sm:h-10 sm:w-10"
            >
              <ChevronRight size={17} strokeWidth={2.1} />
            </button>

          </div>
        </div>

        {/* =====================================
            SELECTED CATEGORY TITLE
        ===================================== */}

        <div className="mb-2">
          <h3 className="text-[16px] font-bold text-[#0C337B] sm:text-[19px]">
            {categoryTitle}
          </h3>
        </div>

        {/* =====================================
            COURSE SLIDER

            DESKTOP: 3.5 CARDS VISIBLE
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
            modules={[Pagination]}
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
            // pagination={{
            //   clickable: true,
            // }}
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
            className="!overflow-hidden !bg-transparent !pb-12 !pt-4 [&_.swiper-pagination-bullet]:!bg-[#1765F5] [&_.swiper-pagination-bullet-active]:!opacity-100"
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

        <p className="mt-2 text-[11px] leading-[1.6] text-[#64748B] sm:text-[12px]">
          Tuition fees are indicative and controlled by each university. English test waivers depend on university criteria; your counsellor confirms eligibility before you apply.
        </p>

      </div>
    </section>
  );
}

/* =========================================
   COURSE CARD COMPONENT
========================================= */

// Keep full course names in courseCards for detail pages; use concise titles on cards.
const cardCourseTitles = {};

function CourseCard({ item }) {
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
          alt={item.course}
          fill
          sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 28vw"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.055]"
        />

        {/* IMAGE GRADIENT */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#031A30]/15 via-transparent to-transparent"
        />

        {/* STEM BADGE */}
        {item.stem && (
          <div className="absolute right-3 top-3 z-30">

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A2C1FB] bg-[#E8F0FE] px-2.5 py-1.5 text-[10px] font-extrabold tracking-[0.05em] text-[#1047AC] shadow-[0_4px_12px_rgba(12,51,123,0.12)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1765F5]" />
              STEM
            </span>

          </div>
        )}

      </div>

      {/* CARD BODY */}
      <div className="relative flex flex-1 flex-col px-4 pb-2 pt-4">

        {/* COURSE HEADING */}
        <h3 className="line-clamp-2 min-h-[44px] text-[18px] font-bold leading-[1.25] tracking-[-0.025em] text-[#0C337B] sm:text-[19px]">
          {item.cardTitle ?? cardCourseTitles[item.id] ?? item.course}
        </h3>

        {/* DYNAMIC ACCENT LINE */}
        <div className="mt-3 h-[3px] w-10 rounded-full bg-[var(--card-color)]" />

        {/* KEY PROGRAM DETAILS: COMPACT 2 × 2 LAYOUT */}
        <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] gap-x-2 gap-y-3 border-t border-[#E8EDF2] pt-3">
          <div className="min-w-0">
            <p className="text-[9px] font-semibold uppercase tracking-[0.09em] text-[#718096]">
              University
            </p>
            <p className="mt-0.5 text-[11px] font-semibold leading-snug text-[#31465B] sm:text-[12px]">
              {item.universityName}
            </p>
          </div>

          <div className="text-right">
            <p className="text-[9px] font-semibold uppercase tracking-[0.09em] text-[#718096]">
              Duration
            </p>
            <p className="mt-0.5 text-[12px] font-bold text-[#0C337B]">
              {item.duration}
            </p>
          </div>

          <div className="min-w-0">
            <p className="text-[9px] font-semibold uppercase tracking-[0.09em] text-[#718096]">
              Tuition / year
            </p>
            <p className="mt-0.5 text-[12px] font-extrabold tracking-[-0.01em] text-[#0C337B]">
              {item.tuitionCostYearly}
            </p>
          </div>

          <div className="text-right">
            <p className="text-[9px] font-semibold uppercase tracking-[0.09em] text-[#718096]">
              Intake
            </p>
            <p className="mt-0.5 text-[12px] font-bold text-[#0C337B]">
              {item.intake}
            </p>
          </div>
        </div>

        {/* EXPLORE COURSE → CONTACT US */}
        <Link
          href="/contact-us"
          aria-label={`Enquire about ${item.course}`}
          className="relative z-10 mt-auto flex min-h-[40px] w-full items-center justify-between gap-3 rounded-[10px] border border-[#E8EDF4] bg-[#F4F7FA] px-3.5 py-2.5 text-left text-[12px] font-bold text-[#0C337B] transition-all duration-300 hover:border-[var(--card-color)] hover:bg-[var(--card-color)] hover:text-white group-hover:border-[var(--card-color)] group-hover:bg-[var(--card-color)] group-hover:text-white"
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


