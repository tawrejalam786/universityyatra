"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, AudioLines, BookOpenText, Headphones, Languages } from "lucide-react";

const exams = [
  {
    title: "IELTS Academic",
    short: "IELTS",
    tag: "University admission",
    description: "One of the most widely accepted English proficiency tests for global university admissions. Delivered on a computer, with a live speaking test conducted by a certified examiner.",
    path: "/languages/ielts-academic",
    slug: "ielts-academic",
    group: "featured",
    icon: AudioLines,
  },
  {
    title: "PTE Academic",
    short: "PTE",
    tag: "University admission",
    description: "A computer-based, AI-scored English test accepted by many universities for study abroad.",
    path: "/languages/pte-academic",
    slug: "pte-academic",
    group: "featured",
    icon: BookOpenText,
  },
  {
    title: "TOEFL iBT",
    short: "TOEFL",
    tag: "Study abroad",
    description: "A widely accepted academic English test, especially popular with universities in the USA.",
    path: "/languages/toefl-ibt",
    slug: "toefl",
    group: "supporting",
    icon: Headphones,
  },
  {
    title: "Duolingo English Test",
    short: "DET",
    tag: "Online, from home",
    description: "A fully online English test you can take from home, accepted by a growing number of universities.",
    path: "/languages/duolingo-det",
    slug: "duolingo",
    group: "supporting",
    icon: Languages,
  },
  {
    title: "IELTS General Training",
    short: "IELTS",
    tag: "Migration and work",
    description: "The General Training version of IELTS, used for migration and work applications.",
    path: "/languages/ielts-general",
    slug: "ielts-general",
    group: "migration",
  },
  {
    title: "PTE Core",
    short: "PTE",
    tag: "Canadian immigration",
    description: "The PTE version used for Canadian immigration pathways.",
    path: "/languages/pte-core",
    slug: "pte-core",
    group: "migration",
  },
  {
    title: "CELPIP General",
    short: "CELPIP",
    tag: "Canadian immigration",
    description: "An English test designed for Canada, used in immigration applications.",
    path: "/languages/celpip-prep",
    slug: "celpip",
    group: "migration",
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

function LearnMore({ exam, compact = false }) {
  return (
    <Link
      href={examHref(exam)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Learn more about ${exam.title} on Academic Yatra (opens in a new tab)`}
      className={`group/link inline-flex min-h-8 items-center gap-1 font-bold text-[#1765F5] hover:text-[#1047AC] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5] ${compact ? "text-[11px] sm:text-xs" : "text-xs sm:text-[13px]"}`}
    >
      <span>Learn more</span><ArrowUpRight size={compact ? 14 : 16} className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}

function FeaturedCard({ exam, index, reduceMotion }) {
  const Icon = exam.icon;
  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 9 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className="group flex h-full min-w-0 flex-col rounded-xl border border-[#D6E1EF] bg-white p-2.5 transition-[border-color,box-shadow] duration-200 hover:border-[#9DBEFA] hover:shadow-[0_7px_18px_rgba(12,51,123,0.07)] sm:p-4 lg:rounded-2xl lg:p-5"
    >
      <div className="relative flex h-[54px] items-center justify-between overflow-hidden rounded-lg bg-[#EAF2FF] px-2.5 text-[#0C337B] sm:h-[76px] sm:px-4 lg:h-[94px]">
        <strong className="relative z-10 text-[25px] font-extrabold leading-none tracking-[-0.06em] sm:text-[37px] lg:text-[43px]">{exam.short}</strong>
        <Icon size={34} strokeWidth={1.35} className="absolute -right-1 bottom-1 text-[#8AB4FA] transition-transform duration-200 group-hover:-translate-x-1 group-hover:-translate-y-0.5 sm:right-3 sm:bottom-3 sm:size-11" aria-hidden="true" />
        <span className="absolute bottom-3 left-3 right-0 h-px bg-gradient-to-r from-[#7AAAF9]/70 to-transparent sm:bottom-4 sm:left-4" aria-hidden="true" />
      </div>
      <p className="mt-2.5 text-[10px] font-bold uppercase tracking-[0.04em] text-[#1765F5] sm:text-[11px] lg:mt-4">{exam.tag}</p>
      <h3 className="mt-1 text-[15px] font-bold leading-tight text-[#0C337B] sm:text-[19px] lg:text-[21px]">{exam.title}</h3>
      <p className="mt-2 text-[12px] leading-[1.5] text-[#64748B] sm:text-[13px] lg:text-[14px]">{exam.description}</p>
      <div className="mt-auto border-t border-[#E3EAF4] pt-2.5 sm:pt-3"><LearnMore exam={exam} /></div>
    </motion.article>
  );
}

function SupportingCard({ exam, index, reduceMotion }) {
  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 9 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: 0.16 + index * 0.08 }}
      className="flex min-w-0 flex-col rounded-xl border border-[#D6E1EF] bg-white p-3 transition-[border-color,box-shadow] duration-200 hover:border-[#9DBEFA] hover:shadow-[0_7px_18px_rgba(12,51,123,0.06)] sm:p-4"
    >
      <div className="flex min-w-0 items-start gap-2 sm:gap-3">
        <span className="inline-flex h-9 min-w-12 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FF] px-1.5 text-[12px] font-extrabold tracking-tight text-[#0C337B] sm:h-10 sm:min-w-14 sm:text-[13px]">{exam.short}</span>
        <div className="min-w-0 flex-1"><h3 className="text-[15px] font-bold leading-tight text-[#0C337B] sm:text-[17px]">{exam.title}</h3><p className="mt-0.5 text-[11px] font-semibold text-[#1765F5]">{exam.tag}</p></div>
        <ArrowUpRight size={17} className="shrink-0 text-[#1765F5] lg:hidden" aria-hidden="true" />
      </div>
      <p className="mt-2 text-[12px] leading-[1.5] text-[#64748B] sm:text-[13px]">{exam.description}</p>
      <div className="mt-auto pt-1.5"><LearnMore exam={exam} compact /></div>
    </motion.article>
  );
}

function MigrationCard({ exam }) {
  return (
    <article className="flex min-w-0 flex-col rounded-xl border border-[#D6E1EF] bg-white p-3 sm:p-4">
      <div className="flex min-w-0 items-start justify-between gap-2"><div className="min-w-0"><h4 className="text-[14px] font-bold leading-tight text-[#0C337B] sm:text-[16px]">{exam.title}</h4><p className="mt-1 text-[11px] font-semibold text-[#1765F5]">{exam.tag}</p></div><span className="rounded-md bg-[#EAF2FF] px-1.5 py-1 text-[10px] font-extrabold text-[#0C337B]">{exam.short}</span></div>
      <p className="mt-2 text-[12px] leading-[1.45] text-[#64748B] sm:text-[13px]">{exam.description}</p>
      <div className="mt-auto pt-1.5"><LearnMore exam={exam} compact /></div>
    </article>
  );
}

export default function EnglishProficiencyTests() {
  const reduceMotion = useReducedMotion();
  const featured = exams.filter((exam) => exam.group === "featured");
  const supporting = exams.filter((exam) => exam.group === "supporting");
  const migration = exams.filter((exam) => exam.group === "migration");

  return (
    <section id="english-proficiency-tests" aria-labelledby="english-proficiency-heading" className="bg-white px-3 py-7 text-[#102D55] min-[390px]:px-4 sm:px-6 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 8 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35 }} className="flex flex-wrap items-end justify-between gap-3">
          <div className="max-w-[780px]">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#1765F5]">English Proficiency</p>
            <h2 id="english-proficiency-heading" className="mt-1.5 text-[25px] font-extrabold leading-[1.15] tracking-[-0.025em] sm:text-[32px] lg:text-[36px]">English Proficiency Tests</h2>
            <p className="mt-2 text-[13px] leading-[1.55] text-[#64748B] sm:text-[15px]">Most universities abroad ask for proof of English. These are the tests they accept for admission.</p>
          </div>
          <Link href="/student-services/test-prep-language-training/english-proficiency" className="hidden min-h-9 items-center gap-1 text-[13px] font-bold text-[#1765F5] hover:text-[#1047AC] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5] lg:inline-flex">See all English proficiency tests <ArrowRight size={16} aria-hidden="true" /></Link>
        </motion.div>

        <div id="english-proficiency-exams" className="mt-5 grid grid-cols-2 gap-2 scroll-mt-24 sm:gap-3 lg:mt-6 lg:grid-cols-3 lg:gap-4 xl:gap-[18px]">
          {featured.map((exam, index) => <FeaturedCard key={exam.title} exam={exam} index={index} reduceMotion={reduceMotion} />)}
          <div className="col-span-2 grid gap-2 sm:gap-3 lg:col-span-1 lg:grid-rows-2 lg:gap-4 xl:gap-[18px]">
            {supporting.map((exam, index) => <SupportingCard key={exam.title} exam={exam} index={index} reduceMotion={reduceMotion} />)}
          </div>
        </div>

        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 8 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.35 }} className="mt-4 rounded-2xl border border-[#D6E1EF] bg-[#EAF2FF] p-3 sm:mt-5 sm:p-4 lg:p-5">
          <h3 className="text-[18px] font-bold leading-tight text-[#0C337B] sm:text-[21px]">Applying for PR, work or migration?</h3>
          <p className="mt-1.5 max-w-[940px] text-[12px] leading-[1.55] text-[#526B8C] sm:text-[14px]">These versions are for immigration, not university admission. Universities usually ask for the Academic versions, so book the one that matches your goal.</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-3 sm:gap-3 lg:mt-4 lg:gap-4">
            {migration.map((exam) => <MigrationCard key={exam.title} exam={exam} />)}
          </div>
        </motion.div>

        <Link href="/student-services/test-prep-language-training/english-proficiency" className="mt-3 inline-flex min-h-10 items-center gap-1 text-[12px] font-bold text-[#1765F5] hover:text-[#1047AC] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5] lg:hidden">See all English proficiency tests <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
