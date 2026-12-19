import { notFound } from "next/navigation";
import GuideDetail from "@/components/StudyAbroad/StudyInSaudiArabia/GuideDetail";
import { SAUDI_ARABIA_GUIDES, SAUDI_ARABIA_BOOK_GUIDES } from "@/data/saudi-arabia-guides";

export function generateStaticParams() {
  return SAUDI_ARABIA_BOOK_GUIDES.map(({ slug }) => ({ guide: slug }));
}

export async function generateMetadata({ params }) {
  const { guide } = await params;
  const data = Object.hasOwn(SAUDI_ARABIA_GUIDES, guide) ? SAUDI_ARABIA_GUIDES[guide] : undefined;
  if (!data) return { title: "Guide Not Found" };
  return { title: `${data.title} | University Yatra`, description: data.tagline };
}

export default async function GuideDetailPage({ params }) {
  const { guide } = await params;
  const guideData = Object.hasOwn(SAUDI_ARABIA_GUIDES, guide) ? SAUDI_ARABIA_GUIDES[guide] : undefined;
  if (!guideData) notFound();

  return <GuideDetail guideData={guideData} guide={guide} />;
}
