import { notFound } from "next/navigation";
import GuideDetail from "@/components/StudyAbroad/StudyInSweden/GuideDetail";
import { SWEDEN_GUIDES, SWEDEN_BOOK_GUIDES } from "@/data/sweden-guides";

export function generateStaticParams() {
  return SWEDEN_BOOK_GUIDES.map(({ slug }) => ({ guide: slug }));
}

export async function generateMetadata({ params }) {
  const { guide } = await params;
  const data = Object.hasOwn(SWEDEN_GUIDES, guide) ? SWEDEN_GUIDES[guide] : undefined;
  if (!data) return { title: "Guide Not Found" };
  return { title: `${data.title} | University Yatra`, description: data.tagline };
}

export default async function GuideDetailPage({ params }) {
  const { guide } = await params;
  const guideData = Object.hasOwn(SWEDEN_GUIDES, guide) ? SWEDEN_GUIDES[guide] : undefined;
  if (!guideData) notFound();

  return <GuideDetail guideData={guideData} guide={guide} />;
}
