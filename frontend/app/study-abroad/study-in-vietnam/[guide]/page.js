import { notFound } from "next/navigation";
import GuideDetail from "@/components/StudyAbroad/StudyInVietnam/GuideDetail";
import { VIETNAM_GUIDES, VIETNAM_BOOK_GUIDES } from "@/data/vietnam-guides";

export function generateStaticParams() {
  return VIETNAM_BOOK_GUIDES.map(({ slug }) => ({ guide: slug }));
}

export async function generateMetadata({ params }) {
  const { guide } = await params;
  const data = Object.hasOwn(VIETNAM_GUIDES, guide) ? VIETNAM_GUIDES[guide] : undefined;
  if (!data) return { title: "Guide Not Found" };
  return { title: `${data.title} | University Yatra`, description: data.tagline };
}

export default async function GuideDetailPage({ params }) {
  const { guide } = await params;
  const guideData = Object.hasOwn(VIETNAM_GUIDES, guide) ? VIETNAM_GUIDES[guide] : undefined;
  if (!guideData) notFound();

  return <GuideDetail guideData={guideData} guide={guide} />;
}
