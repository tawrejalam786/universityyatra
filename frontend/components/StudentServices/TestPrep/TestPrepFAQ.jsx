import { Minus, Plus } from "lucide-react";

const faqs = [
  {
    question: "Why is test preparation on University Yatra if Academic Yatra runs the classes?",
    answer: "Future Yatra runs three focused brands. University Yatra guides your admission and visa. Academic Yatra trains you for the tests that admission needs. You get both, and your counsellor can tell you which exam your plan actually requires.",
  },
  {
    question: "Which exam should I take for Canada, the USA, the UK or Australia?",
    answer: "It depends on your university, course and intake. The table above shows the usual options. Your counsellor will confirm the exact requirement before you book any exam.",
  },
  {
    question: "IELTS or PTE: which is easier?",
    answer: "Neither is easier for everyone. IELTS has a face-to-face speaking test. PTE is fully computer-based and AI-scored. Choose the one your target universities accept and the format you are comfortable with. The free trial helps you see which suits you.",
  },
  {
    question: "What is the free 5-day trial?",
    answer: "A 5-day live class pass plus 1 AI-scored mock test, so you can experience the teaching, the practice and the dashboard before choosing a plan. Booking the trial is free.",
  },
  {
    question: "What is dMAT and do I need it?",
    answer: "dMAT (Digital Master Test) is a new aptitude test linked to the APS process for selected Indian Master's applicants to Germany, starting with the Summer Semester 2027 intake. It applies to some degree fields, not to every student, and it is not a university entrance exam on its own. Check your case with your counsellor and with APS India.",
  },
  {
    question: "How long does preparation take?",
    answer: "It depends on your starting level and your target score. The diagnostic in your trial gives you a realistic estimate.",
  },
  {
    question: "Are you the official exam centre?",
    answer: "No. Academic Yatra provides coaching and preparation. You register for the official exam with its conducting body.",
  },
  {
    question: "What is the Academic Yatra dashboard?",
    answer: "It is your one place to learn and track your preparation: live classes, recordings, mock tests, progress and performance. It belongs to Academic Yatra, which is part of the Future Yatra family along with University Yatra, and it opens after you join the trial or a course.",
  },
];

export default function TestPrepFAQ() {
  return (
    <section aria-labelledby="test-prep-faq-heading" className="bg-white py-6 sm:py-8 md:py-9">
      <div className="mx-auto grid max-w-[1240px] items-start gap-5 px-3.5 sm:px-5 md:gap-7 lg:grid-cols-[0.85fr_1.35fr] lg:gap-10 lg:px-6">
        <div className="lg:sticky lg:top-24">
          <h2 id="test-prep-faq-heading" className="max-w-[450px] text-[26px] font-extrabold leading-[1.15] tracking-[-0.045em] text-[#0C337B] sm:text-[32px] md:text-[36px] lg:text-[40px]">
            Frequently Asked <span className="text-[#1765F5]">Questions</span>
          </h2>
          <div aria-hidden="true" className="mt-3 flex items-center gap-1.5">
            <span className="size-1 rounded-full bg-[#1765F5]" />
            <span className="size-1 rounded-full bg-[#1765F5]/60" />
            <span className="size-1 rounded-full bg-[#1765F5]/30" />
            <span className="h-1 w-12 rounded-full bg-[#0C337B]" />
          </div>
          <p className="mt-3 max-w-[380px] text-[13px] leading-[1.7] text-[#526477] sm:text-sm">
            Find out which exam fits your study plans, how the free 5-day trial works, and what to expect from your preparation with Academic Yatra.
          </p>
          <div className="mt-4 hidden items-center gap-2.5 lg:flex">
            <span className="text-[30px] font-extrabold leading-none tracking-tight text-[#0C337B]">
              {String(faqs.length).padStart(2, "0")}
            </span>
            <span className="max-w-[100px] text-[10px] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-[#526477]">
              Common Questions Answered
            </span>
          </div>
        </div>

        <div className="min-w-0 space-y-2.5">
          {faqs.map(({ question, answer }, index) => (
            <details
              key={question}
              name="test-prep-faq"
              open={index === 0}
              className="group relative rounded-[15px] border border-[#E0E8F0] bg-white shadow-[0_3px_12px_rgba(12,51,123,0.03)] hover:border-[#A2C1FB] open:border-[#1765F5] open:shadow-[0_10px_28px_rgba(23,101,245,0.1)] sm:rounded-[18px]"
            >
              <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2.5 rounded-[inherit] px-3.5 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5] sm:gap-3.5 sm:px-4 sm:py-3.5 md:px-5 [&::-webkit-details-marker]:hidden">
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-[#F1F5F9] text-[11px] font-extrabold text-[#526477] group-open:bg-[#E8F0FE] group-open:text-[#1765F5] sm:size-9">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1 text-[13px] font-bold leading-[1.45] text-[#0C337B] sm:text-[14px] md:text-[15px]">{question}</span>
                <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-[#F1F5F9] text-[#0C337B] group-open:bg-[#1765F5] group-open:text-white sm:size-8">
                  <Plus size={15} className="group-open:hidden" />
                  <Minus size={15} className="hidden group-open:block" />
                </span>
              </summary>
              <p className="mx-3.5 border-t border-[#E0E8F0] pb-3.5 pt-2.5 text-[13px] leading-relaxed text-[#526477] sm:mx-4 sm:pl-[50px] sm:text-sm md:mx-5">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
