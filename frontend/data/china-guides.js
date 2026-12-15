const common = {
  heroImage: "/images/hero/study-in-china.png",
  pillColors: [{ label: "CHINA", bg: "#D7F77D", text: "#0C337B" }],
};

export const CHINA_GUIDES = {
  "study-in-china": {
    ...common, id: "01", slug: "study-in-china", title: "Study in China", shortTitle: "Education Pathways", badge: "Degrees and intakes", tagline: "Choose your English-taught degree",
    markdown: `# Education Pathways in China

The 64 listed English-taught programs cover 37 bachelor's and 27 master's options at the University of Nottingham Ningbo China, Beijing Normal-Hong Kong Baptist University (BNBU) and SKEMA Business School's Suzhou campus.

## Bachelor's degrees

Bachelor's programs at Nottingham Ningbo and BNBU last 48 months, with a September intake. Subjects include engineering, computer science, AI, business, economics and psychology. The listed English requirements range from IELTS 5.5 or PTE 59 at Nottingham Ningbo to IELTS 6 at BNBU.

## Master's degrees

Listed taught and research master's programs usually last 12 to 24 months. Most start in September, while selected SKEMA programs also offer a January intake. SKEMA's Global Executive MBA lasts 20 months and starts in October.

After Class 12, compare bachelor's subjects and cities. After a bachelor's degree, shortlist master's courses by your academic background and career goal. English tests and other entry requirements vary by program; confirm the exact requirement before applying.`,
  },
  "cost-of-studying": {
    ...common, id: "02", slug: "cost-of-studying", title: "Cost of Studying in China", shortTitle: "Tuition & Study Budget", badge: "Tuition and fees", tagline: "Compare costs in the listed currencies",
    markdown: `# Cost of Studying in China

Tuition varies by institution and program. The figures below come from the supplied 2027-28 course shortlist and should be reconfirmed before applying.

## Tuition in CNY

- BNBU bachelor's programs: CNY 110,000 per year.
- University of Nottingham Ningbo China bachelor's programs: CNY 120,000 per year.
- University of Nottingham Ningbo China master's programs: generally CNY 130,000 per year; the listed MSc International Business (Supply Chain Management) is CNY 150,000 per year.

## Tuition in EUR

SKEMA's listed master's tuition ranges from EUR 18,500 to EUR 23,500; its Global Executive MBA is EUR 36,000. The course cards preserve the fees and currencies supplied for each program. Confirm whether a SKEMA figure covers the full program or a particular billing period with the university.

Also plan for accommodation, health insurance, medical checks and visa or residence-permit fees. These costs change, so request an updated budget before you submit your application.`,
  },
  "living-and-culture": {
    ...common, id: "03", slug: "living-and-culture", title: "Cost of Living & Culture in China", shortTitle: "Living & Culture", badge: "Daily life and budget", tagline: "Plan for Ningbo, Zhuhai or Suzhou",
    markdown: `# Cost of Living and Student Life in China

Living costs depend on the city, accommodation and personal spending. The supplied university guides suggest roughly CNY 38,000-65,000 per year for a single student in Ningbo and CNY 3,700-9,600 per month for different lifestyles in Suzhou. For Zhuhai, ask BNBU for current housing prices before fixing your budget.

## Settling in

- Classes in the listed programs are taught in English; basic Mandarin helps with daily life.
- Campus canteens and public transport can help control costs.
- Mobile payments are common, so prepare your phone and banking access before travel.
- International offices can help with arrival and registration.

Student housing at Nottingham Ningbo was listed at about CNY 11,000-20,000 per year, depending on room type. Check current availability and prices with the university.`,
  },
  "scholarships": {
    ...common, id: "04", slug: "scholarships", title: "Scholarships in China for Indian Students", shortTitle: "Scholarships & Funding", badge: "Funding opportunities", tagline: "Explore competitive university awards",
    markdown: `# Scholarships for Indian Students in China

Awards are competitive, subject to university approval and never guaranteed. Check the 2027-28 rules before applying.

## University of Nottingham Ningbo China

The supplied shortlist names the Provost International Excellence Scholarship (up to first-year tuition), Emerging Leaders Scholarship (up to half of first-year tuition), Zhejiang/Ningbo Government Scholarship and academic excellence awards. Eligibility and amounts vary by program and intake.

## BNBU

The supplied 2026 intake terms list entrance awards of up to CNY 110,000, CNY 55,000 or CNY 33,000 per year, depending on academic results, plus a limited housing waiver. Renewal depends on academic performance; BNBU will confirm the new intake's terms.

Ask SKEMA about current awards for your chosen course. The Chinese Government Scholarship is a separate, competitive route offered through official channels.`,
  },
  "post-study-work-visa": {
    ...common, id: "05", slug: "post-study-work-visa", title: "Post-Study Work Permit in China", shortTitle: "Post-Study Options", badge: "After graduation", tagline: "Understand the route from study to work",
    markdown: `# Working in China After Your Degree

China does not provide an automatic post-study work permit for every graduate. To work after study, you generally need a qualifying job offer and an employer-supported work authorisation. The requirements depend on your qualification, employer and city.

## During your studies

Off-campus part-time work or an internship requires your university's approval and the relevant endorsement on your study residence permit. A student visa by itself does not authorise ordinary off-campus work.

## After graduation

Discuss your employment plans with your university's international office before your study residence permit expires. If you secure an eligible job, your employer normally leads the work-permit process. Master's graduates may have routes that differ from bachelor's graduates; local conditions should be checked with the immigration authority.

Rules can change. Check the Chinese National Immigration Administration and the relevant local office before making work or travel decisions.`,
  },
};

export const CHINA_BOOK_GUIDES = Object.values(CHINA_GUIDES).map(({ id, slug, title, shortTitle, badge }) => ({ id, vol: `GUIDE ${id}`, slug, title, shortTitle, badge }));
