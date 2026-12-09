import { Fingerprint, HeartHandshake, MessagesSquare, ShieldCheck } from "lucide-react";

const promises = [
  {
    icon: ShieldCheck,
    title: "Application integrity",
    text: "Universities and visa offices check for similarity. Original writing protects the authenticity of your application.",
  },
  {
    icon: Fingerprint,
    title: "A genuine voice",
    text: "Admissions officers read thousands of statements. Your real story should sound like you, not a generic draft.",
  },
  {
    icon: MessagesSquare,
    title: "Interview readiness",
    text: "You should be able to explain every word of your SOP confidently in a visa interview.",
  },
  {
    icon: HeartHandshake,
    title: "Personal guidance",
    text: "AI does not know your real story or goals. We take the time to ask and understand them.",
  },
];

export default function NoAiPromise() {
  return (
    <section className="bg-[#071832] px-4 py-12 text-[#f5f8ff] sm:px-6 lg:py-16" aria-labelledby="no-ai-title">
      <div className="mx-auto w-full max-w-[1240px] min-w-0">
        <div className="grid min-w-0 gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div className="min-w-0">
            <p className="mb-4 text-sm font-bold uppercase text-[#e8bc63]"><span className="mr-1 hidden lg:inline">—</span> Our Promise</p>
            <h2 id="no-ai-title" className="mb-5 max-w-[580px] text-[clamp(27px,3vw,39px)] leading-[1.18] font-extrabold tracking-tight">Why We Don&apos;t Use AI to Write Your SOP or LOR.</h2>
            <p className="max-w-[590px] text-[15px] leading-[1.55] text-[#bdcde4] lg:text-[17px]">Using AI tools to generate an SOP or LOR might feel fast — but it can quietly put your entire application and visa at risk. <span className="hidden lg:inline">That&apos;s a shortcut we refuse to take with your future.</span></p>
            <p className="relative mt-6 w-fit font-serif text-[clamp(29px,3.8vw,48px)] leading-[1.05] italic text-[#e8bc63] lg:mt-8 lg:pl-3">Your story, <span className="lg:block lg:pl-16">your own voice.</span><span className="absolute -bottom-3 left-4 h-2 w-[90%] rounded-[50%] border-b-[3px] border-[#e8bc63]" aria-hidden="true" /></p>
          </div>
          <div className="min-w-0 lg:pt-1">
            {promises.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex min-w-0 items-center gap-4 border-b border-[#9bb3d433] py-5 first:pt-0 lg:items-start lg:py-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#e8bc6355] text-[#e8bc63] lg:h-11 lg:w-11"><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                <div className="min-w-0"><h3 className="text-[17px] leading-tight font-bold">{title}</h3><p className="mt-1 hidden text-sm leading-[1.45] text-[#bdcde4] lg:block">{text}</p></div>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-8 flex min-w-0 items-center justify-center gap-3 rounded-xl bg-[#142f55] px-4 py-4 text-center text-sm leading-[1.35] lg:mt-10 lg:text-base"><ShieldCheck size={22} className="shrink-0 text-[#e8bc63]" aria-hidden="true" />Every document is human-led &amp; written around your real profile.</p>
      </div>
    </section>
  );
}
