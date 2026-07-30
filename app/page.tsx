import React from "react";
import HeroSection from "./home/components/HeroSection";
import ProductsSection from "./home/components/ProductsSection";
import ScaleMetricsSection from "./home/components/ScaleMetricsSection";
import CategorySection from "./home/components/CategorySection";
import CommercialEngineSection from "./home/components/CommercialEngineSection";
import OperatingModel from "./home/components/OperatingModel";
import QualityFramework from "./home/components/QualityFramework";
import FlavorIntelligence from "./home/components/FlavorIntelligence";
import CommercialStandards from "./home/components/CommercialStandards";
import ThreeOffers from "./home/components/ThreeOffers";
import RecipesInspiration from "./home/components/RecipesInspiration";
import OmnichannelPresence from "./home/components/OmnichannelPresence";
import SocialProof from "./home/components/SocialProof";
import StorySection from "./home/components/StorySection";
import NewsletterSection from "./home/components/NewsletterSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-teal-950 flex flex-col items-center justify-start">
      <HeroSection />
      <ProductsSection />
      <ScaleMetricsSection />
      <CategorySection />
      <CommercialEngineSection />
      <OperatingModel />
      <QualityFramework />
      <FlavorIntelligence />
      <CommercialStandards />
      <ThreeOffers />
      <RecipesInspiration />
      <OmnichannelPresence />
      <StorySection />
      <SocialProof />
      <NewsletterSection />
    </main>
  );
}
