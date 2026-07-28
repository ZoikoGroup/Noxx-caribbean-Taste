import WhyItWins from "./components/WhyItWins";
import UsageAndPairings from "./components/UsageAndPairings";
import AiBundleBuilder from "./components/AiBundleBuilder";
import TradePartners from "./components/TradePartners";
import IngredientsTransparency from "./components/IngredientsTransparency";
import CustomerReviews from "./components/CustomerReviews";
import RecipesSection from "./components/RecipesSection";
import FrequentlyBoughtTogether from "./components/FrequentlyBoughtTogether";
import FaqSection from "./components/FaqSection";
import FinalCtaSection from "./components/FinalCtaSection";
export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-stone-50">
      <WhyItWins />
      <UsageAndPairings />
      <AiBundleBuilder />
      <TradePartners />
      <IngredientsTransparency />
      <CustomerReviews />
      <RecipesSection />
      <FrequentlyBoughtTogether />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
