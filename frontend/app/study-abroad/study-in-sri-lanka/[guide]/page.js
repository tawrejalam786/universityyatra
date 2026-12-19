import { notFound } from "next/navigation";
import GuideDetail from "@/components/StudyAbroad/StudyInSriLanka/GuideDetail";
import { SRI_LANKA_GUIDES, SRI_LANKA_BOOK_GUIDES } from "@/data/sri-lanka-guides";

export function generateStaticParams() {
  return SRI_LANKA_BOOK_GUIDES.map(({ slug }) => ({ guide: slug }));
}

export async function generateMetadata({ params }) {
  const { guide } = await params;
  const data = Object.hasOwn(SRI_LANKA_GUIDES, guide) ? SRI_LANKA_GUIDES[guide] : undefined;
  if (!data) return { title: "Guide Not Found" };
  return { title: `${data.title} | University Yatra`, description: data.tagline };
}

export default async function GuideDetailPage({ params }) {
  const { guide } = await params;
  const guideData = Object.hasOwn(SRI_LANKA_GUIDES, guide) ? SRI_LANKA_GUIDES[guide] : undefined;
  if (!guideData) notFound();

  return <GuideDetail guideData={guideData} guide={guide} />;
}
