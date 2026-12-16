"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, GraduationCap, MapPin } from "lucide-react";

const swedenUniversities = [
  { name: "Linnaeus University", filter: "Linnaeus University", image: "/images/universities/sweden/linnaeus.jpg", subtitle: "Växjö · Kalmar · 16 programs" },
  { name: "University of Skövde", filter: "University of Skövde", image: "/images/universities/sweden/skovde.jpg", subtitle: "Skövde · 10 programs" },
  { name: "Jönköping University", filter: "Jönköping University", image: "/images/universities/sweden/jonkoping.jpg", subtitle: "Jönköping · 8 programs" },
  { name: "Karlstad University", filter: "Karlstad University", image: "/images/universities/sweden/karlstad.jpg", subtitle: "Karlstad · 7 programs" },
  { name: "Halmstad University", filter: "Halmstad University", image: "/images/universities/sweden/halmstad.jpg", subtitle: "Halmstad · 7 programs" },
  { name: "Dalarna University", filter: "Dalarna University", image: "/images/universities/sweden/dalarna.png", subtitle: "Borlänge · Falun · 5 programs" },
  { name: "Kristianstad University", filter: "Kristianstad University", image: "/images/universities/sweden/kristianstad.jpg", subtitle: "Kristianstad · 4 programs" },
  { name: "University West", filter: "University West", image: "/images/universities/sweden/university-west.jpg", subtitle: "Trollhättan · 4 programs" },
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
  items = swedenUniversities,
  eyebrow = "Universities in Sweden",
  heading = "Universities in",
  highlight = "Sweden",
  ariaLabel = "Sweden universities showcase",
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
            <p className="mt-2 max-w-[650px] text-sm text-[#516988]">Explore eight universities across Sweden. Select a card to see its programs.</p>
          </div>
          <div className="flex gap-2" aria-label="Carousel controls">
            <button type="button" onClick={() => slide(-1)} disabled={!canGoBack} aria-label="Previous university" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9d9f4] bg-white text-[#0C337B] transition hover:border-[#1765F5] hover:bg-[#e8f0ff] disabled:cursor-not-allowed disabled:opacity-40"><ChevronLeft size={20} aria-hidden="true" /></button>
            <button type="button" onClick={() => slide(1)} disabled={!canGoForward} aria-label="Next university" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9d9f4] bg-white text-[#0C337B] transition hover:border-[#1765F5] hover:bg-[#e8f0ff] disabled:cursor-not-allowed disabled:opacity-40"><ChevronRight size={20} aria-hidden="true" /></button>
          </div>
        </div>

        <div ref={trackRef} onScroll={updateArrows} className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" tabIndex={0} aria-label="Swipe through Sweden universities">
          {items.map((item) => (
            <button type="button" key={item.name} onClick={() => { window.dispatchEvent(new CustomEvent("sweden-university-select", { detail: item.filter })); document.getElementById("sweden-programs")?.scrollIntoView({ behavior: "smooth" }); }} aria-label={`View programs at ${item.name}`} className="h-[400px] w-[min(78vw,280px)] shrink-0 snap-start overflow-hidden rounded-[16px] border border-[#dce8fb] bg-white text-left transition hover:border-[#1765F5] hover:shadow-md sm:w-[calc((100%_-_1rem)/2)] lg:w-[calc((100%_-_4rem)/4.5)]">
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
