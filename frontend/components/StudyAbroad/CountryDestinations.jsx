"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const countries = [
  { name: "USA", slug: "study-in-usa", image: "/images/countries/new-york-usas.webp" },
  { name: "Canada", slug: "study-in-canada", image: "/images/countries/toronto.webp" },
  { name: "Finland", slug: "study-in-finland", image: "/images/hero/study-in-finland.png" },
  { name: "Spain", slug: "study-in-spain", image: "/images/hero/study-in-spain.png" },
  { name: "Italy", slug: "study-in-italy", image: "/images/hero/study-in-italy.png" },
  { name: "Hungary", slug: "study-in-hungary", image: "/images/hero/study-in-hungary.png" },
  { name: "Denmark", slug: "study-in-denmark", image: "/images/hero/study-in-denmark.png" },
  { name: "China", slug: "study-in-china", image: "/images/hero/study-in-china.png" },
  { name: "Singapore", slug: "study-in-singapore", image: "/images/countries/marina-bay-singapore.webp" },
  { name: "Japan", slug: "study-in-japan", image: "/images/countries/tokyo-japan.webp" },
  { name: "Poland", slug: "study-in-poland", image: "/images/hero/study-in-poland.png" },
  { name: "Sweden", slug: "study-in-sweden", image: "/images/hero/study-in-sweden.png" },
  { name: "Switzerland", slug: "study-in-switzerland", image: "/images/hero/study-in-switzerland.png" },
  { name: "Croatia", slug: "study-in-croatia", image: "/images/hero/study-in-croatia.png" },
  { name: "Cyprus", slug: "study-in-cyprus", image: "/images/hero/study-in-cyprus.png" },
  { name: "Georgia", slug: "study-in-georgia", image: "/images/hero/study-in-georgia.png" },
  { name: "Indonesia", slug: "study-in-indonesia", image: "/images/hero/study-in-indonesia.png" },
  { name: "Kazakhstan", slug: "study-in-kazakhstan", image: "/images/hero/study-in-kazakhstan.png" },
  { name: "Malta", slug: "study-in-malta", image: "/images/hero/study-in-malta.png" },
  { name: "Mauritius", slug: "study-in-mauritius", image: "/images/hero/study-in-mauritius.png" },
  { name: "Lithuania", slug: "study-in-lithuania", image: "/images/hero/study-in-lithuania.png" },
  { name: "Malaysia", slug: "study-in-malaysia", image: "/images/hero/study-in-malaysia.png" },
  { name: "Monaco", slug: "study-in-monaco", image: "/images/hero/study-in-monaco.png" },
  { name: "South Korea", slug: "study-in-south-korea", image: "/images/hero/study-in-south-korea.png" },
  { name: "Saudi Arabia", slug: "study-in-saudi-arabia", image: "/images/hero/study-in-saudi-arabia.png" },
  { name: "Sri Lanka", slug: "study-in-sri-lanka", image: "/images/hero/study-in-sri-lanka.png" },
  { name: "Vietnam", slug: "study-in-vietnam", image: "/images/hero/study-in-vietnam.png" },
  { name: "Belgium", slug: "study-in-belgium", image: "/images/hero/study-in-belgium.png" },
  { name: "UK", slug: "study-in-uk", image: "/images/countries/london-uk.webp" },
  { name: "Germany", slug: "study-in-germany", image: "/images/countries/berlin-germany.webp" },
  { name: "Australia", slug: "study-in-australia", image: "/images/countries/sydney-australia.webp" },
  { name: "Ireland", slug: "study-in-ireland", image: "/images/countries/dublin-ireland.webp" },
  { name: "UAE", slug: "study-in-uae", image: "/images/countries/dubai-uae.webp" },
  { name: "New Zealand", slug: "study-in-new-zealand", image: "/images/countries/auckland-new-zealand.webp" },
  { name: "Netherlands", slug: "study-in-netherlands", image: "/images/countries/amsterdam-europe.webp" },
  { name: "France", slug: "study-in-france", image: "/images/countries/paris-france.webp" },
  { name: "Russia", slug: "study-in-russia", image: "/images/countries/moscow-russia.webp" },
];

function CountryCard({ country, mobile = false }) {
  return (
    <Link
      href={`/study-abroad/${country.slug}`}
      aria-label={`Explore study options in ${country.name}`}
      className={`group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E2EAF6] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#A2C1FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5] ${mobile ? "shadow-none" : "shadow-[0_8px_24px_rgba(12,51,123,0.08)] hover:shadow-[0_16px_30px_rgba(12,51,123,0.13)]"}`}
    >
      <div className={`relative w-full overflow-hidden bg-[#E8F0FE] ${mobile ? "aspect-[3/4]" : "h-[190px] lg:h-[210px]"}`}>
        <Image
          src={country.image}
          alt=""
          fill
          sizes={mobile ? "(max-width: 599px) 55vw, 220px" : "(min-width: 1024px) 290px, 33vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className={`flex flex-1 flex-col ${mobile ? "min-h-[100px] px-4 pb-4 pt-4" : "px-5 pb-5 pt-4"}`}>
        <h3 className={`font-extrabold leading-tight text-[#0C337B] ${mobile ? "text-[19px]" : "text-[20px]"}`}>
          {country.name}
        </h3>
        <span className={`mt-auto inline-flex items-center gap-1 font-bold text-[#1765F5] ${mobile ? "pt-3 text-[13px]" : "pt-4 text-[13px]"}`}>
          Explore guide <ArrowRight size={16} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export default function CountryDestinations() {
  const [mobileSwiper, setMobileSwiper] = useState(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const syncCarousel = (swiper) => {
    setAtStart(swiper.isBeginning);
    setAtEnd(swiper.isEnd);
    setActiveIndex(swiper.activeIndex);
  };

  return (
    <section aria-labelledby="study-abroad-countries-title" className="overflow-hidden bg-white px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1240px]">
        <div className="mx-auto max-w-[720px] text-center">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#1765F5]">University Yatra</p>
          <h2 id="study-abroad-countries-title" className="mt-2 text-balance text-[27px] font-extrabold leading-tight tracking-[-0.035em] text-[#0C337B] sm:text-[36px]">
            Explore Study <span className="text-[#1765F5]">Destinations</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[560px] text-[13px] leading-6 text-[#526B8C] sm:text-[15px]">
            Choose a country to explore its universities, courses and study guides.
          </p>
        </div>

        <div className="mt-8 hidden grid-cols-3 gap-5 md:grid lg:grid-cols-4 lg:gap-6">
          {countries.map((country) => <CountryCard key={country.slug} country={country} />)}
        </div>

        <div className="mt-7 md:hidden">
          <div className="mb-4 flex items-center justify-end gap-2" aria-label="Country carousel controls">
            <button type="button" onClick={() => mobileSwiper?.slidePrev()} disabled={atStart} aria-label="Previous countries" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE6F5] bg-white text-[#0C337B] transition-colors hover:border-[#1765F5] hover:text-[#1765F5] disabled:cursor-not-allowed disabled:opacity-35">
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => mobileSwiper?.slideNext()} disabled={atEnd} aria-label="Next countries" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE6F5] bg-white text-[#0C337B] transition-colors hover:border-[#1765F5] hover:text-[#1765F5] disabled:cursor-not-allowed disabled:opacity-35">
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
          <Swiper
            onSwiper={(swiper) => { setMobileSwiper(swiper); syncCarousel(swiper); }}
            onSlideChange={syncCarousel}
            onResize={syncCarousel}
            slidesPerView={1.65}
            slidesPerGroup={1}
            spaceBetween={10}
            allowTouchMove
            simulateTouch
            touchStartPreventDefault={false}
            threshold={5}
            breakpoints={{ 390: { slidesPerView: 1.8, spaceBetween: 10 }, 500: { slidesPerView: 2.15, spaceBetween: 12 }, 600: { slidesPerView: 2.5, spaceBetween: 14 } }}
            aria-label="Swipe through study destinations"
            className="!overflow-hidden"
          >
            {countries.map((country) => (
              <SwiperSlide key={country.slug} className="!h-auto">
                <CountryCard country={country} mobile />
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="mx-auto mt-7 h-1 w-28 overflow-hidden rounded-full bg-[#DCE6F5]" role="progressbar" aria-label="Country carousel progress" aria-valuemin={1} aria-valuemax={countries.length} aria-valuenow={activeIndex + 1}>
            <div className="h-full rounded-full bg-[#1765F5] transition-[width] duration-300" style={{ width: `${((activeIndex + 1) / countries.length) * 100}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}
