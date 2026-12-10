import Image from "next/image";
import visaSopClay from "@/public/images/visa-sop-clay.png";
import visaBenefitsClay from "@/public/images/visa-benefits-clay-grid.png";

const benefits = [
  { title: "Genuine Student Intent", text: "A clear, believable reason for choosing this course and country.", color: "bg-[#dce8fb]", position: "top-0 left-0", place: "lg:col-start-1 lg:row-start-1" },
  { title: "Study-to-Career Logic", text: "How this programme fits your realistic career plan.", color: "bg-[#dff0e9]", position: "top-0 -left-10", place: "lg:col-start-1 lg:row-start-2" },
  { title: "Profile Consistency", text: "Your story aligns with your academics, finances and background.", color: "bg-[#e9e3f8]", position: "-top-10 left-0", place: "lg:col-start-3 lg:row-start-1" },
  { title: "A Clear Plan Ahead", text: "What you intend to do after the programme — stated honestly.", color: "bg-[#f6ecd8]", position: "-top-10 -left-10", place: "lg:col-start-3 lg:row-start-2" },
];

export default function VisaSupport() {
  return (
    <section className="bg-[#f3f7ff] px-4 py-14 text-[#102d55] sm:px-6 lg:py-18" aria-labelledby="visa-support-title">
      <div className="mx-auto w-full max-w-[1240px] min-w-0">
        <div className="text-center"><p className="mb-2 text-[11px] font-extrabold uppercase tracking-[1.8px] text-[#1765f5]">For Study Abroad Applicants</p><h2 id="visa-support-title" className="text-[clamp(27px,3vw,38px)] leading-[1.15] font-extrabold tracking-tight">A Strong SOP Also Supports Your Visa.</h2><p className="mx-auto mt-4 max-w-[850px] text-[13px] leading-[1.5] text-[#536783] sm:text-[15px]">For many countries, your statement is read not just by the university but, in spirit, by the visa officer too. We keep your document consistent with what builds genuine-student credibility.</p></div>
        <div className="mt-7 grid min-w-0 grid-cols-2 gap-3 lg:mt-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-5">
          <div className="relative col-span-2 h-[210px] min-w-0 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-full lg:min-h-[350px]"><Image src={visaSopClay} alt="3D clay illustration of a passport beside a statement of purpose" fill unoptimized sizes="(max-width: 1023px) 100vw, 34vw" className="object-contain" /></div>
          {benefits.map(({ title, text, color, position, place }) => <article key={title} className={`min-w-0 rounded-2xl p-4 sm:p-5 ${color} ${place}`}>
            <div className="relative mb-2 h-10 w-10 overflow-hidden rounded-lg" role="img" aria-label={`3D clay illustration for ${title}`}><Image src={visaBenefitsClay} alt="" width={80} height={80} unoptimized className={`absolute h-20 w-20 max-w-none ${position}`} /></div>
            <h3 className="text-[16px] leading-[1.2] font-extrabold sm:text-lg">{title}</h3>
            <p className="mt-3 text-[13px] leading-[1.4] text-[#536783] sm:text-sm">{text}</p>
          </article>)}
        </div>
        <p className="mt-5 text-center text-sm font-extrabold text-[#1749af]">A consistent application</p>
      </div>
    </section>
  );
}
