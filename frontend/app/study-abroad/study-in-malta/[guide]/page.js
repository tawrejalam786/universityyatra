import { notFound } from "next/navigation";
import GuideDetail from "@/components/StudyAbroad/StudyInMalta/GuideDetail";
import { MALTA_GUIDES, MALTA_BOOK_GUIDES } from "@/data/malta-guides";

export function generateStaticParams() {
  return MALTA_BOOK_GUIDES.map(({ slug }) => ({ guide: slug }));
}

export async function generateMetadata({ params }) {
  const { guide } = await params;
  const data = Object.hasOwn(MALTA_GUIDES, guide) ? MALTA_GUIDES[guide] : undefined;
  if (!data) return { title: "Guide Not Found" };
  return { title: `${data.title} | University Yatra`, description: data.tagline };
}

export default async function GuideDetailPage({ params }) {
  const { guide } = await params;
  const guideData = Object.hasOwn(MALTA_GUIDES, guide) ? MALTA_GUIDES[guide] : undefined;
  if (!guideData) notFound();

  return <GuideDetail guideData={guideData} guide={guide} />;
}
