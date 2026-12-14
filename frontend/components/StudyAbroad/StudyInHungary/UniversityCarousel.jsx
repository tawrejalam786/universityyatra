"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, GraduationCap, MapPin } from "lucide-react";

const hungaryUniversities = [
  { name: "University of Pécs", image: "/images/universities/hungary/pecs-campus.jpg", subtitle: "Pécs" },
  { name: "University of Debrecen", image: "/images/universities/hungary/debrecen.jpg", subtitle: "Debrecen" },
  { name: "University of Miskolc", image: "/images/universities/hungary/miskolc-campus.jpg", subtitle: "Miskolc" },
  { name: "Széchenyi István University", image: "/images/universities/hungary/szechenyi-campus.jpg", subtitle: "Győr" },
  { name: "John von Neumann University", image: "/images/universities/hungary/john-von-neumann.jpg", subtitle: "Kecskemét" },
  { name: "Corvinus University of Budapest", image: "/images/universities/hungary/corvinus.png", subtitle: "Budapest" },
];

function UniversityPhoto({ item }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative h-[312px] w-full overflow-hidden bg-[#dce8fb]">
      {failed ? (
        <div className="flex h-full items-center justify-center text-[#1765F5]"><GraduationCap size={48} strokeWidth={1.5} aria-hidden="true" /></div>
      ) : (
        <Image src={item.image} alt={`${item.name} campus`} fill sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 380px" className="object-cover" onError={() => setFailed(true)} />
      )}
    </div>
  );
}

export default function UniversityCarousel({
  items = hungaryUniversities,
  eyebrow = "Universities in Hungary",
  heading = "Where Could You Go",
  highlight = "Next !!",
  ariaLabel = "Hungary universities showcase",
}) {
  const trackRef = useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(true);

  const updateArrows = () => {
    const track = trackRef.current;
    if (!track) return;
    setCanGoBack(track.scrollLeft > 2);
    setCanGoForward(track.scrollLeft + track.clientWidth < track.scrollWidth - 2);
  };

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
          </div>
          <div className="flex gap-2" aria-label="Carousel controls">
            <button type="button" onClick={() => slide(-1)} disabled={!canGoBack} aria-label="Previous university" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9d9f4] bg-white text-[#0C337B] transition hover:border-[#1765F5] hover:bg-[#e8f0ff] disabled:cursor-not-allowed disabled:opacity-40"><ChevronLeft size={20} aria-hidden="true" /></button>
            <button type="button" onClick={() => slide(1)} disabled={!canGoForward} aria-label="Next university" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9d9f4] bg-white text-[#0C337B] transition hover:border-[#1765F5] hover:bg-[#e8f0ff] disabled:cursor-not-allowed disabled:opacity-40"><ChevronRight size={20} aria-hidden="true" /></button>
          </div>
        </div>

        <div ref={trackRef} onScroll={updateArrows} className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" tabIndex={0} aria-label="Swipe through Hungary universities">
          {items.map((item) => (
            <article key={item.name} className="h-[400px] min-w-0 shrink-0 basis-[80%] snap-start overflow-hidden rounded-[18px] border border-[#dce8fb] bg-white sm:basis-[calc((100%-0.75rem)/2)] lg:basis-[calc((100%-3rem)/5)]">
              <UniversityPhoto item={item} />
              <div className="h-[88px] px-4 py-3">
                <h3 className="text-sm font-bold leading-snug text-[#0C337B] sm:text-base">{item.name}</h3>
                {item.subtitle && <p className="mt-1 flex items-center gap-1 text-xs text-[#516988]"><MapPin size={12} aria-hidden="true" />{item.subtitle}, Hungary</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
