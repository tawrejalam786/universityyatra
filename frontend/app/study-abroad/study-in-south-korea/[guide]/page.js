import { notFound } from "next/navigation";
import GuideDetail from "@/components/StudyAbroad/StudyInSouthKorea/GuideDetail";
import { SOUTH_KOREA_GUIDES, SOUTH_KOREA_BOOK_GUIDES } from "@/data/south-korea-guides";

export function generateStaticParams() {
  return SOUTH_KOREA_BOOK_GUIDES.map(({ slug }) => ({ guide: slug }));
}

export async function generateMetadata({ params }) {
  const { guide } = await params;
  const data = Object.hasOwn(SOUTH_KOREA_GUIDES, guide) ? SOUTH_KOREA_GUIDES[guide] : undefined;
  if (!data) return { title: "Guide Not Found" };
  return { title: `${data.title} | University Yatra`, description: data.tagline };
}

export default async function GuideDetailPage({ params }) {
  const { guide } = await params;
  const guideData = Object.hasOwn(SOUTH_KOREA_GUIDES, guide) ? SOUTH_KOREA_GUIDES[guide] : undefined;
  if (!guideData) notFound();

  return <GuideDetail guideData={guideData} guide={guide} />;
}
