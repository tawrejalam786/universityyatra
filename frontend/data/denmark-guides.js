const common = {
  heroImage: "/images/hero/study-in-denmark.png",
  pillColors: [{ label: "DENMARK", bg: "#D7F77D", text: "#0C337B" }],
};

export const DENMARK_GUIDES = {
  "study-in-denmark": {
    ...common, id: "01", slug: "study-in-denmark", title: "Study in Denmark", shortTitle: "Education Pathways", badge: "Degrees and intakes", tagline: "Choose the right Danish degree pathway",
    markdown: `# Study in Denmark

The 27 listed English-taught programs are offered by the University of Southern Denmark (SDU) and VIA University College. They span engineering, robotics, software, AI, design and business across Odense, Sønderborg, Vejle, Horsens, Herning and Viborg.

## Degree pathways

- Bachelor's (BSc) programs commonly last 36 months.
- Bachelor of Engineering programs may last 42 months; one listed VIA program is 54 months.
- VIA's Design and Business top-up lasts 18 months.
- SDU master's programs last 24 months.

## Intake and admission

SDU's listed programs mainly start in September; VIA's listed programs mainly start in August, with a February option on one program. Apply to the institution, then use the admission letter in your residence permit application. The listed programs show IELTS 6.5, but every test requirement should be confirmed with the institution.`,
  },
  "cost-of-studying": {
    ...common, id: "02", slug: "cost-of-studying", title: "Cost of Studying in Denmark", shortTitle: "Tuition & Study Budget", badge: "Tuition and fees", tagline: "Plan tuition and permit costs",
    markdown: `# Cost of Studying in Denmark

Tuition on this page ranges from €14,584 to €17,300 per year. Fees may change for a later academic year.

## Tuition by institution

- University of Southern Denmark (SDU): €17,300 per year for the listed programs. SDU requires the full academic year's tuition in advance. Its application fee is listed as €100–€200.
- VIA University College: €14,584–€14,647 per year. Its listed application fee is €150, with a waiver on selected programs.

## Residence permit and funds

The Danish immigration service lists a DKK 3,060 processing fee for a higher-education student residence permit. Where a student must show living funds, the 2026 benchmark is DKK 7,426 a month, capped at DKK 89,112. Students who have already paid tuition generally do not need to show separate living funds; a full tuition waiver can change the documentation required. Check the current rules before applying.`,
  },
  "living-and-culture": {
    ...common, id: "03", slug: "living-and-culture", title: "Cost of Living & Culture in Denmark", shortTitle: "Living & Culture", badge: "Daily life and budget", tagline: "Prepare for life in a Danish campus town",
    markdown: `# Cost of Living & Culture in Denmark

Denmark has a high cost of living. A working student budget is roughly DKK 6,000–10,000 per month, depending on the city, housing and lifestyle.

## Example costs in Odense

- Student dormitory room: about DKK 2,200–3,400 per month.
- Shared private apartment room: about DKK 3,000–4,500 per month.
- Budget monthly total: about DKK 6,000–8,000.

Programs on this page are taught in English. Danish lessons can help with daily life and part-time jobs. Under current rules, eligible students may work up to 90 hours a month and full time in June, July and August. Working beyond the permit limit can affect residence status.`,
  },
  "scholarships": {
    ...common, id: "04", slug: "scholarships", title: "Scholarships in Denmark for Indian Students", shortTitle: "Scholarships & Funding", badge: "Funding opportunities", tagline: "Explore SDU tuition waivers",
    markdown: `# Scholarships in Denmark for Indian Students

Scholarship awards are limited and subject to university approval. No amount can be guaranteed for an individual student.

## SDU scholarship route

Selected University of Southern Denmark programs at Sønderborg and Vejle may offer merit-based Danish Government Scholarships as full or partial tuition waivers. The listed program cards show an indicative average of €8,650 per year where supplied. Bachelor's applicants are considered automatically for relevant programs; the eligible program list can change from year to year.

VIA programs on this page do not list an average scholarship. If tuition is fully waived, the student may need to show living funds for the residence permit. The 2026 benchmark is DKK 7,426 a month, up to DKK 89,112.`,
  },
  "post-study-work-visa": {
    ...common, id: "05", slug: "post-study-work-visa", title: "Post-Study Work Permit in Denmark", shortTitle: "Post-Study Options", badge: "After graduation", tagline: "Understand the job-seeking period",
    markdown: `# Post-Study Work Permit in Denmark

Eligible graduates of a Danish state-approved professional bachelor's, bachelor's or master's program may receive a job-seeking period after completing their studies.

## Length of stay

For student residence permit applications made on or after 1 October 2026, the job-seeking period is generally one year. Earlier applications may have a three-year period. Check your own permit because the job-seeking period may already be included with it.

## Work rights

During the job-seeking period, the limited work permit generally allows up to 90 hours a month and full-time work in June, July and August. A job requiring more hours needs an appropriate work permit or residence-and-work permit. Immigration conditions can change, so check the Danish immigration service when you apply.`,
  },
};

export const DENMARK_BOOK_GUIDES = Object.values(DENMARK_GUIDES).map(({ id, slug, title, shortTitle, badge }) => ({ id, vol: `GUIDE ${id}`, slug, title, shortTitle, badge }));
