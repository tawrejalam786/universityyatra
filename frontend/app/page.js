import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/UniversityFooter";
import Hero from "@/components/Home/Hero";
import NextChapter from "@/components/Home/NextChapter";
import JourneyBento from "@/components/Home/JourneyBento";
import UniversityCarousel from "@/components/Home/UniversityCarousel";
import UniversityMarquee from "@/components/Home/UniversityMarquee";
import TopUniversities from "@/components/Home/TopUniversities";
import CommittedToExcellence from "@/components/Home/CommittedToExcellence";
import ChooseDestination from "@/components/Home/ChooseDestination";
import Programs from "@/components/Home/Programs";
import HowUniversityYatraHelps from "@/components/Home/HowUniversityYatraHelps";
import ExploreByDestination from "@/components/Home/ExploreByDestination";
import GuidanceSection from "@/components/Home/GuidanceSection";
import StudentStories from "@/components/Home/StudentStories";
import PlanNextChapter from "@/components/Home/PlanNextChapter";
import CoursesSection from "@/components/Home/CoursesSection";

export const metadata = {
  title: "University Yatra | Study Abroad, Universities & Student Guidance",
  description:
    "Explore study abroad destinations, universities, courses, scholarships and education loans with University Yatra. Get guidance for your next step.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "University Yatra | Study Abroad, Universities & Student Guidance",
    description:
      "Explore study abroad destinations, universities, courses, scholarships and education loans with University Yatra.",
    url: "/",
    siteName: "University Yatra",
    type: "website",
  },
};

const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "University Yatra",
  alternateName: "UY",
  url: "https://universityyatra.com/",
};

export default function Home() {
  return (
       <>
           <script
             type="application/ld+json"
             dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData) }}
           />
           <Navbar active="Home" />
            <main>  
              <Hero />
              {/* <NextChapter
                images={{
                  university: "/images/3d/university.png",
                  funding: "/images/3d/funding.png",
                  sop: "/images/3d/sop.png",
                }}
              /> */}
              
              <JourneyBento />
              <UniversityCarousel />
              <UniversityMarquee />
              <CoursesSection />

              {/* <TopUniversities /> */}
              {/* <CommittedToExcellence /> */}
              {/* <ChooseDestination /> */}
              {/* <Programs /> */}
              <HowUniversityYatraHelps />
              {/* <ExploreByDestination /> */}
              {/* <GuidanceSection
                primaryHref="/contact-us"
                showLogin={false}
              /> */}
              <StudentStories />
              <PlanNextChapter image="/images/callback-studentss.png" />
            </main>
            <Footer />
       </>
  );
}
