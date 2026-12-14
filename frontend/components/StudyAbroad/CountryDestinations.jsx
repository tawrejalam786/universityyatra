"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

const countries = [
  { name: "USA", slug: "study-in-usa", image: "/images/countries/new-york-usas.webp" },
  { name: "Canada", slug: "study-in-canada", image: "/images/countries/toronto.webp" },
  { name: "Finland", slug: "study-in-finland", image: "/images/hero/study-in-finland.png" },
  { name: "Spain", slug: "study-in-spain", image: "/images/hero/study-in-spain.png" },
  { name: "Italy", slug: "study-in-italy", image: "/images/hero/study-in-italy.png" },
  { name: "Hungary", slug: "study-in-hungary", image: "/images/hero/study-in-hungary.png" },
  { name: "Denmark", slug: "study-in-denmark", image: "/images/hero/study-in-denmark.png" },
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
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E2EAF6] bg-white shadow-[0_8px_24px_rgba(12,51,123,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#A2C1FB] hover:shadow-[0_16px_30px_rgba(12,51,123,0.13)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5]"
    >
      <div className={`relative w-full overflow-hidden bg-[#E8F0FE] ${mobile ? "h-[92px] min-[390px]:h-[108px]" : "h-[190px] lg:h-[210px]"}`}>
        <Image
          src={country.image}
          alt=""
          fill
          sizes={mobile ? "(max-width: 767px) 33vw, 1px" : "(min-width: 1024px) 290px, 33vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className={`flex flex-1 flex-col ${mobile ? "px-2.5 pb-3 pt-2.5" : "px-5 pb-5 pt-4"}`}>
        <h3 className={`font-extrabold leading-tight text-[#0C337B] ${mobile ? "min-h-[34px] text-[13px] min-[390px]:text-[14px]" : "text-[20px]"}`}>
          {country.name}
        </h3>
        <span className={`mt-auto inline-flex items-center gap-1 font-bold text-[#1765F5] ${mobile ? "pt-2 text-[10px] min-[390px]:text-[11px]" : "pt-4 text-[13px]"}`}>
          Explore guide <ArrowRight size={mobile ? 12 : 16} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export default function CountryDestinations() {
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
          <Swiper
            modules={[Pagination]}
            slidesPerView={3}
            slidesPerGroup={1}
            spaceBetween={8}
            pagination={{ clickable: true }}
            breakpoints={{ 390: { spaceBetween: 10 }, 600: { spaceBetween: 14 } }}
            aria-label="Swipe through study destinations"
            className="!overflow-visible !pb-8 [&_.swiper-pagination-bullet]:!bg-[#A2C1FB] [&_.swiper-pagination-bullet-active]:!bg-[#1765F5] [&_.swiper-pagination-bullet-active]:!opacity-100"
          >
            {countries.map((country) => (
              <SwiperSlide key={country.slug} className="!h-auto">
                <CountryCard country={country} mobile />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
