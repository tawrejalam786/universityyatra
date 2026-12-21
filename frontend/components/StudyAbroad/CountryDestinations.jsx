"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ArrowUp, Search } from "lucide-react";

const regions = ["Featured", "Europe", "Asia", "North America", "Oceania", "Africa"];

// The first eight destinations are featured, in display order.
const countries = [
  { name: "USA", region: "North America", aliases: "United States of America" },
  { name: "UK", region: "Europe", aliases: "United Kingdom Britain England" },
  { name: "Canada", region: "North America" },
  { name: "Australia", region: "Oceania" },
  { name: "Germany", region: "Europe" },
  { name: "France", region: "Europe" },
  { name: "UAE", region: "Asia", aliases: "United Arab Emirates Dubai" },
  { name: "Italy", region: "Europe" },
  { name: "Belgium", region: "Europe" },
  { name: "China", region: "Asia" },
  { name: "Croatia", region: "Europe" },
  { name: "Cyprus", region: "Europe" },
  { name: "Denmark", region: "Europe" },
  { name: "Finland", region: "Europe" },
  { name: "Georgia", region: "Asia" },
  { name: "Hungary", region: "Europe" },
  { name: "Indonesia", region: "Asia" },
  { name: "Ireland", region: "Europe" },
  { name: "Japan", region: "Asia" },
  { name: "Kazakhstan", region: "Asia" },
  { name: "Lithuania", region: "Europe" },
  { name: "Malaysia", region: "Asia" },
  { name: "Malta", region: "Europe" },
  { name: "Mauritius", region: "Africa" },
  { name: "Monaco", region: "Europe" },
  { name: "Netherlands", region: "Europe", aliases: "Holland" },
  { name: "New Zealand", region: "Oceania" },
  { name: "Poland", region: "Europe" },
  { name: "Russia", region: "Europe" },
  { name: "Saudi Arabia", region: "Asia" },
  { name: "Singapore", region: "Asia" },
  { name: "South Korea", region: "Asia" },
  { name: "Spain", region: "Europe" },
  { name: "Sri Lanka", region: "Asia" },
  { name: "Sweden", region: "Europe" },
  { name: "Switzerland", region: "Europe" },
  { name: "Vietnam", region: "Asia" },
];

function CountryCard({ name, desktopOnly }) {
  const slug = name.toLowerCase().replaceAll(" ", "-");

  return (
    <Link
      href={`/study-abroad/study-in-${slug}`}
      aria-label={`Study in ${name}`}
      className={`group relative isolate aspect-[1.08] min-w-0 overflow-hidden rounded-[10%] bg-[#EDF5FF] outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#1765F5] md:aspect-square md:rounded-[8%] ${desktopOnly ? "hidden lg:block" : "block"}`}
    >
      <Image
        src={`/images/study-destinations/${slug}.webp`}
        fill
        alt=""
        sizes="(min-width: 1240px) 290px, (min-width: 1024px) 24vw, (min-width: 640px) 32vw, 48vw"
        className="object-fill motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.025]"
      />
      <div className="absolute inset-x-[7%] bottom-[6%] flex items-center justify-between gap-1 text-[#092F6C]">
        <h3 className="text-[clamp(14px,5.1vw,22px)] font-extrabold leading-[1.08] tracking-[-0.035em] max-[360px]:text-[4.7vw] sm:text-[clamp(16px,2.6vw,27px)] lg:text-[clamp(21px,2.25vw,28px)]">
          {name}
        </h3>
        <ArrowUpRight aria-hidden="true" strokeWidth={2.4} className="h-auto w-[14%] shrink-0 text-[#075CFA] motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
      </div>
    </Link>
  );
}

export default function CountryDestinations() {
  const [region, setRegion] = useState("Featured");
  const [search, setSearch] = useState("");
  const section = useRef(null);
  const query = search.trim().toLowerCase().replaceAll(".", "");
  const featured = !query && region === "Featured";
  const results = query
    ? countries.filter(({ name, aliases }) =>
        name.toLowerCase().includes(query) || aliases?.toLowerCase().includes(query)
      )
    : featured
      ? countries.slice(0, 8)
      : countries.filter((country) => region === "All" || country.region === region);

  function changeRegion(next) {
    setSearch("");
    setRegion(next);
  }

  function toggleAll() {
    changeRegion(region === "All" ? "Featured" : "All");
    if (region === "All") {
      section.current.scrollIntoView({ block: "start" });
      section.current.querySelector("input").focus({ preventScroll: true });
    } else {
      requestAnimationFrame(() => section.current?.querySelector("a")?.focus({ preventScroll: true }));
    }
  }

  return (
    <section ref={section} aria-labelledby="study-abroad-countries-title" className="scroll-mt-24 bg-white px-5 py-7 sm:px-6 lg:px-8 lg:py-14">
      <div className="mx-auto max-w-[1200px]">
        <div className="px-1 lg:px-4">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="px-1 lg:px-0">
              <p className="text-[13px] font-extrabold uppercase tracking-[0.11em] text-[#095DF8] lg:text-[15px]">
                University Yatra
              </p>
              <h2 id="study-abroad-countries-title" className="mt-2.5 text-[clamp(30px,8.4vw,38px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-[#0C337B] sm:text-[42px] lg:mt-4 lg:text-[clamp(40px,4.2vw,50px)]">
                Explore Study{" "}
                <span className="block text-[#095DF8] sm:inline">Destinations</span>
              </h2>
            </div>
            <label className="flex h-12 items-center gap-3 rounded-full border-[1.5px] border-[#A1B7D9] px-4 text-[#7086A9] focus-within:border-[#1765F5] focus-within:ring-2 focus-within:ring-blue-100 lg:h-[52px] lg:w-[34%] lg:max-w-[390px] lg:px-5">
              <Search aria-hidden="true" className="size-6 shrink-0" strokeWidth={2.4} />
              <input
                aria-label="Search study destinations"
                type="search"
                placeholder={`Search ${countries.length} countries`}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="h-full min-w-0 flex-1 bg-transparent text-[17px] font-medium text-[#0C337B] outline-none placeholder:text-[#52688A] lg:text-lg"
              />
            </label>
          </div>

          <div role="group" aria-label="Filter destinations by region" className="mt-3 flex gap-[clamp(24px,7vw,32px)] overflow-x-auto border-b border-[#BDD0ED] [scrollbar-width:none] sm:gap-8 lg:mt-5 lg:gap-9">
            {regions.map((tab) => (
              <button
                key={tab}
                type="button"
                aria-pressed={!query && region === tab}
                onClick={(event) => {
                  changeRegion(tab);
                  event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
                }}
                className="shrink-0 cursor-pointer border-b-[3px] border-transparent py-2.5 text-[clamp(15px,4vw,17px)] font-semibold tracking-tight text-[#09275B] hover:text-[#095DF8] focus-visible:-outline-offset-2 aria-pressed:border-[#095DF8] aria-pressed:font-extrabold aria-pressed:text-[#095DF8] sm:text-lg lg:border-b-4 lg:py-3.5 lg:text-[21px]"
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div id="study-destinations" className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-11 lg:grid-cols-4 lg:gap-3.5">
          {results.map(({ name }, index) => (
            <CountryCard key={name} name={name} desktopOnly={featured && index >= 6} />
          ))}
        </div>
        <p role="status" className={results.length ? "sr-only" : "py-8 text-center text-[#52688A]"}>
          {!results.length ? "No countries found. Try another name." : featured ? "Featured destinations" : `${results.length} destinations found`}
        </p>

        {!query && (
          <div className="mt-8 text-center lg:mt-10">
            <button
              type="button"
              aria-controls="study-destinations"
              aria-expanded={region === "All"}
              onClick={toggleAll}
              className="inline-flex min-h-[52px] w-[90%] max-w-[380px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#075CFA] px-4 py-3 text-[clamp(17px,5.2vw,22px)] font-bold tracking-tight text-white transition-colors hover:bg-[#0C45BF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1765F5] lg:min-h-[60px] lg:text-2xl"
            >
              {region === "All" ? (
                <>Show featured <ArrowUp aria-hidden="true" /></>
              ) : (
                <>View all {countries.length} countries <ArrowRight aria-hidden="true" className="size-[1.25em]" /></>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
