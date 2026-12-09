import { GraduationCap, Mail, UserRoundPen } from "lucide-react";

const types = [
  {
    abbreviation: "SOP",
    title: "Statement of Purpose",
    meta: "MOST COMMON · ABROAD",
    description: <>Focused on your <strong>academic &amp; professional journey</strong> and why this specific course and university fit your goals. Structured and detailed.</>,
    icon: GraduationCap,
    header: "bg-[#1749af]",
    body: "bg-[#dce8ff]",
    ink: "text-[#1749af]",
    stripe: "bg-[#8aa9ea]",
  },
  {
    abbreviation: "PS",
    title: "Personal Statement",
    meta: "UK / UG-HEAVY",
    description: <>More <strong>personal and reflective</strong> — your motivation, character and suitability for the subject. Common for UK and many undergraduate applications.</>,
    icon: UserRoundPen,
    header: "bg-[#584487]",
    body: "bg-[#e8e1f4]",
    ink: "text-[#584487]",
    stripe: "bg-[#aa98cf]",
  },
  {
    abbreviation: "ML",
    title: "Motivation Letter",
    meta: "EUROPE · SCHOLARSHIPS",
    description: <>A <strong>concise, purpose-driven</strong> letter on why you want the programme and what you&apos;ll bring. Common across Europe and for scholarships.</>,
    icon: Mail,
    header: "bg-[#176e73]",
    body: "bg-[#e2efeb]",
    ink: "text-[#176e73]",
    stripe: "bg-[#80b8b6]",
  },
];

export default function DocumentTypes() {
  return (
    <section className="bg-[#f7faff] px-4 py-14 text-[#102d55] sm:px-6 lg:py-18" aria-labelledby="document-types-title">
      <div className="mx-auto w-full max-w-[1240px] min-w-0">
        <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[1.8px] text-[#1765f5]">Clear The Confusion</p>
        <h2 id="document-types-title" className="max-w-[850px] text-[clamp(27px,3vw,38px)] leading-[1.15] font-extrabold tracking-tight">SOP vs Personal Statement vs Motivation Letter.</h2>
        <p className="mt-3 max-w-[800px] text-[13px] leading-[1.5] text-[#536783] sm:text-sm">Students mix these up constantly. They overlap — but they are not the same. We help you prepare the right one for each application.</p>
        <div className="mt-6 grid min-w-0 gap-3 lg:mt-8 lg:grid-cols-3 lg:gap-4">
          {types.map(({ abbreviation, title, meta, description, icon: Icon, header, body, ink, stripe }) => (
            <article key={abbreviation} className="flex min-w-0 overflow-hidden rounded-xl shadow-[0_8px_22px_#102d5512] lg:flex-col lg:rounded-2xl">
              <div className={`flex w-[76px] shrink-0 flex-col items-center justify-center gap-2 p-2 text-white lg:h-[124px] lg:w-full lg:items-stretch lg:justify-between lg:p-5 ${header}`}>
                <div className="flex flex-col items-center gap-2 lg:flex-row-reverse lg:justify-between"><Icon size={25} aria-hidden="true" /><span className="text-[21px] leading-none font-extrabold lg:text-[52px]">{abbreviation}</span></div>
                <span className="hidden text-xs font-medium lg:block">{meta}</span>
              </div>
              <div className={`relative min-w-0 flex-1 px-4 py-5 lg:min-h-[235px] lg:px-5 lg:py-6 ${body}`}>
                <div className={`absolute inset-x-0 top-0 hidden border-t border-dashed opacity-60 lg:block ${stripe}`} />
                <h3 className="text-[17px] leading-[1.2] font-extrabold lg:text-xl">{title}</h3>
                <p className={`mt-2 text-[11px] font-bold lg:hidden ${ink}`}>{meta}</p>
                <p className="mt-3 text-[13px] leading-[1.45] text-[#355575] lg:text-[15px] lg:leading-[1.5]">{description}</p>
                <div className="mt-5 hidden gap-[3px] lg:flex" aria-hidden="true">{Array.from({ length: 24 }, (_, index) => <span key={index} className={`h-5 w-[2px] ${stripe}`} />)}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
