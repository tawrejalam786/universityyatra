import UniversityShowcase from "@/components/StudyAbroad/UniversityShowcase";

const denmarkUniversities = [
  { name: "University of Southern Denmark (SDU)", filter: "University of Southern Denmark", image: "/images/universities/denmark/sdu.jpg", subtitle: "Odense · Sønderborg · Vejle" },
  { name: "VIA University College", filter: "VIA University College", image: "/images/universities/denmark/via.jpg", subtitle: "Horsens · Herning · Viborg" },
];

export default function UniversityCarousel({ items = denmarkUniversities, ...props }) {
  return (
    <UniversityShowcase country="Denmark" programKey="denmark" items={items} {...props} />
  );
}
