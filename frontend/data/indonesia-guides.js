const common = {
  heroImage: "/images/hero/study-in-indonesia.png",
  pillColors: [{ label: "INDONESIA", bg: "#D7F77D", text: "#0C337B" }],
};
export const INDONESIA_GUIDES = {
  "study-in-indonesia": {
    ...common, id: "01", slug: "study-in-indonesia", title: "Study in Indonesia", shortTitle: "Education Pathways", badge: "Degrees and intakes", tagline: "Explore programs in Surabaya and Bandung",
    markdown: `# Study in Indonesia

Explore 13 listed programs at two international campuses. After Class 12, the 11 listed bachelor's programs take 36 months. After a bachelor's degree, the two listed master's programs take 24 months.

Western Sydney University Indonesia in Surabaya lists an August intake; Deakin University Lancaster University Indonesia in Bandung lists a September intake. English-test and entry requirements depend on the course and university.`,
  },
  "cost-of-studying": {
    ...common, id: "02", slug: "cost-of-studying", title: "Cost of Studying in Indonesia", shortTitle: "Tuition & Study Budget", badge: "Tuition and fees", tagline: "Compare annual program fees in IDR",
    markdown: `# Cost of Studying in Indonesia

Listed annual tuition ranges from IDR 137,500,000 to IDR 185,068,800.

- Western Sydney University Indonesia: IDR 137,500,000–167,000,000 per year.
- Deakin University Lancaster University Indonesia: IDR 156,151,800–185,068,800 per year.

Fees are indicative and can change. Confirm the final amount with the university before enrolling.`,
  },
  "living-and-culture": {
    ...common, id: "03", slug: "living-and-culture", title: "Cost of Living & Culture in Indonesia", shortTitle: "Living & Culture", badge: "Daily life and budget", tagline: "Plan life in Surabaya or Bandung",
    markdown: `# Cost of Living & Culture in Indonesia

An estimated student budget is IDR 5,000,000–10,000,000 per month.

- Shared accommodation or student housing: IDR 2,000,000–4,500,000.
- Food and groceries: IDR 1,500,000–2,500,000.
- Local transport: IDR 400,000–800,000.
- Utilities, mobile and internet: IDR 400,000–700,000.
- Personal expenses: IDR 700,000–1,500,000.

Surabaya is a large business city in East Java; Bandung is a cooler city in West Java. Bahasa Indonesia is the national language, while the international campuses teach in English. Visa, stay-permit, financial evidence and work rules can change; confirm them with Indonesian immigration and your university before applying or working.`,
  },
  "scholarships": {
    ...common, id: "04", slug: "scholarships", title: "Scholarships in Indonesia for Indian Students", shortTitle: "Scholarships & Funding", badge: "Funding opportunities", tagline: "Check merit and program discounts",
    markdown: `# Scholarships in Indonesia for Indian Students

Universities may offer merit-based or program-specific tuition discounts for international students. Availability and amount depend on the university, program, intake and your academic profile.

Awards need university approval and are not guaranteed. University Yatra can help you check eligibility and prepare your application.`,
  },
  "post-study-work-visa": {
    ...common, id: "05", slug: "post-study-work-visa", title: "Post-Study Work Permit in Indonesia", shortTitle: "Post-Study Options", badge: "After graduation", tagline: "Check current stay and work rules",
    markdown: `# Post-Study Work Permit in Indonesia

Options to stay and work after study depend on your visa, stay permit and current Indonesian immigration and labour rules. Study permission does not itself establish post-study work eligibility.

Confirm the latest requirements with Indonesian immigration and your university before making plans. Approval and employment are not guaranteed.`,
  },
};
export const INDONESIA_BOOK_GUIDES = Object.values(INDONESIA_GUIDES).map(({ id, slug, title, shortTitle, badge }) => ({ id, vol: `GUIDE ${id}`, slug, title, shortTitle, badge }));
