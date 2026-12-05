"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { A11y, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

const languages = [
  {
    name: "German",
    flag: "de",
    image: "/images/test-prep/german-language.webp",
    alt: "Students talking together in a bright classroom",
    description: "For German-taught programs and for living and working in Germany. Start from zero and build level by level.",
    greeting: "Hallo! Guten Tag.",
    style: "bg-[#DCE8FC] text-[#405777]",
  },
  {
    name: "French",
    flag: "fr",
    image: "/images/test-prep/french-language.webp",
    alt: "A group of students discussing their work around a classroom table",
    description: "For France, for Quebec, and for the extra advantage French gives many Canadian PR applicants.",
    greeting: "Bonjour! Ça va?",
    style: "bg-[#E1DDF8] text-[#554E73]",
    imageFirst: true,
  },
];

function LanguageCard({ language, index, reducedMotion }) {
  return (
    <motion.article
      initial={false}
      whileInView={reducedMotion ? undefined : { y: [5, 0], opacity: [0.85, 1] }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className={`group flex h-full min-w-0 flex-col gap-3 rounded-xl p-3.5 md:gap-4 md:rounded-2xl md:p-5 ${language.style}`}
    >
      <div>
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-current px-2.5 py-1 text-xs font-semibold">From A1</span>
          <Image
            src={`https://flagcdn.com/w80/${language.flag}.png`}
            alt=""
            width={80}
            height={language.flag === "de" ? 48 : 53}
            className="h-auto w-[34px] rounded-sm"
          />
        </div>
        <h3 className="mt-2 text-2xl font-extrabold text-[#102D55] md:text-[28px]">{language.name}</h3>
        <p className="mt-1 text-[13px] leading-relaxed md:text-[15px]">{language.description}</p>
      </div>
      <div className={`relative aspect-[16/10] overflow-hidden rounded-lg bg-white/40 md:aspect-video ${language.imageFirst ? "order-first" : ""}`}>
        <Image
          src={language.image}
          alt={language.alt}
          fill
          sizes="(max-width: 767px) 85vw, (max-width: 1279px) 48vw, 600px"
          className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.04]"
        />
      </div>
      <p lang={language.flag} className="mt-auto pt-0.5 text-base font-bold text-[#102D55]">{language.greeting}</p>
    </motion.article>
  );
}

export default function ForeignLanguageTraining() {
  const reducedMotion = useReducedMotion();

  return (
    <section aria-labelledby="foreign-language-heading" className="bg-[#FAF9F6] px-4 py-6 text-[#102D55] sm:px-6 md:py-11">
      <div className="mx-auto grid max-w-7xl min-w-0 gap-y-4 lg:grid-cols-[55fr_45fr] lg:gap-x-6">
        <motion.div
          initial={false}
          whileInView={reducedMotion ? undefined : { y: [6, 0], opacity: [0.85, 1] }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="lg:row-span-2"
        >
          <p className="text-[11px] font-extrabold tracking-[0.12em] text-[#1765F5]">FOREIGN LANGUAGES</p>
          <h2 id="foreign-language-heading" className="mt-1.5 text-[26px] font-extrabold leading-tight tracking-tight lg:text-[38px]">
            Foreign Language Training
          </h2>
        </motion.div>
        <p className="text-sm leading-relaxed text-[#64748B] lg:col-start-2 lg:text-[15px]">
          A second language opens more programs, more scholarships and an easier life abroad.
        </p>
        <div id="foreign-language-programs" className="min-w-0 scroll-mt-24 lg:col-span-2 lg:row-start-3 lg:mt-2">
          <Swiper
            aria-label="Language programs"
            modules={[A11y, Pagination]}
            slidesPerView={1.1}
            spaceBetween={12}
            allowTouchMove
            speed={reducedMotion ? 0 : 300}
            pagination={{ enabled: true, clickable: true }}
            breakpoints={{
              390: {
                slidesPerView: 1.15,
                spaceBetween: 12,
                allowTouchMove: true,
                pagination: { enabled: true },
              },
              768: { slidesPerView: 2, spaceBetween: 20, allowTouchMove: false, pagination: { enabled: false } },
            }}
            className="[--swiper-pagination-color:#1765F5] [&_.swiper-pagination]:static [&_.swiper-pagination]:mt-2 [&_.swiper-pagination-bullet]:transition-colors [&_.swiper-slide]:h-auto"
          >
            {languages.map((language, index) => (
              <SwiperSlide key={language.name}>
                <LanguageCard language={language} index={index} reducedMotion={reducedMotion} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <a
          href="#foreign-language-programs"
          className="group flex min-h-11 w-full items-center justify-center gap-3 rounded-full bg-[#1765F5] px-4 py-2 text-sm font-bold text-white hover:bg-[#1047AC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1047AC] lg:col-start-2 lg:row-start-2 lg:w-fit"
        >
          See all language programs
          <span className="grid size-7 place-items-center rounded-full bg-white text-[#1765F5]">
            <ArrowUpRight size={16} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
          </span>
        </a>
      </div>
    </section>
  );
}
