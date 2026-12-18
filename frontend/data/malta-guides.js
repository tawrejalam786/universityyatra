const common = {
  heroImage: "/images/hero/study-in-malta.png",
  pillColors: [{ label: "MALTA", bg: "#D7F77D", text: "#0C337B" }],
};

export const MALTA_GUIDES = {
  "study-in-malta": {
    ...common, id: "01", slug: "study-in-malta", title: "Study in Malta", shortTitle: "Education Pathways", badge: "Degrees and intakes", tagline: "Explore degree and diploma routes in Malta",
    markdown: `# Study in Malta

This page lists 119 programs at ten institutes: 32 bachelor's, 39 master's and 48 diploma or certificate programs. Fields include business and hospitality, computing and engineering, healthcare, and law and compliance.

Bachelor's programs include year-two entry and top-up routes. Most full degrees take 30–42 months, while the listed MBBS takes 60 months. Master's programs take 12–21 months; diplomas and certificates generally take 12–24 months.

Intakes vary by program throughout the year. Confirm your course's entry and English-test requirements with its institute.`,
  },
  "cost-of-studying": {
    ...common, id: "02", slug: "cost-of-studying", title: "Cost of Studying in Malta", shortTitle: "Tuition & Study Budget", badge: "Tuition and fees", tagline: "Compare annual program fees in EUR",
    markdown: `# Cost of Studying in Malta

Listed annual tuition ranges from EUR 5,000 to EUR 39,500. Most programs cost EUR 5,000–12,000. The Queen Mary University of London Malta MBBS is the highest listed fee at EUR 39,500 per year.

## Indicative institute ranges

- College de Paris Malta: EUR 5,000–12,000.
- Global Business School: EUR 5,000–10,000.
- Global College Malta: EUR 6,100–14,000.
- IDEA College Malta: EUR 5,818–12,000.
- LearnKey Institute: EUR 5,500–7,500.
- Saint Martin's Institute: EUR 6,696.
- European Global Institute of Innovation & Technology: EUR 6,500–7,500.
- eie European Business School: EUR 7,500.
- La Vallette Institute: EUR 5,500–7,000.
- Queen Mary University of London, Malta: EUR 39,500.

Fees are indicative and can change. The institute confirms the final fee before enrolment.`,
  },
  "living-and-culture": {
    ...common, id: "03", slug: "living-and-culture", title: "Cost of Living & Culture in Malta", shortTitle: "Living & Culture", badge: "Daily life and budget", tagline: "Plan a monthly student budget",
    markdown: `# Cost of Living & Culture in Malta

University Yatra estimates EUR 710–1,210 per month for a single student, depending on town and housing:

- Shared accommodation or residence: EUR 400–700.
- Food and groceries: EUR 200–300.
- Local transport: EUR 30–60.
- Phone, internet and other expenses: EUR 80–150.

English and Maltese are official languages. Valletta and nearby towns offer historic streets, Mediterranean food and coastal life.

Non-EU students must check the current long-stay visa and residence-permit process with Malta's authorities. Financial evidence, insurance and any work permission depend on current rules and individual circumstances.`,
  },
  "scholarships": {
    ...common, id: "04", slug: "scholarships", title: "Scholarships in Malta for Indian Students", shortTitle: "Scholarships & Funding", badge: "Funding opportunities", tagline: "Check merit and early-application discounts",
    markdown: `# Scholarships in Malta for Indian Students

Some institutes may offer merit awards, early-application discounts or bursaries for international applicants. Availability and value depend on the institute, program, intake and academic profile.

No fixed scholarship amount was provided for the listed programs. University Yatra can help check current eligibility and prepare applications. Awards are subject to institute approval and are not guaranteed.`,
  },
  "post-study-work-visa": {
    ...common, id: "05", slug: "post-study-work-visa", title: "Post-Study Work Permit in Malta", shortTitle: "Post-Study Options", badge: "After graduation", tagline: "Understand current stay and work rules",
    markdown: `# Post-Study Work Permit in Malta

Options to remain or work after study depend on your course, institute, residence status and Malta's immigration and employment rules at the time. Study permission does not itself guarantee a post-study work permit or employment.

Confirm the current position with Identità, Jobsplus and your institute before making plans.`,
  },
};

export const MALTA_BOOK_GUIDES = Object.values(MALTA_GUIDES).map(({ id, slug, title, shortTitle, badge }) => ({ id, vol: `GUIDE ${id}`, slug, title, shortTitle, badge }));
