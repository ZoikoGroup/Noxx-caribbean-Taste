import React from "react";

export default function OperatingModel() {
  return (
    <section className="w-full min-h-[1190px] bg-teal-950 text-orange-50 overflow-hidden relative font-['Plus_Jakarta_Sans'] px-6 py-20 md:px-14 lg:px-24">
      {/* Decorative top border gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-orange-400/0 via-orange-400 to-orange-400/0" />

      {/* Header Context Container */}
      <div className="max-w-7xl mx-auto mb-16 lg:mb-24">
        <span className="block text-orange-400 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-[2.42px] mb-6">
          03 — Our Operating Model
        </span>

        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal font-['Fraunces'] leading-[1.15] max-w-2xl">
            A four-part{" "}
            <span className="text-orange-400 font-light italic">
              operating system
            </span>{" "}
            for resilience & scale.
          </h2>
          <p className="text-orange-50/70 text-base font-normal leading-8 max-w-lg lg:pt-2">
            Designed for resilience, scalability, and long-term brand value.
            Each part operates independently, but the four parts together are
            what allow Caribbean flavor to perform reliably across continents.
          </p>
        </div>
      </div>

      {/* Pillars Grid Matrix */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-12">
        {/* Card 01 */}
        <div className="bg-teal-900 outline outline-1 -outline-offset-1 outline-orange-400/20 rounded-sm p-6 sm:p-10 flex flex-col justify-between min-h-[320px] sm:min-h-[384px] relative overflow-hidden group">
          <div>
            <div className="flex justify-between items-start mb-8">
              <span className="text-6xl font-light font-['Fraunces'] leading-none text-orange-400">
                01<span className="text-red-500">.</span>
              </span>
              <div className="w-16 h-14 rounded-3xl outline outline-1 -outline-offset-1 outline-orange-400/30 flex items-center justify-center">
                {/* SVG Mock for Icon 1 */}
                <svg
                  className="w-6 h-6 text-orange-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.6}
                >
                  <rect x="6" y="4" width="12" height="16" />
                  <path d="M10 14h4" />
                </svg>
              </div>
            </div>

            <h3 className="text-2xl font-normal font-['Fraunces'] leading-8 mb-4">
              Formulation <span className="text-orange-400">Ownership</span>
            </h3>
            <p className="text-orange-50/80 text-base font-normal leading-6 max-w-xl">
              We develop and retain ownership of our formulations, flavor
              architecture, and product concepts. This protects differentiation,
              supports consistency, and strengthens the long-term value of the
              brand.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-orange-400/25 flex items-center gap-2">
            <span className="text-red-500 text-[8px] font-normal font-['Cambria_Math'] tracking-widest">
              ◆
            </span>
            <span className="text-orange-400 text-[10px] font-normal font-['JetBrains_Mono'] uppercase tracking-widest">
              Brand IP & Defensibility
            </span>
          </div>
        </div>

        {/* Card 02 */}
        <div className="bg-teal-900 outline outline-1 -outline-offset-1 outline-orange-400/20 rounded-sm p-10 flex flex-col justify-between min-h-[384px] relative overflow-hidden">
          <div>
            <div className="flex justify-between items-start mb-8">
              <span className="text-6xl font-light font-['Fraunces'] leading-none text-orange-400">
                02<span className="text-red-500">.</span>
              </span>
              <div className="w-16 h-14 rounded-3xl outline outline-1 -outline-offset-1 outline-orange-400/30 flex items-center justify-center">
                {/* SVG Mock for Icon 2 */}
                <svg
                  className="w-6 h-6 text-orange-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.6}
                >
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 10v4" />
                </svg>
              </div>
            </div>

            <h3 className="text-2xl font-normal font-['Fraunces'] leading-8 mb-4">
              Quality <span className="text-orange-400">Governance</span>
            </h3>
            <p className="text-orange-50/80 text-base font-normal leading-6 max-w-xl">
              We define product specifications, ingredient expectations,
              packaging requirements, and consistency standards across our
              production network — every product held to the same commercial and
              quality benchmarks.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-orange-400/25 flex items-center gap-2">
            <span className="text-red-500 text-[8px] font-normal font-['Cambria_Math'] tracking-widest">
              ◆
            </span>
            <span className="text-orange-400 text-[10px] font-normal font-['JetBrains_Mono'] uppercase tracking-widest">
              Centralised Standards
            </span>
          </div>
        </div>

        {/* Card 03 */}
        <div className="bg-teal-900 outline outline-1 -outline-offset-1 outline-orange-400/20 rounded-sm p-10 flex flex-col justify-between min-h-[384px] relative overflow-hidden">
          <div>
            <div className="flex justify-between items-start mb-8">
              <span className="text-6xl font-light font-['Fraunces'] leading-none text-orange-400">
                03<span className="text-red-500">.</span>
              </span>
              <div className="w-16 h-14 rounded-3xl outline outline-1 -outline-offset-1 outline-orange-400/30 flex items-center justify-center">
                {/* SVG Mock for Icon 3 */}
                <svg
                  className="w-6 h-6 text-orange-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.6}
                >
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </div>
            </div>

            <h3 className="text-2xl font-normal font-['Fraunces'] leading-8 mb-4">
              Global <span className="text-orange-400">Production Network</span>
            </h3>
            <p className="text-orange-50/80 text-base font-normal leading-6 max-w-xl">
              Products are produced through approved contract manufacturing
              partners in the United States, the UK, Canada, China, and India —
              enabling geographic flexibility, supply resilience, and capacity
              scaling across target markets.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-orange-400/25 flex items-center gap-2">
            <span className="text-red-500 text-[8px] font-normal font-['Cambria_Math'] tracking-widest">
              ◆
            </span>
            <span className="text-orange-400 text-[10px] font-normal font-['JetBrains_Mono'] uppercase tracking-widest">
              5 Countries · Diversified Supply
            </span>
          </div>
        </div>

        {/* Card 04 */}
        <div className="bg-teal-900 outline outline-1 -outline-offset-1 outline-orange-400/20 rounded-sm p-10 flex flex-col justify-between min-h-[384px] relative overflow-hidden">
          <div>
            <div className="flex justify-between items-start mb-8">
              <span className="text-6xl font-light font-['Fraunces'] leading-none text-orange-400">
                04<span className="text-red-500">.</span>
              </span>
              <div className="w-16 h-14 rounded-3xl outline outline-1 -outline-offset-1 outline-orange-400/30 flex items-center justify-center">
                {/* SVG Mock for Icon 4 */}
                <svg
                  className="w-6 h-6 text-orange-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.6}
                >
                  <rect x="3" y="4" width="18" height="12" rx="2" />
                  <circle cx="8" cy="18" r="1.5" />
                  <circle cx="16" cy="18" r="1.5" />
                </svg>
              </div>
            </div>

            <h3 className="text-2xl font-normal font-['Fraunces'] leading-8 mb-4">
              Omnichannel <span className="text-orange-400">Distribution</span>
            </h3>
            <p className="text-orange-50/80 text-base font-normal leading-6 max-w-xl">
              We take products to market through supermarkets and retail chains,
              wholesalers and distribution partners, marketplaces including
              Amazon, and direct-to-consumer ecommerce — ensuring reach across
              both physical and digital channels.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-orange-400/25 flex items-center gap-2">
            <span className="text-red-500 text-[8px] font-normal font-['Cambria_Math'] tracking-widest">
              ◆
            </span>
            <span className="text-orange-400 text-[10px] font-normal font-['JetBrains_Mono'] uppercase tracking-widest">
              Retail · Wholesale · Marketplace · D2C
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
