const common = {
  heroImage: "/images/hero/study-in-croatia.png",
  pillColors: [{ label: "CROATIA", bg: "#D7F77D", text: "#0C337B" }],
};

export const CROATIA_GUIDES = {
  "study-in-croatia": {
    ...common, id: "01", slug: "study-in-croatia", title: "Study in Croatia", shortTitle: "Education Pathways", badge: "Degrees and intakes", tagline: "Explore RIT Croatia programs in Zagreb and Dubrovnik",
    markdown: `# Study in Croatia

RIT Croatia offers four programs on this page: three bachelor's degrees and one master's degree. All four list a September intake and IELTS 6.5. Confirm the current entry requirements for the program you choose.

## After Class 12

Choose from Global Business Management in Zagreb, Hospitality and Tourism Management in Dubrovnik, or Cybersecurity in Zagreb. Each listed bachelor's degree lasts 48 months.

## After a Bachelor's degree

The MS in Organizational Leadership and Innovation is offered in Dubrovnik and lasts 24 months.`,
  },
  "cost-of-studying": {
    ...common, id: "02", slug: "cost-of-studying", title: "Cost of Studying in Croatia", shortTitle: "Tuition & Study Budget", badge: "Tuition and fees", tagline: "Compare RIT Croatia tuition in euros",
    markdown: `# Cost of Studying in Croatia

Tuition on this page is EUR 8,800 per year for each of the three bachelor's programs and EUR 17,500 per year for the master's program.

These fees are indicative and can change. RIT Croatia confirms the final fee and payment schedule before you enrol. Add living costs, insurance and travel to your budget.`,
  },
  "living-and-culture": {
    ...common, id: "03", slug: "living-and-culture", title: "Cost of Living & Culture in Croatia", shortTitle: "Living & Culture", badge: "Daily life and budget", tagline: "Plan life in Zagreb or Dubrovnik",
    markdown: `# Cost of Living & Culture in Croatia

An estimated student budget is EUR 650–1,200 per month. Zagreb is usually toward the lower end; rent in Dubrovnik can cost more.

## Example monthly expenses

- Shared accommodation: EUR 300–700.
- Food and groceries: EUR 200–300.
- Local transport: EUR 15–40.
- Phone, internet and personal expenses: EUR 60–120.
- Health insurance and miscellaneous: EUR 40–80.

For a student residence permit, prepare proof of sufficient means, health insurance and accommodation. The exact funds requirement can change, so confirm it with the relevant Croatian authority when applying.

Under Croatia's 2026 rules, eligible students with temporary stay for study may work up to 25 hours weekly, subject to the applicable student work rules. Confirm your permit conditions before planning to work.

Croatia uses the euro and is in the EU and Schengen area. Zagreb is a capital city and university hub; Dubrovnik offers a coastal setting and a strong tourism sector.`,
  },
  "scholarships": {
    ...common, id: "04", slug: "scholarships", title: "Scholarships in Croatia for Indian Students", shortTitle: "Scholarships & Funding", badge: "Funding opportunities", tagline: "Explore RIT Croatia scholarships and external funding",
    markdown: `# Scholarships in Croatia for Indian Students

RIT Croatia lists indicative average scholarships of EUR 2,000 for the Global Business Management and Hospitality and Tourism Management bachelor's programs, and EUR 5,000 for the MS in Organizational Leadership and Innovation. No average is listed for the Cybersecurity bachelor's program.

These are averages, subject to university approval and not guaranteed. External funding may also be available if you meet the provider's criteria. University Yatra can help you check eligibility and prepare the required documents.`,
  },
  "post-study-work-visa": {
    ...common, id: "05", slug: "post-study-work-visa", title: "Post-Study Work Permit in Croatia", shortTitle: "Post-Study Options", badge: "After graduation", tagline: "Understand residence options after your studies",
    markdown: `# Post-Study Work Permit in Croatia

As of December 2026, a graduate who wants to stay in Croatia after studying must apply to change residence status, for example to a work or business permit. Approval depends on factors such as a job offer or business plan and the Croatian authorities' decision.

Nothing is guaranteed. Check the current conditions with the Croatian authorities before graduation.`,
  },
};

export const CROATIA_BOOK_GUIDES = Object.values(CROATIA_GUIDES).map(({ id, slug, title, shortTitle, badge }) => ({ id, vol: `GUIDE ${id}`, slug, title, shortTitle, badge }));
