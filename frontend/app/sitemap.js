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
    "/study-abroad/study-in-canada",
    "/study-abroad/study-in-italy",
    "/study-abroad/study-in-hungary",
    "/study-abroad/study-in-denmark",
    "/study-abroad/study-in-china",
    "/study-abroad/study-in-singapore",
    "/study-abroad/study-in-japan",
    "/study-abroad/study-in-poland",
    "/study-abroad/study-in-sweden",
    "/study-abroad/study-in-australia",
    "/study-abroad/study-in-usa",
    "/study-abroad/study-in-uk",
    "/study-abroad/study-in-ireland",
    "/study-abroad/study-in-germany",
    "/study-abroad/study-in-france",
    "/study-abroad/study-in-russia",
    "/study-abroad/study-in-uae",
    "/study-abroad/study-in-new-zealand",
    "/study-abroad/study-in-new-japan",
    "/study-abroad/study-in-new-singapore",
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
