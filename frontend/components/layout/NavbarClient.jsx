"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { OPEN_ENQUIRY_POPUP_EVENT } from "@/lib/enquiryPopupEvent";
import {
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Menu,
  X,
  BookOpen,
  Wallet,
  ClipboardCheck,
  Plane,
  GraduationCap,
  Building2,
  School,
  FileText,
  Sparkles,
} from "lucide-react";

/* ==========================================
   NAVIGATION ITEMS
========================================== */

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  // { label: "Study India", href: "/study-in-india" },
  {
    label: "Study In India",
    href: "#",
    children: [
      { label: "Online Degree Programs", href: "/study-in-india/online-degree-programs" },
      { label: "Foreign University Campuses", href: "/study-in-india/foreign-university-campuses",},
      { label: "Regular Degree Programs", href: "/study-in-india/indian-universities" },
    ],
  },

  {
    label: "Study Abroad",
    href: "#",
    // Desktop par mega menu dikhta hai, mobile par yehi children accordion mein dikhte hain.
    children: [
      { label: "Study in Canada", href: "/study-abroad/study-in-canada" },
      { label: "Study in Finland", href: "/study-abroad/study-in-finland" },
      { label: "Study in Spain", href: "/study-abroad/study-in-spain" },
      { label: "Study in Italy", href: "/study-abroad/study-in-italy" },
      { label: "Study in Hungary", href: "/study-abroad/study-in-hungary" },
      { label: "Study in Denmark", href: "/study-abroad/study-in-denmark" },
      { label: "Study in China", href: "/study-abroad/study-in-china" },
      { label: "Study in Singapore", href: "/study-abroad/study-in-singapore" },
      { label: "Study in Japan", href: "/study-abroad/study-in-japan" },
      { label: "Study in Poland", href: "/study-abroad/study-in-poland" },
      { label: "Study in Sweden", href: "/study-abroad/study-in-sweden" },
      { label: "Study in Switzerland", href: "/study-abroad/study-in-switzerland" },
      { label: "Study in Croatia", href: "/study-abroad/study-in-croatia" },
      { label: "Study in Cyprus", href: "/study-abroad/study-in-cyprus" },
      { label: "Study in Georgia", href: "/study-abroad/study-in-georgia" },
      { label: "Study in Indonesia", href: "/study-abroad/study-in-indonesia" },
      { label: "Study in Kazakhstan", href: "/study-abroad/study-in-kazakhstan" },
      { label: "Study in Malta", href: "/study-abroad/study-in-malta" },
      { label: "Study in Mauritius", href: "/study-abroad/study-in-mauritius" },
      { label: "Study in Lithuania", href: "/study-abroad/study-in-lithuania" },
      { label: "Study in Malaysia", href: "/study-abroad/study-in-malaysia" },
      { label: "Study in Monaco", href: "/study-abroad/study-in-monaco" },
      { label: "Study in South Korea", href: "/study-abroad/study-in-south-korea" },
      { label: "Study in Saudi Arabia", href: "/study-abroad/study-in-saudi-arabia" },
      { label: "Study in Sri Lanka", href: "/study-abroad/study-in-sri-lanka" },
      { label: "Study in Vietnam", href: "/study-abroad/study-in-vietnam" },
      { label: "Study in Belgium", href: "/study-abroad/study-in-belgium" },
      { label: "Study in the USA", href: "/study-abroad/study-in-usa" },
      { label: "Study in UK", href: "/study-abroad/study-in-uk" },
      { label: "Study in Ireland", href: "/study-abroad/study-in-ireland" },
      { label: "Study in Germany", href: "/study-abroad/study-in-germany" },
      { label: "Study in UAE", href: "/study-abroad/study-in-uae" },
      { label: "Study in Russia", href: "/study-abroad/study-in-russia" },
      { label: "Study in Australia", href: "/study-abroad/study-in-australia" },
      { label: "Study in France", href: "/study-abroad/study-in-france" },
      { label: "Study in New Zealand", href: "/study-abroad/study-in-new-zealand" },
      // { label: "Study in New Singapore", href: "/study-abroad/study-in-new-singapore",},
      // { label: "Study in New Japan", href: "/study-abroad/study-in-new-japan",},
      // { label: "Mbbs Abroad", href: "/mbbs-abroad" },
      // { label: "PhD Programs Abroad", href: "/phd-programs-abroad",},
    ],
  },

  {
    label: "Student Services",
    href: "#",
    children: [
      {
        label: "Free Career Counselling & Profile Assessment",
        href: "/student-services/career-counselling",
      },
      {
        label: "Admission & Application Support",
        href: "/student-services/admission-application-support",
      },
      {
        label: "Test Prep & Language Training",
        href: "/student-services/test-prep-language-training",
      },
      {
        label: "SOP, LOR & Research Proposal Support",
        href: "/student-services/sop-lor-research-proposal-support",
      },
      // {
      //   label: "Travel & Forex Assistance",
      //   href: "/travel-forex-assistance",
      // },
      // {
      //   label: "Refer a Friend",
      //   href: "/refer-a-friend",
      // },
    ],
  },

  {
    label: "Loan & Scholarship",
    href: "#",
    children: [
      {
        label: "Education Loan Assistance",
        href: "/education-loan",
      },
      {
        label: "Scholarship Guidance",
        href: "/scholarship-finalcial",
      },
    ],
  },

  { label: "About", href: "/about-us" },

  // { label: "Blog", href: "/blog" },
  // { label: "Contact", href: "/contact-us" },
];

const GROUP_ICONS = {
  guide: BookOpen,
  costs: Wallet,
  admission: ClipboardCheck,
  visa: Plane,
};

const INDIA_ICONS = [GraduationCap, Building2, School];
const SERVICE_ICONS = [BookOpen, ClipboardCheck, GraduationCap, FileText];
const FUNDING_ICONS = [Wallet, Sparkles];

/* ==========================================
   FLAG
========================================== */

function Flag({ code, name, className = "" }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/w80/${code}.png`}
      alt={`${name} flag`}
      width={28}
      height={20}
      loading="lazy"
      className={`rounded-[3px] object-cover shadow-sm ring-1 ring-black/5 ${className}`}
    />
  );
}

/* ==========================================
   STUDY ABROAD MEGA MENU (desktop only)
   countries = server (Navbar.jsx) se aata hai, page.js files se bana hua.
   Parent <li> par "group" class hona chahiye, aur <nav> par "relative".
========================================== */

function StudyAbroadMegaMenu({ countries }) {
  const [activeSlug, setActiveSlug] = useState(countries[0]?.slug);
  const active = countries.find((c) => c.slug === activeSlug) ?? countries[0];
  if (!active) return null;

  const activeHref = `/study-abroad/${active.slug}`;
  const columns = active.columns;

  return (
    <div className="invisible absolute inset-x-0 top-full z-50 opacity-0 transition-all duration-200 ease-in-out group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
      {/* Invisible bridge to prevent hover break */}
      <div className="h-3" />
      <div className="overflow-hidden rounded-3xl bg-white shadow-[0_18px_45px_rgba(0,25,55,0.2)] ring-1 ring-[#0C337B]/10">
        <div className="grid grid-cols-[210px_1fr_290px]">

          {/* ---------- LEFT: COUNTRY LIST ---------- */}
          <div className="flex flex-col bg-[#EDF5FF]/60 p-3">
            <ul className="flex-1 space-y-1">
              {countries.map((c) => {
                const isActive = c.slug === active.slug;
                return (
                  <li key={c.slug}>
                    <Link
                      href={`/study-abroad/${c.slug}`}
                      onMouseEnter={() => setActiveSlug(c.slug)}
                      onFocus={() => setActiveSlug(c.slug)}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-[#1765F5] ${
                        isActive
                          ? "bg-[#E8F0FE] text-[#0C337B]"
                          : "text-slate-700 hover:bg-[#E8F0FE]/70 hover:text-[#1765F5]"
                      }`}
                    >
                      <Flag code={c.code} name={c.name} />
                      <span className="flex-1">{c.name}</span>
                      {isActive && (
                        <ChevronRight
                          aria-hidden="true"
                          className="size-4 text-[#1765F5]"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/study-abroad"
              className="mt-2 inline-flex items-center justify-between gap-2 rounded-xl border border-[#A2C1FB] bg-white px-3 py-2.5 text-sm font-bold text-[#1765F5] transition-colors hover:bg-[#E8F0FE] focus-visible:outline-2 focus-visible:outline-[#1765F5]"
            >
              Other Countries
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          {/* ---------- MIDDLE: CONTENT COLUMNS ---------- */}
          <div className="p-6">
            <Link
              href={activeHref}
              className="mb-5 flex w-fit items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-[#1765F5]"
            >
              <Flag
                code={active.code}
                name={active.name}
                className="!h-9 !w-[52px]"
              />
              <div>
                <p className="text-lg font-extrabold leading-tight text-[#0C337B]">
                  Study in {active.name}
                </p>
                <p className="text-xs text-slate-500">
                  Your complete guide to studying in {active.name}
                </p>
              </div>
            </Link>

            {columns.length > 0 ? (
              <div
                className="grid gap-5"
                style={{
                  gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
                }}
              >
                {columns.map((col, i) => {
                  const Icon = GROUP_ICONS[col.id] ?? BookOpen;
                  return (
                    <div
                      key={col.id}
                      className={i > 0 ? "border-l border-slate-100 pl-5" : ""}
                    >
                      <p className="mb-3 flex items-center gap-2 text-[13px] font-extrabold text-[#0C337B]">
                        <span className="grid size-7 place-items-center rounded-lg bg-[#E8F0FE] text-[#1765F5]">
                          <Icon aria-hidden="true" className="size-4" />
                        </span>
                        {col.title}
                      </p>

                      <ul className="space-y-1.5">
                        {col.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="block rounded-md py-1 text-[13px] font-medium text-slate-600 transition-colors hover:text-[#1765F5] focus-visible:outline-2 focus-visible:outline-[#1765F5]"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="rounded-2xl bg-[#EDF5FF] p-4 text-sm font-medium text-[#0C337B]">
                Detailed {active.name} guides are coming soon. Meanwhile, explore
                the {active.name} page or talk to our counsellors.
              </p>
            )}
          </div>

          {/* ---------- RIGHT: PROMO CARD ---------- */}
          <div
            className="relative flex items-end overflow-hidden bg-[#0C337B] bg-cover bg-center p-6"
            style={
              active.image
                ? { backgroundImage: `url(${active.image})` }
                : undefined
            }
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C337B] via-[#0C337B]/60 to-[#1765F5]/10" />
            <div className="relative">
              <p className="mb-3 text-lg font-extrabold leading-snug text-white">
                Explore Top Universities in {active.name}
              </p>
              <Link
                href={activeHref}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-[#0C337B] shadow-md transition-colors hover:bg-[#E8F0FE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                View Guide <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

/* ==========================================
   NAVBAR (client)
========================================== */

export default function NavbarClient({ active = "Home", countries = [] }) {
  const [open, setOpen] = useState(false);
  const featuredCountries = countries.slice(0, 8);
  const mobileCountries = countries.slice(0, 9);

  return (
    <header className="fixed inset-x-0 top-2 z-50 px-3 min-[390px]:px-4 sm:top-4 sm:px-6">

      {/* FLOATING WHITE PILL NAVBAR (relative => mega menu navbar width tak khulta hai) */}
      <nav
        aria-label="Main"
        className="relative mx-auto flex h-[52px] w-full max-w-7xl items-center justify-between gap-2 rounded-full bg-white pl-3 pr-1.5 shadow-[0_10px_35px_rgba(0,25,55,0.18)] min-[360px]:h-[54px] min-[390px]:h-[56px] min-[390px]:pl-4 sm:h-16 sm:pl-7 sm:pr-2.5 xl:grid xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] xl:pr-7"
      >

        {/* LOGO */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex min-w-0 shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1765F5]"
        >
          <Image
            src="/images/logo/university-yatra-logo-f.png"
            alt="University Yatra – Making Global Education Easy"
            width={1600}
            height={384}
            priority
            className="h-[25px] w-auto max-w-[110px] object-contain min-[360px]:h-[29px] min-[390px]:h-[30px] sm:h-[42px] sm:max-w-none xl:h-[45px]"
          />
        </Link>

        {/* =====================================
            DESKTOP NAVIGATION LINKS
        ===================================== */}
        <ul className="hidden items-center gap-0.5 xl:flex">

          {NAV_ITEMS.map((item) => {
            const isActive = item.label === active;
            const isMega = item.label === "Study Abroad" && countries.length > 0;

            return (
              <li
                key={item.label}
                // mega menu wale item par "relative" nahi, taaki panel <nav> ke hisaab se position ho
                className={`group ${isMega ? "" : "relative"}`}
              >
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative flex items-center gap-1 rounded-full px-3 py-2 text-[14px] transition-colors hover:text-[#1765F5] focus-visible:outline-2 focus-visible:outline-[#1765F5] ${
                    isActive
                      ? "font-semibold text-brand-navy"
                      : "font-bold text-slate-700"
                  }`}
                >
                  {item.label}

                  {item.children && (
                    <ChevronDown
                      aria-hidden="true"
                      className="size-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
                    />
                  )}

                  {isActive && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-[#1765F5]" />
                  )}
                </Link>

                {/* DESKTOP DROPDOWN / MEGA MENU */}
                {isMega ? (
                  <StudyAbroadMegaMenu countries={featuredCountries} />
                ) : (
                  item.children && (
                    <div className="invisible absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 opacity-0 transition-all duration-200 ease-in-out group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">

                      {/* Invisible bridge to prevent hover break */}
                      <div className="h-3" />

                      <ul className="max-h-[min(70vh,480px)] overflow-y-auto rounded-2xl bg-white p-2 shadow-[0_18px_45px_rgba(0,25,55,0.2)] ring-1 ring-brand-navy/10">

                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link
                              href={child.href}
                              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-[#EDF5FF] hover:text-[#0C337B] focus-visible:bg-[#EDF5FF] focus-visible:outline-none"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}

                      </ul>

                    </div>
                  )
                )}
              </li>
            );
          })}

        </ul>

        {/* =====================================
            RIGHT ACTIONS
        ===================================== */}
        <div className="ml-auto flex shrink-0 items-center gap-2">

          {/* GET FREE COUNSELLING */}
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => window.dispatchEvent(new Event(OPEN_ENQUIRY_POPUP_EVENT))}
            className="hidden h-11 items-center rounded-full bg-[#1765F5] px-6 text-sm font-bold text-white shadow-[0_4px_16px_rgba(23,101,245,0.25)] transition-all duration-300 hover:bg-[#1047AC] hover:shadow-[0_6px_20px_rgba(23,101,245,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5] xl:inline-flex"
          >
            Get Free Counselling
          </button>

          <button
            type="button"
            aria-haspopup="dialog"
            aria-label="Book a free study abroad counselling call"
            onClick={() => window.dispatchEvent(new Event(OPEN_ENQUIRY_POPUP_EVENT))}
            className="inline-flex h-9 shrink-0 items-center justify-center rounded-full bg-[#1765F5] px-3 text-[10px] font-extrabold text-white shadow-[0_4px_12px_rgba(23,101,245,0.22)] transition-colors hover:bg-[#1047AC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5] min-[390px]:h-10 min-[390px]:text-[11px] sm:h-11 sm:px-4 sm:text-[13px] xl:hidden"
          >
            Book Free Call
          </button>

          {/* MOBILE / TABLET MENU BUTTON */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="absolute left-1/2 grid size-9 shrink-0 -translate-x-1/2 place-items-center rounded-full text-[#0C337B] transition-colors hover:bg-[#EDF5FF] focus-visible:outline-2 focus-visible:outline-[#1765F5] min-[360px]:size-[38px] min-[390px]:size-10 sm:size-11 xl:hidden"
          >
            {open ? (
              <X className="size-5 sm:size-6" />
            ) : (
              <Menu className="size-5 sm:size-6" />
            )}
          </button>

        </div>
      </nav>

      {/* =====================================
          MOBILE / TABLET NAVIGATION PANEL
      ===================================== */}
      {open && (
        <div
          id="mobile-menu"
          className="mx-auto mt-2 max-h-[calc(100dvh-80px)] w-full max-w-7xl overflow-y-auto overscroll-contain rounded-2xl border border-[#D7E6FF] bg-[#F2F7FF] p-2.5 shadow-[0_18px_45px_rgba(0,25,55,0.25)] sm:max-h-[calc(100dvh-100px)] sm:rounded-3xl sm:p-3 xl:hidden"
        >
          <div className="px-2 pb-2 pt-1">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#1765F5]">Explore University Yatra</p>
          </div>
          <ul className="flex flex-col gap-1.5">

            {NAV_ITEMS.map((item) => (
              <li
                key={item.label}
                className="rounded-xl border border-[#E2EBFA] bg-white shadow-[0_2px_8px_rgba(12,51,123,0.04)]"
              >

                {item.children ? (
                  <details className="group">

                    <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-3 font-semibold text-[#0C337B] transition-colors hover:bg-[#EDF5FF] group-open:bg-[#E8F0FE] group-open:text-[#1765F5] [&::-webkit-details-marker]:hidden">
                      {item.label}

                      <ChevronDown
                        aria-hidden="true"
                        className="size-4 transition-transform group-open:rotate-180"
                      />
                    </summary>

                    {item.label === "Study Abroad" ? (
                      <div className="mb-3 mt-1 rounded-[19px] bg-[#1765F5] p-3.5 text-white shadow-[0_8px_20px_rgba(23,101,245,0.18)]">
                        <p className="mb-2.5 text-[10px] font-extrabold tracking-[0.13em] text-[#D7E7FF]">EXPLORE THE WORLD</p>
                        {(() => {
                          const featured = mobileCountries.find((country) => country.name === "Canada") ?? mobileCountries[0];
                          return featured ? (
                            <Link href={`/study-abroad/${featured.slug}`} onClick={() => setOpen(false)} className="mb-2 flex min-h-12 items-center gap-2.5 rounded-xl bg-[#0C337B] px-3 text-[13px] font-extrabold text-white transition-colors hover:bg-[#082655] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                              <Flag code={featured.code} name={featured.name} className="h-[20px] w-[28px] shrink-0" />
                              <span>Study in {featured.name}</span>
                              <ArrowRight aria-hidden="true" className="ml-auto size-4 shrink-0" />
                            </Link>
                          ) : null;
                        })()}
                        <ul className="grid grid-cols-2 gap-1.5">
                          {mobileCountries.filter((country) => country.name !== "Canada").map((country) => (
                            <li key={country.slug} className="min-w-0">
                              <Link href={`/study-abroad/${country.slug}`} onClick={() => setOpen(false)} className="flex min-h-12 items-center gap-1.5 rounded-[10px] bg-[#0C337B] px-2 text-[11px] font-bold leading-tight text-white transition-colors hover:bg-[#082655] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                                <Flag code={country.code} name={country.name} className="h-[16px] w-[23px] shrink-0" />
                                <span>Study in {country.name}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link href="/study-abroad" onClick={() => setOpen(false)} className="mt-2.5 flex min-h-11 items-center justify-between rounded-[10px] bg-[#0C337B] px-3 text-xs font-extrabold text-white transition-colors hover:bg-[#082655] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                          Explore all countries <ArrowRight aria-hidden="true" className="size-4" />
                        </Link>
                      </div>
                    ) : item.label === "Study In India" ? (
                      <ul className="mb-3 mt-1 grid gap-2 rounded-2xl bg-[#EDF4FF] p-2.5">
                        {item.children.map((child, index) => {
                          const Icon = INDIA_ICONS[index];
                          return <li key={child.href}><Link href={child.href} onClick={() => setOpen(false)} className="flex min-h-[54px] items-center gap-3 rounded-xl bg-white px-3 text-[13px] font-bold text-[#0C337B] shadow-sm transition-colors hover:bg-[#DCEBFF] focus-visible:outline-2 focus-visible:outline-[#1765F5]"><span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-[#DBE9FF] text-[#1765F5]"><Icon aria-hidden="true" className="size-[18px]" /></span><span className="flex-1">{child.label}</span><ChevronRight aria-hidden="true" className="size-4 shrink-0 text-[#1765F5]" /></Link></li>;
                        })}
                      </ul>
                    ) : item.label === "Student Services" ? (
                      <ul className="mb-3 mt-1 grid gap-2 rounded-2xl bg-[#F0F5FF] p-2.5">
                        {item.children.map((child, index) => {
                          const Icon = SERVICE_ICONS[index];
                          const tones = ["bg-[#E1ECFF] text-[#1765F5]", "bg-[#E8E3FB] text-[#6951B8]", "bg-[#DFF3EF] text-[#187A72]", "bg-[#FFF0DF] text-[#A66D20]"];
                          return <li key={child.href}><Link href={child.href} onClick={() => setOpen(false)} className="flex min-h-[58px] items-center gap-3 rounded-xl bg-white px-3 py-2.5 text-[12.5px] font-bold leading-snug text-[#0C337B] shadow-sm transition-colors hover:bg-[#E7F0FF] focus-visible:outline-2 focus-visible:outline-[#1765F5]"><span className={`grid size-9 shrink-0 place-items-center rounded-[10px] ${tones[index]}`}><Icon aria-hidden="true" className="size-[18px]" /></span><span className="flex-1">{child.label}</span><ArrowRight aria-hidden="true" className="size-4 shrink-0 text-[#1765F5]" /></Link></li>;
                        })}
                      </ul>
                    ) : (
                      <ul className="mb-3 mt-1 grid gap-2 rounded-2xl bg-[#F0F5FF] p-2.5">
                        {item.children.map((child, index) => {
                          const Icon = FUNDING_ICONS[index] ?? Wallet;
                          return <li key={child.href}><Link href={child.href} onClick={() => setOpen(false)} className="flex min-h-[54px] items-center gap-3 rounded-xl bg-white px-3 text-[13px] font-bold text-[#0C337B] shadow-sm transition-colors hover:bg-[#E7F0FF] focus-visible:outline-2 focus-visible:outline-[#1765F5]"><span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-[#E5EDFF] text-[#1765F5]"><Icon aria-hidden="true" className="size-[18px]" /></span><span className="flex-1">{child.label}</span><ChevronRight aria-hidden="true" className="size-4 shrink-0 text-[#1765F5]" /></Link></li>;
                        })}
                      </ul>
                    )}

                  </details>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3 py-3 font-semibold text-[#0C337B] transition-colors hover:bg-[#EDF5FF] hover:text-[#1765F5]"
                  >
                    {item.label}
                  </Link>
                )}

              </li>
            ))}

          </ul>

          {/* MOBILE GET FREE COUNSELLING BUTTON */}
          <div className="mt-3 grid gap-2">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => {
                setOpen(false);
                window.dispatchEvent(new Event(OPEN_ENQUIRY_POPUP_EVENT));
              }}
              className="flex h-12 items-center justify-center rounded-full bg-[#1765f5] font-bold text-white transition hover:bg-[#173B78] active:scale-95 sm:hidden"
            >
              Get Free Counselling
            </button>
          </div>

        </div>
      )}

    </header>
  );
}
