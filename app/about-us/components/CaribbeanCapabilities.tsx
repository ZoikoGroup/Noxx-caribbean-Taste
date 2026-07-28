import React from "react";

const capabilities = [
  {
    number: "01",
    label: "Numerous",
    symbol: "◆",
    title: ["Proprietary", "Formulations"],
    description:
      "Owned and controlled by Noxx Caribbean Taste to ensure differentiation, consistency, and long-term commercial value.",
  },
  {
    number: "02",
    label: "Global",
    symbol: "●",
    title: ["Production", "Network"],
    description:
      "Manufactured through approved contract partners in the United States, the UK, Canada, China, and India — under governed standards.",
  },
  {
    number: "03",
    label: "Omnichannel",
    symbol: "▲",
    title: ["Distribution", "Reach"],
    description:
      "Structured for supermarkets, wholesalers, retailers, marketplaces including Amazon, and direct-to-consumer ecommerce.",
  },
  {
    number: "04",
    label: "AI-Enabled",
    symbol: "★",
    title: ["Growth", "Model"],
    description:
      "Building toward a data-informed flavor commerce platform with smarter recommendations, bundling, and channel intelligence.",
  },
];

export default function CaribbeanCapabilities() {
  return (
    <section className="w-full bg-brand-ecru px-6 py-16 md:px-16 md:py-24 lg:px-24">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mb-12 flex items-center gap-3">
          <span className="h-px w-11 bg-brand-coral" />
          <span className="font-['JetBrains_Mono'] text-xs font-medium uppercase tracking-[2.42px] text-brand-coral">
            What We Bring
          </span>
        </div>

        {/* 4-column capability cards */}
        <div className="grid grid-cols-1 border-l border-t border-brand-beige sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((item) => (
            <div
              key={item.number}
              className="flex min-h-[240px] sm:min-h-[288px] flex-col overflow-hidden border-b border-r border-brand-beige bg-brand-cream p-6 sm:p-8 transition-colors duration-300 hover:bg-[#efe3cc]"
            >
              {/* Top row: label + symbol */}
              <div className="mb-6 flex items-center justify-between">
                <span className="font-['JetBrains_Mono'] text-xs font-normal leading-4 tracking-widest text-brand-coral">
                  {item.number} / {item.label}
                </span>
                <span className="font-['Plus_Jakarta_Sans'] text-xs leading-4 tracking-widest text-brand-teal opacity-40">
                  {item.symbol}
                </span>
              </div>

              {/* Title */}
              <h3 className="mb-auto font-['Fraunces'] text-2xl font-semibold leading-7 text-brand-teal">
                {item.title[0]}
                <br />
                {item.title[1]}
              </h3>

              {/* Description */}
              <p className="mt-4 font-['Plus_Jakarta_Sans'] text-sm leading-5 text-brand-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
