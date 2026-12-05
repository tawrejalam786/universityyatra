import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, GraduationCap, MessageCircle } from "lucide-react";

const hubHref = "/student-services/test-prep-language-training";
const whatsappHref = "https://wa.me/919217368750?text=Hi%20University%20Yatra%2C%20I%27d%20like%20help%20choosing%20an%20English%20proficiency%20test.";

export default function EnglishProficiencyHero() {
  return (
    <section className="overflow-hidden bg-[#EEF4FF] px-3 pb-5 pt-[94px] text-[#102D55] min-[390px]:px-4 sm:px-6 lg:pb-8 lg:pt-28">
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb" className="text-xs leading-relaxed text-[#526B8C] sm:text-sm">
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
            <li><Link href="/" className="hover:underline">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li>Student Services</li>
            <li aria-hidden="true">/</li>
            <li><Link href={hubHref} className="hover:underline">Test Prep &amp; Language Training</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-[#102D55]">English Proficiency</li>
          </ol>
        </nav>

        <div className="mt-4 grid min-w-0 gap-4 lg:mt-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center lg:gap-8">
          <div className="min-w-0">
            <h1 className="max-w-[650px] text-[30px] font-extrabold leading-[1.1] tracking-[-0.045em] sm:text-[43px] lg:text-[50px] xl:text-[58px]">
              English Proficiency Tests <span className="text-[#1765F5] decoration-[#9BBEFF] decoration-[3px] underline-offset-[0.13em] sm:underline">for Study Abroad</span>
            </h1>
            <p className="mt-3 max-w-[560px] text-[13px] leading-relaxed text-[#405777] sm:text-[15px] lg:mt-4">
              Compare IELTS Academic, PTE Academic, TOEFL and Duolingo, or find the right test if you need one for PR or work. Find the one your university accepts, then try a live class free for 5 days.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 sm:gap-3">
              <Link href={`${hubHref}#book-free-trial`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#1765F5] px-3.5 text-xs font-bold text-white hover:bg-[#1047AC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1047AC] sm:px-5 sm:text-sm">
                Book Free 5-Day Trial <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-[#BCD1F4] bg-white px-3.5 text-xs font-bold hover:border-[#1765F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1047AC] sm:px-5 sm:text-sm">
                Chat on WhatsApp <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#526B8C]">Classes are delivered by Academic Yatra, a Future Yatra brand.</p>
          </div>

          <div className="relative isolate mx-auto aspect-[1.9] w-full max-w-[480px] lg:aspect-[1.55] lg:max-w-[550px]">
            <div aria-hidden="true" className="absolute inset-x-[3%] inset-y-[14%] -z-10 -rotate-[14deg] rounded-[48%] border-2 border-dotted border-[#85ADF3]" />
            <div className="absolute left-[12%] top-[2%] h-[78%] w-[39%] overflow-hidden rounded-[18px] border border-[#B4CFF8] bg-[#DCE8FC]">
              <Image src="/images/test-prep/english-proficiency-student.webp" alt="" fill sizes="(min-width: 1024px) 220px, 36vw" className="object-cover object-[50%_35%]" />
            </div>
            <div className="absolute bottom-[2%] right-[8%] h-[74%] w-[42%] overflow-hidden rounded-[18px] border border-[#AFC8F4] bg-[#DCE8FC]">
              <Image src="/images/test-prep/english-proficiency-learner.webp" alt="" fill sizes="(min-width: 1024px) 235px, 39vw" className="object-cover object-[50%_35%]" />
            </div>
            <div className="absolute left-0 top-[48%] flex items-center gap-1.5 rounded-lg border border-[#DCE8FC] bg-white px-2 py-1.5 text-[10px] font-bold shadow-sm sm:text-xs lg:px-3 lg:py-2">
              <GraduationCap size={15} className="text-[#1765F5]" aria-hidden="true" /> University admission
            </div>
            <div className="absolute right-[1%] top-[9%] flex items-center gap-1.5 rounded-lg border border-[#DCE8FC] bg-white px-2 py-1.5 text-[10px] font-bold shadow-sm sm:text-xs lg:px-3 lg:py-2">
              <BookOpen size={15} className="text-[#1765F5]" aria-hidden="true" /> IELTS · PTE · TOEFL
            </div>
            <div className="absolute bottom-[4%] left-[16%] flex items-center gap-1.5 rounded-lg border border-[#DCE8FC] bg-white px-2 py-1.5 text-[10px] font-bold shadow-sm sm:text-xs lg:px-3 lg:py-2">
              <MessageCircle size={15} className="text-[#1765F5]" aria-hidden="true" /> PR or work
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
