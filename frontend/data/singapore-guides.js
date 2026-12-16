const common = {
  heroImage: "/images/countries/marina-bay-singapore.webp",
  pillColors: [{ label: "SINGAPORE", bg: "#D7F77D", text: "#0C337B" }],
};

export const SINGAPORE_GUIDES = {
  "study-in-singapore": {
    ...common, id: "01", slug: "study-in-singapore", title: "Education Pathways in Singapore", shortTitle: "Education Pathways", badge: "Degrees and diplomas", tagline: "Choose a route that fits your education and goals",
    markdown: `# Education Pathways in Singapore

The 201 programs on this page cover 53 bachelor's, 63 master's and 85 diploma, postgraduate diploma and certificate options across 20 institutions. All listed programs are taught in English.

## After Class 12

Choose from certificates and diplomas, or bachelor's degrees. A full bachelor's program can last up to 48 months. Top-up degrees for eligible diploma holders can be shorter, so check entry requirements carefully.

## After a bachelor's degree

Master's degrees, postgraduate diplomas and graduate certificates offer different levels of specialisation. Many master's options last 12 to 18 months, while selected specialist programs take longer. Short certificates can start at four months.

Compare the qualification awarded, teaching institution, partner university, entry requirements and total fee before applying. After an offer, your institution guides the Student's Pass process through ICA.`,
  },
  "cost-of-studying": {
    ...common, id: "02", slug: "cost-of-studying", title: "Cost of Studying in Singapore", shortTitle: "Tuition & Study Budget", badge: "Tuition in SGD", tagline: "Compare fees across programs and institutions",
    markdown: `# Cost of Studying in Singapore

The supplied course shortlist lists tuition in Singapore dollars. The lowest listed short diploma is SGD 2,616; the highest listed NUS master's fee is SGD 99,800. These are different qualifications and lengths, so compare the entire course cost rather than the headline price alone.

## Indicative ranges from this page

- NUS master's programs: SGD 38,533–99,800 for the full programme, including GST.
- TUM Asia master's programs: SGD 18,694–30,793 as listed.
- Private-institute bachelor's and top-up degrees: SGD 11,772–35,970 as listed.
- Private-institute master's programs: SGD 13,080–51,797 as listed.
- Private-institute diplomas: SGD 2,616–44,258 as listed.

Confirm what each private-institute fee covers and whether additional materials, insurance or administrative charges apply. ICA sets the Student's Pass processing and issuance fees. Fees and intakes can change.`,
  },
  "living-and-culture": {
    ...common, id: "03", slug: "living-and-culture", title: "Cost of Living & Culture in Singapore", shortTitle: "Living & Culture", badge: "Daily life", tagline: "Plan your housing and monthly budget",
    markdown: `# Cost of Living and Life in Singapore

The supplied planning budget is about SGD 1,600–2,500 a month, with housing the largest expense. Actual spending varies by location and lifestyle.

## Typical monthly estimates

- On-campus accommodation, where available: SGD 500–900.
- A room in shared off-campus housing: SGD 650–1,800.
- Meals: SGD 300–800.
- Public transport: SGD 80–200.
- Personal expenses: SGD 200–350.

English is widely used. Singapore's MRT and bus network make it practical to live without a car. Local food centres offer varied meals, including vegetarian and halal options. Most students at private institutes arrange off-campus housing. Confirm current rents before accepting an offer.`,
  },
  "scholarships": {
    ...common, id: "04", slug: "scholarships", title: "Scholarships in Singapore for Indian Students", shortTitle: "Scholarships & Funding", badge: "Merit awards", tagline: "Check current awards for your chosen program",
    markdown: `# Scholarships and Fee Rebates for Indian Students

Awards are competitive, subject to institution approval and not guaranteed. Their availability and terms can change with every intake.

NUS offers selected programme-specific rebates and fellowships. TUM Asia has limited MSc scholarships. S P Jain lists merit awards for its BBA and Global MBA. JCU Singapore, Curtin Singapore and Kaplan list indicative scholarships for selected programs. Other private institutes may also have current merit awards.

Ask your counsellor to compare the award criteria, deadlines, renewal rules and any conditions in the offer letter. Education loans may help with tuition and living costs when a scholarship is unavailable.`,
  },
  "post-study-work-visa": {
    ...common, id: "05", slug: "post-study-work-visa", title: "Post-Study Work Options in Singapore", shortTitle: "Post-Study Options", badge: "Work rules", tagline: "Understand eligibility before planning to work",
    markdown: `# Staying in Singapore After Your Studies

Singapore does not give every graduate an automatic post-study work visa. Whether you can remain after your course depends on your institution, qualification and the current immigration rules. A job or work pass is never guaranteed.

To work after graduation, an employer generally needs to sponsor the appropriate work pass. During study, work eligibility depends on your institution and Ministry of Manpower rules. Do not assume that a Student's Pass alone allows part-time work.

Check the latest rules with Singapore's Ministry of Manpower and Immigration & Checkpoints Authority (ICA), and ask your institution how they apply to your specific program.`,
  },
};

export const SINGAPORE_BOOK_GUIDES = Object.values(SINGAPORE_GUIDES).map(({ id, slug, title, shortTitle, badge }) => ({ id, vol: `GUIDE ${id}`, slug, title, shortTitle, badge }));
