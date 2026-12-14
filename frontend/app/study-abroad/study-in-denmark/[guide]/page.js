import { notFound } from "next/navigation";
import GuideDetail from "@/components/StudyAbroad/StudyInDenmark/GuideDetail";
import { DENMARK_GUIDES, DENMARK_BOOK_GUIDES } from "@/data/denmark-guides";

export function generateStaticParams() {
  return DENMARK_BOOK_GUIDES.map(({ slug }) => ({ guide: slug }));
}

export async function generateMetadata({ params }) {
  const { guide } = await params;
  const data = Object.hasOwn(DENMARK_GUIDES, guide) ? DENMARK_GUIDES[guide] : undefined;
  if (!data) return { title: "Guide Not Found" };
  return { title: `${data.title} | University Yatra`, description: data.tagline };
}

export default async function GuideDetailPage({ params }) {
  const { guide } = await params;
  const guideData = Object.hasOwn(DENMARK_GUIDES, guide) ? DENMARK_GUIDES[guide] : undefined;
  if (!guideData) notFound();

  return <GuideDetail guideData={guideData} guide={guide} />;
}
