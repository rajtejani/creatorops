import { BottomCta } from "@/components/marketing/BottomCta";
import { DashboardMockup } from "@/components/marketing/DashboardMockup";
import { FeatureMatrix } from "@/components/marketing/FeatureMatrix";
import { Hero } from "@/components/marketing/Hero";
import { MetricsBar } from "@/components/marketing/MetricsBar";

export default function HomePage() {
  return (
    <>
      <Hero />
      <DashboardMockup />
      <FeatureMatrix />
      <MetricsBar />
      <BottomCta />
    </>
  );
}
