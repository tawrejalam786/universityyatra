import { notFound } from "next/navigation";
import GuideDetail from "@/components/StudyAbroad/StudyInLithuania/GuideDetail";
import { LITHUANIA_GUIDES, LITHUANIA_BOOK_GUIDES } from "@/data/lithuania-guides";

export function generateStaticParams() {
  return LITHUANIA_BOOK_GUIDES.map(({ slug }) => ({ guide: slug }));
}

export async function generateMetadata({ params }) {
  const { guide } = await params;
  const data = Object.hasOwn(LITHUANIA_GUIDES, guide) ? LITHUANIA_GUIDES[guide] : undefined;
  if (!data) return { title: "Guide Not Found" };
  return { title: `${data.title} | University Yatra`, description: data.tagline };
}

export default async function GuideDetailPage({ params }) {
  const { guide } = await params;
  const guideData = Object.hasOwn(LITHUANIA_GUIDES, guide) ? LITHUANIA_GUIDES[guide] : undefined;
  if (!guideData) notFound();

  return <GuideDetail guideData={guideData} guide={guide} />;
}
