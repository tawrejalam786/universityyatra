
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
    "course": "Bachelor's Programme in Computational Science and Artificial Intelligence",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/computer-artificial-science-ms.webp",
    "color": "#1765F5",
    "universityName": "LUT University",
    "city": "Lappeenranta",
    "duration": "3 years",
    "tuitionCostYearly": "€ 12,000",
    "intake": "August",
    "entryRequirement": "IELTS 6.5 / PTE 62"
  },
  {
    "id": 2,
    "course": "Bachelor of Science and Technology – Data Science",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/data-science-ms.webp",
    "color": "#0B7A73",
    "universityName": "Aalto University",
    "city": "Espoo",
    "duration": "3 years",
    "tuitionCostYearly": "€ 12,000",
    "intake": "August",
    "entryRequirement": "SAT 1350 (or ACT 29)"
  },
  {
    "id": 3,
    "course": "Bachelor's in Computing Sciences and Electrical Engineering",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/computer-electrical-engineering-phd.webp",
    "color": "#B7791F",
    "universityName": "Tampere University",
    "city": "Tampere",
    "duration": "3 years",
    "tuitionCostYearly": "€ 10,000",
    "intake": "September",
    "entryRequirement": "SAT 1250 (or ACT 26)"
  },
  {
    "id": 4,
    "course": "Bachelor's Degree Programme in Information Technology",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/applied-computing-ms.webp",
    "color": "#7654C4",
    "universityName": "University of Eastern Finland",
    "city": "Joensuu, Kuopio",
    "duration": "3 years",
    "tuitionCostYearly": "€ 10,000",
    "intake": "September",
    "entryRequirement": "IELTS 6.0 / PTE 62"
  },
  {
    "id": 5,
    "course": "Bachelor's Degree Programme in Immersive Software Engineering and AI",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/computer-science-engineering-phd.webp",
    "color": "#C81E73",
    "universityName": "University of Jyväskylä",
    "city": "Jyväskylä",
    "duration": "3 years",
    "tuitionCostYearly": "€ 16,000",
    "intake": "August",
    "entryRequirement": "Confirm with counsellor"
  },
  {
    "id": 6,
    "course": "BE in Information and Communications Technology – Cyber-Physical Systems",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/cybersecurity-ms.webp",
    "color": "#1765F5",
    "universityName": "Turku University of Applied Sciences",
    "city": "Turku",
    "duration": "4 years",
    "tuitionCostYearly": "€ 12,000",
    "intake": "August",
    "entryRequirement": "IELTS 6.0 / PTE 55"
  },
  {
    "id": 7,
    "course": "Bachelor of Engineering – Artificial Intelligence (Data Engineering)",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/data-science-ai-phd.webp",
    "color": "#0B7A73",
    "universityName": "Satakunta University of Applied Sciences (SAMK)",
    "city": "Pori",
    "duration": "4 years",
    "tuitionCostYearly": "€ 10,500",
    "intake": "September",
    "entryRequirement": "IELTS 6.0 / PTE 55"
  },
  {
    "id": 8,
    "course": "BEng in Information and Communication Technology",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/computer-engineering-ms.webp",
    "color": "#B7791F",
    "universityName": "Karelia University of Applied Sciences",
    "city": "Joensuu",
    "duration": "4 years",
    "tuitionCostYearly": "€ 10,000",
    "intake": "August",
    "entryRequirement": "IELTS 6.0 / PTE 55"
  },
  {
    "id": 9,
    "course": "Bachelor's Degree in Business Information Technology, Game Development",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/game-design-ms.webp",
    "color": "#7654C4",
    "universityName": "Kajaani University of Applied Sciences (KAMK)",
    "city": "Kajaani",
    "duration": "3.5 years",
    "tuitionCostYearly": "€ 10,000",
    "intake": "August",
    "entryRequirement": "IELTS 6.0 / PTE 55"
  },
  {
    "id": 10,
    "course": "Bachelor's Degree Programme in Lifelong Learning and Sustainable Development",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/sustainable-design-engineering-ms.webp",
    "color": "#C81E73",
    "universityName": "University of Eastern Finland",
    "city": "Joensuu",
    "duration": "3 years",
    "tuitionCostYearly": "€ 10,000",
    "intake": "September",
    "entryRequirement": "IELTS 6.0 / PTE 62"
  },
  {
    "id": 11,
    "course": "Bachelor's Degree in Early Childhood Education",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/elementary-education-bs.webp",
    "color": "#1765F5",
    "universityName": "University of Jyväskylä",
    "city": "Jyväskylä",
    "duration": "3 years",
    "tuitionCostYearly": "€ 10,000",
    "intake": "August",
    "entryRequirement": "SAT 1100 (or ACT 22)"
  },
  {
    "id": 12,
    "course": "Bachelor of Social Services – Early Childhood Education",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/child-youth-care-bs.webp",
    "color": "#0B7A73",
    "universityName": "Turku University of Applied Sciences",
    "city": "Turku",
    "duration": "3.5 years",
    "tuitionCostYearly": "€ 12,000",
    "intake": "August",
    "entryRequirement": "IELTS 6.0 / PTE 55"
  },
  {
    "id": 13,
    "course": "Bachelor of Health Care in Paramedic Nurse",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/nurse-clinic-health.webp",
    "color": "#B7791F",
    "universityName": "LAB University of Applied Sciences",
    "city": "Lappeenranta",
    "duration": "4 years",
    "tuitionCostYearly": "€ 11,000",
    "intake": "August",
    "entryRequirement": "IELTS 6.5 / PTE 62"
  },
  {
    "id": 14,
    "course": "Bachelor's Degree Programme in Human and Planetary Health",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/biological-sciences-bs.webp",
    "color": "#7654C4",
    "universityName": "University of Eastern Finland",
    "city": "Kuopio",
    "duration": "3 years",
    "tuitionCostYearly": "€ 10,000",
    "intake": "September",
    "entryRequirement": "SAT 1050"
  },
  {
    "id": 15,
    "course": "Bachelor of Health Care – Nursing",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/medicine-science-health.webp",
    "color": "#C81E73",
    "universityName": "Satakunta University of Applied Sciences (SAMK)",
    "city": "Pori",
    "duration": "3.5 years",
    "tuitionCostYearly": "€ 9,500",
    "intake": "September",
    "entryRequirement": "IELTS 6.0 / PTE 55"
  },
  {
    "id": 16,
    "course": "Bachelor of Health Care – Physiotherapy",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/physical-tharapy-phd.webp",
    "color": "#1765F5",
    "universityName": "Satakunta University of Applied Sciences (SAMK)",
    "city": "Pori",
    "duration": "3.5 years",
    "tuitionCostYearly": "€ 9,500",
    "intake": "September",
    "entryRequirement": "IELTS 6.0 / PTE 55"
  },
  {
    "id": 17,
    "course": "Bachelor of Health Care – Nursing",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/health-information-manegement-bs.webp",
    "color": "#0B7A73",
    "universityName": "Vaasa University of Applied Sciences (VAMK)",
    "city": "Vaasa",
    "duration": "3.5 years",
    "tuitionCostYearly": "€ 10,500",
    "intake": "August",
    "entryRequirement": "IELTS 5.5 / PTE 42"
  },
  {
    "id": 18,
    "course": "Bachelor's Degree in Nursing",
    "category": "bachelors",
    "stem": false,
    "image": "/images/courses/canada/anatomy-lab.webp",
    "color": "#B7791F",
    "universityName": "Kajaani University of Applied Sciences (KAMK)",
    "city": "Kajaani",
    "duration": "3.5 years",
    "tuitionCostYearly": "€ 10,000",
    "intake": "August",
    "entryRequirement": "IELTS 6.0 / PTE 55"
  },
  {
    "id": 19,
    "course": "Master of Arts in Teaching, Learning and Media Education",
    "category": "masters",
    "stem": false,
    "image": "/images/courses/canada/ed-teacher-leadership-phd.webp",
    "color": "#7654C4",
    "universityName": "Tampere University",
    "city": "Tampere",
    "duration": "2 years",
    "tuitionCostYearly": "€ 10,000",
    "intake": "September",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 20,
    "course": "Master's Degree Programme in Pedagogy and Teaching for Sustainability",
    "category": "masters",
    "stem": false,
    "image": "/images/courses/canada/education-change-ms.webp",
    "color": "#C81E73",
    "universityName": "University of Eastern Finland",
    "city": "Joensuu",
    "duration": "2 years",
    "tuitionCostYearly": "€ 10,000",
    "intake": "September",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 21,
    "course": "Master's Programme in Educational Sciences",
    "category": "masters",
    "stem": false,
    "image": "/images/courses/canada/educational-leadership-learning-phd.webp",
    "color": "#1765F5",
    "universityName": "University of Jyväskylä",
    "city": "Jyväskylä",
    "duration": "2 years",
    "tuitionCostYearly": "€ 12,000",
    "intake": "August",
    "entryRequirement": "Confirm with counsellor"
  },
  {
    "id": 22,
    "course": "MSc in Technology – Health Technology Engineering",
    "category": "masters",
    "stem": false,
    "image": "/images/courses/canada/biomedical-engineering-bs.webp",
    "color": "#0B7A73",
    "universityName": "Aalto University",
    "city": "Espoo",
    "duration": "2 years",
    "tuitionCostYearly": "€ 17,000",
    "intake": "August",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 23,
    "course": "MSc in Biomedical Sciences and Engineering – Medical Physics and Biomedical Instrumentation",
    "category": "masters",
    "stem": false,
    "image": "/images/courses/canada/biomedical-engineering-phd.webp",
    "color": "#B7791F",
    "universityName": "Tampere University",
    "city": "Tampere",
    "duration": "2 years",
    "tuitionCostYearly": "€ 12,000",
    "intake": "September",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 24,
    "course": "Master's Degree Programme in Public Health",
    "category": "masters",
    "stem": false,
    "image": "/images/courses/canada/public-health-ms.webp",
    "color": "#7654C4",
    "universityName": "University of Eastern Finland",
    "city": "Kuopio",
    "duration": "2 years",
    "tuitionCostYearly": "€ 10,000",
    "intake": "September",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 25,
    "course": "Master's Degree Programme in Toxicology",
    "category": "masters",
    "stem": false,
    "image": "/images/courses/canada/toxicology-health.webp",
    "color": "#C81E73",
    "universityName": "University of Eastern Finland",
    "city": "Kuopio",
    "duration": "2 years",
    "tuitionCostYearly": "€ 10,000",
    "intake": "September",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 26,
    "course": "Master's Programme in Psychology of Physical Activity, Health and Well-being",
    "category": "masters",
    "stem": false,
    "image": "/images/courses/canada/kinesiology-health.webp",
    "color": "#1765F5",
    "universityName": "University of Jyväskylä",
    "city": "Jyväskylä",
    "duration": "2 years",
    "tuitionCostYearly": "€ 10,000",
    "intake": "August",
    "entryRequirement": "Confirm with counsellor"
  },
  {
    "id": 27,
    "course": "Master's Degree Programme in Biomedicine",
    "category": "masters",
    "stem": false,
    "image": "/images/courses/canada/biological-sciences-ms.webp",
    "color": "#0B7A73",
    "universityName": "University of Eastern Finland",
    "city": "Kuopio",
    "duration": "2 years",
    "tuitionCostYearly": "€ 10,000",
    "intake": "September",
    "entryRequirement": "English test waiver available*"
  },
  {
    "id": 28,
    "course": "Master of Health Care – Planetary Wellbeing and Resilience",
    "category": "masters",
    "stem": false,
    "image": "/images/courses/canada/wellness-health-ms.webp",
    "color": "#B7791F",
    "universityName": "Turku University of Applied Sciences",
    "city": "Turku",
    "duration": "1.5 years",
    "tuitionCostYearly": "€ 12,000",
    "intake": "August",
    "entryRequirement": "GRE 305 / GMAT 500"
  },
  {
    "id": 29,
    "course": "Master's Degree Programme in Environmental Policy and Law",
    "category": "masters",
    "stem": false,
    "image": "/images/courses/canada/masters-law-ms.webp",
    "color": "#7654C4",
    "universityName": "University of Eastern Finland",
    "city": "Joensuu",
    "duration": "2 years",
    "tuitionCostYearly": "€ 10,000",
    "intake": "September",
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
              in Finland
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


