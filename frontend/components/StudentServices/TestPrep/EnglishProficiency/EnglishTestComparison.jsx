"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChartColumn, ChevronLeft, ChevronRight, Clock, GraduationCap, Info, Mic, Monitor } from "lucide-react";
import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const academic = [
  { name: "IELTS Academic", best: "University admission", mode: "Test centre,on computer", time: "2 h 45 min", score: "Bands 0 to 9", speaking: "Face-to-face with an examiner", image: "french-language.webp", tone: "bg-[#E4ECF9] lg:bg-[#1765F5]" },
  { name: "PTE Academic", best: "University admission", mode: "Test centre, on computer", time: "2 h", score: "10 to 90 points", speaking: "Recorded on computer, AI-scored", image: "gre-preparation.avif", tone: "bg-[#E1ECE2] lg:bg-[#176B70]" },
  { name: "TOEFL iBT", best: "University admission, especially in the USA", mode: "Test centre or at home", time: "About 70 to 85 min (adaptive, so it varies)", score: "New 1 to 6 band scale. The older 0 to 120 score is also reported for about two years from Jan 2026.", speaking: "Recorded on computer", image: "gmat-preparation.avif", tone: "bg-[#F4E8D4] lg:bg-[#3E4F91]" },
  { name: "Duolingo English Test", best: "Universities that accept it", mode: "Online, at home", time: "About 1 h", score: "10 to 160 points", speaking: "Recorded on computer", image: "digital-sat.avif", tone: "bg-[#E8E1F7] lg:bg-[#1047AC]" },
];

const immigration = [
  { name: "IELTS General Training", best: "Work and migration", mode: "Test centre,on computer", time: "2 h 45 min", score: "Bands 0 to 9", speaking: "Face-to-face with an examiner" },
  { name: "PTE Core", best: "Canadian immigration and work", mode: "Test centre, on computer", time: "2 h", score: "10 to 90 points", speaking: "Recorded on computer, AI-scored" },
  { name: "CELPIP General", best: "Canadian immigration", mode: "Computer-based", time: "About 3 h", score: "Levels 0 to 12", speaking: "Recorded on computer, assessed by a human examiner" },
];

function Spec({ Icon, label, value, className }) {
  return (
    <div className={`min-w-0 ${className ?? ""}`}>
      <dt className="flex items-start gap-1.5 text-[11px] font-semibold leading-tight text-[#526477] sm:text-xs">
        <Icon size={15} className="shrink-0 text-[#1765F5]" aria-hidden="true" />{label}
      </dt>
      <dd className="mt-1 text-xs leading-relaxed text-[#102D55] sm:text-sm">{value}</dd>
    </div>
  );
}

function ExamSpecs({ exam, className = "" }) {
  return (
    <dl className={`grid grid-cols-2 gap-x-3 gap-y-3 lg:gap-x-5 ${className}`}>
      <Spec Icon={GraduationCap} label="Best for" value={exam.best} />
      <Spec Icon={Clock} label="Length (approx.)" value={exam.time} className={exam.image ? "lg:hidden" : ""} />
      <Spec Icon={Mic} label="Speaking section" value={exam.speaking} />
      <Spec Icon={ChartColumn} label="Scoring" value={exam.score} />
      <Spec Icon={Monitor} label="Where you take it" value={exam.mode} className="col-span-2 border-t border-[#E0E7F0] pt-2.5 lg:col-span-1 lg:border-0 lg:pt-0" />
    </dl>
  );
}

export default function EnglishTestComparison() {
  const swiper = useRef(null);
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const reveal = reducedMotion ? undefined : { opacity: [0.8, 1], y: [6, 0] };

  return (
    <section aria-labelledby="english-test-comparison" className="bg-[#F8FAFD] px-4 py-7 text-[#102D55] sm:px-6 lg:py-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between gap-2">
          <motion.h2 id="english-test-comparison" initial={false} whileInView={reveal} viewport={{ once: true }} className="text-[26px] font-extrabold leading-tight tracking-tight lg:text-[35px]">
            The four tests side by side
          </motion.h2>
          <div className="flex shrink-0 gap-1.5 lg:hidden">
            <button type="button" aria-label="Previous test" aria-controls="english-comparison-carousel" disabled={active === 0} onClick={() => swiper.current?.slidePrev()} className="grid size-11 place-items-center rounded-full border border-[#BCD1F4] bg-white text-[#1047AC] focus-visible:outline-2 focus-visible:outline-[#1765F5] disabled:opacity-45">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next test" aria-controls="english-comparison-carousel" disabled={active === academic.length - 1} onClick={() => swiper.current?.slideNext()} className="grid size-11 place-items-center rounded-full bg-[#1765F5] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5] disabled:opacity-45">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
        <Swiper
          id="english-comparison-carousel"
          aria-label="Compare academic English tests"
          modules={[A11y]}
          onSwiper={(instance) => { swiper.current = instance; }}
          onSlideChange={(instance) => setActive(instance.activeIndex)}
          slidesPerView={1}
          spaceBetween={12}
          allowTouchMove
          speed={reducedMotion ? 0 : 280}
          breakpoints={{ 1024: { enabled: false, allowTouchMove: false } }}
          className="mt-4 [&_.swiper-wrapper]:items-stretch [&_.swiper-slide]:flex! [&_.swiper-slide]:h-auto! lg:mt-5 lg:[&_.swiper-wrapper]:grid! lg:[&_.swiper-wrapper]:h-auto! lg:[&_.swiper-wrapper]:transform-none! lg:[&_.swiper-wrapper]:gap-4 lg:[&_.swiper-slide]:mr-0! lg:[&_.swiper-slide]:w-full!"
        >
          {academic.map((exam, index) => {
            const reversed = index % 2 === 1;
            return (
              <SwiperSlide key={exam.name}>
                <motion.article
                  initial={false}
                  whileInView={reveal}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: reversed ? 0.06 : 0 }}
                  className={`group grid w-full min-w-0 flex-1 grid-rows-[auto_1fr] overflow-hidden rounded-xl border border-[#E0E7F0] px-2.5 pb-4 pt-2.5 lg:grid-rows-1 lg:rounded-2xl lg:bg-white lg:p-0 ${reversed ? "lg:grid-cols-[minmax(0,65fr)_minmax(0,35fr)]" : "lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)]"} ${exam.tone.split(" ")[0]}`}
                >
                  <div className={`min-w-0 lg:flex lg:flex-col lg:justify-center lg:p-3.5 ${exam.tone.split(" ")[1]} ${reversed ? "lg:order-last" : ""}`}>
                    <div className="relative aspect-[21/9] max-h-44 overflow-hidden rounded-lg lg:aspect-[4/3] lg:max-h-52">
                      <Image src={`/images/test-prep/${exam.image}`} alt="" fill sizes="(min-width: 1024px) 35vw, 95vw" className="object-cover object-[50%_40%] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.04]" />
                    </div>
                    <p aria-hidden="true" className="mt-2 hidden text-xs font-bold uppercase tracking-wider text-white lg:block">{exam.name}</p>
                  </div>
                  <div className="flex min-w-0 flex-col lg:justify-center lg:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1 py-2.5 lg:mb-3 lg:border-b lg:border-[#E0E7F0] lg:px-0 lg:pb-3 lg:pt-0">
                      <h3 className="text-[22px] font-extrabold leading-tight lg:text-[28px]">{exam.name}</h3>
                      <dl className="hidden lg:block"><Spec Icon={Clock} label="Length (approx.)" value={exam.time} /></dl>
                    </div>
                    <div className="flex flex-1 flex-col rounded-lg bg-white px-3 py-3.5 lg:flex-none lg:p-0"><ExamSpecs exam={exam} className="flex-1 content-between lg:flex-none lg:content-start" /></div>
                  </div>
                </motion.article>
              </SwiperSlide>
            );
          })}
        </Swiper>
        <div role="group" aria-label="Choose a test" className="mt-2 flex items-center justify-center lg:hidden">
          {academic.map(({ name }, index) => (
            <button key={name} type="button" aria-label={name} aria-current={active === index ? "true" : undefined} aria-controls="english-comparison-carousel" onClick={() => swiper.current?.slideTo(index)} className="grid h-9 min-w-9 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-[#1765F5]">
              <span className={`h-2.5 rounded-full motion-safe:transition-[width,background-color] ${active === index ? "w-6 bg-[#1765F5]" : "w-2.5 bg-[#A2B9DA]"}`} />
            </button>
          ))}
        </div>

        <h3 className="mt-6 text-xl font-extrabold lg:mt-8 lg:text-2xl">Applying for PR, work or migration?</h3>
        <div className="mt-3 grid gap-3 lg:grid-cols-3">
          {immigration.map((exam) => (
            <article key={exam.name} className="min-w-0 rounded-xl border border-[#E0E7F0] bg-white p-3.5 lg:p-4">
              <h4 className="mb-3 text-base font-extrabold">{exam.name}</h4>
              <ExamSpecs exam={exam} />
            </article>
          ))}
        </div>
        <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-[#526477] sm:text-sm">
          <Info size={16} className="mt-0.5 shrink-0 text-[#1765F5]" aria-hidden="true" />
          Test lengths are approximate and formats change. Always check the official test website before you book. Facts checked on 3 Dec 2026 (sources in section 7).
        </p>
      </div>
    </section>
  );
}
