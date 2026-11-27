import { guides } from "./new-zealand-content";
import { visaGuideText } from "./new-zealand-visa";

const slugs = ["study-in-new-zealand", "cost-of-studying", "living-and-culture", "scholarships", "post-study-work-visa"];
const badges = ["Education pathways", "Tuition and expenses", "Student life", "Scholarships", "Work after study"];

const visaMarkdown = visaGuideText
  .replace(/^([1-5]\. .+)$/gm, "## $1")
  .replace(/^(Qualification\tVisa length(?:\n[^\n]+\t[^\n]+)+)/m, (table) =>
    table.split("\n").map((row, index) => {
      const cells = row.split("\t");
      return index === 0 ? `| ${cells.join(" | ")} |\n| --- | --- |` : `| ${cells.join(" | ")} |`;
    }).join("\n"));

export const NEW_ZEALAND_GUIDES = Object.fromEntries(guides.map((guide, index) => {
  const slug = slugs[index];
  const points = guide.points.map(({ label, value }) => `- **${label}:** ${value}`).join("\n");
  const markdown = index === 4
    ? `# ${guide.title}\n\n${guide.description}\n\n${visaMarkdown}`
    : `# ${guide.title}\n\n${guide.description}\n\n## Key Points\n\n${points}\n\n## Planning Your Next Step\n\nThis is an initial New Zealand guide. We will add more details after the content review. Check the university and official requirements for your chosen program before applying.`;
  return [slug, {
    id: guide.id,
    vol: guide.id,
    slug,
    title: guide.title,
    shortTitle: guide.title,
    badge: badges[index],
    summary: guide.description,
    tagline: guide.description,
    heroImage: "/images/countries/auckland-new-zealand.webp",
    pillColors: guide.points.map(({ label }) => ({ label, bg: "#E8F0FE", text: "#0C337B" })),
    markdown,
  }];
}));

export const NEW_ZEALAND_BOOK_GUIDES = Object.values(NEW_ZEALAND_GUIDES).map(({ id, vol, slug, title, shortTitle, badge, summary }) => ({ id, vol, slug, title, shortTitle, badge, summary }));
