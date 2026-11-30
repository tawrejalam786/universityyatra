const siteUrl = "https://universityyatra.com";

export default function sitemap() {
  const pages = [
    "",
    "/about-us",
    "/contact-us",
    "/career-counselling",
    "/education-loan",
    "/scholarship-finalcial",
    "/admission-application-support",
    "/destinations",
    "/programs",
    "/services",
    "/study-abroad",
    "/study-in-india",
    "/study-in-canada",
    "/study-in-australia",
    "/study-in-usa",
    "/study-in-uk",
    "/study-in-ireland",
    "/study-in-germany",
    "/study-in-france",
    "/study-in-russia",
    "/study-in-uae",
    "/study-in-new-zealand",
    "/study-in-new-japan",
    "/study-in-new-singapore",
    "/privacy-policy",
    "/terms-and-conditions",
    "/cancellation-refund-policy",
  ];

  return pages.map((path) => ({ 
    url: `${siteUrl}${path}`,
    changeFrequency: 'weekly',
    priority: path === "" ? 1 : 0.8,
  }));
}
