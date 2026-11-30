import StudyAbroadHero from "@/components/StudyAbroad/StudyAbroadHome";
import CountryDestinations from "@/components/StudyAbroad/CountryDestinations";
import WhyUniversityYatra from "@/components/StudyAbroad/WhyUniversityYatra";
import Testimonials from "@/components/StudyAbroad/Testimonials";
import GlobalEducationCTA from "@/components/common/GlobalEducationCTA";
import Navbar from '@/components/layout/Navbar';
import UniversityFooter from '@/components/layout/UniversityFooter';

export const metadata = {
  alternates: { canonical: "/study-abroad" },
  title: "Study Abroad | Top Countries & Universities | University Yatra",

  description:
    "Plan your study abroad journey with University Yatra. Explore top countries, international universities, courses, scholarships, student visas and expert admission guidance.",

  keywords: [
    "Study Abroad",
    "Study Abroad Consultants",
    "Study Abroad for Indian Students",
    "Overseas Education Consultants",
    "Study Abroad Consultants in Delhi",
    "Best Countries to Study Abroad",
    "International Universities",
    "Study Abroad Scholarships",
    "Study in USA",
    "Study in UK",
    "Study in Canada",
    "Study in Australia",
    "Study in Germany",
    "Study in France",
    "Study in Ireland",
    "Study in New Zealand",
    "Study in UAE",
    "Study in Russia",
    "Student Visa Guidance",
    "Overseas Education",
    "University Yatra",
  ],

  alternates: {
    canonical: "https://universityyatra.com/study-abroad",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    title: "Explore Top Study Abroad Destinations | University Yatra",

    description:
      "Discover your ideal study destination. Explore international universities, scholarships, courses and expert guidance for your global education journey.",

    url: "https://universityyatra.com/study-abroad",
    siteName: "University Yatra",
    locale: "en_IN",
    type: "website",

    images: [
      {
        url: "https://universityyatra.com/images/hero/study-abroad.webp",
        width: 1648,
        height: 928,
        alt: "Explore global study abroad destinations with University Yatra",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Study Abroad – Explore Global Education Opportunities",
    description:
      "Find top study destinations, international universities, scholarships and expert admission guidance with University Yatra.",
    images: [
      "https://universityyatra.com/images/hero/study-abroad.webp",
    ],
  },
};

export default function StudyAbroadPage() {
  return (
    <main className="w-ful">
     <Navbar />
      <StudyAbroadHero />
      <CountryDestinations />
      <WhyUniversityYatra />
      <Testimonials />
      <GlobalEducationCTA />

      {/* Other Sections */}
      <UniversityFooter />
    </main>
  );
}
