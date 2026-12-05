"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const STEPS = [
  {
    id: "program",
    title: "Open your program page",
    description:
      'Look for "English language requirements" and note which tests and which scores the university lists.',
    image: "/images/test-prep/program-page.webp",
    alt: "University program page and document search",
    rotation: -5,
    offset: 28,
    background: "#FFFFFF",
    visualBackground: "#E7EFFF",
    accent: "#1765F5",
  },
  {
    id: "visa",
    title: "Check the visa rule for your country",
    description:
      "Some visa categories accept fewer tests than the university does.",
    image: "/images/test-prep/visa-check.webp",
    alt: "Passport and visa verification",
    rotation: 7,
    offset: -18,
    background: "#FFFFFF",
    visualBackground: "#E1F0EB",
    accent: "#176B70",
  },
  {
    id: "counsellor",
    title: "Confirm with your counsellor",
    description:
      "We check the requirement for every university on your list, so you book the right test once.",
    image: "/images/test-prep/counsellor.webp",
    alt: "Student counselling and online consultation",
    rotation: -3,
    offset: 30,
    background: "#FFFFFF",
    visualBackground: "#E9E7F8",
    accent: "#3E4F91",
  },
];

export default function CheckBeforeBooking() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="check-before-booking"
      aria-labelledby="booking-heading"
      className="relative isolate w-full overflow-hidden bg-[#F3F6FC] py-8 sm:py-12 lg:py-12"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADING */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="relative z-10 mx-auto text-center"
        >
          <div className="mb-2 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#1765F5]/25" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1765F5] sm:text-[11px]">
              Before your test
            </span>

            <span className="h-px w-8 bg-[#1765F5]/25" />
          </div>

          <h2
            id="booking-heading"
            className="text-[26px] font-extrabold leading-tight tracking-[-0.035em] text-[#102D55] sm:text-[32px] lg:text-[40px]"
          >
            Check before you book
          </h2>
        </motion.div>

        {/* FLOATING EDITORIAL CARDS */}

        <div className="journey-grid relative mx-auto mt-9 lg:mt-16 lg:pb-10">
          {STEPS.map((step, index) => (
            <div
              key={step.id}
              className={`journey-item journey-item--${index}`}
              style={{
                "--card-rotation": `${step.rotation}deg`,
                "--card-offset": `${step.offset}px`,
              }}
            >
              <motion.div
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
                className="h-full"
              >
                <article
                  className="floating-card relative flex h-full flex-col overflow-hidden rounded-[20px] border border-white bg-white p-4 sm:p-5 lg:p-6"
                  style={{
                    backgroundColor: step.background,
                  }}
                >

                  {/* COMPACT 3D CLAY IMAGE */}

                  <div
                    className="relative flex h-[125px] items-center justify-center overflow-hidden rounded-[13px] sm:h-[150px] lg:h-[180px]"
                    style={{
                      backgroundColor: step.visualBackground,
                    }}
                  >
                    <Image
                      src={step.image}
                      alt={step.alt}
                      fill
                      sizes="(max-width: 767px) 280px, 340px"
                      className="object-contain p-3 sm:p-4 lg:p-5"
                    />
                  </div>

                  {/* EDITORIAL CONTENT */}

                  <div className="mt-auto pt-5 lg:pt-8">
                    <span
                      aria-hidden="true"
                      className="mb-3 block h-[3px] w-8 rounded-full"
                      style={{
                        backgroundColor: step.accent,
                      }}
                    />

                    <h3 className="text-[17px] font-bold leading-[1.3] tracking-[-0.025em] text-[#102D55] sm:text-[19px] lg:text-[21px]">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-[12.5px] leading-[1.65] text-[#536783] sm:text-[13.5px] lg:text-[14px]">
                      {step.description}
                    </p>
                  </div>
                </article>
              </motion.div>

              {index < STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className={`mobile-connection mobile-connection--${index}`}
                />
              )}
            </div>
          ))}

          {/* Decorative connections sit above all three cards. */}
          <div aria-hidden="true" className="desktop-connections">
            <div className="connection connection--arch" />
            <div className="connection connection--loop" />
          </div>
        </div>

        {/* WHATSAPP CTA */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="relative z-10 mt-8 flex justify-center lg:mt-6"
        >
          <a
            href={`https://wa.me/919217368750?text=${encodeURIComponent(
              "Hi University Yatra! I am planning to study abroad and would like to confirm which test is required for my chosen university and program. Please guide me."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#1765F5] px-5 py-3.5 text-center text-[13px] font-semibold text-white shadow-[0_8px_24px_rgba(23,101,245,0.2)] transition-colors hover:bg-[#1047AC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1765F5] sm:w-auto sm:px-7 sm:text-[14px]"
          >
            <span>Chat on WhatsApp to confirm your test</span>

            <span
              aria-hidden="true"
              className="text-lg transition-transform group-hover:translate-x-1"
            >
              ↗
            </span>
          </a>
        </motion.div>
      </div>

      <style jsx>{`
        .journey-grid {
          display: flex;
          flex-direction: column;
          gap: 54px;
        }

        .journey-item {
          position: relative;
          width: 92%;
        }

        .journey-item--0 {
          align-self: flex-start;
        }

        .journey-item--1 {
          align-self: flex-end;
        }

        .journey-item--2 {
          align-self: flex-start;
        }

        .floating-card {
          min-height: 260px;
          box-shadow:
            0 12px 24px rgba(16, 45, 85, 0.08),
            0 3px 8px rgba(16, 45, 85, 0.04);
          transition:
            transform 0.35s ease,
            box-shadow 0.35s ease;
        }

        .journey-item--0 .floating-card {
          transform: rotate(-2deg);
        }

        .journey-item--1 .floating-card {
          transform: rotate(2deg);
        }

        .journey-item--2 .floating-card {
          transform: rotate(-2deg);
        }

        /* Embedded transparent PNG curves: no SVG or external files. */
        .desktop-connections {
          display: none;
        }

        .mobile-connection {
          position: absolute;
          z-index: 20;
          pointer-events: none;
          width: 94px;
          height: 84px;
          bottom: -69px;
          background-repeat: no-repeat;
          background-position: center;
          background-size: 100% 100%;
        }

        .mobile-connection--0 {
          right: 7%;
          background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARoAAAD8CAYAAACo2WuRAAAFTUlEQVR42u3cPVIbQRCGYclFFYEO4AtwNcechVhX4wI6gAMiHNmuAgSLdrpnu/d5QowU2K63vhn9HA4AAAAAAAAAAABAuGPEk/789fv12p9dzqejv3YQmpDACA4ITVpgBAf258fMyIx4PNB80XwWieen+3c/e3h8sWxAaNZH5qPALA2O2EBPd6OeaElg3v7uZwsH6OOmO5qoexX3NSA0Q9bMiMcBzUMTvTqsGhCa4avEqgGhARAaQGgAhAYoEJq1b7rzpj0QmneiPybgYwggNENXiTUDQpO+OqwZ6GnYhyr/rpM1n94GevJ9NMC2Q/NVbByZgMNhwGXw2kiIDFg0YetGYEBowoIjMODoNMTlfDoKChAaGoC00Fg1wJRF46s6QWgAeoTGqgGhAagVGhfCgEUD9AiNVQNCM4ULYRAagB6hsWpAaABqhebahbBVA0IDUCs0Vg0IDUCP0HjzHgiN2AB9j07uaUBoAG429QhzbcU4WoFFM4yXu0FoAHqExqoBoZlKbEBowlcNIDSOUED9oxMgNFYNsMhm70Y+iou7HBCalNgIDjg6OUoBtRbNkrBYN2DRhC6by/l0tG5AaFKWjtiA0AxbNY5JIDRTj1FWDQhN2lFKcEBohq4a6wZqKH3nsSQo7nVAaFKCIzYgNNYNCE2/4AgP5Gr3fTTfiYdLY7BorBuwaKwbwKK5OSjWDQiNYxUITc/YCA4IjeCA0PSLjeiA0Fg5IDSCA0KDoxUITb3oCA5Cg+CA0DhWgdAgPCA0tYIjPggNggNC43gFQoPwIDTUPmoJD0JDWnCEB6EhPTjig9AwNUDCg9AwZfmID0JDWngEB6EhNT6ig9CQGh7RQWiwdhAaekdHgBAaBAehwRELoYFh4REdoYFpxy0BEhoQHIQGwUFoYHV8hEdoIC08giM0kLp0REdoIPVoJTxCA5aO0EDP6AiO0IDgCA30C4/gCA0IjtCA4CA0IDhCA4IjNCA4giM0IDhCA4KD0IDgCA0UCY7YCA0IjtCA4AgNIDhCA9sOjtgIDVg3QgPWjdAA3w7O3mMjNGDdhPvhvweMcTmfjo5JQgNpwVmzehydgGHHqT2tH4sGrBuLBqwbiwawboQGEBqwanawatzRwCTXwtLxvsaigY2tm47LxqKBja6bTsvGooGNrptOy0ZoQGyEBsSmfmyEBsQmnMtg2KhOL39bNFBo2VRdN0IDCA1YNfVXjdBAUZViIzRQdNVYNIAjlNCA2AgN0IrQgFUjNMCy2AgNEG7Lq0ZowBFKaID6hAasGqEB6sdGaAChAeqvGqGBxrERGiDcVlaN0IBVIzRA/VUjNGDVCA1Qf9UIDVg1QgPUXzVCA1aN0AD1V43QgFUjNEB9QgMIDTD2+DTjnkZoAKEBhAYoKPv4JDSA0ADrbOGrPoUGEBogbtUIDWDRAAgN8OXxKetCWGgAoQGEBkBoAKEBEs26EBYawKIBhAZAaAChAZLNuBAWGsCiAYQGQGgAoQEmyP7GPaEBDodD7CtPQgNYNIDQAAgNIDTAJJmvPAkN8E/UK09CA1g0QO56iVg1R3/dIDDXjLrHERoQmPDgODqByIQ/3qKBHUfm+en+3c8eHl+GLxuhgR1G5qPALA3OLbG5808B+7EkMG9/97OFs5Q7GtjhkSn7eYUGrJmQxwkNWDOpzy80YM2EP15ogHBCAwgNIDQAQgOsf9Pd2scLDTQU/TWd331+oQGrJnTNCA1YNSnP60OVsMNVs+bT27fwNRHQnO+jAabHJuMo5o4GdmDtfc3ax1s0YN2EBUZoQHBeowMDAAAAAAAAAAD89wf7frZVxTfy1gAAAABJRU5ErkJggg==");
        }

        .mobile-connection--1 {
          left: 7%;
          background-image: url("data:image/png;base64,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");
        }

        /* DESKTOP — ORIGINAL REFERENCE COMPOSITION */

        @media (min-width: 1024px) {
          .journey-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            align-items: stretch;
            gap: 10px;
          }

          .journey-item {
            width: auto;
            align-self: stretch;
            transform: translateY(var(--card-offset));
          }

          .floating-card {
            min-height: 365px;
          }

          .journey-item--0 .floating-card,
          .journey-item--1 .floating-card,
          .journey-item--2 .floating-card {
            transform: rotate(var(--card-rotation));
          }

          .journey-item:hover {
            z-index: 5;
          }

          .journey-item:hover .floating-card {
            transform:
              rotate(var(--card-rotation))
              translateY(-6px);
            box-shadow:
              0 20px 40px rgba(16, 45, 85, 0.12);
          }

          .mobile-connection {
            display: none;
          }

          /* A shared overlay prevents rotated cards from hiding
             the connectors in their own stacking contexts. */
          .desktop-connections {
            display: block;
            position: absolute;
            inset: 0;
            z-index: 20;
            pointer-events: none;
          }

          .connection {
            position: absolute;
            width: clamp(112px, 14vw, 168px);
            background-repeat: no-repeat;
            background-position: center;
            background-size: 100% 100%;
          }

          .connection--arch {
            left: 33.333%;
            top: 9px;
            height: 100px;
            transform: translateX(-50%) rotate(-8deg);
            background-image: url("data:image/png;base64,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");
          }

          .connection--loop {
            left: 66.666%;
            top: 49%;
            height: 110px;
            transform: translateX(-50%) rotate(-8deg);
            background-image: url("data:image/png;base64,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");
          }
        }

        @media (min-width: 768px) and (max-width: 1023px) {
          .journey-grid {
            max-width: 580px;
          }

          .journey-item {
            width: 88%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .floating-card {
            transition: none;
          }

          .journey-item:hover .floating-card {
            transition: none;
          }

          @media (min-width: 1024px) {
            .journey-item:hover .floating-card {
              transform: rotate(var(--card-rotation));
            }
          }
        }
      `}</style>
    </section>
  );
}
