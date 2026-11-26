import { notFound } from "next/navigation";
import { ConceptLabStage } from "@/components/concept-lab/concept-lab-stage";
import { getPilotLabBySlug } from "@/domain/concept-lab";

interface ConceptLabPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ConceptLabPage({ params }: ConceptLabPageProps) {
  const { slug } = await params;
  const lab = getPilotLabBySlug(slug);

  if (!lab) {
    notFound();
  }

  return <ConceptLabStage definition={lab} />;
}
