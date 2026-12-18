import { notFound } from "next/navigation";
import GuideDetail from "@/components/StudyAbroad/StudyInMauritius/GuideDetail";
import { MAURITIUS_GUIDES, MAURITIUS_BOOK_GUIDES } from "@/data/mauritius-guides";

export function generateStaticParams() {
  return MAURITIUS_BOOK_GUIDES.map(({ slug }) => ({ guide: slug }));
}

export async function generateMetadata({ params }) {
  const { guide } = await params;
  const data = Object.hasOwn(MAURITIUS_GUIDES, guide) ? MAURITIUS_GUIDES[guide] : undefined;
  if (!data) return { title: "Guide Not Found" };
  return { title: `${data.title} | University Yatra`, description: data.tagline };
}

export default async function GuideDetailPage({ params }) {
  const { guide } = await params;
  const guideData = Object.hasOwn(MAURITIUS_GUIDES, guide) ? MAURITIUS_GUIDES[guide] : undefined;
  if (!guideData) notFound();

  return <GuideDetail guideData={guideData} guide={guide} />;
}
