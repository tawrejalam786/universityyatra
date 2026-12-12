
"use client";

import { useId, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FilePenLine,
  MailCheck,
  NotebookPen,
  BookOpen,
  Files,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

const services = [
  {
    title: "Statement of Purpose (SOP)",
    shortTitle: "Statement of Purpose",
    abbreviation: "SOP",
    icon: FilePenLine,
    description:
      "A clear, personal account of your academic journey, motivation and future ambitions.",
    points: [
      "Academic background & achievements",
      "Course & university selection reasoning",
      "Internships, projects & experience",
      "Career objectives & study-to-goal logic",
      "Logical, requirement-based structure",
    ],
  },
  {
    title: "Letter of Recommendation (LOR)",
    shortTitle: "Letter of Recommendation",
    abbreviation: "LOR",
    icon: MailCheck,
    description:
      "Guidance so your recommender's letter is relevant, credible and well-structured.",
    points: [
      "Choosing the right recommender",
      "Academic & professional LOR guidance",
      "What a strong letter should cover",
      "Structure & presentation",
      "University-specific requirements",
    ],
  },
  {
    title: "Personal Statements & Motivation Letters",
    shortTitle: "Personal Statements",
    abbreviation: "PS",
    icon: NotebookPen,
    description:
      "Communicate your interests and reasons for choosing a programme, clearly and authentically.",
    points: [
      "Personal statements",
      "Motivation letters & statements of intent",
      "University-specific questions",
      "Scholarship statements",
    ],
  },
  {
    title: "Research Proposals",
    shortTitle: "Research Proposals",
    abbreviation: "RP",
    icon: BookOpen,
    description:
      "For Master's by Research and PhD applicants — a focused, well-argued proposal that shows academic readiness.",
    points: [
      "Research question & objectives",
      "Literature context & rationale",
      "Methodology & approach",
      "Supervisor & programme fit",
      "Structure per university guidelines",
    ],
  },
  {
    title: "University Application Essays",
    shortTitle: "Application Essays",
    abbreviation: "ESSAY",
    icon: Files,
    description:
      "Admission essays, scholarship essays and programme-specific responses — presented through well-structured, genuine answers. We also review your CV, résumé and supporting documents for clarity and consistency.",
    points: [],
  },
];

/* ---------------------------------
   Academic Document Illustration
---------------------------------- */

function DocumentIllustration({ service }) {
  const gradientId = useId();
  const Icon = service.icon;

  return (
    <div className="relative flex h-[150px] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#EDF4FF] sm:h-[200px] lg:h-[180px] xl:h-[190px]">
      <div className="absolute inset-0 bg-[radial-gradient(#B8CEF2_1px,transparent_1px)] bg-[size:22px_22px] opacity-30" />

      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="relative h-full w-full"
      >
        <svg
          viewBox="0 0 340 260"
          fill="none"
          aria-hidden="true"
          className="mx-auto h-full w-full"
        >
          <defs>
            <linearGradient
              id={gradientId}
              x1="0"
              y1="0"
              x2="1"
              y2="1"
            >
              <stop stopColor="#1765F5" />
              <stop offset="1" stopColor="#1047AC" />
            </linearGradient>
          </defs>

          {/* Background circles */}
          <circle cx="170" cy="130" r="112" fill="#E1ECFF" />

          <circle
            cx="170"
            cy="130"
            r="93"
            stroke="#B9D1F8"
            strokeDasharray="5 7"
          />

          {/* Decorative documents */}
          <rect
            x="82"
            y="47"
            width="133"
            height="177"
            rx="10"
            fill="#B8D1FA"
            transform="rotate(-13 148 135)"
          />

          <rect
            x="130"
            y="43"
            width="133"
            height="177"
            rx="10"
            fill="#C7DBFC"
            transform="rotate(12 196 131)"
          />

          {/* Main document shadow */}
          <rect
            x="108"
            y="35"
            width="142"
            height="191"
            rx="10"
            fill="#B8CBE9"
            opacity="0.35"
          />

          {/* Main document */}
          <rect
            x="101"
            y="27"
            width="142"
            height="191"
            rx="10"
            fill="white"
            stroke="#D4E2F6"
          />

          <rect
            x="117"
            y="44"
            width="34"
            height="5"
            rx="2.5"
            fill="#1765F5"
          />

          <text
            x="117"
            y="80"
            fontSize="26"
            fontWeight="800"
            fill="#1047AC"
          >
            {service.abbreviation}
          </text>

          <rect
            x="117"
            y="91"
            width="83"
            height="4"
            rx="2"
            fill="#A8C0E4"
          />

          {Array.from({ length: 7 }).map((_, index) => (
            <rect
              key={index}
              x="117"
              y={109 + index * 10}
              width={
                index === 3
                  ? 70
                  : index === 6
                    ? 50
                    : 108
              }
              height="4"
              rx="2"
              fill="#DAE4F3"
            />
          ))}

          {/* Document signature */}
          <path
            d="M119 199 Q131 180 139 195 T163 191"
            stroke="#1765F5"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Check mark */}
          <circle
            cx="247"
            cy="193"
            r="29"
            fill={`url(#${gradientId})`}
            stroke="#EDF4FF"
            strokeWidth="5"
          />

          <path
            d="M235 193 L244 202 L260 184"
            stroke="white"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Decorative elements */}
          <path
            d="M54 66 V84 M45 75 H63"
            stroke="#8DB6F7"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <path
            d="M285 95 V109 M278 102 H292"
            stroke="#8DB6F7"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <circle cx="67" cy="187" r="5" fill="#91B9FA" />
          <circle cx="274" cy="49" r="4" fill="#A9C8F8" />
        </svg>
      </motion.div>

      <div className="absolute left-3 top-3 flex size-8 items-center justify-center rounded-lg border border-white bg-white/80 text-[#1765F5] backdrop-blur-sm lg:left-4 lg:top-4 lg:size-10">
        <Icon size={18} strokeWidth={1.8} />
      </div>
    </div>
  );
}

/* ---------------------------------
   Service Content
---------------------------------- */

function ServicePoints({ points }) {
  if (!points.length) return null;

  return (
    <div>
      <h4 className="mb-2 text-sm font-bold text-[#0C337B] lg:text-[15px]">
        What we cover
      </h4>

      <ul className="space-y-2">
        {points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-2.5"
          >
            <CheckCircle2
              size={17}
              strokeWidth={1.8}
              className="mt-0.5 shrink-0 text-[#1765F5]"
              aria-hidden="true"
            />

            <span className="text-[13px] leading-relaxed text-[#405875] lg:text-sm">
              {point}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------------
   Main Component
---------------------------------- */

export default function OurServices() {
  const [activeService, setActiveService] = useState(0);
  const [openAccordion, setOpenAccordion] = useState(0);

  const service = services[activeService];
  const totalServices = services.length;

  const handleServiceChange = (index) => {
    setActiveService(index);
    setOpenAccordion(index);
  };

  const handleAccordion = (index) => {
    setOpenAccordion((current) =>
      current === index ? -1 : index
    );

    setActiveService(index);
  };

  const nextService = () => {
    handleServiceChange(
      (activeService + 1) % totalServices
    );
  };

  const previousService = () => {
    handleServiceChange(
      (activeService - 1 + totalServices) % totalServices
    );
  };

  return (
    <section
      className="overflow-hidden bg-[#F5F8FD] px-4 py-10 sm:px-6 sm:py-14 lg:py-7"
      aria-labelledby="sop-services-title"
    >
      <div className="mx-auto w-full max-w-[1240px]">

        {/* Section Header */}

        <div className="mb-7 grid gap-4 lg:mb-4 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-10">
          <div>
            <div className="mb-3 flex items-center gap-2.5 lg:mb-4">
              <span className="h-[2px] w-7 rounded-full bg-[#1765F5]" />

              <span className="text-[11px] font-bold uppercase tracking-[1.8px] text-[#1765F5]">
                Our Services
              </span>
            </div>

            <h2
              id="sop-services-title"
              className="text-[29px] font-extrabold leading-[1.15] tracking-[-1px] text-[#0C337B] sm:text-[36px] lg:text-[36px] xl:text-[40px] lg:tracking-[-1.7px]"
            >
              Application Writing Support,{" "}
              <span className="text-[#1765F5]">
                Built Around Your Profile.
              </span>
            </h2>
          </div>

          <p className="text-sm leading-[1.75] text-[#526981] lg:text-[15px]">
            We work{" "}
            <strong className="font-bold text-[#1765F5]">
              with
            </strong>{" "}
            you — asking the right questions, planning
            your content, and refining every draft — so
            the final document is strong, honest and
            genuinely yours.
          </p>
        </div>

        {/* =================================
            DESKTOP APPLICATION STUDIO
        ================================== */}

        <div className="hidden min-w-0 overflow-hidden rounded-[24px] border border-[#DCE5F1] bg-white p-2 shadow-[0_8px_32px_rgba(12,51,123,0.035)] lg:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-2 xl:grid-cols-[280px_minmax(0,1fr)]">

          {/* Desktop Sidebar */}

          <aside className="flex min-w-0 flex-col rounded-[18px] bg-[#F3F6FC] p-3">
            <div className="mb-3 px-2 pt-1">
              <p className="text-[11px] font-bold uppercase tracking-[1.3px] text-[#647995]">
                Explore Our Services
              </p>

              <p className="mt-1 text-xs text-[#8495AB]">Guidance for every document</p>
            </div>

            <div className="flex flex-1 flex-col gap-1.5">
              {services.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeService === index;

                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() =>
                      handleServiceChange(index)
                    }
                    aria-pressed={isActive}
                    aria-controls="desktop-service-panel"
                    className={`group relative flex min-h-[50px] w-full flex-1 items-center gap-2.5 overflow-hidden rounded-xl border px-3 py-1.5 text-left transition-all duration-300 ${
                      isActive
                        ? "border-[#1765F5] bg-gradient-to-br from-[#1765F5] to-[#1047AC] text-white"
                        : "border-[#E2E9F3] bg-white text-[#0C337B] hover:border-[#A9C9FF] hover:bg-[#EDF4FF]"
                    }`}
                  >
                    <div
                      className={`flex size-10 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isActive
                          ? "bg-white/15 text-white"
                          : "bg-[#EAF2FF] text-[#1765F5]"
                      }`}
                    >
                      <Icon
                        size={21}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="block text-[13px] font-bold leading-snug xl:text-sm">
                        {item.shortTitle}
                      </span>
                    </div>

                    <ChevronRight
                      size={17}
                      className={`shrink-0 transition-transform duration-300 ${
                        isActive
                          ? "translate-x-0.5 text-white"
                          : "text-[#1765F5] group-hover:translate-x-0.5"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Desktop Active Content Panel */}

          <div
            id="desktop-service-panel"
            className="flex min-w-0 flex-col px-4 py-3 xl:px-6 xl:py-4"
          >
            <div className="flex-1">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[1.5px] text-[#1765F5]">Application writing support</p>

                  <h3 className="max-w-[650px] text-[24px] font-extrabold leading-[1.2] tracking-tight text-[#0C337B] xl:text-[28px]">
                    {service.title}
                  </h3>

                  <p className="mt-2 max-w-[680px] text-[13px] leading-[1.5] text-[#526981] xl:text-sm">
                    {service.description}
                  </p>

                  <div
                    className={`mt-4 grid min-w-0 items-center gap-4 ${
                      service.points.length
                        ? "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
                        : "grid-cols-1"
                    }`}
                  >
                    {service.points.length > 0 && (
                      <ServicePoints points={service.points} />
                    )}

                    <DocumentIllustration service={service} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Desktop Navigation */}

            <div className="mt-2 flex items-center justify-between border-t border-[#E4EAF3] pt-2">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  {services.map((item, index) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() =>
                        handleServiceChange(index)
                      }
                      aria-label={`View ${item.title}`}
                      aria-pressed={activeService === index}
                      className="flex h-6 items-center justify-center"
                    >
                      <span
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          activeService === index
                            ? "w-5 bg-[#1765F5]"
                            : "w-1.5 bg-[#D4DFEF]"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={previousService}
                  aria-label="Previous service"
                  className="flex size-10 items-center justify-center rounded-lg border border-[#DCE5F1] text-[#1765F5] transition-colors hover:bg-[#EDF4FF]"
                >
                  <ArrowLeft size={18} />
                </button>

                <button
                  type="button"
                  onClick={nextService}
                  aria-label="Next service"
                  className="flex size-10 items-center justify-center rounded-lg bg-[#1765F5] text-white transition-colors hover:bg-[#1047AC]"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* =================================
            MOBILE APPLICATION STUDIO
        ================================== */}

        <div className="space-y-2.5 lg:hidden">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[1.3px] text-[#647995]">Explore Our Services</p>

          {services.map((item, index) => {
            const Icon = item.icon;
            const isOpen = openAccordion === index;

            return (
              <article
                key={item.title}
                className={`overflow-hidden rounded-xl border bg-white transition-colors duration-300 ${
                  isOpen
                    ? "border-[#A9C8FC]"
                    : "border-[#DCE5F1]"
                }`}
              >
                {/* Accordion Header */}

                <button
                  type="button"
                  onClick={() => handleAccordion(index)}
                  aria-expanded={isOpen}
                  aria-controls={`mobile-service-${index}`}
                  id={`mobile-trigger-${index}`}
                  className={`flex w-full items-center gap-3 px-3.5 py-3.5 text-left transition-colors duration-300 ${
                    isOpen
                      ? "bg-gradient-to-r from-[#1765F5] to-[#1047AC] text-white"
                      : "bg-white text-[#0C337B]"
                  }`}
                >
                  <div
                    className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${
                      isOpen
                        ? "bg-white/15 text-white"
                        : "bg-[#EAF2FF] text-[#1765F5]"
                    }`}
                  >
                    <Icon
                      size={20}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[13px] font-bold leading-snug sm:text-sm">
                      {item.title}
                    </h3>
                  </div>

                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? "rotate-180 text-white"
                        : "text-[#1765F5]"
                    }`}
                  />
                </button>

                {/* Expandable Content */}

                <div
                  id={`mobile-service-${index}`}
                  role="region"
                  aria-labelledby={`mobile-trigger-${index}`}
                >
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.28,
                          ease: "easeInOut",
                        }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-5 p-4">
                          <p className="text-[13px] leading-[1.7] text-[#526981]">
                            {item.description}
                          </p>

                          <ServicePoints
                            points={item.points}
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </article>
            );
          })}
        </div>

        {/* =================================
            LOR ETHICAL DISCLAIMER
        ================================== */}

        <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#D5E4FC] bg-[#EAF2FF] p-4 lg:mt-4 lg:gap-4 lg:rounded-2xl lg:p-4">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#1765F5] lg:size-11">
            <ShieldCheck
              size={22}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </div>

          <div>
            <h4 className="mb-1 text-sm font-bold text-[#0C337B] lg:text-[15px]">
              One honest note on LORs.
            </h4>

            <p className="text-xs leading-[1.75] text-[#405875] lg:text-[13px]">
              A recommendation letter should come from
              your professor or manager — that is what
              makes it credible to a university. We guide
              you and your recommender on what to cover
              and how to structure it; we never pretend to
              be your recommender.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
