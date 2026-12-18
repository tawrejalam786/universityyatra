import { notFound } from "next/navigation";
import GuideDetail from "@/components/StudyAbroad/StudyInKazakhstan/GuideDetail";
import { KAZAKHSTAN_GUIDES, KAZAKHSTAN_BOOK_GUIDES } from "@/data/kazakhstan-guides";

export function generateStaticParams() {
  return KAZAKHSTAN_BOOK_GUIDES.map(({ slug }) => ({ guide: slug }));
}

export async function generateMetadata({ params }) {
  const { guide } = await params;
  const data = Object.hasOwn(KAZAKHSTAN_GUIDES, guide) ? KAZAKHSTAN_GUIDES[guide] : undefined;
  if (!data) return { title: "Guide Not Found" };
  return { title: `${data.title} | University Yatra`, description: data.tagline };
}

export default async function GuideDetailPage({ params }) {
  const { guide } = await params;
  const guideData = Object.hasOwn(KAZAKHSTAN_GUIDES, guide) ? KAZAKHSTAN_GUIDES[guide] : undefined;
  if (!guideData) notFound();

  return <GuideDetail guideData={guideData} guide={guide} />;
}
