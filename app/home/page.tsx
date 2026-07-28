import React from "react";
import HeroSection from "./components/HeroSection";
import ProductsSection from "./components/ProductsSection";
import ScaleMetricsSection from "./components/ScaleMetricsSection";
import CategorySection from "./components/CategorySection";
import CommercialEngineSection from "./components/CommercialEngineSection";
import OperatingModel from "./components/OperatingModel";
import QualityFramework from "./components/QualityFramework";
import FlavorIntelligence from "./components/FlavorIntelligence";
import CommercialStandards from "./components/CommercialStandards";
import ThreeOffers from "./components/ThreeOffers";
import RecipesInspiration from "./components/RecipesInspiration";
import OmnichannelPresence from "./components/OmnichannelPresence";
import SocialProof from "./components/SocialProof";
import StorySection from "./components/StorySection";
import NewsletterSection from "./components/NewsletterSection";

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
