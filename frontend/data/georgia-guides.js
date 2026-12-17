const common = {
  heroImage: "/images/hero/study-in-georgia.png",
  pillColors: [{ label: "GEORGIA", bg: "#D7F77D", text: "#0C337B" }],
};

export const GEORGIA_GUIDES = {
  "study-in-georgia": {
    ...common, id: "01", slug: "study-in-georgia", title: "Study in Georgia", shortTitle: "Education Pathways", badge: "Degrees and intakes", tagline: "Explore degrees in Tbilisi and Batumi",
    markdown: `# Study in Georgia

Explore 51 listed programs at nine universities in Tbilisi and Batumi. The page includes 22 bachelor's, 12 integrated medical and dental, and 17 master's programs across business and education, computing, and healthcare.

## Degree routes

- After Class 12: bachelor's programs generally take 36–48 months.
- After Class 12: integrated medical or dental degrees take 60–72 months.
- After a bachelor's degree: master's programs generally take 12–24 months.

Listed intake months are January, February, March, August, September and October. English-test requirements depend on the university and program. All universities listed on this page are private institutions.`,
  },
  "cost-of-studying": {
    ...common, id: "02", slug: "cost-of-studying", title: "Cost of Studying in Georgia", shortTitle: "Tuition & Study Budget", badge: "Tuition and fees", tagline: "Compare annual program fees in USD",
    markdown: `# Cost of Studying in Georgia

Listed tuition ranges from USD 3,300 to USD 10,000 per year. Most bachelor's and master's programs are priced between USD 3,300 and USD 7,500, and integrated medical or dental degrees between USD 4,500 and USD 7,000.

## University ranges

- Georgian National University SEU: USD 3,500–7,450 per year.
- International Black Sea University: USD 3,900–5,800.
- New Vision University: USD 4,500–7,000.
- Caucasus University: USD 5,000–10,000.
- Caucasus International University: USD 3,300–6,000.
- Webster University Tbilisi: USD 8,900–9,600.
- Alte University: USD 4,500–5,950.
- Avicenna – Batumi Medical University: USD 4,900.
- Tbilisi Medical Academy: USD 7,000.

Fees are indicative and can change. The university confirms the final amount before enrolment.`,
  },
  "living-and-culture": {
    ...common, id: "03", slug: "living-and-culture", title: "Cost of Living & Culture in Georgia", shortTitle: "Living & Culture", badge: "Daily life and budget", tagline: "Plan life in Tbilisi or Batumi",
    markdown: `# Cost of Living & Culture in Georgia

An estimated student budget is USD 450–800 monthly. Tbilisi can be more expensive than Batumi.

## Example monthly costs

- Shared accommodation or student housing: USD 180–350.
- Food and groceries: USD 150–220.
- Local transport: USD 15–30.
- Utilities, mobile and internet: USD 40–70.
- Personal and other expenses: USD 60–130.

For a study residence permit, students need to show sufficient funds for tuition and living costs. Confirm the current evidence and amount with Georgian authorities when applying.

Georgia changed work-authorisation rules in 2026. Do not assume a study permit includes work rights; check the current requirements before accepting paid work.

Georgia sits between Europe and Asia, with Tbilisi's urban culture and Batumi's Black Sea coast offering different student settings.`,
  },
  "scholarships": {
    ...common, id: "04", slug: "scholarships", title: "Scholarships in Georgia for Indian Students", shortTitle: "Scholarships & Funding", badge: "Funding opportunities", tagline: "Explore university merit and program discounts",
    markdown: `# Scholarships in Georgia for Indian Students

Some listed universities may offer merit-based or program-specific fee discounts for international students. Availability and amount depend on the university, program, intake and your academic profile.

Awards require university approval and are not guaranteed. University Yatra can help you check eligibility and prepare scholarship documents alongside your application.`,
  },
  "post-study-work-visa": {
    ...common, id: "05", slug: "post-study-work-visa", title: "Post-Study Work Permit in Georgia", shortTitle: "Post-Study Options", badge: "After graduation", tagline: "Understand current stay and work rules",
    markdown: `# Post-Study Work Permit in Georgia

As of December 2026, options to stay and work after studies depend on your program and Georgian immigration and labour rules. Georgia introduced new work-authorisation rules in 2026, so confirm the current right-to-work and residence requirements before graduation.

Approval or employment is not guaranteed. Your chosen university and the relevant Georgian authorities can confirm the latest process.`,
  },
};

export const GEORGIA_BOOK_GUIDES = Object.values(GEORGIA_GUIDES).map(({ id, slug, title, shortTitle, badge }) => ({ id, vol: `GUIDE ${id}`, slug, title, shortTitle, badge }));
