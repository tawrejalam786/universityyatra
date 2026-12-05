"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

// Exam photos are stored locally under public/images/test-prep.
const exams = [
  {
    title: "dMAT",
    category: "New for Germany",
    description: "Germany's Digital Master Test, introduced for selected Indian Master's applicants (Engineering, Commerce and Business) from the Summer Semester 2027 intake. Find out if it applies to you.",
    image: "/images/test-prep/dmat-germany.avif",
    imageAlt: "University architecture in Freiburg, Germany",
    path: "/test-prep",
    slug: "dmat",
    isNew: true,
  },
  {
    title: "GRE",
    category: "MS, PhD, MBA",
    description: "Quantitative, Verbal and Writing sections for graduate admissions, mainly in the USA and Canada.",
    image: "/images/test-prep/gre-preparation.avif",
    imageAlt: "Student studying with a book and laptop in a library",
    path: "/test-prep/gre-general",
    slug: "gre",
  },
  {
    title: "GMAT",
    category: "MBA and business Master's",
    description: "Quantitative, Verbal and Data Insights sections for business school admissions worldwide.",
    image: "/images/test-prep/gmat-preparation.avif",
    imageAlt: "Young adults collaborating around a laptop at a table",
    path: "/test-prep/gmat-focus",
    slug: "gmat",
  },
  {
    title: "Digital SAT",
    category: "Undergraduate",
    description: "An adaptive Reading, Writing and Math test used for undergraduate admissions, mainly in the USA.",
    image: "/images/test-prep/digital-sat.avif",
    imageAlt: "Young woman studying with a laptop and notebook at a desk",
    path: "/test-prep/sat-digital",
    slug: "digital-sat",
  },
];

function examHref(exam) {
  const query = new URLSearchParams({
    utm_source: "universityyatra",
    utm_medium: "referral",
    utm_campaign: "test-prep-hub",
    utm_content: exam.slug,
  });
  return `https://academicyatra.com${exam.path}?${query}`;
}

function ExamItem({ exam, index, reduceMotion }) {
  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.35, delay: index * 0.07 }}
      className="group flex min-w-0 flex-col"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#E8EFF7] lg:aspect-[3/2] lg:rounded-[10px]">
        <Image
          src={exam.image}
          alt={exam.imageAlt}
          fill
          sizes="(max-width: 639px) 44vw, (max-width: 1023px) 45vw, 24vw"
          className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.04]"
          loading="lazy"
        />
        {exam.isNew && <span className="absolute left-2 top-2 rounded-md bg-white px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#1765F5] shadow-[0_2px_8px_rgba(12,51,123,0.12)] sm:left-3 sm:top-3">New</span>}
      </div>
      <p className="mt-3 text-[11px] font-bold text-[#1765F5] sm:text-[12px] lg:mt-4">{exam.category}</p>
      <h3 className="mt-1 text-[18px] font-bold leading-[1.2] text-[#0C337B] sm:text-[22px] lg:text-[24px]">{exam.title}</h3>
      <p className="mt-2 text-[12px] leading-[1.55] text-[#64748B] sm:text-[13px] lg:text-[14px]">{exam.description}</p>
      <div className="mt-auto pt-4">
        <Link
          href={examHref(exam)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Learn more about ${exam.title} on Academic Yatra (opens in a new tab)`}
          className="group/link flex min-h-10 items-center justify-between gap-2 border-t border-[#D5E0EE] pt-2 text-[12px] font-bold text-[#1765F5] transition-colors hover:text-[#1047AC] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5] sm:text-[13px]"
        >
          <span className="group-hover/link:underline">Learn more</span>
          <ArrowUpRight size={17} className="shrink-0 transition-transform duration-200 motion-safe:group-hover/link:-translate-y-0.5 motion-safe:group-hover/link:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </motion.article>
  );
}

export default function AptitudeEntranceTests() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="aptitude-entrance-tests" aria-labelledby="aptitude-entrance-heading" className="border-t border-[#E7EDF5] bg-white px-3 py-7 text-[#102D55] min-[390px]:px-4 sm:px-6 sm:py-10 lg:py-11">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 8 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35 }} className="flex flex-wrap items-end justify-between gap-3">
          <div className="max-w-[780px]">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#1765F5]">Aptitude &amp; Entrance</p>
            <h2 id="aptitude-entrance-heading" className="mt-1.5 text-[25px] font-extrabold leading-[1.15] tracking-[-0.025em] sm:text-[32px] lg:text-[36px]">Aptitude and Entrance Tests</h2>
            <p className="mt-2 text-[13px] leading-[1.55] text-[#64748B] sm:text-[15px]">For Master&apos;s, MBA and undergraduate admissions that ask for an aptitude score.</p>
          </div>
          <Link href="/student-services/test-prep-language-training/aptitude-entrance" className="hidden min-h-9 items-center gap-1 text-[13px] font-bold text-[#1765F5] hover:text-[#1047AC] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5] lg:inline-flex">See all aptitude and entrance tests <ArrowRight size={16} aria-hidden="true" /></Link>
        </motion.div>

        <div id="aptitude-entrance-exams" className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 scroll-mt-24 sm:gap-x-5 sm:gap-y-7 lg:mt-6 lg:grid-cols-4 lg:gap-x-6">
          {exams.map((exam, index) => <ExamItem key={exam.title} exam={exam} index={index} reduceMotion={reduceMotion} />)}
        </div>

        <Link href="/student-services/test-prep-language-training/aptitude-entrance" className="mt-4 inline-flex min-h-10 items-center gap-1 text-[12px] font-bold text-[#1765F5] hover:text-[#1047AC] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5] lg:hidden">See all aptitude and entrance tests <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
