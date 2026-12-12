const common = {
  heroImage: "/images/hero/study-in-italy.png",
  pillColors: [{ label: "ITALY", bg: "#D7F77D", text: "#0C337B" }],
};

export const ITALY_GUIDES = {
  "study-in-italy": {
    ...common, id: "01", slug: "study-in-italy", title: "Study in Italy", shortTitle: "Education Pathways", badge: "Degrees and intakes", tagline: "Find your academic pathway in Italy",
    markdown: `# Study in Italy

Italy offers bachelor's and master's pathways at public universities and specialist schools. The 64 listed programs span business, design, engineering, technology, health and law. Most are taught in English; the listed Link Campus health programs are taught in Italian.

## Education pathways

A bachelor's degree usually takes three years. Medicine and Surgery takes six years, while the listed Marist University bachelor's degree takes four. Master's duration varies from about 9 to 24 months. Public university master's degrees generally take two years; many private school programs take 9–12 months.

## Admission and language

Many universities require pre-enrolment through Universitaly before the visa application. Art, design and fashion schools may use different enrolment steps. English tests and other requirements depend on the institution and program. An English test waiver, where offered, depends on your profile and university criteria.

## Intakes

September and October are the main intakes. Some schools also offer November, January, February or April. Check the course card and confirm the current intake with the institution.`,
  },
  "cost-of-studying": {
    ...common, id: "02", slug: "cost-of-studying", title: "Cost of Studying in Italy", shortTitle: "Tuition & Study Budget", badge: "Tuition and fees", tagline: "Plan your Italy study budget",
    markdown: `# Cost of Studying in Italy

The listed tuition ranges from €470 to €26,800 per year. Public university options cost substantially less: the listed University of Padua programs are €2,739–€2,950, and the University of Molise program is €470. Private institutions vary by course. Marist University Florence is the sole exception to the EUR display, with its fee listed in USD.

## Application costs

Some institutions charge an application fee, including €61 at the University of Padua, €100 at DOMUS Academy and €150 at LUISS Guido Carli and Raffles Milano. Confirm the current amount and refund terms before paying.

## Visa funds

For the 2026/27 and 2027/28 university-enrolment student visas, Italy's foreign ministry states a minimum of €10,179.85 per year in financial resources. The funds must be lawful and traceable. This proof is separate from tuition and should not be treated as a complete living budget.

Tuition and visa requirements can change; verify the institution's fee schedule and current consular checklist before applying.`,
  },
  "living-and-culture": {
    ...common, id: "03", slug: "living-and-culture", title: "Cost of Living & Culture in Italy", shortTitle: "Living & Culture", badge: "Daily life and budget", tagline: "Prepare for student life in Italy",
    markdown: `# Cost of Living & Culture in Italy

Monthly costs depend on the city and accommodation. The document's shared-flat budgets are around €930–€1,400 in Milan, €800–€1,250 in Rome, €800–€1,200 in Florence and €700–€900 in Padua. Include rent, food, transport and personal costs. Many universities also run lower-cost canteens.

## Daily life

Italy's student cities offer regional food, culture and convenient rail travel. Learning basic Italian helps with everyday errands and part-time work even if your program is taught in English.

## Working during study

An eligible student residence permit generally allows work for up to 20 hours a week and 1,040 hours in a year. Check the conditions of your own permit and keep your study plan financially viable without relying on part-time earnings.`,
  },
  scholarships: {
    ...common, id: "04", slug: "scholarships", title: "Scholarships in Italy for Indian Students", shortTitle: "Scholarships & Funding", badge: "Funding opportunities", tagline: "Explore possible tuition support",
    markdown: `# Scholarships in Italy for Indian Students

Average scholarships listed for some programs range from about €1,700 to €7,000 a year. The figure varies by university and program, is indicative, and is subject to institutional approval. No award is guaranteed.

## University awards

Several private institutions list an average scholarship for particular courses. Compare each program's published criteria, application deadlines and documents. Do not assume the listed average will be your award.

## Regional right-to-study grants

Regional DSU grants can be open to non-EU students at public universities on the basis of family income and assets. Students with family finances abroad may need an ISEE Parificato. Depending on the region, support may include cash, meals, accommodation or a tuition exemption. Your counsellor can help identify routes suited to your chosen program.`,
  },
  "post-study-work-visa": {
    ...common, id: "05", slug: "post-study-work-visa", title: "Post-Study Work Permit in Italy", shortTitle: "Post-Study Options", badge: "After graduation", tagline: "Understand the job-search permit pathway",
    markdown: `# Post-Study Work Permit in Italy

Eligible non-EU graduates of an Italian degree may apply to convert their study residence permit into a job-search permit, known as permesso per attesa occupazione, for up to 12 months.

## Who may qualify

The pathway may cover graduates of a Laurea, Laurea Magistrale, qualifying first- or second-level specialising master's degree, or PhD. Short certificates and non-accredited diplomas do not qualify. Check the exact qualification awarded by your course.

## Timing and next steps

Apply before your study permit expires; some universities advise beginning about two months earlier. The job-search permit allows you to remain in Italy while seeking work or preparing self-employment and is not renewable. After a job offer, conversion to a work permit may be possible under the rules in force at the time. Confirm current immigration conditions before relying on this pathway.`,
  },
};

export const ITALY_BOOK_GUIDES = Object.values(ITALY_GUIDES).map(({ id, slug, title, shortTitle, badge }) => ({ id, vol: `GUIDE ${id}`, slug, title, shortTitle, badge }));
