import { notFound } from "next/navigation";
import GuideDetail from "@/components/StudyAbroad/StudyInBelgium/GuideDetail";
import { BELGIUM_GUIDES, BELGIUM_BOOK_GUIDES } from "@/data/belgium-guides";

export function generateStaticParams() {
  return BELGIUM_BOOK_GUIDES.map(({ slug }) => ({ guide: slug }));
}

export async function generateMetadata({ params }) {
  const { guide } = await params;
  const data = Object.hasOwn(BELGIUM_GUIDES, guide) ? BELGIUM_GUIDES[guide] : undefined;
  if (!data) return { title: "Guide Not Found" };
  return { title: `${data.title} | University Yatra`, description: data.tagline };
}

export default async function GuideDetailPage({ params }) {
  const { guide } = await params;
  const guideData = Object.hasOwn(BELGIUM_GUIDES, guide) ? BELGIUM_GUIDES[guide] : undefined;
  if (!guideData) notFound();

  return <GuideDetail guideData={guideData} guide={guide} />;
}
