import { Minus, Plus } from "lucide-react";

const faqs = [
  { question: "Do you use AI to write SOPs or LORs?", answer: "No. We do not generate your documents using AI tools. Every SOP, LOR and proposal is human-led and written around your real profile. AI-generated content can be flagged by universities and visa offices, and it rarely reflects your genuine story — which is exactly why we avoid it." },
  { question: "Do you write it for me, or guide me?", answer: "We work with you. We ask the right questions, plan the content, help you draft, and refine it together — so the final document is strong, honest and genuinely in your own voice. For LORs specifically, we guide you and your recommender, since a letter must come from them to be credible." },
  { question: "Can you help with a research proposal?", answer: "Yes. For Master's by Research and PhD applicants, we guide you on the research question, rationale, methodology and supervisor/programme fit — structured to each university's guidelines." },
  { question: "What is an SOP?", answer: "A Statement of Purpose explains your academic background, your motivation for choosing a programme, and your future goals — in your own words." },
  { question: "Is an SOP required for every admission?", answer: "No. Requirements vary. Some institutions ask for an SOP, others for a personal statement or motivation letter, and some none at all. We help you prepare the right one." },
  { question: "Do Indian universities require SOPs and LORs?", answer: "Some do — particularly certain postgraduate, MBA and research programmes. It depends on the institution and the admission cycle." },
];

export default function SopLorFAQ() {
  return (
    <section aria-labelledby="sop-lor-faq-heading" className="bg-white py-8 sm:py-10">
      <div className="mx-auto grid max-w-[1240px] items-start gap-6 px-4 sm:px-6 lg:grid-cols-[.85fr_1.35fr] lg:gap-10">
        <div className="lg:sticky lg:top-24">
          <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[1.8px] text-[#1765F5]">Frequently Asked Questions</p>
          <h2 id="sop-lor-faq-heading" className="max-w-[450px] text-[28px] leading-[1.15] font-extrabold tracking-tight text-[#0C337B] sm:text-[36px] lg:text-[40px]">Questions Before You <span className="text-[#1765F5]">Get Started?</span></h2>
          <div aria-hidden="true" className="mt-3 flex items-center gap-1.5"><span className="size-1 rounded-full bg-[#1765F5]" /><span className="size-1 rounded-full bg-[#1765F5]/60" /><span className="size-1 rounded-full bg-[#1765F5]/30" /><span className="h-1 w-12 rounded-full bg-[#0C337B]" /></div>
          <p className="mt-3 max-w-[380px] text-[13px] leading-[1.65] text-[#526477] sm:text-sm">Clear answers about SOPs, LORs, research proposals and how we work with your real story.</p>
        </div>
        <div className="min-w-0 space-y-2.5">
          {faqs.map(({ question, answer }, index) => <details key={question} name="sop-lor-faq" open={index === 0} className="group relative rounded-[15px] border border-[#E0E8F0] bg-white shadow-[0_3px_12px_rgba(12,51,123,0.03)] hover:border-[#A2C1FB] open:border-[#1765F5] open:shadow-[0_10px_28px_rgba(23,101,245,0.1)] sm:rounded-[18px]">
            <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 rounded-[inherit] px-3.5 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5] sm:px-4 sm:py-3.5 md:px-5 [&::-webkit-details-marker]:hidden">
              <span className="min-w-0 flex-1 text-[13px] leading-[1.45] font-bold text-[#0C337B] sm:text-[14px] md:text-[15px]">{question}</span>
              <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-[#F1F5F9] text-[#0C337B] group-open:bg-[#1765F5] group-open:text-white sm:size-8"><Plus size={15} className="group-open:hidden" /><Minus size={15} className="hidden group-open:block" /></span>
            </summary>
            <p className="mx-3.5 border-t border-[#E0E8F0] pt-2.5 pb-3.5 text-[13px] leading-relaxed text-[#526477] sm:mx-4 sm:text-sm md:mx-5">{answer}</p>
          </details>)}
        </div>
      </div>
    </section>
  );
}
