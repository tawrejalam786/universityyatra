const common = {
  heroImage: "/images/hero/study-in-poland.png",
  pillColors: [{ label: "POLAND", bg: "#D7F77D", text: "#0C337B" }],
};

export const POLAND_GUIDES = {
  "study-in-poland": {
    ...common, id: "01", slug: "study-in-poland", title: "Study in Poland", shortTitle: "Education Pathways", badge: "Degrees and intakes", tagline: "Explore bachelor’s and master’s pathways in Poland",
    markdown: `# Study in Poland

Explore 42 English-taught programs at two universities, with campuses in Warsaw, Wroclaw and Rzeszów. Entry requirements depend on the university and course.

## Degree pathways

- 18 listed bachelor's programs last 36 months.
- 14 listed bachelor's programs in engineering and computing last 42 months.
- 10 listed master's programs last 24 months.

## Intake and admission

October is the main intake; selected programs also have a March intake. Check the intake and English test listed for each program, then confirm current requirements with the university.`,
  },
  "cost-of-studying": {
    ...common, id: "02", slug: "cost-of-studying", title: "Cost of Studying in Poland", shortTitle: "Tuition & Study Budget", badge: "Tuition and fees", tagline: "Compare annual tuition in euros",
    markdown: `# Cost of Studying in Poland

The listed annual tuition ranges from EUR 3,000 to EUR 4,950, depending on program and university. Fees may change for later intakes.

## By level

- 32 bachelor's programs: EUR 3,000–4,950 per year.
- 10 master's programs: EUR 3,000–4,750 per year.

## By university

- University of Technology and Arts in Applied Sciences in Warsaw: 32 programs, EUR 3,000–4,000 per year.
- University of Information Technology and Management in Rzeszów: 10 programs, EUR 4,200–4,950 per year.

Wroclaw campus programs are listed at EUR 3,000 or EUR 3,500 per year. The Nursing program in Rzeszów has the highest listed fee. Confirm current tuition and payment deadlines before applying.`,
  },
  "living-and-culture": {
    ...common, id: "03", slug: "living-and-culture", title: "Cost of Living & Culture in Poland", shortTitle: "Living & Culture", badge: "Daily life and budget", tagline: "Plan life in a Polish student city",
    markdown: `# Cost of Living & Culture in Poland

An indicative student budget is PLN 2,500–4,000 per month. Warsaw and Wroclaw may be toward the upper end; Rzeszów is usually lower. Your costs depend on accommodation and lifestyle.

## Example monthly costs

- Student dormitory or shared room: PLN 800–2,000.
- Food: PLN 700–1,200.
- Local transport and phone: PLN 150–250.
- Personal and other expenses: PLN 400–800.

The supplied 2026 content cites a visa funds benchmark of PLN 1,010 per month for living costs, in addition to accommodation, tuition and return travel. Check current immigration requirements. Student work rights depend on residence status and applicable university rules.`,
  },
  "scholarships": {
    ...common, id: "04", slug: "scholarships", title: "Scholarships in Poland for Indian Students", shortTitle: "Scholarships & Funding", badge: "Funding opportunities", tagline: "Explore university and external funding",
    markdown: `# Scholarships in Poland for Indian Students

Scholarships and tuition discounts are limited and subject to university approval. No award or amount is guaranteed.

## Funding routes

- Selected universities may offer merit-based tuition discounts to eligible international students. The reduction depends on the university, program and year.
- Government and external scholarships may cover tuition, living costs or both, depending on the provider's criteria.

University Yatra can help identify opportunities that match your profile and program, and plan application deadlines.`,
  },
  "post-study-work-visa": {
    ...common, id: "05", slug: "post-study-work-visa", title: "Post-Study Work Permit in Poland", shortTitle: "Post-Study Options", badge: "After graduation", tagline: "Understand the temporary residence route",
    markdown: `# Post-Study Work Permit in Poland

As of December 2026, eligible graduates of Polish universities can apply once, directly after graduation, for a temporary residence permit to look for work or start a business.

## Length of stay

The permit may be granted for up to nine months if the applicant meets Polish immigration requirements. A permit or job is not guaranteed.

## Before applying

Check the current rules with the Polish immigration authority and your university. Permit conditions can change, so plan your next steps around the requirements that apply when you graduate.`,
  },
};

export const POLAND_BOOK_GUIDES = Object.values(POLAND_GUIDES).map(({ id, slug, title, shortTitle, badge }) => ({ id, vol: `GUIDE ${id}`, slug, title, shortTitle, badge }));
