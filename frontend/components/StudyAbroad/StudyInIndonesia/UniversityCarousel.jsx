import UniversityShowcase from "@/components/StudyAbroad/UniversityShowcase";

const indonesiaUniversities = [
  { name: "Western Sydney University Indonesia", filter: "Western Sydney University Indonesia", image: "/images/universities/indonesia/western-sydney.webp", subtitle: "Surabaya · 8 programs" },
  { name: "Deakin University Lancaster University Indonesia", filter: "Deakin University Lancaster University Indonesia", image: "/images/universities/indonesia/deakin-lancaster.webp", subtitle: "Bandung · 5 programs" },
];

export default function UniversityCarousel({ items = indonesiaUniversities, ...props }) {
  return (
    <UniversityShowcase country="Indonesia" programKey="indonesia" items={items} {...props} />
  );
}
