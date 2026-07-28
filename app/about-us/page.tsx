import React from "react";
import CaribbeanTasteHero from "./components/CaribbeanTasteHero";
import CaribbeanCapabilities from "./components/CaribbeanCapabilities";
import WhoWeAre from "./components/WhoWeAre";
import OperatingModel from "./components/OperatingModel";
import Philosophy from "./components/Philosophy";
import Manifesto from "./components/Manifesto";
import Differentiators from "./components/Differentiators";
import AiCommerce from "./components/AiCommerce";
import ProductPortfolio from "./components/ProductPortfolio";
import CommercialEnvironments from "./components/CommercialEnvironments";
import GlobalDesign from "./components/GlobalDesign";
import VisionMission from "./components/VisionMission";

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-orange-50 flex flex-col">
      <CaribbeanTasteHero />
      <CaribbeanCapabilities />
      <WhoWeAre />
      <OperatingModel />
      <Manifesto />
      <Philosophy />
      <Differentiators />
      <AiCommerce />
      <ProductPortfolio />
      <CommercialEnvironments />
      <GlobalDesign />
      <VisionMission />
    </main>
  );
}
