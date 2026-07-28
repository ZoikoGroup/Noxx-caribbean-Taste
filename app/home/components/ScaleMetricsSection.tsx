import React from "react";

interface MetricItem {
  number: string;
  hasPlus?: boolean;
  hasTimes?: boolean;
  title: string;
  description: string;
  tag: string;
}

const METRICS_DATA: MetricItem[] = [
  {
    number: "63",
    title: "Proprietary Formulations",
    description:
      "Owned, governed, and protected. Every recipe is a brand asset, not a contract spec.",
    tag: "Brand IP",
  },
  {
    number: "12",
    hasPlus: true,
    title: "Multi-Format SKUs",
    description:
      "From retail-shelf glass bottles to wholesale case packs and foodservice bulk formats.",
    tag: "Retail-Ready",
  },
  {
    number: "3",
    hasTimes: true,
    title: "Country Network",
    description:
      "India · China · USA. Diversified production reduces single-source risk and improves margin.",
    tag: "Resilient Supply",
  },
  {
    number: "∞",
    title: "Marketplace Reach",
    description:
      "Direct, retail, wholesale, and marketplace channels engineered to grow in parallel.",
    tag: "Omnichannel",
  },
];

export default function ScaleMetricsSection() {
  return (
    <section className="w-full bg-orange-50 px-4 sm:px-6 py-12 sm:py-16 md:px-14 flex flex-col justify-start items-start gap-10 sm:gap-16 select-none">
      {/* Top Header Section */}
      <div className="w-full max-w-[1320px] flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
        <div className="flex flex-col justify-start items-start gap-3">
          <span className="text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-wider">
            05 — Featured Products
          </span>
          <h2 className="max-w-[641px] text-teal-950 text-4xl sm:text-5xl md:text-6xl font-normal font-['Fraunces'] leading-tight tracking-wider">
            Built for buyers{" "}
            <span className="text-red-600 font-light">who think in scale</span>
          </h2>
        </div>

        <div className="w-full max-w-[517px] flex flex-col justify-start items-start gap-3">
          <p className="text-zinc-600 text-base font-normal font-['Plus_Jakarta_Sans'] leading-6">
            Four numbers that explain why Noxx Caribbean Taste behaves like a
            modern FMCG orchestrator rather than a single-site manufacturer.
          </p>
          <a
            href="#catalogue"
            className="w-52 py-1 text-teal-950 text-base font-semibold font-['Plus_Jakarta_Sans'] leading-6 border-b-[1.60px] border-red-500 hover:text-red-600 transition-colors"
          >
            View product catalogue →
          </a>
        </div>
      </div>

      {/* Grid Metrics Cards Container */}
      <div className="w-full max-w-[1320px] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 items-stretch">
        {METRICS_DATA.map((item, index) => (
          <div
            key={index}
            className="p-6 sm:p-8 bg-white border-b border-r border-stone-300 sm:first:border-l xl:first:border-l md:even:border-r xl:even:border-r border-l-stone-300 last:border-r flex flex-col justify-between items-start min-h-[240px] sm:min-h-[288px]"
          >
            <div className="w-full flex flex-col justify-start items-start gap-4">
              {/* Massive Numeric Indicator */}
              <div className="h-16 sm:h-20 flex items-baseline justify-start font-['Fraunces'] text-6xl sm:text-8xl font-normal leading-none text-teal-950">
                <span>{item.number}</span>
                {item.hasPlus && (
                  <span className="text-red-500 text-5xl font-light ml-1">
                    +
                  </span>
                )}
                {item.hasTimes && (
                  <span className="text-red-500 text-5xl font-light ml-1">
                    ×
                  </span>
                )}
              </div>

              {/* Title and Descriptions */}
              <div className="w-full flex flex-col justify-start items-start gap-1">
                <h3 className="text-teal-950 text-base font-semibold font-['Fraunces'] leading-7">
                  {item.title}
                </h3>
                <p className="text-zinc-600 text-xs font-normal font-['Plus_Jakarta_Sans'] leading-5 min-h-[40px]">
                  {item.description}
                </p>
              </div>
            </div>

            {/* Bottom Tag Label */}
            <div className="flex justify-start items-center gap-2 pt-6">
              <div className="w-4 h-px bg-red-600" />
              <span className="text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-wider">
                {item.tag}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Layout Callout and Link */}
      <div className="w-full max-w-[1320px] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <blockquote className="text-teal-950 text-lg sm:text-xl lg:text-2xl font-normal font-['Fraunces'] leading-7 sm:leading-10 italic">
          "The taste is owned. The scale is governed."
        </blockquote>

        <a
          href="#catalogue"
          className="w-56 pb-2 border-b-[1.60px] border-teal-950 flex justify-between items-center text-teal-950 hover:text-teal-800 transition-colors group"
        >
          <span className="text-xs font-bold font-['Diana_Mono',_'JetBrains_Mono'] uppercase tracking-widest">
            View Product Catalogue
          </span>
          <span className="text-xs font-normal font-['Segoe_UI_Symbol'] uppercase tracking-widest transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
            ↗
          </span>
        </a>
      </div>
    </section>
  );
}
