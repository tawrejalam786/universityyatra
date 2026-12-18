const common = { heroImage: "/images/hero/study-in-kazakhstan.png", pillColors: [{ label: "KAZAKHSTAN", bg: "#D7F77D", text: "#0C337B" }] };
export const KAZAKHSTAN_GUIDES = {
  "study-in-kazakhstan": { ...common, id: "01", slug: "study-in-kazakhstan", title: "Study in Kazakhstan", shortTitle: "Education Pathways", badge: "Degrees and intakes", tagline: "Explore programs at Narxoz University in Almaty", markdown: `# Study in Kazakhstan

This page lists 23 programs at Narxoz University in Almaty: 15 bachelor's degrees taking 48 months and eight master's degrees taking 24 months. Fields include business, management, hospitality, computing, engineering and law.

Selected programs list dual-degree partners in the UK, Germany or USA; confirm the exact terms with Narxoz. Listed intakes are January, February and September, depending on the program. English-test and entry requirements vary by course.` },
  "cost-of-studying": { ...common, id: "02", slug: "cost-of-studying", title: "Cost of Studying in Kazakhstan", shortTitle: "Tuition & Study Budget", badge: "Tuition and fees", tagline: "Compare annual Narxoz program fees", markdown: `# Cost of Studying in Kazakhstan

Listed tuition ranges from USD 3,720 to USD 12,000 per year. Most bachelor's programs cost USD 3,720–5,400 and master's programs USD 5,200–5,600. The dual-degree Digital Engineering program with Illinois Institute of Technology is listed at USD 12,000.

Fees are indicative and can change. Narxoz confirms the final amount before enrolment.` },
  "living-and-culture": { ...common, id: "03", slug: "living-and-culture", title: "Cost of Living & Culture in Kazakhstan", shortTitle: "Living & Culture", badge: "Daily life and budget", tagline: "Plan life in Almaty", markdown: `# Cost of Living & Culture in Kazakhstan

University Yatra estimates a monthly student budget of USD 325–660 in Almaty:

- Hostel or shared flat: USD 150–350.
- Food: USD 120–200.
- Local transport: USD 15–30.
- Phone, internet and other expenses: USD 40–80.

Almaty sits near the Trans-Ili Alatau mountains. Kazakh and Russian are widely used in daily life; winters are cold. Visa financial evidence and student work conditions can change. Confirm the current rules with Kazakhstan authorities before making financial plans.` },
  "scholarships": { ...common, id: "04", slug: "scholarships", title: "Scholarships in Kazakhstan for Indian Students", shortTitle: "Scholarships & Funding", badge: "Funding opportunities", tagline: "Check current Narxoz and external awards", markdown: `# Scholarships in Kazakhstan for Indian Students

Scholarship availability and amounts depend on the university, program, intake and external scheme. No award amount was supplied for the listed programs.

University Yatra can check current merit and external options and help prepare an application. Awards are subject to provider approval and are not guaranteed.` },
  "post-study-work-visa": { ...common, id: "05", slug: "post-study-work-visa", title: "Post-Study Work Permit in Kazakhstan", shortTitle: "Post-Study Options", badge: "After graduation", tagline: "Check current stay and work rules", markdown: `# Post-Study Work Permit in Kazakhstan

Rules on staying or working after graduation are set by Kazakhstan's immigration authorities and may change. A student visa does not itself establish post-study work eligibility.

Confirm the latest residence and work requirements with the relevant authorities and Narxoz before planning your next step. Approval or employment is not guaranteed.` }
};
export const KAZAKHSTAN_BOOK_GUIDES = Object.values(KAZAKHSTAN_GUIDES).map(({ id, slug, title, shortTitle, badge }) => ({ id, vol: `GUIDE ${id}`, slug, title, shortTitle, badge }));
