import { helpSteps } from "@/data/new-zealand-content";

const images = [
  "/images/guidance/counselling.png",
  "/images/how-we-help/eligibility-format.png",
  "/images/guidance/scholarship.png",
  "/images/guidance/application.png",
  "/images/how-we-help/documentation-application.png",
  "/images/study-canada/visa-guidance.png",
  "/images/guidance/departure.png",
  "/images/study-canada/landing.png",
];
const accents = ["#1765F5", "#2EBEB5", "#FF9F43", "#9B59B6", "#E74C3C", "#3498DB", "#16A085", "#1765F5"];
const softs = ["#E8F0FE", "#E0F7F5", "#FFF3E6", "#F4ECF7", "#FADBD8", "#EBF5FB", "#D5F4E6", "#E8F0FE"];

export const helpItems = helpSteps.map((step, index) => ({
  number: String(index + 1),
  title: step.title,
  description: step.description,
  image: images[index],
  accent: accents[index],
  soft: softs[index],
}));
