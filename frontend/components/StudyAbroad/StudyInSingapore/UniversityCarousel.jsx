"use client";

import UniversityCarouselLayout from "@/components/StudyAbroad/StudyInSpain/UniversityCarousel";
import singaporePrograms from "@/data/singapore-programs.json";

const institutionImages = {
  "SIM Global Education": "/images/singapore/universities/sim-global-education.png",
  "JCU Singapore": "/images/singapore/universities/jcu-singapore.jpg",
  "PSB Academy": "/images/singapore/universities/psb-academy.webp",
  "Kaplan Higher Education Academy": "/images/singapore/universities/kaplan-singapore.jpg",
  MDIS: "/images/singapore/universities/mdis.jpg",
  "Curtin Singapore": "/images/singapore/universities/curtin-singapore.jpg",
  EAIM: "/images/singapore/universities/eaim.webp",
  "ERC Institute": "/images/singapore/universities/erc-institute.webp",
  "Raffles College": "/images/singapore/universities/raffles-college.jpg",
  "S P Jain School of Global Management": "/images/singapore/universities/sp-jain.jpg",
  "ERAU Asia": "/images/singapore/universities/erau-asia.webp",
  NUS: "/images/singapore/universities/nus.jpg",
  "TUM Asia": "/images/singapore/universities/tum-asia.jpg",
  "Nanyang Institute of Management": "/images/singapore/universities/nanyang-institute-of-management.jpg",
  "Educare Global Academy": "/images/singapore/universities/educare-global-academy.jpg",
  "Newcastle Australia Institute": "/images/singapore/universities/newcastle-australia-institute.jpg",
  "American Center for Education": "/images/singapore/universities/american-center-for-education.webp",
  "BAC College": "/images/singapore/universities/bac-college.jpg",
  "Kaplan Financial Education": "/images/singapore/universities/kaplan-singapore.jpg",
  "3dsense Media School": "/images/singapore/universities/3dsense-media-school.webp",
};
const institutionNames = {
  NUS: "National University of Singapore (NUS)",
  "TUM Asia": "TUM Asia (Technical University of Munich)",
};

const institutions = Object.entries(singaporePrograms.reduce((counts, program) => {
  counts[program.universityName] = (counts[program.universityName] ?? 0) + 1;
  return counts;
}, {})).map(([name, count]) => ({
  name: institutionNames[name] ?? name,
  filter: name,
  count,
  image: institutionImages[name],
  subtitle: `${count} ${count === 1 ? "program" : "programs"} · Singapore`,
  pin: true,
})).sort((a, b) => (a.filter === "NUS" ? -1 : b.filter === "NUS" ? 1 : b.count - a.count));

export default function UniversityCarousel() {
  const selectInstitution = (item) => {
    window.dispatchEvent(new CustomEvent("singapore-university-select", { detail: item.filter }));
    document.getElementById("singapore-programs")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <UniversityCarouselLayout
      items={institutions}
      eyebrow="Universities in Singapore"
      heading="Universities in"
      highlight="Singapore"
      ariaLabel="Singapore universities showcase"
      onSelect={selectInstitution}
    />
  );
}
