"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function UniversityShowcase({
  items,
  country,
  programKey,
  heading = "Universities in",
  highlight = country,
  ariaLabel = `${country} universities showcase`,
  children,
}) {
  if (!items.length) return null;
  const single = items.length === 1;

  function selectUniversity(item) {
    window.dispatchEvent(new CustomEvent(`${programKey}-university-select`, { detail: item.filter }));
    document.getElementById(`${programKey}-programs`)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section aria-label={ariaLabel} className="bg-[#F4F7FA] py-8 sm:py-12">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <h2 className="mb-5 text-[28px] font-extrabold leading-tight tracking-[-0.04em] text-[#0C337B] sm:mb-6 sm:text-4xl lg:text-[42px]">
          {heading} <span className="text-[#1765F5]">{highlight}</span>
        </h2>
        <Swiper
          modules={[A11y, Pagination]}
          slidesPerView={1}
          spaceBetween={16}
          breakpoints={{ 768: { slidesPerView: single ? 1 : 2, spaceBetween: 24 } }}
          watchOverflow
          pagination={single ? false : { clickable: true }}
          className="[--swiper-pagination-color:#1765F5] [&_.swiper-pagination]:static! [&_.swiper-pagination:not(.swiper-pagination-lock)]:mt-3"
        >
          {items.map((item) => (
            <SwiperSlide key={item.name} className="h-auto!">
              <CampusCard item={item} single={single} onSelect={selectUniversity} />
            </SwiperSlide>
          ))}
        </Swiper>
        {children}
      </div>
    </section>
  );
}

function CampusCard({ item, single, onSelect }) {
  return (
    <button
      type="button"
      aria-label={`View programs at ${item.name}`}
      onClick={() => onSelect(item)}
      className={`group relative isolate flex min-h-[245px] w-full cursor-pointer overflow-hidden rounded-2xl bg-[#0C337B] text-left text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white ${single
        ? "items-end sm:aspect-[3.4] sm:min-h-[275px] sm:items-center"
        : "items-end sm:aspect-[1.65] sm:min-h-[276px]"
      }`}
    >
      <Image
        src={item.image}
        alt=""
        fill
        sizes={single ? "(min-width: 1240px) 1192px, 100vw" : "(min-width: 1240px) 584px, (min-width: 768px) 50vw, 100vw"}
        className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
      />
      <span
        aria-hidden="true"
        className={`absolute inset-0 bg-linear-to-t from-[#031B3B]/95 via-[#031B3B]/55 to-transparent ${single
          ? "sm:bg-linear-to-r sm:from-[#031B3B]/95 sm:via-[#031B3B]/65 sm:via-35% sm:to-80%"
          : "via-30% to-85%"
        }`}
      />
      <span className={`relative block w-full p-5 sm:p-6 ${single ? "sm:max-w-[62%] lg:max-w-[54%] lg:p-12" : "lg:p-7"}`}>
        <span className={`block text-balance text-[22px] font-extrabold leading-[1.15] tracking-[-0.035em] ${single
          ? "sm:text-3xl lg:text-[40px]"
          : "md:text-[23px] lg:text-[28px]"
        }`}>
          {item.name}
        </span>
        {item.subtitle && (
          <span className={`mt-2 flex items-start gap-1.5 text-sm font-medium leading-snug ${single ? "sm:text-lg lg:text-xl" : "lg:text-base"}`}>
            <MapPin className="mt-[0.14em] size-[1.05em] shrink-0" aria-hidden="true" />
            {item.subtitle}
          </span>
        )}
      </span>
    </button>
  );
}
