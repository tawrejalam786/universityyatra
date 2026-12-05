import Link from "next/link";
import { ArrowRight, BookOpen, Languages, LayoutGrid } from "lucide-react";

const hub = "/student-services/test-prep-language-training";
const links = [
  { title: "English Proficiency tests", description: "IELTS, PTE, TOEFL and Duolingo", href: `${hub}/english-proficiency`, Icon: BookOpen, tone: "bg-[#E5EDFC]" },
  { title: "Foreign Language training", description: "German and French", href: `${hub}#foreign-language-programs`, Icon: Languages, tone: "bg-[#E0EFE4]" },
  { title: "Back to all test prep", description: "Test Prep & Language Training", href: hub, Icon: LayoutGrid, tone: "bg-[#E9E2F7]" },
];

export default function AptitudeAlsoExplore() {
  return (
    <section aria-labelledby="aptitude-explore-heading" className="bg-[#F8FAFD] px-4 py-7 text-[#102D55] sm:px-6 lg:py-9">
      <div className="mx-auto max-w-7xl">
        <h2 id="aptitude-explore-heading" className="text-2xl font-extrabold tracking-tight lg:text-[32px]">Also explore</h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {links.map(({ title, description, href, Icon, tone }) => (
            <li key={href}>
              <Link href={href} className={`group flex h-full items-start gap-3 rounded-2xl p-4 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1765F5] ${tone}`}>
                <Icon size={20} className="mt-0.5 shrink-0 text-[#1047AC]" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold">{title}</span>
                  <span className="mt-1 block text-sm text-[#40516A]">{description}</span>
                </span>
                <ArrowRight size={16} className="mt-1 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
