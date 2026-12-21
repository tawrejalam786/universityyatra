import UniversityShowcase from "@/components/StudyAbroad/UniversityShowcase";

const kazakhstanUniversities = [
  { name: "Narxoz University", filter: "Narxoz University", image: "/images/universities/kazakhstan/narxoz.webp", subtitle: "Almaty · 23 programs" },
];

export default function UniversityCarousel({ items = kazakhstanUniversities, ...props }) {
  return (
    <UniversityShowcase country="Kazakhstan" programKey="kazakhstan" items={items} {...props} />
  );
}
