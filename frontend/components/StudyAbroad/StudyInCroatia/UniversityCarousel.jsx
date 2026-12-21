import UniversityShowcase from "@/components/StudyAbroad/UniversityShowcase";

const croatiaUniversities = [
  { name: "Rochester Institute of Technology (RIT) Croatia", filter: "Rochester Institute of Technology (RIT) Croatia", image: "/images/universities/croatia/rit-croatia-zagreb.jpg", subtitle: "Zagreb · Dubrovnik · 4 programs" },
];

export default function UniversityCarousel({ items = croatiaUniversities, ...props }) {
  return (
    <UniversityShowcase country="Croatia" programKey="croatia" items={items} {...props} />
  );
}
