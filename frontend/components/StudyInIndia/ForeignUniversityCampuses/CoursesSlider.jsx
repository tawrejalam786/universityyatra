
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

/* =========================================
   CATEGORY FILTERS
========================================= */

const tabs = [
  { id: "all", label: "All Programs" },
  
  { id: "masters", label: "Master's" },
  { id: "bachelors", label: "Bachelor's" },
];

/* =========================================
   STUDY IN INDIA DEGREE PROGRAMS
========================================= */

const programRows = [
  ["bachelors", "UNSW Bengaluru", "BSc Computer Science", "3 years", "INR 14,93,280", "August 2027, offers from 1 Dec 2026", "Indian citizens, NRIs, OCIs"],
  ["bachelors", "UNSW Bengaluru", "Bachelor of Business", "3 years", "INR 14,93,280", "August 2027", "Indian citizens, NRIs, OCIs"],
  ["bachelors", "UNSW Bengaluru", "BSc Data Science and Decisions", "3 years", "INR 14,93,280", "August 2027", "Indian citizens, NRIs, OCIs"],
  ["bachelors", "University of Liverpool, Bengaluru", "BA Business Management", "3 years", "About INR 11,50,000 (indicative)", "July–September 2027", "Indian and international students"],
  ["bachelors", "University of Liverpool, Bengaluru", "BSc Biomedical Sciences", "3 years", "About INR 11,50,000 (indicative)", "July–September 2027", "Indian and international students"],
  ["bachelors", "University of Bristol, Mumbai", "BSc Data Science", "3 years", "INR 15,00,000 (Indian); 17,00,000 (international)", "Round 1 closed 30 Nov 2026; ask about later rounds", "Indian and international students"],
  ["bachelors", "University of York, Mumbai", "BA Business and Management", "3 years", "About INR 12,50,000", "Applications open; Round 1 closed 15 Nov 2026", "Indian and international students"],
  ["bachelors", "University of York, Mumbai", "BSc Computer Science", "3 years", "About INR 12,50,000", "Applications open; Round 1 closed 15 Nov 2026", "Indian and international students"],
  ["bachelors", "University of Aberdeen, Mumbai", "BSc Computing Science", "4 years", "INR 12,00,000 (Indian); 13,20,000 (international)", "2027 applications open", "Indian and international students"],
  ["bachelors", "University of Aberdeen, Mumbai", "BSc Data Science", "4 years", "INR 12,00,000 (Indian); 13,20,000 (international)", "2027 applications open", "Indian and international students"],
  ["bachelors", "Illinois Institute of Technology, Mumbai", "BS Computer Science", "4 years", "INR 14,00,000", "Rolling admissions; scholarship priority 21 Dec 2026", "Ask us"],
  ["bachelors", "Illinois Institute of Technology, Mumbai", "BS Business Administration", "4 years", "INR 12,00,000", "Rolling admissions; scholarship priority 21 Dec 2026", "Ask us"],
  ["bachelors", "University of Western Australia, Mumbai", "Bachelor of Advanced Computer Science (AI)", "4 years", "Confirm at counselling", "2027–28 intake; dates to be confirmed", "Ask us"],
  ["bachelors", "University of Western Australia, Mumbai", "Bachelor of Business (Global Business)", "Confirm", "Confirm at counselling", "2027–28 intake; dates to be confirmed", "Ask us"],
  ["masters", "UNSW Bengaluru", "Master of Cyber Security", "1 year", "INR 19,91,040", "August 2027", "Indian citizens, NRIs, OCIs"],
  ["masters", "University of Liverpool, Bengaluru", "MSc Computer Science", "1 year", "About INR 15,00,000 (indicative)", "July–September 2027", "Indian and international students"],
  ["masters", "University of Liverpool, Bengaluru", "MSc Accounting and Finance", "1 year", "About INR 15,00,000 (indicative)", "July–September 2027", "Indian and international students"],
  ["masters", "University of Bristol, Mumbai", "MSc Finance and Investment", "1 year", "INR 22,00,000", "Round 1 closed 30 Nov 2026; ask about later rounds", "Indian and international students"],
  ["masters", "University of Bristol, Mumbai", "MSc Financial Technology with Data Science", "1 year", "INR 22,00,000", "Round 1 closed 30 Nov 2026; ask about later rounds", "Indian and international students"],
  ["masters", "University of York, Mumbai", "MSc Management", "1 year", "About INR 15,00,000", "Applications open; Round 1 closed 15 Nov 2026", "Indian and international students"],
  ["masters", "University of York, Mumbai", "MSc Finance", "1 year", "About INR 16,00,000", "Applications open; Round 1 closed 15 Nov 2026", "Indian and international students"],
  ["masters", "University of Aberdeen, Mumbai", "MBA", "1 year", "INR 17,00,000", "2027 applications open", "Indian and international students"],
  ["masters", "University of Aberdeen, Mumbai", "MSc Artificial Intelligence", "1 year", "INR 14,00,000", "2027 applications open", "Indian and international students"],
  ["masters", "Illinois Institute of Technology, Mumbai", "MBA", "2 years", "INR 12,00,000", "Rolling admissions; scholarship priority 21 Dec 2026", "Ask us"],
  ["masters", "Illinois Institute of Technology, Mumbai", "MAS Artificial Intelligence", "2 years", "INR 10,00,000", "Rolling admissions; scholarship priority 21 Dec 2026", "Ask us"],
  ["masters", "University of Western Australia, Mumbai and Chennai", "MBA", "Confirm", "Confirm at counselling", "2027–28 intake; dates to be confirmed", "Ask us"],
  ["masters", "University of Western Australia, Mumbai and Chennai", "Master of Information Technology", "Confirm", "Confirm at counselling", "2027–28 intake; dates to be confirmed", "Ask us"],
  ["masters", "Deakin University, GIFT City", "Master of Business Analytics", "18 months", "AUD 39,600 total", "July 2027", "Ask us"],
  ["masters", "Deakin University, GIFT City", "Master of Cyber Security (Professional)", "18 months", "AUD 39,600 total", "July 2027", "Ask us"],
  ["masters", "Deakin University, GIFT City", "Master of Applied Artificial Intelligence (Professional)", "18 months", "AUD 39,600 total", "July 2027 (new program)", "Ask us"],
  ["masters", "University of Wollongong, GIFT City", "Master of Financial Technology", "1.5 years", "INR 18,97,200 total", "July–August 2027", "Ask us"],
  ["masters", "University of Wollongong, GIFT City", "Master of Financial Technology (Extension)", "2 years", "INR 25,29,600 total", "July–August 2027", "Ask us"],
];

const courseCards = programRows.map(([category, universityName, course, duration, totalFee, intake, eligibility], index) => ({
  id: index + 1, course, cardTitle: course, category, universityName, duration, totalFee,
  location: intake, paymentOptions: eligibility, mode: "In person", color: "#1765F5",
  image: /business|management|mba|finance|accounting/i.test(course)
    ? "/images/courses/canada/business-administration-bs.webp"
    : /cyber/i.test(course) ? "/images/courses/canada/cybersecurity-ms.webp"
    : /data/i.test(course) ? "/images/courses/canada/data-analytics-ms.webp"
    : "/images/courses/canada/computer-science-bs.webp",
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
        : "All Programs on Foreign University Campuses in India";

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
            Explore Programs on Foreign University Campuses{" "}
            <span className="text-[#1765F5]">in India</span>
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
        <p className="mt-2 text-xs leading-relaxed text-slate-500">PhD and research degrees: Research options exist across our network, and entry depends on your field, your research proposal and each institution&apos;s rules. Talk to our counsellor to see what fits your profile.</p>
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
    ["Duration", item.duration],
    [item.totalFee.includes("total") ? "Total Fee" : "Fee per year", item.totalFee],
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
        <h3 className="line-clamp-2 text-[18px] font-bold leading-[1.25] tracking-[-0.025em] text-[#0C337B] sm:text-[19px]">
          {item.cardTitle}
        </h3>

        {/* DYNAMIC ACCENT LINE */}
        <div className="mt-2 h-[3px] w-10 rounded-full bg-[var(--card-color)]" />

        <p className="mt-1.5 text-xs font-semibold text-[#40556A]">Mode: {item.mode}</p>
        <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-3 text-xs">
          {details.map(([label, value], index) => (
            <div key={label} className={`min-w-0 ${index % 2 === 0 ? "text-left" : "text-right"}`}>
              <dt className="text-[#61758A]">{label}</dt>
              <dd className="mt-1 break-words font-semibold leading-relaxed text-[#0C337B]">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-[#40556A]">{item.paymentOptions}</p>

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
