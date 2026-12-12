"use client";

/*  UniversityMarquee.jsx
    -------------------------------------------------------------
    Drop-in React component — a 3-row auto-scrolling university
    logo carousel. No external libraries required.

    USAGE:
      import UniversityCarousel from "./UniversityCarousel";
      <UniversityCarousel brandfetchClientId="YOUR_CLIENT_ID" />

    LOGOS (one-time, ~3 min):
      1. Create a FREE account at developers.brandfetch.com/register
         (no card, no attribution).
      2. Copy your "Client ID".
      3. Pass it as the prop above, OR set it in BRANDFETCH_CLIENT_ID
         below, OR use an env var (e.g. import.meta.env.VITE_BRANDFETCH_CLIENT_ID).
      Until added, the carousel shows favicons for preview.
      Free plan: up to 1,000,000 logo loads / month.
    ------------------------------------------------------------- */

import { useState } from "react";

/* ---- Fallback client ID (prop overrides this) ---- */
const BRANDFETCH_CLIENT_ID = "YOUR_BRANDFETCH_CLIENT_ID";

/* ---- University list (edit freely) ---- */
const UNIVERSITIES = [
  { name: "University of Birmingham", country: "UK", domain: "birmingham.ac.uk" },
  { name: "University of Leeds", country: "UK", domain: "leeds.ac.uk" },
  { name: "University of Manchester", country: "UK", domain: "manchester.ac.uk" },
  { name: "Coventry University", country: "UK", domain: "coventry.ac.uk" },
  { name: "University of Glasgow", country: "UK", domain: "gla.ac.uk" },
  { name: "Queen Mary University of London", country: "UK", domain: "qmul.ac.uk" },
  { name: "Arizona State University", country: "USA", domain: "asu.edu" },
  { name: "Northeastern University", country: "USA", domain: "northeastern.edu" },
  { name: "University of Illinois Chicago", country: "USA", domain: "uic.edu" },
  { name: "Purdue University", country: "USA", domain: "purdue.edu" },
  { name: "University at Buffalo (SUNY)", country: "USA", domain: "buffalo.edu" },
  { name: "Illinois Institute of Technology", country: "USA", domain: "iit.edu" },
  { name: "University of Toronto", country: "Canada", domain: "utoronto.ca" },
  { name: "University of British Columbia", country: "Canada", domain: "ubc.ca" },
  { name: "University of Waterloo", country: "Canada", domain: "uwaterloo.ca" },
  { name: "University of Alberta", country: "Canada", domain: "ualberta.ca" },
  { name: "York University", country: "Canada", domain: "yorku.ca" },
  { name: "Toronto Metropolitan University", country: "Canada", domain: "torontomu.ca" },
  { name: "University of Melbourne", country: "Australia", domain: "unimelb.edu.au" },
  { name: "Monash University", country: "Australia", domain: "monash.edu" },
  { name: "University of Sydney", country: "Australia", domain: "sydney.edu.au" },
  { name: "UNSW Sydney", country: "Australia", domain: "unsw.edu.au" },
  { name: "University of Queensland", country: "Australia", domain: "uq.edu.au" },
  { name: "Deakin University", country: "Australia", domain: "deakin.edu.au" },
  { name: "Technical University of Munich", country: "Germany", domain: "tum.de" },
  { name: "RWTH Aachen University", country: "Germany", domain: "rwth-aachen.de" },
  { name: "University of Stuttgart", country: "Germany", domain: "uni-stuttgart.de" },
  { name: "Technical University of Berlin", country: "Germany", domain: "tu.berlin" },
  { name: "University of Freiburg", country: "Germany", domain: "uni-freiburg.de" },
  { name: "University of Hamburg", country: "Germany", domain: "uni-hamburg.de" },
  { name: "Trinity College Dublin", country: "Ireland", domain: "tcd.ie" },
  { name: "University College Dublin", country: "Ireland", domain: "ucd.ie" },
  { name: "University of Galway", country: "Ireland", domain: "universityofgalway.ie" },
  { name: "University College Cork", country: "Ireland", domain: "ucc.ie" },
  { name: "Dublin City University", country: "Ireland", domain: "dcu.ie" },
  { name: "University of Limerick", country: "Ireland", domain: "ul.ie" },
  { name: "University of Auckland", country: "New Zealand", domain: "auckland.ac.nz" },
  { name: "University of Otago", country: "New Zealand", domain: "otago.ac.nz" },
  { name: "Victoria University of Wellington", country: "New Zealand", domain: "wgtn.ac.nz" },
  { name: "University of Canterbury", country: "New Zealand", domain: "canterbury.ac.nz" },
  { name: "Massey University", country: "New Zealand", domain: "massey.ac.nz" },
  { name: "Auckland University of Technology", country: "New Zealand", domain: "aut.ac.nz" },
  { name: "Sorbonne University", country: "France", domain: "sorbonne-universite.fr" },
  { name: "Sciences Po", country: "France", domain: "sciencespo.fr" },
  { name: "emlyon business school", country: "France", domain: "em-lyon.com" },
  { name: "NEOMA Business School", country: "France", domain: "neoma-bs.fr" },
  { name: "Université PSL", country: "France", domain: "psl.eu" },
  { name: "Grenoble Ecole de Management", country: "France", domain: "grenoble-em.com" },
  { name: "University of Amsterdam", country: "Netherlands", domain: "uva.nl" },
  { name: "Delft University of Technology", country: "Netherlands", domain: "tudelft.nl" },
  { name: "Eindhoven University of Technology", country: "Netherlands", domain: "tue.nl" },
  { name: "University of Groningen", country: "Netherlands", domain: "rug.nl" },
  { name: "Erasmus University Rotterdam", country: "Netherlands", domain: "eur.nl" },
  { name: "Tilburg University", country: "Netherlands", domain: "tilburguniversity.edu" },
  { name: "Politecnico di Milano", country: "Italy", domain: "polimi.it" },
  { name: "University of Bologna", country: "Italy", domain: "unibo.it" },
  { name: "Sapienza University of Rome", country: "Italy", domain: "uniroma1.it" },
  { name: "Politecnico di Torino", country: "Italy", domain: "polito.it" },
  { name: "University of Padua", country: "Italy", domain: "unipd.it" },
  { name: "University of Milan", country: "Italy", domain: "unimi.it" },
];

/* ---- Helpers ---- */
function logoUrl(domain, clientId) {
  if (clientId && clientId !== "YOUR_BRANDFETCH_CLIENT_ID") {
    return `https://cdn.brandfetch.io/${domain}/w/128/h/128/theme/light/fallback/lettermark/type/icon?c=${clientId}`;
  }
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
}
function initials(name) {
  const stop = ["of", "the", "and", "de", "di", "du", "University", "College"];
  const words = name.replace(/[().]/g, "").split(" ").filter((w) => w && !stop.includes(w));
  return (
    (words[0]?.[0] || name[0] || "U").toUpperCase() +
    (words[1]?.[0] ? words[1][0].toUpperCase() : "")
  );
}

/* ---- Single tile ---- */
function Tile({ uni, clientId }) {
  const [errored, setErrored] = useState(false);
  return (
    <div className="flex h-[76px] min-w-[230px] shrink-0 items-center gap-3 rounded-[14px] border border-[#1746a9] bg-[#1d4ed8] px-5 py-3.5 shadow-[0_2px_10px_rgba(11,31,77,.08)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-[3px] hover:border-[#0b1f4d] hover:shadow-[0_8px_22px_rgba(29,78,216,.22)] max-sm:h-[70px] max-sm:min-w-[200px] max-sm:px-4 max-sm:py-3">
      {errored ? (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-sm font-bold text-[#0b1f4d]">{initials(uni.name)}</div>
      ) : (
        <img
          className="pointer-events-none h-10 w-10 shrink-0 rounded-lg bg-white object-contain p-1"
          src={logoUrl(uni.domain, clientId)}
          alt={`${uni.name} logo`}
          loading="lazy"
          onError={() => setErrored(true)}
        />
      )}
      <div className="min-w-0 text-left leading-[1.2]">
        <div className="whitespace-nowrap text-sm font-semibold text-white max-sm:text-[13px]">{uni.name}</div>
        <div className="mt-[3px] text-[11.5px] font-medium text-blue-100">{uni.country}</div>
      </div>
    </div>
  );
}

/* ---- Row (duplicated for seamless loop) ---- */
function Row({ list, reverse, clientId }) {
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] [&+&]:mt-[18px] hover:[&_.uy-track]:[animation-play-state:paused]">
      <div className={`uy-track flex w-max gap-[18px] will-change-transform motion-reduce:animate-none ${reverse ? "animate-[uyScrollRight_60s_linear_infinite]" : "animate-[uyScrollLeft_60s_linear_infinite]"}`}>
        {[...list, ...list].map((uni, i) => (
          <Tile key={i} uni={uni} clientId={clientId} />
        ))}
      </div>
    </div>
  );
}

/* ---- Main component ---- */
export default function UniversityCarousel({
  brandfetchClientId = BRANDFETCH_CLIENT_ID,
  heading = "Our Network of 1200+ Global Universities",
  subheading = "Explore universities across leading study destinations and find options that fit your academic goals.",
}) {
  const r1 = UNIVERSITIES.slice(0, 20);
  const r2 = UNIVERSITIES.slice(20, 40);
  const r3 = UNIVERSITIES.slice(40, 60);

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-12 text-center font-sans text-[#0b1f4d]">
      <style>{`@keyframes uyScrollLeft{from{transform:translateX(0)}to{transform:translateX(-50%)}}@keyframes uyScrollRight{from{transform:translateX(-50%)}to{transform:translateX(0)}}`}</style>
      <h2 className="text-[clamp(26px,4vw,44px)] font-extrabold leading-[1.15] tracking-[-.5px]">
        {heading === "Our Network of 1200+ Global Universities" ? (
          <>Our Network of <span className="text-[#1765F5]">1200+ Global Universities</span></>
        ) : heading}
      </h2>
      <p className="mx-auto mb-9 mt-3 max-w-[620px] text-[clamp(14px,1.6vw,17px)] text-[#5b6472]">{subheading}</p>
      <Row list={r1} clientId={brandfetchClientId} />
      <Row list={r2} reverse clientId={brandfetchClientId} />
      <Row list={r3} clientId={brandfetchClientId} />
    </section>
  );
}

