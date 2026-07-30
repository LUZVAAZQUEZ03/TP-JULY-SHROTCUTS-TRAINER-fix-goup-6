import { notFound } from "next/navigation";
import { getToolBySlug, TOOLS } from "@/features/training/tools";
import { TrainingSession } from "@/features/training/components/TrainingSession";

export function generateStaticParams() {
  return TOOLS.filter((t) => !t.visual).map((t) => ({ tool: t.path.slice(1) }));
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ tool: string }>;
}) {
  const { tool: slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool || tool.visual) notFound();

  return <TrainingSession tool={tool.key} description={tool.description} />;
}