import React from "react";

interface EngineCard {
  id: string;
  step: string;
  titlePrimary: string;
  titleSecondary: string;
  description: string;
  bulletPoints: string[];
  ctaText: string;
  linkHref: string;
  iconType: "retail" | "wholesale" | "consumer";
}

const CARDS_DATA: EngineCard[] = [
  {
    id: "engine-1",
    step: "01 · Trade",
    titlePrimary: "Supermarkets & ",
    titleSecondary: "Retailers",
    description:
      "Shelf-ready Caribbean flavor products designed for modern grocery, specialty retail, and category expansion.",
    bulletPoints: [
      "Retail-optimized SKU portfolio",
      "Category-management support",
      "Co-marketing & merchandising",
      "Repeat-purchase modeling",
    ],
    ctaText: "Explore Retail Partnerships →",
    linkHref: "#retail",
    iconType: "retail",
  },
  {
    id: "engine-2",
    step: "02 · Trade",
    titlePrimary: "Wholesalers & ",
    titleSecondary: "Distributors",
    description:
      "Reliable, differentiated condiments built for bulk supply, route-to-market growth, and repeat demand.",
    bulletPoints: [
      "Multi-format case packs",
      "Diversified production resilience",
      "Margin-aware pricing structures",
      "Regional exclusivity options",
    ],
    ctaText: "Become a Distribution Partner →",
    linkHref: "#distribution",
    iconType: "wholesale",
  },
  {
    id: "engine-3",
    step: "03 · Trade",
    titlePrimary: "Consumers & ",
    titleSecondary: "Households",
    description:
      "Shop premium sauces, marinades, and seasonings directly through Noxx and selected marketplaces.",
    bulletPoints: [
      "Direct-to-door fulfilment",
      "Curated bundles & gift sets",
      "Subscription & replenishment",
      "Available on Amazon",
    ],
    ctaText: "Shop Consumer Range →",
    linkHref: "#shop",
    iconType: "consumer",
  },
];

export default function CommercialEngineSection() {
  return (
    <section className="w-full bg-teal-950 px-4 sm:px-6 py-12 sm:py-16 md:px-14 flex flex-col justify-start items-start gap-10 sm:gap-16 select-none">
      {/* Header Container Area */}
      <div className="w-full max-w-[1320px] flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div className="flex flex-col justify-start items-start gap-3">
          <span className="text-orange-400 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-wider">
            05 — Featured Products
          </span>
          <h2 className="max-w-[755px] text-orange-50 text-4xl sm:text-5xl md:text-6xl font-normal font-['Fraunces'] leading-tight tracking-wider">
            Three doors into the{" "}
            <span className="text-orange-400 font-light">
              Noxx commercial engine.
            </span>
          </h2>
        </div>
        <p className="max-w-[517px] text-orange-50 text-base font-normal font-['Plus_Jakarta_Sans'] leading-6 opacity-90">
          Whether you stock 200 stores, distribute across a region, or are
          buying a bottle for tonight&apos;s dinner — there&apos;s a clear path
          forward, designed for the way you actually work.
        </p>
      </div>

      {/* Commercial Engine Pillars Grid */}
      <div className="w-full max-w-[1320px] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
        {CARDS_DATA.map((card) => (
          <div
            key={card.id}
            className="w-full p-6 bg-teal-900 outline outline-1 outline-offset-[-1px] outline-orange-400/20 flex flex-col justify-between items-start overflow-hidden group hover:outline-orange-400/40 transition-all duration-300"
          >
            <div className="w-full flex flex-col justify-start items-start gap-6">
              {/* Header Step / Custom Divider */}
              <div className="w-full flex justify-between items-center gap-3">
                <span className="text-orange-400 text-xs font-normal font-['Fraunces'] tracking-wide whitespace-nowrap">
                  {card.step}
                </span>
                <div className="w-full h-px bg-orange-400/30" />
              </div>

              {/* Dynamic SVGs Visual Container */}
              <div className="w-16 h-16 relative bg-orange-400/10 rounded-[36px] outline outline-1 outline-offset-[-1px] outline-orange-400/25 flex items-center justify-center text-orange-400">
                {card.iconType === "retail" && (
                  <svg
                    className="w-8 h-8"
                    viewBox="0 0 32 32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="8" y="8" width="16" height="6" />
                    <rect x="10" y="16" width="12" height="8" />
                  </svg>
                )}
                {card.iconType === "wholesale" && (
                  <svg
                    className="w-8 h-8"
                    viewBox="0 0 32 32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="6" y="6" width="20" height="20" />
                    <line x1="6" y1="14" x2="26" y2="14" />
                  </svg>
                )}
                {card.iconType === "consumer" && (
                  <svg
                    className="w-8 h-8"
                    viewBox="0 0 32 32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="26" r="2" />
                    <circle cx="24" cy="26" r="2" />
                    <path d="M6 6h4l4 14h10l4-10H12" />
                  </svg>
                )}
              </div>

              {/* Title & Explainer Stack */}
              <div className="w-full flex flex-col gap-4">
                <h3 className="text-orange-50 text-2xl font-normal font-['Fraunces'] leading-8">
                  {card.titlePrimary}
                  <span className="text-orange-400">{card.titleSecondary}</span>
                </h3>
                <p className="text-orange-50/75 text-sm sm:text-base font-normal font-['Plus_Jakarta_Sans'] leading-6 min-h-0 sm:min-h-[72px]">
                  {card.description}
                </p>
              </div>
            </div>

            {/* Bottom Key Capabilities List & CTAs */}
            <div className="w-full flex flex-col justify-start items-start gap-6 pt-6">
              <div className="w-full flex flex-col justify-start items-start">
                {card.bulletPoints.map((point, index) => (
                  <div
                    key={index}
                    className="w-full py-3 border-b border-orange-400/20 flex justify-start items-center gap-3"
                  >
                    <span className="text-red-500 text-[8px] font-normal font-['Cambria_Math'] leading-3 select-none">
                      ◆
                    </span>
                    <span className="text-orange-50/90 text-sm font-normal font-['Plus_Jakarta_Sans'] leading-5">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Action Element */}
              <a
                href={card.linkHref}
                className="w-full pb-1 border-b border-orange-400 text-orange-400 text-xs font-bold font-['JetBrains_Mono'] uppercase tracking-wider group-hover:text-orange-300 transition-colors"
              >
                {card.ctaText}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
