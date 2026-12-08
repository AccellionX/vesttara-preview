import { notFound } from "next/navigation";
import { getStrategy } from "@/data";
import { StrategyDetailClient } from "./StrategyDetailClient";

export function generateStaticParams() {
  // strategies imported dynamically would pull server modules; hardcode ids from fixtures
  return [
    { id: "st-nb-senior-iv" },
    { id: "st-nb-opp-spv" },
    { id: "st-hl-growth-iii" },
    { id: "st-cm-infra-ii" },
    { id: "st-sp-direct" },
    { id: "st-ov-industrial" },
    { id: "st-hl-secondary" },
    { id: "st-cm-energy-spv" },
  ];
}

export default async function StrategyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const strategy = getStrategy(id);
  if (!strategy) {
    notFound();
  }

  return <StrategyDetailClient strategy={strategy} />;
}
