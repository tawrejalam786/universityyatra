import { ArrowUpRight, ClipboardList, Scale, University } from "lucide-react";

const checks = [
  { title: "Check your program’s requirements", Icon: ClipboardList, tone: "bg-[#E5EDFC]", copy: "Open your program page. Look for “admission requirements” and note whether the GRE, GMAT or SAT is required, optional or not mentioned." },
  { title: "Decide whether an optional score helps", Icon: Scale, tone: "bg-[#E0EFE4]", copy: "Treat “optional” as a decision, not a skip. A strong score can help your application in some cases, but it is not needed for every program. Your counsellor can advise on yours." },
  { title: "Check the APS rules for dMAT", Icon: University, tone: "bg-[#E9E2F7]", copy: "dMAT is different. For selected Master’s fields it is part of the APS documents for Germany. Check APS India’s page and confirm with your counsellor." },
];

export default function AptitudeBookingGuide() {
  return (
    <section aria-labelledby="aptitude-booking-heading" className="bg-[#F8FAFD] px-4 py-7 text-[#102D55] sm:px-6 lg:py-10">
      <div className="mx-auto max-w-7xl">
        <h2 id="aptitude-booking-heading" className="text-[26px] font-extrabold leading-tight tracking-tight lg:text-[35px]">Do you actually need this test?</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#526477]">Requirements differ by program. Some programs ask for a score, some make it optional, and some do not ask at all.</p>
        <ol className="mt-4 grid gap-3 lg:grid-cols-3 lg:gap-4">
          {checks.map(({ title, Icon, tone, copy }) => (
            <li key={title} className={`rounded-2xl p-4 lg:p-5 ${tone}`}>
              <Icon size={23} aria-hidden="true" />
              <h3 className="mt-2 font-extrabold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#40516A]">{copy}</p>
            </li>
          ))}
        </ol>
        <a href="https://wa.me/919217368750?text=Hi%20University%20Yatra%2C%20I%27d%20like%20to%20confirm%20which%20aptitude%20test%20I%20need." target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#1765F5] px-4 text-sm font-bold text-white hover:bg-[#1047AC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1047AC]">
          Chat on WhatsApp to confirm your test <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
