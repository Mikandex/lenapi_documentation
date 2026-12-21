import { notFound } from "next/navigation";
import { Suspense } from "react";
import DocsShell from "../docs-shell";
import { guides } from "../docs-data";

export function generateStaticParams() {
  return guides.filter((guide) => guide.id !== "introduction").map((guide) => ({ guideId: guide.id }));
}

async function GuideContent({ params }: { params: Promise<{ guideId: string }> }) {
  const { guideId } = await params;
  if (!guides.some((guide) => guide.id === guideId && guide.id !== "introduction")) notFound();
  return <DocsShell initialGuideId={guideId} />;
}

export default function GuidePage({ params }: { params: Promise<{ guideId: string }> }) {
  return (
    <Suspense fallback={<p>Loading guide…</p>}>
      <GuideContent params={params} />
    </Suspense>
  );
}
