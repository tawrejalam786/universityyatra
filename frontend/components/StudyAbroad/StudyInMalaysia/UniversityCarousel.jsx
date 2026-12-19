"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, GraduationCap, MapPin } from "lucide-react";

const malaysiaUniversities = [
  {
    "name": "Asia Pacific University of Technology & Innovation (APU)",
    "filter": "APU",
    "image": "/images/universities/malaysia/asia-pacific-university-of-technology-innovation-apu.webp",
    "subtitle": "Kuala Lumpur · 12 programs"
  },
  {
    "name": "Taylor's University",
    "filter": "Taylor's University",
    "image": "/images/universities/malaysia/taylor-s-university.webp",
    "subtitle": "Subang Jaya · 12 programs"
  },
  {
    "name": "Sunway University",
    "filter": "Sunway University",
    "image": "/images/universities/malaysia/sunway-university.webp",
    "subtitle": "Bandar Sunway · 11 programs"
  },
  {
    "name": "Monash University Malaysia",
    "filter": "Monash University Malaysia",
    "image": "/images/universities/malaysia/monash-university-malaysia.webp",
    "subtitle": "Subang Jaya · 9 programs"
  },
  {
    "name": "Lincoln University College",
    "filter": "Lincoln University College",
    "image": "/images/universities/malaysia/lincoln-university-college.webp",
    "subtitle": "Kota Bharu · 10 programs"
  },
  {
    "name": "Heriot-Watt University Malaysia",
    "filter": "Heriot-Watt University Malaysia",
    "image": "/images/universities/malaysia/heriot-watt-university-malaysia.webp",
    "subtitle": "Putrajaya · 6 programs"
  },
  {
    "name": "INTI International University",
    "filter": "INTI International University",
    "image": "/images/universities/malaysia/inti-international-university.webp",
    "subtitle": "Nilai · 9 programs"
  },
  {
    "name": "Universiti Utara Malaysia (UUM)",
    "filter": "UUM",
    "image": "/images/universities/malaysia/universiti-utara-malaysia-uum.webp",
    "subtitle": "Sintok · 10 programs"
  },
  {
    "name": "University of Southampton Malaysia",
    "filter": "University of Southampton Malaysia",
    "image": "/images/universities/malaysia/university-of-southampton-malaysia.webp",
    "subtitle": "Iskandar Puteri · 7 programs"
  },
  {
    "name": "University of Reading Malaysia",
    "filter": "University of Reading Malaysia",
    "image": "/images/universities/malaysia/university-of-reading-malaysia.webp",
    "subtitle": "Iskandar Puteri · 1 programs"
  },
  {
    "name": "University Malaysia of Computer Science & Engineering (UNIMY)",
    "filter": "UNIMY",
    "image": "/images/universities/malaysia/university-malaysia-of-computer-science-engineering-unimy.webp",
    "subtitle": "Petaling Jaya · 1 programs"
  },
  {
    "name": "Tunku Abdul Rahman University of Management and Technology (TAR UMT)",
    "filter": "TAR UMT",
    "image": "/images/universities/malaysia/tunku-abdul-rahman-university-of-management-and-technology-tar-u.webp",
    "subtitle": "Kuala Lumpur · 7 programs"
  },
  {
    "name": "Universiti Teknologi Malaysia (UTM)",
    "filter": "UTM",
    "image": "/images/universities/malaysia/universiti-teknologi-malaysia-utm.webp",
    "subtitle": "Johor Bahru · 4 programs"
  },
  {
    "name": "UCSI University",
    "filter": "UCSI University",
    "image": "/images/universities/malaysia/ucsi-university.webp",
    "subtitle": "Kuala Lumpur · 11 programs"
  },
  {
    "name": "Universiti Tunku Abdul Rahman (UTAR)",
    "filter": "UTAR",
    "image": "/images/universities/malaysia/universiti-tunku-abdul-rahman-utar.webp",
    "subtitle": "Kampar, Sungai Long · 4 programs"
  },
  {
    "name": "SEGi University",
    "filter": "SEGi University",
    "image": "/images/universities/malaysia/segi-university.webp",
    "subtitle": "Petaling Jaya · 6 programs"
  },
  {
    "name": "University of Cyberjaya",
    "filter": "University of Cyberjaya",
    "image": "/images/universities/malaysia/university-of-cyberjaya.webp",
    "subtitle": "Cyberjaya · 4 programs"
  },
  {
    "name": "Limkokwing University",
    "filter": "Limkokwing University",
    "image": "/images/universities/malaysia/limkokwing-university.webp",
    "subtitle": "Cyberjaya · 1 programs"
  },
  {
    "name": "City University Malaysia",
    "filter": "City University Malaysia",
    "image": "/images/universities/malaysia/city-university-malaysia.webp",
    "subtitle": "Petaling Jaya · 2 programs"
  },
  {
    "name": "MAHSA University",
    "filter": "MAHSA University",
    "image": "/images/universities/malaysia/mahsa-university.webp",
    "subtitle": "Jenjarom · 6 programs"
  },
  {
    "name": "University of Kuala Lumpur (UniKL)",
    "filter": "UniKL",
    "image": "/images/universities/malaysia/university-of-kuala-lumpur-unikl.webp",
    "subtitle": "Kuala Lumpur · 8 programs"
  },
  {
    "name": "Universiti Sains Malaysia (USM)",
    "filter": "USM",
    "image": "/images/universities/malaysia/universiti-sains-malaysia-usm.webp",
    "subtitle": "Penang · 5 programs"
  },
  {
    "name": "University of Nottingham Malaysia",
    "filter": "University of Nottingham Malaysia",
    "image": "/images/universities/malaysia/university-of-nottingham-malaysia.webp",
    "subtitle": "Semenyih · 11 programs"
  },
  {
    "name": "Swinburne University of Technology Sarawak",
    "filter": "Swinburne University Sarawak",
    "image": "/images/universities/malaysia/swinburne-university-of-technology-sarawak.webp",
    "subtitle": "Kuching · 3 programs"
  },
  {
    "name": "Raffles University",
    "filter": "Raffles University",
    "image": "/images/universities/malaysia/raffles-university.webp",
    "subtitle": "Iskandar Puteri · 2 programs"
  },
  {
    "name": "University of Wollongong Malaysia",
    "filter": "University of Wollongong Malaysia",
    "image": "/images/universities/malaysia/university-of-wollongong-malaysia.webp",
    "subtitle": "Glenmarie · 3 programs"
  },
  {
    "name": "Universiti Malaysia Pahang Al-Sultan Abdullah (UMPSA)",
    "filter": "UMPSA",
    "image": "/images/universities/malaysia/universiti-malaysia-pahang-al-sultan-abdullah-umpsa.webp",
    "subtitle": "Pahang · 3 programs"
  },
  {
    "name": "Raffles College of Higher Education",
    "filter": "Raffles College of Higher Education",
    "image": "/images/universities/malaysia/raffles-college-of-higher-education.webp",
    "subtitle": "Kuala Lumpur · 1 programs"
  },
  {
    "name": "Asia Metropolitan University (AMU)",
    "filter": "AMU",
    "image": "/images/universities/malaysia/asia-metropolitan-university-amu.webp",
    "subtitle": "Masai · 2 programs"
  },
  {
    "name": "KPJ Healthcare University (KPJU)",
    "filter": "KPJU",
    "image": "/images/universities/malaysia/kpj-healthcare-university-kpju.webp",
    "subtitle": "Nilai · 2 programs"
  },
  {
    "name": "Vision University College",
    "filter": "Vision University College",
    "image": "/images/universities/malaysia/vision-university-college.webp",
    "subtitle": "Petaling Jaya · 5 programs"
  },
  {
    "name": "ALFA University College",
    "filter": "ALFA University College",
    "image": "/images/universities/malaysia/alfa-university-college.webp",
    "subtitle": "Selangor · 2 programs"
  },
  {
    "name": "Veritas University College",
    "filter": "Veritas University College",
    "image": "/images/universities/malaysia/veritas-university-college.webp",
    "subtitle": "Petaling Jaya · 2 programs"
  },
  {
    "name": "Brickfields Asia College",
    "filter": "Brickfields Asia College",
    "image": "/images/universities/malaysia/brickfields-asia-college.webp",
    "subtitle": "Petaling Jaya · 2 programs"
  }
];

function UniversityPhoto({ item }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative h-[312px] w-full overflow-hidden bg-[#dce8fb]">
      {failed ? (
        <div className="flex h-full items-center justify-center text-[#1765F5]"><GraduationCap size={48} strokeWidth={1.5} aria-hidden="true" /></div>
      ) : (
        <Image src={item.image} alt={`Study location for ${item.name} in Malaysia`} fill sizes="(max-width: 639px) 78vw, (max-width: 1023px) 45vw, 25vw" className="object-cover" onError={() => setFailed(true)} />
      )}
    </div>
  );
}

export default function UniversityCarousel({
  items = malaysiaUniversities,
  eyebrow = "Universities in Malaysia",
  heading = "Universities in",
  highlight = "Malaysia",
  ariaLabel = "Malaysia universities showcase",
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
            <p className="mt-2 max-w-[650px] text-sm text-[#516988]">Explore 34 Malaysia institutes. Select a card to see its programs.</p>
          </div>
          <div className="flex gap-2" aria-label="Carousel controls">
            <button type="button" onClick={() => slide(-1)} disabled={!canGoBack} aria-label="Previous university" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9d9f4] bg-white text-[#0C337B] transition hover:border-[#1765F5] hover:bg-[#e8f0ff] disabled:cursor-not-allowed disabled:opacity-40"><ChevronLeft size={20} aria-hidden="true" /></button>
            <button type="button" onClick={() => slide(1)} disabled={!canGoForward} aria-label="Next university" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9d9f4] bg-white text-[#0C337B] transition hover:border-[#1765F5] hover:bg-[#e8f0ff] disabled:cursor-not-allowed disabled:opacity-40"><ChevronRight size={20} aria-hidden="true" /></button>
          </div>
        </div>

        <div ref={trackRef} onScroll={updateArrows} className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden " tabIndex={0} aria-label="Swipe through Malaysia universities">
          {items.map((item) => (
            <button type="button" key={item.name} onClick={() => { window.dispatchEvent(new CustomEvent("malaysia-university-select", { detail: item.filter })); document.getElementById("malaysia-programs")?.scrollIntoView({ behavior: "smooth" }); }} aria-label={`View programs at ${item.name}`} className="h-[400px] w-[min(78vw,280px)] shrink-0 snap-start overflow-hidden rounded-[16px] border border-[#dce8fb] bg-white text-left transition hover:border-[#1765F5] hover:shadow-md sm:w-[calc((100%_-_1rem)/2)] lg:w-[calc((100%_-_4rem)/4.5)]">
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

