const common = {
  heroImage: "/images/hero/study-in-hungary.png",
  pillColors: [{ label: "HUNGARY", bg: "#D7F77D", text: "#0C337B" }],
};

export const HUNGARY_GUIDES = {
  "study-in-hungary": {
    ...common, id: "01", slug: "study-in-hungary", title: "Study in Hungary", shortTitle: "Education Pathways", badge: "Degrees and intakes", tagline: "Find your academic pathway in Hungary",
    markdown: `# Study in Hungary

Hungarian universities follow the European degree structure. The 60 listed programs span engineering, health, education, business, law and design at six public universities.

## Degree pathways

- Bachelor's degrees usually last 3 to 4 years. Several engineering programs run 42 months.
- Medicine runs 6 years; Dentistry and Pharmacy run 5 years.
- Master's degrees usually last 12 to 24 months.
- The listed PhD in Law and Political Sciences lasts 4 years.

## Intakes and admission

September is the main intake. A few listed programs start in February or October. Students apply to the university and use the admission certificate for the study residence permit. English tests and other entry requirements depend on the program and institution. A listed test waiver is conditional on the student's profile and university criteria.`,
  },
  "cost-of-studying": {
    ...common, id: "02", slug: "cost-of-studying", title: "Cost of Studying in Hungary", shortTitle: "Tuition & Study Budget", badge: "Tuition and fees", tagline: "Plan your Hungary study budget",
    markdown: `# Cost of Studying in Hungary

Tuition for the listed programs ranges from €3,000 to €19,500 a year. Medicine and Dentistry cost the most; most other bachelor's and master's programs cost €5,000–€8,000 a year.

## Tuition by university

- University of Pécs: €5,000–€15,434 a year; application fee €127–€200.
- University of Debrecen: €5,500–€19,500 a year; application fee USD 150.
- University of Miskolc: €5,000–€7,000 a year; application fee €150.
- Széchenyi István University: €3,000–€8,000 a year; application fee €100.
- John von Neumann University: €6,000 a year; no application fee.
- Corvinus University of Budapest: €10,800 a year; application fee €100.

## Residence permit funds

Applicants must show sufficient funds for their stay with bank statements and other required evidence. The amount is assessed under current immigration rules; ask your counsellor to check the latest checklist before applying. Tuition and university fees can change.`,
  },
  "living-and-culture": {
    ...common, id: "03", slug: "living-and-culture", title: "Cost of Living & Culture in Hungary", shortTitle: "Living & Culture", badge: "Daily life and budget", tagline: "Prepare for student life in Hungary",
    markdown: `# Cost of Living & Culture in Hungary

Living costs vary by city and accommodation. Hungary can be more affordable outside Budapest.

## Example monthly budgets

- Budapest: about €500–€800, with shared rooms around €250–€460.
- Pécs: from about €600, with dormitories around €180–€235 and shared flats around €230–€285.
- Debrecen: the university estimate is about USD 800, depending on housing.

Budgets should include rent, food, local transport and personal expenses. Budapest sits on the Danube; Pécs and Debrecen have long university traditions. Basic Hungarian helps with daily errands and part-time jobs even when your course is in English.

## Working during study

Under current Hungarian immigration rules, eligible study residence permit holders may work up to 30 hours weekly during term and full-time for up to 90 days a year outside term.`,
  },
  "scholarships": {
    ...common, id: "04", slug: "scholarships", title: "Scholarships in Hungary for Indian Students", shortTitle: "Scholarships & Funding", badge: "Funding opportunities", tagline: "Explore possible tuition support",
    markdown: `# Scholarships in Hungary for Indian Students

Indicative university scholarships on the listed program cards range from about €450 to €4,620 a year. Actual awards depend on the university, program and individual application, and are not guaranteed.

## University scholarships

The program cards show an average amount where the university provides one. Check the exact scholarship criteria and required documents for your chosen program.

## Stipendium Hungaricum

The Hungarian government scholarship has a separate nomination and application route open to Indian applicants. Benefits may include a tuition waiver, monthly stipend, accommodation support and medical insurance. Seats are limited, selection is competitive and the 2027–28 call controls the current terms.

A University Yatra counsellor can help you compare suitable funding routes and prepare the required documents.`,
  },
  "post-study-work-visa": {
    ...common, id: "05", slug: "post-study-work-visa", title: "Post-Study Work Permit in Hungary", shortTitle: "Post-Study Options", badge: "After graduation", tagline: "Understand the job-search permit pathway",
    markdown: `# Post-Study Work Permit in Hungary

Eligible non-EU graduates who hold a valid study residence permit may apply for a residence permit to seek a job or start a business in Hungary.

## Eligibility and timing

The graduate must have completed their studies, and the intended job or business should match their qualification level. Apply before the study residence permit expires through the Enter Hungary platform. Check the current filing deadline with the immigration authority before submitting.

## Permit duration and next step

The job-search or business-starting permit is valid for up to 9 months and cannot be extended. During its validity, a qualifying job can provide a route to a Hungarian Card or EU Blue Card application under the rules then in force. Immigration conditions can change, so verify them for your application date.`,
  },
};

export const HUNGARY_BOOK_GUIDES = Object.values(HUNGARY_GUIDES).map(({ id, slug, title, shortTitle, badge }) => ({ id, vol: `GUIDE ${id}`, slug, title, shortTitle, badge }));
