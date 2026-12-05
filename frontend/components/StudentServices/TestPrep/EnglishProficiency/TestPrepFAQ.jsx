import { Minus, Plus } from "lucide-react";

const englishFaqs = [
  {
    question:
      "What is the difference between IELTS Academic and General Training?",
    answer:
      "Academic is for university admission. General Training is for work, migration and some immigration routes. Listening and Speaking are the same in both. Reading and Writing differ.",
  },
  {
    question:
      "Is the Duolingo English Test accepted everywhere?",
    answer:
      "No. Many universities accept it, but not all, and it is usually not used for visas or immigration. Check each university on your list.",
  },
  {
    question:
      "Can I convert my score from one test to another?",
    answer:
      "Comparison tables exist, but they are guidance and not an official conversion. Universities publish the score they need on each test they accept, so check the score for the test you plan to take.",
  },
  {
    question:
      "How long is an English test score valid?",
    answer:
      "Scores from most major English tests are valid for two years from the test date. Confirm this for your test and for your university.",
  },
  {
    question:
      "Did the TOEFL change recently?",
    answer:
      "Yes. The updated TOEFL iBT launched on 21 January 2026 with adaptive Reading and Listening and a new 1 to 6 band scale. The older 0 to 120 score is also reported for about two years.",
  },
  {
    question:
      "Can the free trial help me choose a test?",
    answer:
      "Yes. A live class and a look at the practice format help you see which test feels right before you commit to a plan.",
  },
];

export default function TestPrepFAQ({
  faqs = englishFaqs,
  intro = "Find out which exam fits your study plans, how the free 5-day trial works, and what to expect from your preparation with Academic Yatra.",
} = {}) {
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
            {intro}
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
