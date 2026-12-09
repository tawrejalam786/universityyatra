import Image from "next/image";

const services = [
  { number: "01", title: "Statement of Purpose (SOP)", description: "A clear, personal account of your academic journey, motivation and future ambitions.", points: ["Academic background & achievements", "Course & university selection reasoning", "Internships, projects & experience", "Career objectives & study-to-goal logic", "Logical, requirement-based structure"], color: "bg-[#dceaff]" },
  { number: "02", title: "Letter of Recommendation (LOR)", description: "Guidance so your recommender's letter is relevant, credible and well-structured.", points: ["Choosing the right recommender", "Academic & professional LOR guidance", "What a strong letter should cover", "Structure & presentation", "University-specific requirements"], color: "bg-[#d7f1ee]" },
  { number: "03", title: "Personal Statements & Motivation Letters", description: "Communicate your interests and reasons for choosing a programme, clearly and authentically.", points: ["Personal statements", "Motivation letters & statements of intent", "University-specific questions", "Scholarship statements"], color: "bg-[#ffead9]" },
  { number: "04", title: "Research Proposals", description: "For Master's by Research and PhD applicants — a focused, well-argued proposal that shows academic readiness.", points: ["Research question & objectives", "Literature context & rationale", "Methodology & approach", "Supervisor & programme fit", "Structure per university guidelines"], color: "bg-[#e9e1ff]" },
  { number: "05", title: "University Application Essays", description: "Admission essays, scholarship essays and programme-specific responses — presented through well-structured, genuine answers. We also review your CV, résumé and supporting documents for clarity and consistency.", points: [], color: "bg-[#fff1c7]" },
];

function ServiceCard({ service }) {
  return (
    <article className={`min-w-0 rounded-2xl p-5 text-[#0c337b] shadow-[0_12px_28px_#1a417618] transition-transform duration-300 hover:-translate-y-1 hover:[transform:perspective(900px)_rotateX(2deg)_rotateY(-3deg)_translateY(-4px)] max-lg:hover:transform-none lg:p-4 ${service.color}`}>
      <h3 className="my-2 text-[17px] leading-[1.18] font-extrabold tracking-tight lg:my-1 lg:text-[17px]">{service.title}</h3>
      <p className="text-[13px] leading-[1.4] text-[#315372] lg:text-xs lg:leading-[1.3]">{service.description}</p>
      {service.points.length > 0 && <>
        <ul className="mt-3 hidden list-disc pl-4 text-xs leading-[1.5] text-[#315372] marker:text-[#1d62f2] lg:mt-2 lg:block lg:text-[11px] lg:leading-[1.3]">{service.points.map(point => <li key={point}>{point}</li>)}</ul>
        <details className="mt-2 text-xs lg:hidden"><summary className="cursor-pointer font-extrabold text-[#1d62f2]">What we cover</summary><ul className="mt-2 list-disc pl-4 leading-[1.5] text-[#315372]">{service.points.map(point => <li key={point}>{point}</li>)}</ul></details>
      </>}
    </article>
  );
}

export default function OurServices() {
  return (
    <section className="overflow-hidden bg-[#f8fbff] px-4 py-14 text-[#0c337b] sm:px-6 lg:py-12" aria-labelledby="sop-services-title">
      <div className="mx-auto w-full max-w-[1240px] min-w-0">
        <div className="mb-8 grid min-w-0 gap-4 lg:mb-5 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-12">
          <div className="min-w-0"><p className="mb-3 text-[11px] font-extrabold uppercase tracking-[1.8px] text-[#1d62f2]">Our Services</p><h2 id="sop-services-title" className="max-w-[720px] text-[clamp(31px,3.5vw,48px)] leading-[1.08] font-extrabold tracking-[-1.5px] lg:text-[40px]">Application Writing Support, <span className="text-[#1d62f2]">Built Around Your Profile.</span></h2></div>
          <p className="text-[13px] leading-[1.5] text-[#355879] lg:text-[15px] lg:leading-[1.65]">We work <em className="font-extrabold not-italic text-[#1d62f2]">with</em> you — asking the right questions, planning your content, and refining every draft — so the final document is strong, honest and genuinely yours.</p>
        </div>
        <div className="hidden min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_minmax(0,1fr)] gap-4 lg:grid">
          <div className="grid min-w-0 grid-rows-2 gap-3"><ServiceCard service={services[0]} /><ServiceCard service={services[2]} /></div>
          <div className="relative h-[480px] min-w-0 overflow-hidden rounded-3xl bg-[#dbeaff] shadow-[0_16px_35px_#153b7719]"><Image src="/images/sop-lor-services-clay.png" alt="3D clay illustration of a student holding her academic application" fill sizes="(max-width: 1240px) 32vw, 400px" className="object-cover object-[50%_35%]" /></div>
          <div className="grid min-w-0 grid-rows-2 gap-3"><ServiceCard service={services[1]} /><ServiceCard service={services[3]} /></div>
        </div>
        <div className="space-y-3 lg:hidden">
          <ServiceCard service={services[0]} />
          {[services[1], services[2], services[3], services[4]].map(service => <ServiceCard key={service.number} service={service} />)}
        </div>
        <div className="mx-auto mt-4 hidden max-w-[620px] lg:block"><ServiceCard service={services[4]} /></div>
        <p className="mx-auto mt-6 max-w-[970px] rounded-lg border-l-4 border-[#1d62f2] bg-[#eaf2ff] p-4 text-[13px] leading-[1.5] text-[#315372]"><strong className="text-[#0c337b]">One honest note on LORs.</strong> A recommendation letter should come from your professor or manager — that is what makes it credible to a university. We guide you and your recommender on what to cover and how to structure it; we never pretend to be your recommender.</p>
      </div>
    </section>
  );
}
