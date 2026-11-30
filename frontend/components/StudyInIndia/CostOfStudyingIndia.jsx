"use client";

import {
  Award,
  BookOpen,
  CircleDollarSign,
  GraduationCap,
} from "lucide-react";

/* =========================================
   ORIGINAL STUDY IN INDIA CONTENT
========================================= */

const tuitionFees = [
  {
    title: "Diploma / Certificate Programs",
    price: "INR 50,000 – 2,00,000",
    icon: Award,
  },
  {
    title: "Bachelor’s",
    price: "INR 1,00,000 – 4,00,000",
    icon: GraduationCap,
  },
  {
    title: "Master’s",
    price: "INR 1,50,000 – 6,00,000",
    icon: BookOpen,
  },
];

/* =========================================
   CARD THEMES
========================================= */

const cardThemes = {
  purple: {
    cardClass: "bg-[#7254D8] text-white",
    iconClass: "bg-[#5D43C1] text-white",
    dotClass: "bg-[#5D43C1]",
    zClass: "z-[1]",
  },
  pink: {
    cardClass: "bg-[#E72D82] text-white",
    iconClass: "bg-[#C91E6C] text-white",
    dotClass: "bg-[#C91E6C]",
    zClass: "z-[2]",
  },
  yellow: {
    cardClass: "bg-[#FFC52E] text-[#263238]",
    iconClass: "bg-[#E3A900] text-[#263238]",
    dotClass: "bg-[#E3A900]",
    zClass: "z-[3]",
  },
};

/* =========================================
   MAIN SECTION
   desktop: title + paragraph left, stacked cards right
   mobile : title + paragraph, then the cards
========================================= */

export default function CostOfStudyingIndia() {
  return (
    <section
      aria-labelledby="cost-india-heading"
      className="relative isolate w-full overflow-hidden bg-[#1765F5] py-10 lg:py-12"
    >
      {/* TOP LEFT GLOW */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[110px] -top-[150px] -z-10 h-[280px] w-[280px] transform-gpu rounded-full bg-white/15 blur-[75px]"
      />

      {/* TOP RIGHT GLOW */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[180px] -top-[170px] -z-10 h-[450px] w-[450px] transform-gpu rounded-full bg-[#0C337B]/25 blur-[110px]"
      />

      {/* RIGHT OUTLINE */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[230px] top-[34%] -z-10 h-[420px] w-[420px] rounded-full border border-white/20 sm:-right-[200px] sm:h-[480px] sm:w-[480px]"
      />

      {/* LEFT OUTLINE */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[240px] top-[45%] -z-10 h-[400px] w-[400px] rounded-full border border-white/20 sm:-left-[210px] sm:h-[460px] sm:w-[460px]"
      />

      {/* LEFT DOT PATTERN */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-2 bottom-8 -z-10 hidden h-[120px] w-[145px] opacity-25 md:block"
        style={{
          backgroundImage:
            "radial-gradient(circle, #FFFFFF 1.5px, transparent 1.5px)",
          backgroundSize: "23px 23px",
        }}
      />

      {/* CENTER SOFT GLOW */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[45%] -z-10 h-[380px] w-[380px] -translate-x-1/2 transform-gpu rounded-full bg-white/10 blur-[120px]"
      />

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* ===== LEFT: PILL + HEADING + PARAGRAPH ===== */}
          <div className="text-center lg:text-left">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5">
              <CircleDollarSign
                size={15}
                className="text-white"
                strokeWidth={2}
              />

              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-white">
                Study Cost
              </span>
            </div>

            <h2
              id="cost-india-heading"
              className="text-[28px] font-bold leading-[1.1] tracking-[-0.035em] text-white sm:text-[34px] lg:text-[42px]"
            >
              Cost Of Studying{" "}
              <span className="text-[#FFD76A]">in India</span>
            </h2>

            <p className="mx-auto mt-3 max-w-[620px] text-[13px] leading-[1.7] text-white/90 sm:text-[14px] lg:mx-0">
              India offers an excellent balance between affordability and
              academic quality. Tuition fees vary depending on the institution
              type (public or private), program level, and specialization.
              Students also benefit from low living costs, affordable
              accommodation options, and access to campus facilities. Overall,
              India remains one of the most cost-effective destinations for
              quality higher education with strong academic and professional
              outcomes.
            </p>
          </div>

          {/* ===== RIGHT: STACKED COLORFUL CARDS ===== */}
          <div className="mx-auto w-full max-w-[640px] lg:mr-0 lg:max-w-none">
            <div className="relative flex flex-col">
              <CostStackCard
                title="Diploma / Certificate Programs"
                subtitle="Tuition Fees · Average per annum"
                color="purple"
                rotate="-rotate-[1.4deg]"
                icon={Award}
                items={[tuitionFees[0]]}
              />

              <CostStackCard
                title="Bachelor’s"
                subtitle="Tuition Fees · Average per annum"
                color="pink"
                rotate="rotate-1"
                icon={GraduationCap}
                items={[tuitionFees[1]]}
              />

              <CostStackCard
                title="Master’s"
                subtitle="Tuition Fees · Average per annum"
                color="yellow"
                rotate="-rotate-1"
                icon={BookOpen}
                items={[tuitionFees[2]]}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================
   STACK CARD
   outer div = fixed hover area (never moves)
   inner div = the tilted card that animates
========================================= */

function CostStackCard({
  title,
  subtitle,
  color,
  rotate,
  icon: Icon,
  items,
}) {
  const theme = cardThemes[color];

  // pink and yellow overlap the card above them
  const spacingClass =
    color === "pink" || color === "yellow" ? "-mt-3.5 sm:-mt-4" : "";

  return (
    <div
      className={`group relative hover:z-30 ${theme.zClass} ${spacingClass}`}
    >
      <div
        className={`relative w-full transform-gpu rounded-[20px] px-4 py-3.5 shadow-[0_14px_30px_rgba(0,0,0,0.25)] transition-[transform,box-shadow] duration-500 ease-out will-change-transform group-hover:-translate-y-1.5 group-hover:rotate-0 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] motion-reduce:transition-none sm:rounded-[22px] sm:px-6 sm:py-4 ${theme.cardClass} ${rotate}`}
        style={{
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
        }}
      >
        {/* FLOATING ICON */}
        <div
          className={`absolute -right-2 top-3 flex h-9 w-9 items-center justify-center rounded-full shadow-lg sm:-right-3 sm:top-4 sm:h-11 sm:w-11 ${theme.iconClass}`}
        >
          <Icon size={18} strokeWidth={2} />
        </div>

        {/* CARD HEADER */}
        <div className="relative z-10 pr-9 sm:pr-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] opacity-80 sm:text-[11px]">
            {subtitle}
          </p>

          <h3 className="mt-0.5 text-[18px] font-extrabold leading-tight sm:text-[20px] lg:text-[22px]">
            {title}
          </h3>
        </div>

        {/* CARD ITEMS */}
        <div className="relative z-10 mt-2.5 grid gap-2 sm:mt-3">
          {items.map((item) => (
            <CostItem
              key={item.title}
              title={item.title}
              price={item.price}
              icon={item.icon}
              darkText={color === "yellow"}
            />
          ))}
        </div>

        {/* DECORATIVE DOT */}
        <span
          className={`absolute -left-1.5 bottom-3 h-2 w-2 rounded-full sm:-left-2 ${theme.dotClass}`}
        />
      </div>
    </div>
  );
}

/* =========================================
   COST ITEM
   (no backdrop-blur, it caused the lines;
    the title repeats the card heading, so it is hidden on mobile)
========================================= */

function CostItem({ title, price, icon: Icon, darkText = false }) {
  const textColor = darkText ? "text-[#263238]" : "text-white";

  return (
    <div className="flex min-w-0 items-center gap-2.5 rounded-[12px] bg-black/[0.12] px-2.5 py-2 sm:gap-3 sm:px-3 sm:py-2.5">
      {/* ICON */}
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-white/20 sm:h-9 sm:w-9">
        <Icon
          size={16}
          className={darkText ? "text-[#263238]" : "text-white"}
          strokeWidth={2}
        />
      </div>

      {/* TEXT */}
      <div className="min-w-0">
        <p
          className={`hidden text-[11px] font-semibold leading-tight sm:block sm:text-[12px] ${textColor}`}
        >
          {title}
        </p>

        <p
          className={`text-[13px] font-extrabold leading-tight sm:mt-0.5 sm:text-[13px] ${textColor}`}
        >
          {price}
        </p>
      </div>
    </div>
  );
}