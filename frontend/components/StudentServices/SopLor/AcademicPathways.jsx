import Image from "next/image";
import { Check } from "lucide-react";
import indiaClay from "@/public/images/pathway-india-clay.png";
import globalClay from "@/public/images/pathway-global-clay.png";

const pathways = [
  {
    tag: "INDIA",
    title: "Indian University Applications",
    description: "Guidance for students applying to undergraduate, postgraduate and research programmes.",
    items: ["UG & PG admission statements", "MBA & management essays", "Academic LOR guidance", "Personal statements", "Research proposals & scholarship essays"],
    image: indiaClay,
    imageAlt: "3D clay illustration of an Indian university",
    color: "bg-[#e1ebfc]",
    accent: "text-[#1749af]",
    check: "bg-[#1749af]",
  },
  {
    tag: "GLOBAL",
    title: "Study Abroad Applications",
    description: "Guidance based on each international university's and programme's requirements.",
    items: ["University-specific SOPs", "Motivation letters", "Academic & professional LOR guidance", "Research proposals (Master's by Research & PhD)", "Scholarship & programme-specific statements"],
    image: globalClay,
    imageAlt: "3D clay illustration of a globe with a graduation cap",
    color: "bg-[#e8f0fb]",
    accent: "text-[#1765f5]",
    check: "bg-[#1765f5]",
  },
];

function PathwayCard({ pathway }) {
  return (
    <article className={`relative min-w-0 rounded-2xl p-5 shadow-[0_12px_30px_#173b7415] sm:p-7 ${pathway.color}`}>
      <div className="mb-3 flex items-center gap-3 lg:hidden"><div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white"><Image src={pathway.image} alt={pathway.imageAlt} fill unoptimized sizes="48px" className="object-contain" /></div><span className={`text-xs font-extrabold tracking-wide ${pathway.accent}`}>{pathway.tag}</span></div>
      <span className={`hidden text-xs font-extrabold tracking-wide lg:block ${pathway.accent}`}>{pathway.tag}</span>
      <h3 className="mt-1 text-[20px] leading-[1.2] font-extrabold text-[#102d55] sm:text-[24px]">{pathway.title}</h3>
      <p className="mt-3 text-[13px] leading-[1.45] text-[#536783] sm:text-sm">{pathway.description}</p>
      <ul className="mt-4 space-y-3 sm:space-y-3.5">{pathway.items.map(item => <li key={item} className="flex items-start gap-2.5 text-[13px] leading-[1.35] text-[#355575] sm:text-sm"><span className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full text-white ${pathway.check}`}><Check size={11} strokeWidth={3} aria-hidden="true" /></span>{item}</li>)}</ul>
    </article>
  );
}

export default function AcademicPathways() {
  return (
    <section className="bg-white px-4 py-14 text-[#102d55] sm:px-6 lg:py-18" aria-labelledby="academic-pathways-title">
      <div className="mx-auto w-full max-w-[1240px] min-w-0">
        <div className="text-center"><p className="mb-2 text-[11px] font-extrabold uppercase tracking-[1.8px] text-[#1765f5]">India &amp; Study Abroad</p><h2 id="academic-pathways-title" className="text-[clamp(27px,3vw,38px)] leading-[1.15] font-extrabold tracking-tight">Two Academic Pathways. One Personalised Approach.</h2></div>
        <div className="relative mx-auto mt-7 max-w-[220px] rounded-2xl bg-[#1749af] px-5 py-4 text-center text-sm font-bold text-white shadow-[0_12px_25px_#1749af25] lg:mt-8 lg:max-w-[235px]">Personalised<br />Guidance</div>
        <div className="relative hidden h-20 w-full lg:block" aria-hidden="true">
          <span className="absolute top-0 left-1/2 h-6 -translate-x-1/2 border-l-2 border-dashed border-[#1765f5]" />
          <span className="absolute top-6 left-1/4 w-1/2 border-t-2 border-dashed border-[#1765f5]" />
          <span className="absolute top-6 left-1/4 h-10 border-l-2 border-dashed border-[#1765f5]" />
          <span className="absolute top-6 left-3/4 h-10 border-l-2 border-dashed border-[#1765f5]" />
          <span className="absolute top-[64px] left-1/4 -translate-x-[5px] border-x-[6px] border-t-[9px] border-x-transparent border-t-[#1765f5]" />
          <span className="absolute top-[64px] left-3/4 -translate-x-[5px] border-x-[6px] border-t-[9px] border-x-transparent border-t-[#1765f5]" />
        </div>
        <div className="mx-auto h-6 w-px bg-[#1765f5] lg:hidden" aria-hidden="true" />
        <div className="hidden grid-cols-2 justify-items-center lg:grid"><div className="relative h-20 w-20 overflow-hidden rounded-full bg-[#e1ebfc]"><Image src={pathways[0].image} alt={pathways[0].imageAlt} fill unoptimized sizes="80px" className="object-contain" /></div><div className="relative h-20 w-20 overflow-hidden rounded-full bg-[#e8f0fb]"><Image src={pathways[1].image} alt={pathways[1].imageAlt} fill unoptimized sizes="80px" className="object-contain" /></div></div>
        <div className="grid min-w-0 gap-0 lg:mt-4 lg:grid-cols-2 lg:gap-5"><PathwayCard pathway={pathways[0]} /><div className="mx-auto h-7 w-px bg-[#1765f5] lg:hidden" aria-hidden="true" /><PathwayCard pathway={pathways[1]} /></div>
        <p className="mt-6 text-center text-xs leading-[1.5] text-[#536783] sm:text-sm">Requirements vary by institution, course and country. We help you prepare documents according to the applicable guidelines.</p>
      </div>
    </section>
  );
}
