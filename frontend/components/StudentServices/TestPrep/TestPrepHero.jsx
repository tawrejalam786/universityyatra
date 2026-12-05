import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpenText, Check, LayoutDashboard, Play } from "lucide-react";

const whatsappUrl = "https://wa.me/919217368750?text=Hi%20University%20Yatra%2C%20I%20would%20like%20guidance%20on%20test%20preparation%20and%20language%20training.";

export default function TestPrepHero() {
  return (
    <section className="relative overflow-hidden bg-[#EEF4FF] px-3 pb-4 pt-[94px] text-[#092550] min-[390px]:px-4 sm:px-6 sm:pb-6 sm:pt-28 lg:pb-7 lg:pt-28">
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb" className="text-xs text-[#64799A] sm:text-sm">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link href="/" className="hover:text-[#1765F5]">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li>Student Services</li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">Test Preparation</li>
          </ol>
        </nav>

        <div className="mt-4 grid gap-5 lg:mt-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(210px,0.72fr)_minmax(210px,0.72fr)] lg:items-center lg:gap-5">
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#1765F5]">Test Prep &amp; Language Training</p>
            <h1 className="mt-2 max-w-[720px] text-[28px] font-extrabold leading-[1.1] tracking-[-0.035em] text-[#092550] sm:text-[42px] lg:mt-3 lg:text-[45px] xl:text-[50px]">
              Test Preparation &amp; Language Training for <span className="text-[#1765F5]">Study Abroad</span>
            </h1>
            <p className="mt-3 hidden max-w-[610px] text-[15px] leading-6 text-[#526B8C] lg:block">Not sure which exam you need? Find the right test for your country and course, then try a live class free for 5 days.</p>

            <div className="relative mt-3 h-[118px] overflow-hidden rounded-[18px] border border-[#C6D9FC] bg-[#DCE8FA] min-[390px]:h-[130px] sm:h-[190px] lg:hidden">
              <Image src="/images/text-prepration.jpg" alt="Student discussing study options with an adviser" fill sizes="(max-width: 1023px) 100vw, 1px" className="object-cover object-center" priority />
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-3 rounded-xl border border-[#C6D9FC] bg-white px-4 py-2.5 lg:hidden">
              <div><strong className="text-base text-[#1765F5]">5-Day Free Trial</strong></div>
            </div>

            <div className="mt-3 grid grid-cols-[1.6fr_1fr] gap-2 sm:flex sm:flex-wrap lg:mt-4">
              <Link href="#book-free-trial" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#1765F5] px-4 text-center text-sm font-bold text-white transition hover:bg-[#1047AC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5]">Book Free 5-Day Trial <span aria-hidden="true">→</span></Link>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-1 rounded-xl border border-[#BFD1EE] bg-white px-4 text-center text-sm font-semibold text-[#092550] transition hover:border-[#1765F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5]">WhatsApp <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </div>

          <div className="relative hidden h-[290px] items-end justify-center overflow-hidden rounded-t-[180px] rounded-b-[20px] border border-dashed border-[#9DB9EA] bg-[#DDE8F8] lg:flex xl:h-[315px]">
            <Image src="/images/hero-student.png" alt="Student preparing for study abroad" fill sizes="(max-width: 1279px) 230px, 260px" className="object-contain object-bottom" priority />
          </div>

          <div className="hidden gap-2.5 lg:grid">
            <div className="rounded-xl border border-[#D6E1F3] bg-white p-4"><strong className="block text-3xl font-extrabold text-[#1765F5]">5 Days</strong><span className="mt-1 block font-bold">Free Trial</span><span className="mt-1 block text-xs text-[#64799A]">Live class</span></div>
            <div className="rounded-xl border border-[#D6E1F3] bg-white p-4"><strong className="block text-sm">Personal Study Plan</strong><span className="mt-1 block text-xs text-[#64799A]">Structured learning</span></div>
            <div className="rounded-xl border border-[#D6E1F3] bg-white p-4"><strong className="block text-sm">dMAT · Germany</strong><span className="mt-1 block text-xs text-[#64799A]">Summer Semester 2027</span></div>
          </div>
        </div>

        <div className="mt-4 border-t border-[#D6E1F3] pt-3 lg:mt-5 lg:pt-4">
          <div className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs font-semibold text-[#092550] sm:grid-cols-4 sm:text-sm">
            <span className="flex items-center gap-2"><Play size={15} className="text-[#1765F5]" aria-hidden="true" />Live Classes</span>
            <span className="flex items-center gap-2"><Check size={16} className="text-[#1765F5]" aria-hidden="true" />Mock Tests</span>
            <span className="flex items-center gap-2"><BookOpenText size={15} className="text-[#1765F5]" aria-hidden="true" />Study Plan</span>
            <span className="flex items-center gap-2"><LayoutDashboard size={15} className="text-[#1765F5]" aria-hidden="true" />Dashboard</span>
          </div>
          <p className="mt-2 text-[11px] text-[#64799A]">Classes are delivered by Academic Yatra, a Future Yatra brand.</p>
        </div>
      </div>
    </section>
  );
}
