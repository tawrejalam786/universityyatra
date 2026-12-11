const common = { heroImage: "/images/hero/study-in-spain.png", pillColors: [{ label: "SPAIN", bg: "#D7F77D", text: "#0C337B" }] };

export const SPAIN_GUIDES = {
  "study-in-spain": { ...common, id: "01", slug: "study-in-spain", title: "Study in Spain", shortTitle: "Education Pathways", badge: "Degrees and intakes", tagline: "Find your academic pathway in Spain", markdown: `# Study in Spain

Spain offers bachelor's and master's pathways across business, design, technology and healthcare. Choose based on your profile, language, city, budget and career goals.

## Education pathways

Bachelor's degrees usually take four years; Dentistry takes five. Listed master's programs commonly take 9–18 months. Saint Louis University Madrid Campus has a pathway to start in Madrid and finish at its St. Louis campus, subject to program rules.

## Intakes

September and October are the main intakes. Some programs offer November, January or March starts. Check the specific course before applying.` },
  "cost-of-studying": { ...common, id: "02", slug: "cost-of-studying", title: "Cost of Studying in Spain", shortTitle: "Tuition & Study Budget", badge: "Tuition and fees", tagline: "Plan your Spain study budget", markdown: `# Cost of Studying in Spain

Indicative annual tuition for the listed programs is about €10,000–€27,000. Bachelor's courses are about €13,680–€27,000, many around €13,680–€17,000. Master's courses are about €10,000–€24,000, many around €17,000–€22,000.

Many listed institutions waive the application fee. An offer may require a deposit, with terms set by the institution. Budget separately for housing, food, transport, insurance and visa costs. Confirm current fees and payment schedules before applying.` },
  "living-and-culture": { ...common, id: "03", slug: "living-and-culture", title: "Cost of Living & Culture in Spain", shortTitle: "Living & Culture", badge: "Daily life and budget", tagline: "Prepare for student life in Spain", markdown: `# Cost of Living & Culture in Spain

Madrid and Barcelona may require roughly €950–€1,500 per month. Valencia may be around €700–€1,200. Actual spending depends on housing and lifestyle.

## Visa funds and insurance

The source document gives a 2026 student visa planning figure of €600 per month, or €7,200 for twelve months. This is a visa funds figure, not a full living budget. Qualifying health insurance without co-payments is also needed. Check current requirements before applying.

Eligible students may work up to 30 hours per week while studying, subject to their authorization conditions.` },
  scholarships: { ...common, id: "04", slug: "scholarships", title: "Scholarships in Spain for Indian Students", shortTitle: "Scholarships & Funding", badge: "Funding opportunities", tagline: "Explore possible tuition support", markdown: `# Scholarships in Spain for Indian Students

Some listed programs may offer indicative tuition awards of about €1,500–€2,600, roughly 10–22% of tuition. Availability and amounts depend on the institution, program and applicant profile.

Apply early with complete academic records and check each institution's criteria and deadlines. Awards require institutional approval and are not guaranteed. Plan your finances without assuming a scholarship.` },
  "post-study-work-visa": { ...common, id: "05", slug: "post-study-work-visa", title: "Post-Study Options in Spain", shortTitle: "Post-Study Options", badge: "After graduation", tagline: "Understand the job-search pathway", markdown: `# Post-Study Options in Spain

Eligible graduates with a bachelor's degree or higher may be able to apply for a job-search residence authorization lasting up to 24 months.

## Work rights

The job-search authorization provides time to seek work or prepare a business project. It does not itself grant permission to work. A separate authorization is required before employment begins.

Eligibility and immigration rules can change. Verify current conditions with the relevant Spanish authorities.` },
};

export const SPAIN_BOOK_GUIDES = Object.values(SPAIN_GUIDES).map(({ id, slug, title, shortTitle, badge }) => ({ id, vol: `GUIDE ${id}`, slug, title, shortTitle, badge }));
