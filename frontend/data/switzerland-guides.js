const common = {
  heroImage: "/images/hero/study-in-switzerland.png",
  pillColors: [{ label: "SWITZERLAND", bg: "#D7F77D", text: "#0C337B" }],
};

export const SWITZERLAND_GUIDES = {
  "study-in-switzerland": {
    ...common, id: "01", slug: "study-in-switzerland", title: "Study in Switzerland", shortTitle: "Education Pathways", badge: "Degrees and intakes", tagline: "Explore degree and diploma pathways in Switzerland",
    markdown: `# Study in Switzerland

Explore 66 English-taught programs at sixteen Swiss institutes. Entry requirements, application dates and intake months vary by institute and course.

## Degree and diploma pathways

- 23 bachelor's programs, generally 36 or 48 months. One Culinary Arts program is a one-year final-year entry.
- 26 master's programs, lasting 12 to 24 months.
- 10 undergraduate diploma or certificate programs, usually 12 months.
- 7 postgraduate diploma programs, usually 12 months.

Check the listed intake and English test for each program, then confirm the current requirements with the institute before applying.`,
  },
  "cost-of-studying": {
    ...common, id: "02", slug: "cost-of-studying", title: "Cost of Studying in Switzerland", shortTitle: "Tuition & Study Budget", badge: "Tuition and fees", tagline: "Compare annual tuition in Swiss francs",
    markdown: `# Cost of Studying in Switzerland

Listed annual tuition ranges from CHF 9,660 to CHF 70,000, depending on institute and program. Fees can change for later intakes.

## By program level

- Bachelor's: CHF 12,900–70,000 per year.
- Master's: CHF 14,000–40,200 per year.
- Undergraduate diploma or certificate: CHF 9,660–36,000 per year.
- Postgraduate diploma: CHF 13,690–29,800 per year.

Several programs are listed at CHF 35,000 or below. The higher fees are associated with four-year hospitality bachelor's programs in Montreux and Crans-Montana. Confirm tuition and payment deadlines with the institute before applying.`,
  },
  "living-and-culture": {
    ...common, id: "03", slug: "living-and-culture", title: "Cost of Living & Culture in Switzerland", shortTitle: "Living & Culture", badge: "Daily life and budget", tagline: "Plan student life in a Swiss campus city",
    markdown: `# Cost of Living & Culture in Switzerland

An indicative student budget is CHF 1,800–3,000 per month. Geneva and Montreux can be toward the higher end, while smaller campus towns may cost less.

## Example monthly costs

- Shared room or student residence: CHF 750–1,400.
- Food: CHF 350–600.
- Mandatory health insurance: CHF 300–400.
- Local transport and phone: CHF 80–150.
- Personal and other expenses: CHF 150–300.

The supplied 2026 content says Swiss authorities usually ask for about CHF 21,000 per year in living funds; the exact amount depends on the canton and may be required again at renewal. Check current rules before applying.

Student work rights depend on permit, canton and institute. Non-EU/EFTA students generally cannot work during their first six months and may later work up to 15 hours a week during term with permission.`,
  },
  "scholarships": {
    ...common, id: "04", slug: "scholarships", title: "Scholarships in Switzerland for Indian Students", shortTitle: "Scholarships & Funding", badge: "Funding opportunities", tagline: "Explore institute scholarships and discounts",
    markdown: `# Scholarships in Switzerland for Indian Students

Selected Swiss institutes offer merit-based scholarships or tuition discounts. The supplied shortlist gives indicative averages of about CHF 1,000–10,500 per year, depending on institute and program. Not every program offers an award.

## Funding routes

- Institute merit scholarships may reduce tuition for eligible international students. Amounts and criteria vary by institute, program and year.
- Government and external scholarships may be available to students who meet a provider's criteria, but do not cover every program.

Scholarships are subject to institute approval and are never guaranteed. Check eligibility and deadlines before including an award in your budget.`,
  },
  "post-study-work-visa": {
    ...common, id: "05", slug: "post-study-work-visa", title: "Post-Study Work Permit in Switzerland", shortTitle: "Post-Study Options", badge: "After graduation", tagline: "Understand the job-search permit route",
    markdown: `# Post-Study Work Permit in Switzerland

As of December 2026, eligible graduates of Swiss degree programs may apply to the cantonal migration office for a permit to look for work.

## Length and eligibility

The permit may last up to six months. Eligibility depends on the institute, program level and canton; shorter diploma or certificate programs may not qualify. Approval and employment are not guaranteed.

Check current cantonal immigration guidance and your institute's support process before graduation.`,
  },
};

export const SWITZERLAND_BOOK_GUIDES = Object.values(SWITZERLAND_GUIDES).map(({ id, slug, title, shortTitle, badge }) => ({ id, vol: `GUIDE ${id}`, slug, title, shortTitle, badge }));
