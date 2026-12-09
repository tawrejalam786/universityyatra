import { ClipboardCheck, FileCheck2, Lightbulb, Pen, SearchCheck, UserRoundSearch } from "lucide-react";

const steps = [
  { title: "Understand Your Profile", text: "We learn about your education, achievements, experiences, interests and goals.", icon: UserRoundSearch, color: "bg-[#e1ebff]", accent: "text-[#1765f5]" },
  { title: "Review Requirements", text: "We study the exact document requirements of your target university and programme.", icon: ClipboardCheck, color: "bg-[#e0f2ec]", accent: "text-[#16856c]" },
  { title: "Plan Your Content", text: "Together we identify the right experiences, motivations and points to communicate.", icon: Lightbulb, color: "bg-[#fff0ce]", accent: "text-[#a87618]" },
  { title: "Draft & Structure", text: "We help you write and organise it into a clear, coherent, personalised document.", icon: Pen, color: "bg-[#ebe3ff]", accent: "text-[#7653c5]" },
  { title: "Review & Refine", text: "We refine language, structure and clarity against the stated requirements.", icon: SearchCheck, color: "bg-[#fbe4ea]", accent: "text-[#b35172]" },
  { title: "Final Review", text: "You read, understand and approve the final document before submission.", icon: FileCheck2, color: "bg-[#dff0fa]", accent: "text-[#1765a9]" },
];

export default function ApplicationProcess() {
  return (
    <section className="bg-[#f3f6fc] px-4 py-14 text-[#102d55] sm:px-6 lg:py-18" aria-labelledby="application-process-title">
      <div className="mx-auto w-full max-w-[1240px] min-w-0">
        <div className="mb-8 text-center"><p className="mb-2 text-[11px] font-extrabold uppercase tracking-[1.8px] text-[#1765f5]">Our Process</p><h2 id="application-process-title" className="text-[clamp(27px,3vw,38px)] leading-[1.15] font-extrabold tracking-tight">From Your First Conversation to a Stronger Application.</h2></div>
        <ol className="grid min-w-0 gap-y-7 sm:grid-cols-2 sm:gap-x-5 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-10">
          {steps.map(({ title, text, icon: Icon, color, accent }, index) => (
            <li key={title} className="relative min-w-0">
              <article className={`relative z-10 h-full min-h-[132px] rounded-2xl border border-white p-4 shadow-[0_9px_22px_#173b7413] sm:p-5 lg:min-h-[155px] ${color}`}>
                <div className="mb-3 flex items-center gap-3 lg:mb-4"><span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/70 ${accent}`}><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span><h3 className="min-w-0 text-[15px] leading-[1.2] font-extrabold sm:text-[16px]">{title}</h3><span className={`ml-auto text-xs font-extrabold ${accent}`}>{String(index + 1).padStart(2, "0")}</span></div>
                <p className="text-[13px] leading-[1.45] text-[#425c7a]">{text}</p>
                <div className="mt-4 hidden space-y-1.5 opacity-45 lg:block" aria-hidden="true"><span className="block h-1 w-[84%] rounded-full bg-[#8aa1c4]" /><span className="block h-1 w-[65%] rounded-full bg-[#8aa1c4]" /></div>
              </article>
              {index < steps.length - 1 && <span className="absolute -bottom-7 left-1/2 h-7 w-1/3 rounded-br-2xl border-r-2 border-b-2 border-[#c5a05a] sm:hidden" aria-hidden="true" />}
              {index !== 2 && index !== 5 && <span className="absolute top-1/2 -right-6 hidden w-6 border-t-2 border-dashed border-[#c5a05a] lg:block" aria-hidden="true" />}
              {index === 2 && <span className="absolute -bottom-10 right-1/2 hidden h-10 border-r-2 border-dashed border-[#c5a05a] lg:block" aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
