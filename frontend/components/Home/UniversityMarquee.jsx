import Image from "next/image";

const logo = (file, name) => ({ file, name });

const rows = [
  [
    logo("uni-essex.png", "University of Essex"),
    logo("uni-east-anglia.png", "University of East Anglia"),
    logo("uni-c-c-u.png", "Canterbury Christ Church University"),
    logo("oxford.png", "Oxford Brookes University"),
    logo("swansea.png", "Swansea University"),
    logo("University-of-Westminster.png", "University of Westminster"),
    logo("University-of-Leicester.jpg", "University of Leicester"),
    logo("University-of-York.png", "University of York"),
  ],
  [
    logo("University-of-Bath.png", "University of Bath"),
    logo("University-of-Bristol-logo.png", "University of Bristol"),
    logo("University-of-Exeter.png", "University of Exeter"),
    logo("University-of-Surrey.png", "University of Surrey"),
    logo("Return-to-the-University-of-Nottingham-homepage.png", "University of Nottingham"),
    logo("The-University-of-Kent-1.png", "University of Kent"),
    logo("Pearson.png", "Pearson"),
    logo("Group-26703.png", "SOAS University of London"),
  ],
  [
    logo("svgexport-3.png", "Escape Studios"),
    logo("svgexport-2-2.png", "University partner"),
    logo("logo-2.png", "University partner"),
    logo("logo-1.png", "University of Roehampton London"),
    logo("site-logo.png", "University of West London"),
    logo("Clip-path-group.png", "University partner"),
    logo("lu-logo.png", "Lancaster University"),
    logo("oxford.png", "Oxford Brookes University"),
  ],
];

function LogoRow({ universities, reverse = false }) {
  return (
    <div className="group overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className={`flex w-max will-change-transform group-hover:[animation-play-state:paused] motion-reduce:animate-none ${reverse ? "animate-[uyPartnersRight_34s_linear_infinite] sm:animate-[uyPartnersRight_42s_linear_infinite]" : "animate-[uyPartnersLeft_30s_linear_infinite] sm:animate-[uyPartnersLeft_38s_linear_infinite]"}`}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 gap-3 pr-3 sm:gap-5 sm:pr-5" aria-hidden={copy === 1}>
            {universities.map(({ file, name }) => (
              <div key={file} className="relative flex h-[54px] w-[132px] shrink-0 items-center justify-center px-2.5 py-1.5 transition-transform duration-200 hover:-translate-y-0.5 sm:h-16 sm:w-[168px] sm:px-[18px] sm:py-2">
                <Image src={`/images/university-partners/${file}`} alt={copy === 1 ? "" : name} fill sizes="(max-width: 640px) 132px, 168px" className="object-contain p-2 sm:p-2.5" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function UniversityMarquee() {
  return (
    <section id="university-partners" aria-label="Global university partners" className="overflow-hidden bg-white py-12 text-center sm:py-16">
      <style>{`@keyframes uyPartnersLeft{from{transform:translateX(0)}to{transform:translateX(-50%)}}@keyframes uyPartnersRight{from{transform:translateX(-50%)}to{transform:translateX(0)}}`}</style>
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <h2 className="text-[clamp(26px,4vw,44px)] font-extrabold leading-[1.15] tracking-[-.5px] text-[#0C337B]">
          Our Network of <span className="text-[#1765F5]">1200+ Global Universities</span>
        </h2>
        <p className="mx-auto mb-7 mt-3 max-w-[620px] text-[clamp(14px,1.6vw,17px)] text-[#5b6472] sm:mb-9">
          Leading international institutions across top study abroad destinations where University Yatra students study every year.
        </p>
        <div className="flex flex-col gap-3 sm:gap-[18px]">
          {rows.map((universities, index) => <LogoRow key={index} universities={universities} reverse={index === 1} />)}
        </div>
      </div>
    </section>
  );
}
