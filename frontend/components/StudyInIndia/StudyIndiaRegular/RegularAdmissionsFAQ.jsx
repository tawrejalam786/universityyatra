import { Minus, Plus } from "lucide-react";

const faqs = [
  {
    "answer": "Regular admission means full-time, on-campus study that leads to a degree from the university itself. You attend classes, labs and exams on campus. This is different from online or distance degrees, which are on our Study in India online page.",
    "question": "What is regular admission in an Indian university?"
  },
  {
    "answer": "Fees range from about INR 1 lakh a year for some health-science programs to INR 10 lakh or more a year at premium business schools. Hostel, food, books and exam fees are usually extra. Ask for the full fee schedule in writing before you pay.",
    "question": "How much does it cost to study in a private university in India?"
  },
  {
    "answer": "Most universities on this page are listed as state-private universities recognised by UGC, but the status is shown for each university on its card. Masters' Union is newly moving to university status, and the S P Jain and GLS pathway programs award non-Indian credentials. Check the UGC website and ask us for the proof for your exact program.",
    "question": "Are these universities approved by UGC?"
  },
  {
    "answer": "Yes, many do. Pharmacy programs need Pharmacy Council of India approval, and therapy and psychology programs may need approval from their own councils. Ask the university for the council letter for your program before you pay.",
    "question": "Do engineering, pharmacy, physiotherapy and psychology programs need extra approval?"
  },
  {
    "answer": "No. It is a 2-year pre-medical pathway after which you continue to the MD program at the American University of Antigua. The MD is an Antigua degree, not an Indian MBBS. See Medico Yatra for the full picture, including licensing exams.",
    "question": "Is the Manipal Pre-Medical program the same as MBBS in India?"
  },
  {
    "answer": "No university or counsellor can promise that. Universities share placement data, and outcomes depend on your skills, internships and the job market. Ask each university for its latest graduate-outcome data.",
    "question": "Will I get a job after graduating?"
  },
  {
    "answer": "Most programs start between July and September 2027, and some apply as early as winter. Dates differ by university and by program, so confirm each one on the official page or with a counsellor.",
    "question": "What are the 2027 intake dates?"
  },
  {
    "answer": "Often yes, but rules differ by university and nationality. Foreign nationals register on the Study in India portal and need a student visa with the Study in India ID. See ApplyVisa Yatra for guidance on documents.",
    "question": "Can international students apply?"
  }
];

export default function RegularAdmissionsFAQ() {
  return (
    <section aria-labelledby="regular-admissions-faq-heading" className="bg-white py-6 sm:py-8 md:py-9">
      <div className="mx-auto grid max-w-[1240px] items-start gap-5 px-3.5 sm:px-5 md:gap-7 lg:grid-cols-[0.85fr_1.35fr] lg:gap-10 lg:px-6">
        <div className="lg:sticky lg:top-24">
          <h2 id="regular-admissions-faq-heading" className="max-w-[450px] text-[26px] font-extrabold leading-[1.15] tracking-[-0.045em] text-[#0C337B] sm:text-[32px] md:text-[36px] lg:text-[40px]">
            Frequently Asked <span className="text-[#1765F5]">Questions</span>
          </h2>
          <div aria-hidden="true" className="mt-3 flex items-center gap-1.5">
            <span className="size-1 rounded-full bg-[#1765F5]" />
            <span className="size-1 rounded-full bg-[#1765F5]/60" />
            <span className="size-1 rounded-full bg-[#1765F5]/30" />
            <span className="h-1 w-12 rounded-full bg-[#0C337B]" />
          </div>
          <p className="mt-3 max-w-[380px] text-[13px] leading-[1.7] text-[#526477] sm:text-sm">
            Find answers about on-campus admission, fees, approvals and 2027 intakes.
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
              name="regular-admissions-faq"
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
