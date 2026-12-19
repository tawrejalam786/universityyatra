import { notFound } from "next/navigation";
import GuideDetail from "@/components/StudyAbroad/StudyInMalaysia/GuideDetail";
import { MALAYSIA_GUIDES, MALAYSIA_BOOK_GUIDES } from "@/data/malaysia-guides";

export function generateStaticParams() {
  return MALAYSIA_BOOK_GUIDES.map(({ slug }) => ({ guide: slug }));
}

export async function generateMetadata({ params }) {
  const { guide } = await params;
  const data = Object.hasOwn(MALAYSIA_GUIDES, guide) ? MALAYSIA_GUIDES[guide] : undefined;
  if (!data) return { title: "Guide Not Found" };
  return { title: `${data.title} | University Yatra`, description: data.tagline };
}

export default async function GuideDetailPage({ params }) {
  const { guide } = await params;
  const guideData = Object.hasOwn(MALAYSIA_GUIDES, guide) ? MALAYSIA_GUIDES[guide] : undefined;
  if (!guideData) notFound();

  return <GuideDetail guideData={guideData} guide={guide} />;
}
