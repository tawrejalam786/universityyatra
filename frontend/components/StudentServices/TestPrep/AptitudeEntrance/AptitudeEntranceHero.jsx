import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const hubHref = "/student-services/test-prep-language-training";
const whatsappHref = "https://wa.me/919217368750?text=Hi%20University%20Yatra%2C%20I%27d%20like%20help%20choosing%20an%20aptitude%20or%20entrance%20test.";

export default function AptitudeEntranceHero() {
  return (
    <section className="overflow-hidden bg-[#EEF4FF] px-4 pb-6 pt-[94px] text-[#102D55] sm:px-6 lg:pb-9 lg:pt-28">
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb" className="text-xs leading-relaxed text-[#526B8C] sm:text-sm">
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <li><Link href="/" className="hover:underline">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li>Student Services</li>
            <li aria-hidden="true">/</li>
            <li><Link href={hubHref} className="hover:underline">Test Prep &amp; Language Training</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-[#102D55]">Aptitude &amp; Entrance</li>
          </ol>
        </nav>

        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-8">
          <div className="min-w-0">
            <h1 className="max-w-[650px] text-[30px] font-extrabold leading-[1.08] tracking-[-0.045em] sm:text-[43px] lg:text-[51px] xl:text-[58px]">
              Aptitude &amp; Entrance Tests <span className="text-[#1765F5]">for Study Abroad</span>
            </h1>
            <p className="mt-3 max-w-[540px] text-sm leading-relaxed text-[#405777] sm:text-[15px]">
              Applying for a Bachelor&apos;s, Master&apos;s or MBA abroad? Find the test that fits your degree, check whether you need it, then try a live class free for 5 days.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 sm:gap-3">
              <Link href="#book-free-trial" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1765F5] px-4 text-xs font-bold text-white hover:bg-[#1047AC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1047AC] sm:text-sm">
                Book Free 5-Day Trial <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#BCD1F4] bg-white px-4 text-xs font-bold hover:border-[#1765F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1047AC] sm:text-sm">
                Chat on WhatsApp <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
            <p className="mt-3 text-xs text-[#526B8C]">Classes are delivered by Academic Yatra, a Future Yatra brand.</p>
          </div>

          <div className="relative mx-auto w-full max-w-[575px] pb-5 pr-[7%] sm:pb-8 lg:pr-10">
            <div aria-hidden="true" className="absolute inset-y-3 left-[10%] right-0 rounded-[26px] bg-[#DCE8FC] sm:rounded-[32px]" />
            <div className="relative aspect-[3/2] overflow-hidden rounded-[20px] border-2 border-white bg-[#DCE8FC] shadow-[0_12px_28px_rgba(16,45,85,0.13)] sm:rounded-[26px] sm:border-4">
              <Image src="/images/test-prep/gmat-preparation.avif" alt="Students collaborating around a laptop" fill sizes="(min-width: 1024px) 500px, (min-width: 640px) 530px, 90vw" className="object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 aspect-[4/3] w-[36%] overflow-hidden rounded-xl border-[3px] border-white bg-[#DCE8FC] shadow-[0_10px_22px_rgba(16,45,85,0.18)] sm:rounded-2xl sm:border-4">
              <Image src="/images/test-prep/gre-preparation.avif" alt="Student studying in a library" fill sizes="(min-width: 640px) 210px, 36vw" className="object-cover object-[50%_40%]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
