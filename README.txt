import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PortfolioGrid from "@/components/PortfolioGrid";

export const metadata: Metadata = { title: "Work" };

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Case studies"
        title={["THE", "WORK."]}
        intro="A selection of films, campaigns, and images we've made for brands who refused to blend in."
      />
      <PortfolioGrid />
    </>
  );
}
