import Link from "next/link";

const points = ["100% Human Guidance", "Original, Not AI-Generated", "Profile-First Approach"];

export default function SopLorHero() {
  return (
    <section className="bg-[#f3f7ff] px-4 pb-12 pt-[94px] text-[#071a3b] sm:px-6 sm:pt-28" aria-labelledby="sop-lor-title">
      <div className="mx-auto w-full max-w-[1240px] min-w-0">
        <nav className="mb-8 flex flex-wrap gap-1 text-[10px] leading-normal text-[#28446e]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#1d62f2] hover:underline">Home</Link><span>/</span><span>Student Services</span><span>/</span><span>SOP, LOR &amp; Research Proposal Support</span>
        </nav>
        <div className="grid min-w-0 items-center gap-8 lg:grid-cols-2">
          <div className="min-w-0 py-2">
            <p className="mb-4 flex items-center gap-2.5 text-[10px] font-extrabold uppercase tracking-[1.3px] text-[#195ff5]"><span className="h-px w-5 bg-[#c39b35]" />University Yatra · Student Services</p>
            <h1 id="sop-lor-title" className="mb-5 max-w-[570px] text-[clamp(32px,3.5vw,42px)] leading-[1.04] font-extrabold tracking-[-1.8px]">Your Story, In Your Own Words — <strong className="font-extrabold text-[#2063f4]">Guided by People Who Actually Read It.</strong></h1>
            <p className="mb-5 max-w-[510px] text-sm leading-[1.45] font-bold">Personalised SOP, LOR, Research Proposal &amp; Application-Essay Guidance for Indian and International Applicants.</p>
            <p className="mb-5 max-w-[510px] text-[13px] leading-[1.7] text-[#28446e]">Every student&apos;s journey is different. We help you understand what your target university expects — and express your real story clearly, honestly and in your own voice. No templates. No AI-generated drafts. Just genuine, human guidance.</p>
            <div className="flex flex-wrap gap-2.5 text-xs font-extrabold">
              <Link href="/contact-us" className="inline-flex min-h-11 items-center rounded-xl bg-[#1d62f2] px-5 text-white transition-transform hover:-translate-y-0.5">Get Your Profile Reviewed →</Link>
              <a href="#sample-writing" className="inline-flex min-h-11 items-center rounded-xl border border-[#bbd1fd] px-5 text-[#145af1] transition-transform hover:-translate-y-0.5">See Sample Writing</a>
            </div>
          </div>
          <div className="flex min-w-0 items-center justify-center gap-4 sm:gap-8 xl:gap-14" aria-label="Illustration of a statement of purpose with a reviewer note">
            <div className="flex h-[350px] w-[min(52vw,218px)] shrink-0 flex-col rounded-[34px] border-[7px] border-[#071832] bg-white p-4 shadow-[0_25px_34px_#09255230] sm:h-[436px] sm:w-[218px] sm:border-8 sm:p-5">
              <p className="mb-3 text-[9px] font-extrabold uppercase tracking-wide text-[#1761f5]">Statement of Purpose</p>
              <div className="flex flex-col gap-[7px]" aria-hidden="true">{["w-full", "w-[92%]", "w-full", "w-[70%]", "w-[90%]", "w-full", "w-[85%]", "w-full"].map((width, i) => <i key={i} className={`block h-1.5 rounded-full ${width} ${i === 4 ? "my-1 bg-[#ffe08a]" : "bg-[#dce7fb]"}`} />)}</div>
              <div className="mt-auto rounded-xl bg-[#1e62ee] p-3 text-white"><span className="block text-[9px] font-extrabold uppercase">Reviewer Note</span><i className="mt-2 block h-1.5 rounded-full bg-[#a5c3ff]" /><i className="mt-1 block h-1.5 w-2/3 rounded-full bg-[#a5c3ff]" /></div>
            </div>
            <div className="flex min-w-0 flex-1 flex-col items-start gap-3 sm:gap-4">{points.map(point => <div key={point} className="flex min-h-12 w-full max-w-[205px] items-center gap-2 rounded-xl border border-[#c8d9fc] bg-white p-2 text-[10px] leading-tight font-extrabold shadow-[0_10px_20px_#183d7610] sm:text-xs"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#1d62f2] text-white">✓</span><span>{point}</span></div>)}<div className="grid h-[68px] w-[68px] place-items-center rounded-full border-[3px] border-[#e9b330] bg-[#1e63ee] text-center text-[9px] leading-tight font-black text-white shadow-lg sm:h-[76px] sm:w-[76px]">HUMAN<br />WRITTEN ★</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
