import UniversityShowcase from "@/components/StudyAbroad/UniversityShowcase";

const saudiArabiaUniversities = [
  {
    "name": "Batterjee Medical College",
    "filter": "Batterjee Medical College",
    "image": "/images/universities/saudi-arabia/batterjee-medical-college.webp",
    "subtitle": "Jeddah · 11 programs"
  },
  {
    "name": "Istituto Marangoni",
    "filter": "Istituto Marangoni",
    "image": "/images/universities/saudi-arabia/istituto-marangoni.webp",
    "subtitle": "Riyadh · 3 programs"
  }
];

export default function UniversityCarousel({ items = saudiArabiaUniversities, ...props }) {
  return (
    <UniversityShowcase country="Saudi Arabia" programKey="saudiArabia" items={items} {...props} />
  );
}
