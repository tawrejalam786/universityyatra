const common = {
  heroImage: "/images/hero/study-in-japan.png",
  pillColors: [{ label: "JAPAN", bg: "#D7F77D", text: "#0C337B" }],
};

export const JAPAN_GUIDES = {
  "study-in-japan": {
    ...common, id: "01", slug: "study-in-japan", title: "Study in Japan", shortTitle: "Education Pathways", badge: "Degrees and intakes", tagline: "Explore degree pathways in Japan",
    markdown: `# Study in Japan

Explore 11 listed bachelor's and master's programs at Tokyo International University, Lakeland University Japan and the University of Idaho Hiroshima Campus. Study in Tokyo, Kawagoe or Hiroshima, with August and September intakes.

## Degree pathways

- Nine listed bachelor's programs run for 48 months.
- Two listed master's programs run for 24 months.
- The University of Idaho electrical engineering pathway includes two years in Hiroshima and two years in Idaho, USA.

## Admission and language

English test requirements differ by program. The listed bachelor's programs generally show IELTS 6, while Lakeland's master's programs show IELTS 7. Some programs also accept PTE. Confirm the latest requirements and application dates with each institution.`,
  },
  "cost-of-studying": {
    ...common, id: "02", slug: "cost-of-studying", title: "Cost of Studying in Japan", shortTitle: "Tuition & Study Budget", badge: "Tuition and fees", tagline: "Compare tuition at the listed institutions",
    markdown: `# Cost of Studying in Japan

Annual tuition for the listed Japan-based programs ranges from JPY 1,100,000 to JPY 2,582,000. One Hiroshima engineering pathway lists tuition in USD. Tuition and other fees can change for future intakes.

## Tuition by institution

- Tokyo International University: JPY 1,100,000–1,400,000 per year for the listed programs.
- Lakeland University Japan bachelor's programs: JPY 2,582,000 per year.
- Lakeland University Japan master's programs: JPY 1,577,000 per year.
- University of Idaho Hiroshima Campus electrical engineering pathway: USD 10,810 per year as listed.

## Plan the full budget

Include housing, meals, transport, insurance and personal costs alongside tuition. Ask the university to confirm its current fee schedule and payment deadlines before making a financial commitment.`,
  },
  "living-and-culture": {
    ...common, id: "03", slug: "living-and-culture", title: "Cost of Living & Culture in Japan", shortTitle: "Living & Culture", badge: "Daily life and budget", tagline: "Prepare for life in Tokyo, Kawagoe or Hiroshima",
    markdown: `# Cost of Living & Culture in Japan

A planning estimate for student living costs is JPY 100,000–150,000 per month. The actual amount depends on city, accommodation and lifestyle.

## Example monthly budget

- Rent: JPY 40,000–80,000.
- Food: JPY 30,000–50,000.
- Transport and phone: JPY 8,000–15,000.
- Health and utilities: JPY 7,000–15,000.
- Personal expenses: JPY 10,000–20,000.

Students may need to show funds of around JPY 2,000,000 or more for visa purposes, depending on their circumstances. Eligible students can generally work up to 28 hours per week with immigration permission. Check current immigration and university rules.`,
  },
  "scholarships": {
    ...common, id: "04", slug: "scholarships", title: "Scholarships in Japan for Indian Students", shortTitle: "Scholarships & Funding", badge: "Funding opportunities", tagline: "Explore university and external funding",
    markdown: `# Scholarships in Japan for Indian Students

Scholarships are competitive and depend on university approval. No award or amount is guaranteed.

## Funding routes

- Tokyo International University program information gives an indicative average scholarship of JPY 715,000–910,000 per year where available.
- Lakeland University Japan program information gives an indicative average of JPY 75,000 per year where available.
- Merit-based university awards and government or external scholarships may also be available to eligible applicants.

Check the current eligibility rules, application deadlines and whether an award can be renewed before counting it in your budget.`,
  },
  "post-study-work-visa": {
    ...common, id: "05", slug: "post-study-work-visa", title: "Post-Study Work Permit in Japan", shortTitle: "Post-Study Options", badge: "After graduation", tagline: "Understand job-search options after graduation",
    markdown: `# Post-Study Work Permit in Japan

As described in the supplied 2026 page content, eligible graduates seeking a job in Japan may apply to change to a Designated Activities job-hunting status. Approval depends on immigration requirements and individual circumstances.

## Job-hunting period

The status may allow job hunting for up to one year. It is not an automatic graduate work permit or a guarantee of employment.

## Next steps

Check current immigration guidance and your university's support process before graduation. A qualifying job may require a further change to an appropriate work status.`,
  },
};

export const JAPAN_BOOK_GUIDES = Object.values(JAPAN_GUIDES).map(({ id, slug, title, shortTitle, badge }) => ({ id, vol: `GUIDE ${id}`, slug, title, shortTitle, badge }));
