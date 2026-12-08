import { notFound } from "next/navigation";
import GuideDetail from "@/components/StudyAbroad/StudyInNetherlands/GuideDetail";
import { NETHERLANDS_BOOK_GUIDES, NETHERLANDS_GUIDES } from "@/components/StudyAbroad/StudyInNetherlands/content";

export function generateStaticParams() { return NETHERLANDS_BOOK_GUIDES.map(({ slug }) => ({ guide: slug })); }

export async function generateMetadata({ params }) {
  const { guide } = await params;
  if (!Object.hasOwn(NETHERLANDS_GUIDES, guide)) notFound();
  const data = NETHERLANDS_GUIDES[guide];
  return { title: `${data.title} | University Yatra`, description: data.tagline, alternates: { canonical: `/study-abroad/study-in-netherlands/${guide}` } };
}

export default async function NetherlandsGuidePage({ params }) {
  const { guide } = await params;
  if (!Object.hasOwn(NETHERLANDS_GUIDES, guide)) notFound();
  return <GuideDetail guideData={NETHERLANDS_GUIDES[guide]} guide={guide} />;
}
