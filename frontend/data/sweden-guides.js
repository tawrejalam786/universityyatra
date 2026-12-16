const common = {
  heroImage: "/images/hero/study-in-sweden.png",
  pillColors: [{ label: "SWEDEN", bg: "#D7F77D", text: "#0C337B" }],
};

export const SWEDEN_GUIDES = {
  "study-in-sweden": {
    ...common, id: "01", slug: "study-in-sweden", title: "Study in Sweden", shortTitle: "Education Pathways", badge: "Degrees and intakes", tagline: "Explore bachelor’s and master’s pathways in Sweden",
    markdown: `# Study in Sweden

Explore 61 English-taught programs at eight Swedish universities for the August intake. Entry requirements vary by institution and program.

## Degree pathways

- 21 listed bachelor's programs run for 36 months.
- 14 listed one-year master's programs run for 12 months.
- 26 listed two-year master's programs run for 24 months.

Working professionals can also consider master's study in business, IT, engineering or health. Confirm the current English test and other entry requirements for your shortlist.`,
  },
  "cost-of-studying": {
    ...common, id: "02", slug: "cost-of-studying", title: "Cost of Studying in Sweden", shortTitle: "Tuition & Study Budget", badge: "Tuition and fees", tagline: "Compare annual tuition in Swedish krona",
    markdown: `# Cost of Studying in Sweden

Listed annual tuition ranges from SEK 95,000 to SEK 320,000, depending on the university and program. Fees can change for future intakes.

## By level

- 21 bachelor's programs: SEK 95,000–320,000 per year.
- 40 master's programs: SEK 95,000–241,250 per year.

## By university

- Linnaeus University: SEK 125,000–320,000.
- University of Skövde: SEK 110,000–155,000.
- Jönköping University: SEK 120,000–182,500.
- Karlstad University: SEK 95,000–155,000.
- Halmstad University: SEK 106,000–157,000.
- Dalarna University: SEK 96,000–168,000.
- Kristianstad University: SEK 110,000–135,000.
- University West: SEK 120,000–140,000.

A 12-month master's normally involves one year of tuition; longer programs involve tuition for each year. Confirm the current fee for your course before applying.`,
  },
  "living-and-culture": {
    ...common, id: "03", slug: "living-and-culture", title: "Cost of Living & Culture in Sweden", shortTitle: "Living & Culture", badge: "Daily life and budget", tagline: "Plan life in a Swedish university town",
    markdown: `# Cost of Living & Culture in Sweden

For the towns on this page, an indicative student budget is SEK 9,000–13,000 per month. Actual costs depend on city, housing and lifestyle.

## Example monthly costs

- Student accommodation or shared room: SEK 2,500–6,500.
- Food: SEK 2,500–3,500.
- Local transport and phone: SEK 800–1,000.
- Personal and other expenses: SEK 1,500–2,000.

The supplied 2026 content cites a Swedish Migration Agency funds requirement of at least SEK 10,656 per month for applications made in 2026. Check the current amount before applying.

Swedish campus life emphasises group work, punctuality and clear communication. Student unions and international groups can help you settle in.`,
  },
  "scholarships": {
    ...common, id: "04", slug: "scholarships", title: "Scholarships in Sweden for Indian Students", shortTitle: "Scholarships & Funding", badge: "Funding opportunities", tagline: "Explore Swedish Institute and university funding",
    markdown: `# Scholarships in Sweden for Indian Students

Scholarships are competitive and subject to approval. No award or amount is guaranteed.

## Funding routes

- The Swedish Institute Scholarship for Global Professionals is available to eligible citizens of selected countries, including India, for selected master's programs. It can cover tuition, a living allowance, travel and insurance.
- Selected universities offer partial tuition fee waivers to fee-paying international students. Eligibility and value vary by program and year.
- Selected Skövde and Kristianstad programs on this page indicate scholarship availability; the university confirms any amount.

Check eligibility and deadlines early, then budget without assuming that an award will be granted.`,
  },
  "post-study-work-visa": {
    ...common, id: "05", slug: "post-study-work-visa", title: "Post-Study Work Permit in Sweden", shortTitle: "Post-Study Options", badge: "After graduation", tagline: "Understand the post-study residence route",
    markdown: `# Post-Study Work Permit in Sweden

As of December 2026, eligible graduates of bachelor's and master's programs can apply for a residence permit to look for work or explore starting a business, subject to Swedish Migration Agency requirements.

## Length of stay

The permit may allow up to one year. Conditions include funds and application timing. Approval and employment are not guaranteed.

Check current immigration guidance and your university's support process before graduation.`,
  },
};

export const SWEDEN_BOOK_GUIDES = Object.values(SWEDEN_GUIDES).map(({ id, slug, title, shortTitle, badge }) => ({ id, vol: `GUIDE ${id}`, slug, title, shortTitle, badge }));
