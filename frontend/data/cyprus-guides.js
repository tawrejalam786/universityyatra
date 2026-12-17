const common = {
  heroImage: "/images/hero/study-in-cyprus.png",
  pillColors: [{ label: "CYPRUS", bg: "#D7F77D", text: "#0C337B" }],
};

export const CYPRUS_GUIDES = {
  "study-in-cyprus": {
    ...common, id: "01", slug: "study-in-cyprus", title: "Study in Cyprus", shortTitle: "Education Pathways", badge: "Degrees and intakes", tagline: "Explore degree pathways across four Cyprus universities",
    markdown: `# Study in Cyprus

Explore 75 programs at four universities: 45 bachelor's and integrated programs, one associate diploma, and 29 master's programs. Fields include business, law, engineering, computing and healthcare.

## Degree routes

- After Class 12: bachelor's degrees generally take 48 months. Integrated architecture, pharmacy and medicine programs take 60–72 months.
- After Class 12: one associate diploma at Altinbas Cyprus University in Northern Cyprus takes 24 months.
- After a bachelor's degree: master's programs generally take 12–24 months. The Graduate Entry MD takes 60 months.

Listed intakes include January, February, September and October, depending on the program. English tests and other requirements vary by university.

Altinbas Cyprus University is in Northern Cyprus, where entry and study-permit rules differ from those of the Republic of Cyprus.`,
  },
  "cost-of-studying": {
    ...common, id: "02", slug: "cost-of-studying", title: "Cost of Studying in Cyprus", shortTitle: "Tuition & Study Budget", badge: "Tuition and fees", tagline: "Compare annual tuition across Cyprus programs",
    markdown: `# Cost of Studying in Cyprus

Listed annual tuition ranges from EUR 2,499 to EUR 25,000. Most bachelor's programs are between EUR 9,000 and EUR 11,700; most master's programs are between EUR 6,000 and EUR 10,500. Medicine costs more.

## By university

- University of Nicosia: EUR 9,660–25,000 per year, depending on program.
- UCLan Cyprus: EUR 6,333–10,500 per year.
- Frederick University Cyprus: EUR 6,000–9,300 per year.
- Altinbas Cyprus University (Northern Cyprus): EUR 2,499 listed per year. Confirm the actual payable fee and any scholarship conditions with the university.

Fees are indicative and may change. The university confirms the final fee before enrolment.`,
  },
  "living-and-culture": {
    ...common, id: "03", slug: "living-and-culture", title: "Cost of Living & Culture in Cyprus", shortTitle: "Living & Culture", badge: "Daily life and budget", tagline: "Plan student life in Pyla, Nicosia or Limassol",
    markdown: `# Cost of Living & Culture in Cyprus

An estimated student budget is EUR 750–1,300 monthly. Nicosia and Limassol may cost more than smaller towns such as Pyla.

## Example monthly costs

- Shared accommodation or student housing: EUR 350–650.
- Food and groceries: EUR 200–300.
- Local transport: EUR 30–60.
- Utilities, mobile and internet: EUR 70–120.
- Personal and other expenses: EUR 100–170.

Indian students need to show sufficient funds for tuition and living costs. The Republic of Cyprus migration authority confirms the current amount and evidence required when you apply.

For eligible students in the Republic of Cyprus, employment is limited to 20 hours weekly during classes and 38 hours during breaks, subject to applicable conditions and labour approval. Northern Cyprus has separate work and permit rules.

The Republic of Cyprus uses Greek and the euro; Northern Cyprus uses Turkish. English is widely used in universities and many daily settings.`,
  },
  "scholarships": {
    ...common, id: "04", slug: "scholarships", title: "Scholarships in Cyprus for Indian Students", shortTitle: "Scholarships & Funding", badge: "Funding opportunities", tagline: "Explore merit and program-specific awards",
    markdown: `# Scholarships in Cyprus for Indian Students

Selected universities offer merit-based and program-specific scholarships. The supplied university data gives indicative averages of about EUR 1,500–3,000 yearly for selected UCLan Cyprus master's programs, including around EUR 1,500 for the MBA and EUR 3,000 for MSc Human Resource Management.

Availability, amount and eligibility vary by program and intake. Awards need university approval and are not guaranteed. University Yatra can help you review criteria and prepare documents.`,
  },
  "post-study-work-visa": {
    ...common, id: "05", slug: "post-study-work-visa", title: "Post-Study Work Permit in Cyprus", shortTitle: "Post-Study Options", badge: "After graduation", tagline: "Understand stay and work options after study",
    markdown: `# Post-Study Work Permit in Cyprus

As of December 2026, options to stay and work after studies depend on your university, program level and the current rules of the Republic of Cyprus Migration Department. Approval or employment is not guaranteed.

Altinbas Cyprus University is in Northern Cyprus, where separate entry, residence and work rules apply. Check the current rules for your specific campus and program before you apply.`,
  },
};

export const CYPRUS_BOOK_GUIDES = Object.values(CYPRUS_GUIDES).map(({ id, slug, title, shortTitle, badge }) => ({ id, vol: `GUIDE ${id}`, slug, title, shortTitle, badge }));
