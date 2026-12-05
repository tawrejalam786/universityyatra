import TestPrepFAQ from "../EnglishProficiency/TestPrepFAQ";

const faqs = [
  {
    question: "GRE or GMAT for an MBA?",
    answer: "Many business schools accept both, but not every school does. The GMAT is built for business programs, and the GRE is accepted by graduate and business schools. Check each school's admission page and choose the test you can score better on.",
  },
  {
    question: "What is the current GMAT?",
    answer: "It is the GMAT Focus Edition: three sections (Quantitative, Verbal and Data Insights), about 2 hours 15 minutes, with a total score from 205 to 805 and no essay section.",
  },
  {
    question: "Is the SAT still needed for US universities?",
    answer: "It depends on the college. Some colleges require it and many make it optional. Check each college's admission page.",
  },
  {
    question: "Do I need the dMAT for Germany?",
    answer: "Only some Master's applicants in selected fields. It is an extra part of the APS documents and does not replace APS. Check APS India's dMAT page and confirm with your counsellor.",
  },
  {
    question: "How long is a GRE score valid?",
    answer: "GRE scores are valid for five years from the test date. Confirm the rule for your university.",
  },
  {
    question: "Can the free trial help me choose a test?",
    answer: "Yes. A live class and a look at the practice format help you see which test feels right before you commit to a plan.",
  },
  {
    question: "What is the Academic Yatra dashboard?",
    answer: "It is your one place to learn and track your preparation: live classes, recordings, mock tests, progress and performance. It belongs to Academic Yatra, which is part of the Future Yatra family along with University Yatra, and it opens after you join the trial or a course.",
  },
];

export default function AptitudeEntranceFAQ() {
  return <TestPrepFAQ faqs={faqs} intro="Compare GRE and GMAT, find out when Digital SAT or dMAT may apply, and see how the free trial can help you choose." />;
}
