import { notFound } from "next/navigation";
import GuideDetail from "@/components/StudyAbroad/StudyInFinland/GuideDetail";
import { FINLAND_GUIDES, FINLAND_BOOK_GUIDES } from "@/data/finland-guides";

export function generateStaticParams() {
  return FINLAND_BOOK_GUIDES.map(({ slug }) => ({ guide: slug }));
}

export async function generateMetadata({ params }) {
  const { guide } = await params;
  const data = Object.hasOwn(FINLAND_GUIDES, guide) ? FINLAND_GUIDES[guide] : undefined;
  if (!data) return { title: "Guide Not Found" };
  return { title: `${data.title} | University Yatra`, description: data.tagline };
}

export default async function GuideDetailPage({ params }) {
  const { guide } = await params;
  const guideData = Object.hasOwn(FINLAND_GUIDES, guide) ? FINLAND_GUIDES[guide] : undefined;
  if (!guideData) notFound();

  return <GuideDetail guideData={guideData} guide={guide} />;
}
