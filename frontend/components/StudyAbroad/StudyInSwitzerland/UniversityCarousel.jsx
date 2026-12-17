"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, GraduationCap, MapPin } from "lucide-react";

const switzerlandUniversities = [
  { name: "Webster University Geneva", filter: "Webster University Geneva", image: "/images/universities/switzerland/webster.jpg", subtitle: "Geneva · 10 programs" },
  { name: "Swiss Educational College", filter: "Swiss Educational College", image: "/images/universities/switzerland/swiss-educational-college.jpg", subtitle: "Weggis · 8 programs" },
  { name: "Business & Hotel Management School (BHMS)", filter: "Business & Hotel Management School (BHMS)", image: "/images/universities/switzerland/bhms.jpg", subtitle: "Lucerne · 7 programs" },
  { name: "American Institute of Applied Sciences in Switzerland", filter: "American Institute of Applied Sciences in Switzerland", image: "/images/universities/switzerland/aias.jpg", subtitle: "La Tour-de-Peilz · 5 programs" },
  { name: "EU Business School", filter: "EU Business School", image: "/images/universities/switzerland/eu-business.jpg", subtitle: "Geneva · Montreux · 5 programs" },
  { name: "Hotel & Tourism Management Institute Switzerland (HTMi)", filter: "Hotel & Tourism Management Institute Switzerland (HTMi)", image: "/images/universities/switzerland/htmi.webp", subtitle: "Lucerne · 5 programs" },
  { name: "Geneva Business School", filter: "Geneva Business School", image: "/images/universities/switzerland/geneva-business.jpg", subtitle: "Geneva · 4 programs" },
  { name: "Les Roches", filter: "Les Roches", image: "/images/universities/switzerland/les-roches.png", subtitle: "Crans-Montana · 4 programs" },
  { name: "International Management Institute", filter: "International Management Institute", image: "/images/universities/switzerland/imi.jpg", subtitle: "Lucerne · 3 programs" },
  { name: "Swiss School of Business and Management (SSBM)", filter: "Swiss School of Business and Management (SSBM)", image: "/images/universities/switzerland/ssbm.jpg", subtitle: "Geneva · 3 programs" },
  { name: "Cesar Ritz Colleges", filter: "Cesar Ritz Colleges", image: "/images/universities/switzerland/cesar-ritz.jpg", subtitle: "Brig · 3 programs" },
  { name: "Swiss Hotel Management School (SHMS)", filter: "Swiss Hotel Management School (SHMS)", image: "/images/universities/switzerland/shms.jpg", subtitle: "Caux · Leysin · 3 programs" },
  { name: "Ecole Crea Geneva", filter: "Ecole Crea Geneva", image: "/images/universities/switzerland/crea.jpg", subtitle: "Geneva · 2 programs" },
  { name: "Glion Institute of Higher Education", filter: "Glion Institute of Higher Education", image: "/images/universities/switzerland/glion.jpg", subtitle: "Montreux · 2 programs" },
  { name: "Culinary Arts Academy", filter: "Culinary Arts Academy", image: "/images/universities/switzerland/culinary.jpg", subtitle: "Le Bouveret · 1 program" },
  { name: "EHL Swiss School of Tourism and Hospitality", filter: "EHL Swiss School of Tourism and Hospitality", image: "/images/universities/switzerland/ehl.jpg", subtitle: "Passugg · 1 program" },
];

function UniversityPhoto({ item }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative h-[312px] w-full overflow-hidden bg-[#dce8fb]">
      {failed ? (
        <div className="flex h-full items-center justify-center text-[#1765F5]"><GraduationCap size={48} strokeWidth={1.5} aria-hidden="true" /></div>
      ) : (
        <Image src={item.image} alt={`${item.name} campus`} fill sizes="(max-width: 639px) 78vw, (max-width: 1023px) 45vw, 25vw" className="object-cover" onError={() => setFailed(true)} />
      )}
    </div>
  );
}

export default function UniversityCarousel({
  items = switzerlandUniversities,
  eyebrow = "Institutes in Switzerland",
  heading = "Explore Institutes in",
  highlight = "Switzerland",
  ariaLabel = "Switzerland institutes showcase",
}) {
  const trackRef = useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);

  const updateArrows = () => {
    const track = trackRef.current;
    if (!track) return;
    setCanGoBack(track.scrollLeft > 2);
    setCanGoForward(track.scrollLeft + track.clientWidth < track.scrollWidth - 2);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(updateArrows);
    observer.observe(track);
    updateArrows();
    return () => observer.disconnect();
  }, [items]);

  const slide = (direction) => {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: "smooth" });
  };

  return (
    <section role="region" aria-label={ariaLabel} className="bg-[#F4F7FA] py-10 sm:py-14">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
          <div>
            {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#1765F5]">{eyebrow}</p>}
            <h2 className="text-[28px] font-bold leading-tight tracking-tight text-[#0C337B] sm:text-4xl lg:text-[42px]">{heading} <span className="text-[#1765F5]">{highlight}</span></h2>
            <p className="mt-2 max-w-[650px] text-sm text-[#516988]">Explore 16 institutes across Switzerland. Select a card to see its programs.</p>
          </div>
          <div className="flex gap-2" aria-label="Carousel controls">
            <button type="button" onClick={() => slide(-1)} disabled={!canGoBack} aria-label="Previous university" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9d9f4] bg-white text-[#0C337B] transition hover:border-[#1765F5] hover:bg-[#e8f0ff] disabled:cursor-not-allowed disabled:opacity-40"><ChevronLeft size={20} aria-hidden="true" /></button>
            <button type="button" onClick={() => slide(1)} disabled={!canGoForward} aria-label="Next university" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9d9f4] bg-white text-[#0C337B] transition hover:border-[#1765F5] hover:bg-[#e8f0ff] disabled:cursor-not-allowed disabled:opacity-40"><ChevronRight size={20} aria-hidden="true" /></button>
          </div>
        </div>

        <div ref={trackRef} onScroll={updateArrows} className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" tabIndex={0} aria-label="Swipe through Switzerland universities">
          {items.map((item) => (
            <button type="button" key={item.name} onClick={() => { window.dispatchEvent(new CustomEvent("switzerland-university-select", { detail: item.filter })); document.getElementById("switzerland-programs")?.scrollIntoView({ behavior: "smooth" }); }} aria-label={`View programs at ${item.name}`} className="h-[400px] w-[min(78vw,280px)] shrink-0 snap-start overflow-hidden rounded-[16px] border border-[#dce8fb] bg-white text-left transition hover:border-[#1765F5] hover:shadow-md sm:w-[calc((100%_-_1rem)/2)] lg:w-[calc((100%_-_4rem)/4.5)]">
              <UniversityPhoto item={item} />
              <div className="h-[88px] px-3 py-2.5">
                <h3 className="text-[13px] font-bold leading-snug text-[#0C337B]">{item.name}</h3>
                {item.subtitle && <p className="mt-1 flex items-center gap-1 text-[11px] text-[#516988]"><MapPin size={11} aria-hidden="true" />{item.subtitle}</p>}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

