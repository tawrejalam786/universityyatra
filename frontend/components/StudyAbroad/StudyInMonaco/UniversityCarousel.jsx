import UniversityShowcase from "@/components/StudyAbroad/UniversityShowcase";

const monacoUniversities = [
  {
    "name": "International University of Monaco",
    "filter": "International University of Monaco",
    "image": "/images/universities/monaco/international-university-of-monaco.webp",
    "subtitle": "La Condamine \u00b7 12 programs"
  }
];

export default function UniversityCarousel({ items = monacoUniversities, ...props }) {
  return (
    <UniversityShowcase country="Monaco" programKey="monaco" items={items} {...props} />
  );
}
