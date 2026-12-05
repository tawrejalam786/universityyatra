import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const exams = [
  {
    id: "dmat", name: "dMAT", tag: "Master’s in Germany", path: "/test-prep",
    choose: "You are applying for a Master’s in Germany from the Summer Semester 2027 intake, and your field is one that APS India lists for the dMAT.",
    note: "It is an extra part of the APS documents, not a university entrance exam, and it does not replace APS. Not every applicant needs it.",
    layout: "bg-[#EEE8FA] lg:col-span-4 lg:row-span-2 lg:flex-col",
  },
  {
    id: "gre", name: "GRE", tag: "MS, PhD, MBA", path: "/test-prep/gre-general",
    choose: "Your graduate or business programs accept the GRE, mainly in the USA and Canada.",
    note: "Requirements differ by program, and some programs make it optional. Check each one.",
    layout: "bg-[#FBE2ED] lg:col-span-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.55fr)] lg:items-center",
  },
  {
    id: "gmat", name: "GMAT", tag: "MBA and business Master’s", path: "/test-prep/gmat-focus",
    choose: "Your target business schools accept or prefer the GMAT.",
    note: "The current GMAT has three sections and a 205 to 805 scale. Scores are not directly comparable with the older 200 to 800 GMAT.",
    layout: "bg-[#FFF3D7] lg:col-span-3",
  },
  {
    id: "digital-sat", name: "Digital SAT", tag: "Undergraduate", path: "/test-prep/sat-digital",
    choose: "You are applying for a Bachelor’s degree, mainly in the USA, at colleges that ask for the SAT.",
    note: "It is adaptive and taken on a laptop or tablet. Some colleges make it optional, so check before you book.",
    layout: "bg-[#EAF1DF] lg:col-span-3",
  },
];

export default function AptitudeExamTiles() {
  return (
    <section aria-labelledby="aptitude-exam-tiles-heading" className="bg-white px-4 py-7 text-[#102D55] sm:px-6 lg:py-10">
      <div className="mx-auto max-w-7xl">
        <h2 id="aptitude-exam-tiles-heading" className="text-[26px] font-extrabold leading-tight tracking-tight lg:text-[35px]">
          Know each test before you choose
        </h2>
        <div className="mt-4 grid gap-3 lg:mt-6 lg:grid-cols-10 lg:gap-4">
          {exams.map((exam) => {
            const featured = exam.id === "dmat";
            const query = new URLSearchParams({ utm_source: "universityyatra", utm_medium: "referral", utm_campaign: "test-prep-hub", utm_content: exam.id });
            return (
              <article key={exam.id} className={`group grid min-w-0 content-start gap-2.5 rounded-2xl p-4 lg:gap-3 lg:rounded-[22px] lg:p-5 ${featured ? "lg:flex" : ""} ${exam.layout}`}>
                <header className="flex items-center gap-2">
                  <div className="min-w-0">
                    <h3 className="flex flex-wrap items-center gap-2 text-xl font-extrabold tracking-tight lg:text-2xl">
                      {exam.name}
                      {featured && <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-bold tracking-normal text-[#1047AC]">New</span>}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#526477]">{exam.tag}</p>
                  </div>
                  <div className="relative ml-auto size-[76px] shrink-0 lg:hidden">
                    <Image src={`/images/test-prep/aptitude-clay/${exam.id}.png`} alt="" fill sizes="76px" className="object-contain" />
                  </div>
                </header>
                <div className={`relative hidden w-full lg:block ${featured ? "min-h-40 flex-1" : exam.id === "gre" ? "row-span-2 h-32" : "h-[92px]"}`}>
                  <Image src={`/images/test-prep/aptitude-clay/${exam.id}.png`} alt="" fill sizes={featured ? "350px" : "200px"} className="object-contain motion-safe:transition-transform motion-safe:group-hover:scale-[1.04]" />
                </div>
                <div className={`space-y-2 text-[13px] leading-relaxed text-[#40516A] ${exam.id === "gre" ? "lg:col-start-1 lg:row-start-2" : ""}`}>
                  <p><strong className="text-[#102D55]">Choose it if</strong> {exam.choose}</p>
                  <p><strong className="text-[#102D55]">Keep in mind</strong> {exam.note}</p>
                </div>
                <a href={`https://academicyatra.com${exam.path}?${query}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 w-fit items-center gap-1 rounded-md text-sm font-bold text-[#1047AC] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5]">
                  Learn more about {exam.name} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
