import { notFound } from "next/navigation";
import GuideDetail from "@/components/StudyAbroad/StudyInChina/GuideDetail";
import { CHINA_GUIDES, CHINA_BOOK_GUIDES } from "@/data/china-guides";

export function generateStaticParams() {
  return CHINA_BOOK_GUIDES.map(({ slug }) => ({ guide: slug }));
}

export async function generateMetadata({ params }) {
  const { guide } = await params;
  const data = Object.hasOwn(CHINA_GUIDES, guide) ? CHINA_GUIDES[guide] : undefined;
  if (!data) return { title: "Guide Not Found" };
  return { title: `${data.title} | University Yatra`, description: data.tagline };
}

export default async function GuideDetailPage({ params }) {
  const { guide } = await params;
  const guideData = Object.hasOwn(CHINA_GUIDES, guide) ? CHINA_GUIDES[guide] : undefined;
  if (!guideData) notFound();

  return <GuideDetail guideData={guideData} guide={guide} />;
}
