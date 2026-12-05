
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CalendarDays,
  UserRound,
  Mail,
  Phone,
  Mic,
  Video,
  MonitorUp,
  MessageCircle,
  PhoneOff,
  ClipboardCheck,
  ChartNoAxesCombined,
  Target,
  CheckCircle2,
} from "lucide-react";

/* =========================================
   SECTION CONTENT
========================================= */

const TRIAL_STEPS = {
  booking: {
    title: "Book your seat",
    description:
      "Fill the short form. It takes about a minute.",
  },

  learning: {
    title: "Join live classes for 5 days",
    description:
      "Sit in a live, interactive masterclass and see how the trainers teach. The trial also includes 1 AI-scored mock test.",
  },

  diagnostic: {
    title: "Get your diagnostic and plan",
    description:
      "Find your current level, see your gaps, and get a clear idea of where to focus before you choose a plan.",
  },
};

/* =========================================
   BOOKING FORM VISUAL
========================================= */

function BookingVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative flex w-full items-center justify-center"
    >
      {/* DECORATIVE BACKGROUND */}

      <div className="absolute h-[85px] w-[85px] rounded-full bg-[#B9D2F9] opacity-60 sm:h-[145px] sm:w-[145px]" />

      {/* FORM MOCKUP */}

      <div className="relative z-10 w-[105px] -rotate-[6deg] rounded-[10px] border border-[#CFDDF5] bg-white p-2 shadow-[0_12px_30px_rgba(16,71,172,0.13)] sm:w-[166px] sm:rounded-[14px] sm:p-3">
        <div className="mb-2 flex items-center gap-1.5 sm:mb-3">
          <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#1765F5] text-white sm:h-7 sm:w-7">
            <CalendarDays
              size={13}
              strokeWidth={2}
            />
          </div>

          <div className="min-w-0">
            <div className="text-[8px] font-bold text-[#102D55] sm:text-[11px]">
              Book your trial
            </div>

            <div className="text-[6px] text-slate-400 sm:text-[8px]">
              Free for 5 days
            </div>
          </div>
        </div>

        {/* FORM FIELDS */}

        <div className="space-y-1.5 sm:space-y-2">
          {[
            {
              icon: UserRound,
              label: "Full name",
            },
            {
              icon: Mail,
              label: "Email address",
            },
            {
              icon: Phone,
              label: "Phone number",
            },
          ].map(({ icon: Icon, label }) => (
            <div key={label}>
              <div className="mb-[3px] text-[6px] font-medium text-[#536783] sm:text-[8px]">
                {label}
              </div>

              <div className="flex h-[17px] items-center gap-1.5 rounded-[4px] border border-[#DCE6F6] bg-[#F6F9FE] px-1.5 sm:h-[23px] sm:rounded-md">
                <Icon
                  size={10}
                  className="shrink-0 text-[#8BA6D2]"
                />

                <div className="h-[3px] w-[45%] rounded-full bg-[#D2DEEF]" />
              </div>
            </div>
          ))}
        </div>

        {/* DECORATIVE FORM BUTTON */}

        <div className="mt-2 flex h-[19px] items-center justify-center rounded-[5px] bg-[#1765F5] text-[7px] font-semibold text-white sm:mt-3 sm:h-[26px] sm:text-[10px]">
          Book Free Trial
        </div>
      </div>

      {/* FLOATING CONFIRMATION ICON */}

      <div className="absolute bottom-1 right-0 z-20 flex h-8 w-8 rotate-[8deg] items-center justify-center rounded-full border-[3px] border-white bg-[#1765F5] text-white shadow-lg sm:bottom-2 sm:right-[12%] sm:h-11 sm:w-11">
        <Check
          size={19}
          strokeWidth={3}
        />
      </div>
    </div>
  );
}

/* =========================================
   LIVE CLASS VISUAL
========================================= */

function LiveClassVisual({ imageSrc }) {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[390px] lg:max-w-[320px]"
    >
      {/* BACKGROUND DECORATION */}

      <div className="absolute -left-3 top-4 h-20 w-20 rounded-full bg-[#ADD5BE]/60" />

      <div className="absolute -right-2 bottom-2 h-16 w-16 rounded-full bg-[#B5DAC5]/70" />

      {/* CLASSROOM WINDOW */}

      <div className="relative z-10 overflow-hidden rounded-[12px] border-[4px] border-white bg-[#173C45] shadow-[0_15px_35px_rgba(20,70,48,0.16)] sm:rounded-[16px] sm:border-[5px]">
        {/* TOP WINDOW BAR */}

        <div className="flex items-center justify-between bg-[#173C45] px-2.5 py-2 sm:px-3 lg:py-1.5">
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 rounded-full bg-[#FC8B88]" />

            <div className="h-1.5 w-1.5 rounded-full bg-[#F4CC75]" />

            <div className="h-1.5 w-1.5 rounded-full bg-[#80D3AA]" />
          </div>

          <div className="text-[8px] font-medium text-white/80 sm:text-[10px]">
            Academic Yatra
          </div>

          <div className="flex items-center gap-1 rounded-full bg-[#FFFFFF]/10 px-2 py-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF6262]" />

            <span className="text-[7px] font-bold text-white sm:text-[9px]">
              LIVE
            </span>
          </div>
        </div>

        {/* MAIN CLASS IMAGE */}

        <div className="relative aspect-[16/8] overflow-hidden bg-[#D3E2D9] sm:aspect-[16/9] lg:aspect-[16/7]">
          <img
            src={imageSrc}
            alt=""
            width={640}
            height={360}
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />

          <div className="absolute bottom-2 left-2 rounded-md bg-black/45 px-2 py-1 text-[8px] font-medium text-white backdrop-blur-sm sm:text-[10px]">
            Live Masterclass
          </div>
        </div>

        {/* VIDEO CALL CONTROLS */}

        <div className="flex items-center justify-center gap-2 bg-[#173C45] px-3 py-2 sm:gap-3 sm:py-2.5 lg:py-1.5">
          {[Mic, Video, MonitorUp, MessageCircle].map(
            (Icon, index) => (
              <div
                key={index}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white sm:h-8 sm:w-8"
              >
                <Icon
                  size={13}
                  strokeWidth={1.7}
                />
              </div>
            )
          )}

          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E65C5C] text-white sm:h-8 sm:w-8">
            <PhoneOff
              size={13}
              strokeWidth={1.7}
            />
          </div>
        </div>
      </div>

      {/* MOCK TEST LABEL */}

      <div className="relative z-20 mx-auto -mt-2 flex w-max max-w-full items-center gap-1.5 rounded-full border border-[#CFE2D7] bg-white px-3 py-1.5 text-[#275D43] shadow-sm sm:px-4 lg:mt-1">
        <ClipboardCheck
          size={13}
          className="shrink-0"
        />

        <span className="text-[9px] font-semibold sm:text-[11px]">
          1 AI-scored mock test
        </span>
      </div>
    </div>
  );
}

/* =========================================
   DIAGNOSTIC REPORT VISUAL
========================================= */

function DiagnosticVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative flex w-full items-center justify-center"
    >
      {/* BACKGROUND CIRCLE */}

      <div className="absolute h-[90px] w-[90px] rounded-full bg-[#CFC0EF]/70 sm:h-[150px] sm:w-[150px]" />

      {/* REPORT WINDOW */}

      <div className="relative z-10 w-[116px] rotate-[5deg] rounded-[10px] border border-[#DDD3F3] bg-white p-2 shadow-[0_12px_30px_rgba(86,62,150,0.13)] sm:w-[185px] sm:rounded-[14px] sm:p-3">
        <div className="mb-2 flex items-center gap-1.5 sm:mb-3">
          <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#7959C4] text-white sm:h-7 sm:w-7">
            <ChartNoAxesCombined size={13} />
          </div>

          <div>
            <div className="text-[8px] font-bold text-[#392F64] sm:text-[11px]">
              Your diagnostic
            </div>

            <div className="text-[6px] text-slate-400 sm:text-[8px]">
              Learning overview
            </div>
          </div>
        </div>

        {/* ABSTRACT ANALYTICS VISUAL */}

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex-1 space-y-2">
            {[65, 85, 48].map((width, index) => (
              <div key={index}>
                <div className="mb-1 h-[3px] w-[60%] rounded-full bg-[#C8BEDD] sm:h-[4px]" />

                <div className="h-[5px] overflow-hidden rounded-full bg-[#EEE9F8] sm:h-[6px]">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${width}%`,
                      backgroundColor: [
                        "#9277D1",
                        "#B19BE2",
                        "#7959C4",
                      ][index],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* CSS DONUT VISUAL */}

          <div className="relative flex h-[35px] w-[35px] shrink-0 items-center justify-center rounded-full bg-[conic-gradient(#7959C4_0deg_245deg,#EEE9F8_245deg_360deg)] sm:h-[54px] sm:w-[54px]">
            <div className="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-white sm:h-[40px] sm:w-[40px]">
              <Target
                size={14}
                className="text-[#7959C4]"
              />
            </div>
          </div>
        </div>

        {/* STUDY PLAN */}

        <div className="mt-3 rounded-md bg-[#F3EFFB] p-1.5 sm:p-2">
          <div className="mb-2 flex items-center gap-1">
            <Target
              size={10}
              className="text-[#7959C4]"
            />

            <span className="text-[7px] font-semibold text-[#59458A] sm:text-[9px]">
              Your study plan
            </span>
          </div>

          <div className="space-y-1.5">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="flex items-center gap-1"
              >
                <CheckCircle2
                  size={9}
                  className="shrink-0 text-[#9277D1]"
                />

                <div className="h-[3px] flex-1 rounded-full bg-[#D8CCEE]" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FLOATING TARGET */}

      <div className="absolute bottom-0 right-0 z-20 flex h-8 w-8 -rotate-6 items-center justify-center rounded-xl border-[3px] border-white bg-[#7959C4] text-white shadow-lg sm:right-[8%] sm:h-11 sm:w-11">
        <Target
          size={19}
          strokeWidth={2}
        />
      </div>
    </div>
  );
}

/* =========================================
   MAIN FREE TRIAL SECTION
========================================= */

export default function FreeTrialSection({
  onBookTrial,
  trialHref = "#trial-form",
  liveClassImage =
    "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?auto=format&fit=crop&w=900&q=85",
}) {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: reduceMotion
      ? false
      : {
          opacity: 0,
          y: 16,
        },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.15,
    },

    transition: {
      duration: reduceMotion ? 0 : 0.5,
      delay: reduceMotion ? 0 : delay,
    },
  });

  const buttonClass =
    "group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#1765F5] px-6 py-3.5 text-center text-[13px] font-semibold text-white shadow-[0_8px_24px_rgba(23,101,245,0.18)] transition-colors duration-300 hover:bg-[#1047AC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1765F5] sm:w-auto sm:px-8 sm:text-[14px]";

  return (
    <section
      id="free-five-day-trial"
      aria-labelledby="free-trial-heading"
      className="relative isolate w-full overflow-hidden bg-[#F7FAFF] py-7 sm:py-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">

        {/* ================================
            SECTION HEADING
        ================================= */}

        <motion.div
          {...reveal()}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#1765F5] sm:text-[12px]">
            Free 5-Day Trial
          </span>

          <h2
            id="free-trial-heading"
            className="mt-2 text-[25px] font-extrabold leading-[1.15] tracking-[-0.035em] text-[#102D55] sm:text-[32px] lg:text-[38px]"
          >
            Try before you commit.{" "}

            <span className="text-[#1765F5]">
              Free for 5 days.
            </span>
          </h2>
        </motion.div>

        {/* ================================
            ASYMMETRIC INFOGRAPHIC GRID
        ================================= */}

        <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,3fr)] lg:items-stretch">

          {/* ==============================
              BOOK YOUR SEAT
          =============================== */}

          <motion.article
            {...reveal(0.05)}
            className="group relative isolate flex min-w-0 items-center gap-2 overflow-hidden rounded-[18px] bg-[#DCE8FC] p-4 sm:gap-4 sm:p-5 lg:flex-col lg:items-stretch lg:rounded-[22px] lg:p-6"
          >
            {/* CONTENT — LEFT ON MOBILE */}

            <div className="relative z-10 min-w-0 flex-1 lg:order-2 lg:flex-none">
              <h3 className="text-[16px] font-bold leading-[1.25] tracking-[-0.025em] text-[#102D55] sm:text-[19px] lg:text-[21px]">
                {TRIAL_STEPS.booking.title}
              </h3>

              <p className="mt-2 text-[12.5px] leading-[1.6] text-[#445C7D] sm:text-[14px] lg:leading-[1.7]">
                {TRIAL_STEPS.booking.description}
              </p>
            </div>

            {/* VISUAL — RIGHT ON MOBILE */}

            <div className="relative z-10 flex w-[39%] min-w-0 shrink-0 items-center justify-center sm:w-[42%] lg:order-1 lg:h-[280px] lg:w-full">
              <motion.div
                whileHover={
                  reduceMotion
                    ? undefined
                    : {
                        y: -5,
                      }
                }
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                <BookingVisual />
              </motion.div>
            </div>
          </motion.article>

          {/* ==============================
              LIVE CLASSES — FEATURED CARD
          =============================== */}

          <motion.article
            {...reveal(0.12)}
            className="group relative isolate flex min-w-0 flex-col overflow-hidden rounded-[18px] bg-[#D9EDDF] p-4 sm:p-5 lg:rounded-[22px] lg:p-6"
          >
            {/* FEATURED VISUAL */}

            <div className="relative flex w-full shrink-0 items-center justify-center py-1 sm:py-2 lg:min-h-[280px] lg:py-3">
              <motion.div
                whileHover={
                  reduceMotion
                    ? undefined
                    : {
                        y: -4,
                      }
                }
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                <LiveClassVisual
                  imageSrc={liveClassImage}
                />
              </motion.div>
            </div>

            {/* FEATURED CONTENT */}

            <div className="relative z-10 mt-4 lg:mt-4">
              <h3 className="text-[19px] font-bold leading-[1.25] tracking-[-0.025em] text-[#173E31] sm:text-[21px] lg:text-[21px]">
                {TRIAL_STEPS.learning.title}
              </h3>

              <p className="mt-2 text-[13px] leading-[1.65] text-[#456355] sm:text-[14px] lg:leading-[1.7]">
                {TRIAL_STEPS.learning.description}
              </p>
            </div>
          </motion.article>

          {/* ==============================
              DIAGNOSTIC AND STUDY PLAN
          =============================== */}

          <motion.article
            {...reveal(0.19)}
            className="group relative isolate flex min-w-0 items-center gap-2 overflow-hidden rounded-[18px] bg-[#E6DFF7] p-4 sm:gap-4 sm:p-5 lg:flex-col lg:items-stretch lg:rounded-[22px] lg:p-6"
          >
            {/* CONTENT — LEFT ON MOBILE */}

            <div className="relative z-10 min-w-0 flex-1 lg:order-2 lg:flex-none">
              <h3 className="text-[16px] font-bold leading-[1.25] tracking-[-0.025em] text-[#392F64] sm:text-[19px] lg:text-[21px]">
                {TRIAL_STEPS.diagnostic.title}
              </h3>

              <p className="mt-2 text-[12.5px] leading-[1.6] text-[#584F75] sm:text-[14px] lg:leading-[1.7]">
                {TRIAL_STEPS.diagnostic.description}
              </p>
            </div>

            {/* VISUAL — RIGHT ON MOBILE */}

            <div className="relative z-10 flex w-[39%] min-w-0 shrink-0 items-center justify-center sm:w-[42%] lg:order-1 lg:h-[280px] lg:w-full">
              <motion.div
                whileHover={
                  reduceMotion
                    ? undefined
                    : {
                        y: -5,
                      }
                }
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                <DiagnosticVisual />
              </motion.div>
            </div>
          </motion.article>

        </div>

        {/* ================================
            BOOK FREE TRIAL CTA
        ================================= */}

        <motion.div
          {...reveal(0.22)}
          className="mt-6 flex justify-center lg:mt-8"
        >
          {onBookTrial ? (
            <button
              type="button"
              onClick={onBookTrial}
              className={buttonClass}
            >
              <span>Book Free 5-Day Trial</span>

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          ) : (
            <a
              href={trialHref}
              className={buttonClass}
            >
              <span>Book Free 5-Day Trial</span>

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          )}
        </motion.div>

      </div>
    </section>
  );
}
