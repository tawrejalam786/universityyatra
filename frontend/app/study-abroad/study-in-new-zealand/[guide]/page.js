import { notFound } from "next/navigation";
import GuideDetail from "@/components/StudyAbroad/StudyInNewZealand/GuideDetail";
import { NEW_ZEALAND_GUIDES, NEW_ZEALAND_BOOK_GUIDES } from "@/data/new-zealand-guides";

export function generateStaticParams() {
  return NEW_ZEALAND_BOOK_GUIDES.map(({ slug }) => ({ guide: slug }));
}

export async function generateMetadata({ params }) {
  const { guide } = await params;
  const data = Object.hasOwn(NEW_ZEALAND_GUIDES, guide) ? NEW_ZEALAND_GUIDES[guide] : undefined;
  if (!data) return { title: "Guide Not Found" };
  return { title: `${data.title} | University Yatra`, description: data.tagline };
}

export default async function GuideDetailPage({ params }) {
  const { guide } = await params;
  const guideData = Object.hasOwn(NEW_ZEALAND_GUIDES, guide) ? NEW_ZEALAND_GUIDES[guide] : undefined;
  if (!guideData) notFound();
  return <GuideDetail guideData={guideData} guide={guide} />;
}
