import UniversityShowcase from "@/components/StudyAbroad/UniversityShowcase";

const polandUniversities = [
  { name: "University of Technology and Arts in Applied Sciences in Warsaw", filter: "University of Technology and Arts in Applied Sciences in Warsaw", image: "/images/universities/poland/ata-warsaw.jpg", subtitle: "Warsaw · Wroclaw · 32 programs" },
  { name: "University of Information Technology and Management in Rzeszów", filter: "University of Information Technology and Management in Rzeszów", image: "/images/universities/poland/uitm-rzeszow.jpg", subtitle: "Rzeszów · 10 programs" },
];

export default function UniversityCarousel({ items = polandUniversities, ...props }) {
  return (
    <UniversityShowcase country="Poland" programKey="poland" items={items} {...props}>
      <p className="mt-3 text-center text-[10px] text-[#6B7D95]">Campus photos: <a href="https://uczelnia.akademiata.pl/uczelnia/o-uczelni/budynek-przy-ul-olszewskiej-12/" target="_blank" rel="noopener noreferrer" className="underline">ATA Warsaw</a> and <a href="https://commons.wikimedia.org/wiki/File:WSIiZ.jpg" target="_blank" rel="noopener noreferrer" className="underline">Adam Janusz / CC BY-SA 4.0</a>.</p>
    </UniversityShowcase>
  );
}
