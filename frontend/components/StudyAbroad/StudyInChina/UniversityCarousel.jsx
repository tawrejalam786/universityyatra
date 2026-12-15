"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, GraduationCap, MapPin } from "lucide-react";

const chinaUniversities = [
  { name: "University of Nottingham Ningbo China", filter: "University of Nottingham Ningbo China", image: "/images/universities/china/nottingham-ningbo.jpg", subtitle: "Ningbo · 40 programs" },
  { name: "Beijing Normal-Hong Kong Baptist University (BNBU)", filter: "Beijing Normal-Hong Kong Baptist University (BNBU)", image: "/images/universities/china/bnbu.jpg", subtitle: "Zhuhai · 16 programs" },
  { name: "SKEMA Business School", filter: "SKEMA Business School", image: "/images/universities/china/skema-suzhou.jpg", subtitle: "Suzhou · 8 programs" },
];

function UniversityPhoto({ item }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative h-[312px] w-full overflow-hidden bg-[#dce8fb]">
      {failed ? (
        <div className="flex h-full items-center justify-center text-[#1765F5]"><GraduationCap size={48} strokeWidth={1.5} aria-hidden="true" /></div>
      ) : (
        <Image src={item.image} alt={`${item.name} campus`} fill sizes="248px" className="object-cover" onError={() => setFailed(true)} />
      )}
    </div>
  );
}

export default function UniversityCarousel({
  items = chinaUniversities,
  eyebrow = "Universities in China",
  heading = "Universities in",
  highlight = "China",
  ariaLabel = "China universities showcase",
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
            <p className="mt-2 max-w-[650px] text-sm text-[#516988]">Three universities across Ningbo, Zhuhai and Suzhou. Select a card to see its programs.</p>
          </div>
          <div className="flex gap-2" aria-label="Carousel controls">
            <button type="button" onClick={() => slide(-1)} disabled={!canGoBack} aria-label="Previous university" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9d9f4] bg-white text-[#0C337B] transition hover:border-[#1765F5] hover:bg-[#e8f0ff] disabled:cursor-not-allowed disabled:opacity-40"><ChevronLeft size={20} aria-hidden="true" /></button>
            <button type="button" onClick={() => slide(1)} disabled={!canGoForward} aria-label="Next university" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9d9f4] bg-white text-[#0C337B] transition hover:border-[#1765F5] hover:bg-[#e8f0ff] disabled:cursor-not-allowed disabled:opacity-40"><ChevronRight size={20} aria-hidden="true" /></button>
          </div>
        </div>

        <div ref={trackRef} onScroll={updateArrows} className="mx-auto flex max-w-[776px] snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" tabIndex={0} aria-label="Swipe through China universities">
          {items.map((item) => (
            <button type="button" key={item.name} onClick={() => { window.dispatchEvent(new CustomEvent("china-university-select", { detail: item.filter })); document.getElementById("china-programs")?.scrollIntoView({ behavior: "smooth" }); }} aria-label={`View programs at ${item.name}`} className="h-[400px] w-[min(78vw,248px)] shrink-0 snap-start overflow-hidden rounded-[16px] border border-[#dce8fb] bg-white text-left transition hover:border-[#1765F5] hover:shadow-md sm:w-[248px]">
              <UniversityPhoto item={item} />
              <div className="h-[88px] px-3 py-2.5">
                <h3 className="text-[13px] font-bold leading-snug text-[#0C337B]">{item.name}</h3>
                {item.subtitle && <p className="mt-1 flex items-center gap-1 text-[11px] text-[#516988]"><MapPin size={11} aria-hidden="true" />{item.subtitle}</p>}
              </div>
            </button>
          ))}
        </div>
        <p className="mt-2 text-center text-[10px] text-[#64748B]">
          Campus photos: <a className="underline" href="https://commons.wikimedia.org/wiki/File:2023-04-07_University_of_Nottingham_Ningbo_China_02.jpg" target="_blank" rel="noopener noreferrer">UNNC</a>, <a className="underline" href="https://commons.wikimedia.org/wiki/File:20250916_Beishi_Xianggang_Jinhui_Daxue.jpg" target="_blank" rel="noopener noreferrer">BNBU</a> and <a className="underline" href="https://commons.wikimedia.org/wiki/File:SKEMA_Suzhou_Campus_(China).jpg" target="_blank" rel="noopener noreferrer">SKEMA</a> via Wikimedia Commons (CC BY-SA 4.0).
        </p>
      </div>
    </section>
  );
}
