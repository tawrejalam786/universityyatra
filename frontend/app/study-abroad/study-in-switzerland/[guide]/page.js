import { notFound } from "next/navigation";
import GuideDetail from "@/components/StudyAbroad/StudyInSwitzerland/GuideDetail";
import { SWITZERLAND_GUIDES, SWITZERLAND_BOOK_GUIDES } from "@/data/switzerland-guides";

export function generateStaticParams() {
  return SWITZERLAND_BOOK_GUIDES.map(({ slug }) => ({ guide: slug }));
}

export async function generateMetadata({ params }) {
  const { guide } = await params;
  const data = Object.hasOwn(SWITZERLAND_GUIDES, guide) ? SWITZERLAND_GUIDES[guide] : undefined;
  if (!data) return { title: "Guide Not Found" };
  return { title: `${data.title} | University Yatra`, description: data.tagline };
}

export default async function GuideDetailPage({ params }) {
  const { guide } = await params;
  const guideData = Object.hasOwn(SWITZERLAND_GUIDES, guide) ? SWITZERLAND_GUIDES[guide] : undefined;
  if (!guideData) notFound();

  return <GuideDetail guideData={guideData} guide={guide} />;
}
