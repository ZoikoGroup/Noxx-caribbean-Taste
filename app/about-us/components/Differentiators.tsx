import React from "react";

export default function Differentiators() {
  return (
    <section className="w-full min-h-[1017px] bg-orange-50 text-teal-950 font-['Plus_Jakarta_Sans'] px-6 py-20 md:px-14 lg:px-24 relative overflow-hidden">
      {/* Header Area */}
      <div className="max-w-7xl mx-auto mb-16">
        <span className="block text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-[2.42px] mb-6">
          05 — What Sets Us Apart
        </span>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-normal font-['Fraunces'] leading-[1.1] max-w-2xl">
            Five reasons we win{" "}
            <span className="text-red-600 font-light italic">
              where it counts.
            </span>
          </h2>
          <p className="text-zinc-600 text-base font-normal leading-8 max-w-xl lg:pt-4">
            Categories matter. Distribution matters. But the deeper edge comes
            from the discipline behind each. These are the five things that make
            Noxx Caribbean Taste structurally different from a heritage label or
            a private-label commodity supplier.
          </p>
        </div>
      </div>

      {/* Differentiators Grid Matrix */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 01 - Featured Double Height Defensible IP */}
        <div className="bg-teal-950 text-orange-50 outline outline-1 -outline-offset-1 outline-teal-950 rounded-sm p-6 sm:p-10 flex flex-col justify-between min-h-[500px] sm:min-h-[652px] relative overflow-hidden md:col-span-2 lg:col-span-1 lg:row-span-2">
          {/* Radial glow in the top-right corner */}
          <div className="absolute top-[-99px] right-[-100px] size-[384px] bg-radial from-orange-400/20 to-orange-400/0 pointer-events-none" />

          <div className="relative z-10">
            <div className="flex justify-between items-start mb-12">
              <span className="text-orange-400 text-xs font-normal font-['JetBrains_Mono'] tracking-widest">
                01 — DEFENSIBLE IP
              </span>
              <div className="size-9 rounded-2xl outline outline-1 -outline-offset-1 outline-orange-400/30 flex items-center justify-center">
                {/* SVG Icon */}
                <svg
                  className="w-4 h-4 text-orange-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <rect x="6" y="4" width="12" height="16" />
                  <path d="M10 14h4" />
                </svg>
              </div>
            </div>

            <h3 className="text-4xl font-semibold font-['Fraunces'] leading-10 mb-6">
              Owned formulations,{" "}
              <span className="text-orange-400 font-normal italic">
                not commodity products.
              </span>
            </h3>

            <p className="text-orange-50/80 text-base font-normal leading-7 mb-8 max-w-md">
              Our products are built on proprietary recipes and differentiated
              flavor systems rather than generic white-label blends, creating
              stronger brand defensibility in crowded categories.
            </p>
          </div>

          {/* Feature List */}
          <div className="relative z-10 border-t border-orange-400/25 mt-auto pt-6 space-y-4">
            <div className="flex items-start gap-3 border-b border-orange-400/10 pb-4">
              <span className="text-red-500 text-[8px] pt-1">◆</span>
              <p className="text-orange-50/90 text-sm font-normal">
                65 proprietary formulations developed in-house
              </p>
            </div>
            <div className="flex items-start gap-3 border-b border-orange-400/10 pb-4">
              <span className="text-red-500 text-[8px] pt-1">◆</span>
              <p className="text-orange-50/90 text-sm font-normal">
                Brand-owned flavor architecture
              </p>
            </div>
            <div className="flex items-start gap-3 border-b border-orange-400/10 pb-4">
              <span className="text-red-500 text-[8px] pt-1">◆</span>
              <p className="text-orange-50/90 text-sm font-normal">
                Long-term commercial defensibility
              </p>
            </div>
            <div className="flex items-start gap-3 pt-2">
              <span className="text-red-500 text-[8px] pt-1">◆</span>
              <p className="text-orange-50/90 text-sm font-normal">
                Never shared in full with any single partner
              </p>
            </div>
          </div>
        </div>

        {/* Card 02 - Capital Efficient */}
        <div className="bg-white outline outline-1 -outline-offset-1 outline-stone-300 rounded-sm p-6 sm:p-10 flex flex-col justify-between min-h-[280px] sm:min-h-[320px]">
          <div>
            <div className="flex justify-between items-start mb-8">
              <span className="text-red-600 text-xs font-normal font-['JetBrains_Mono'] tracking-widest">
                02 — CAPITAL-EFFICIENT
              </span>
              <div className="size-9 rounded-2xl outline outline-1 -outline-offset-1 outline-stone-300 flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-teal-950"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4.5v15m7.5-7.5h-15"
                  />
                </svg>
              </div>
            </div>

            <h3 className="text-2xl font-semibold font-['Fraunces'] leading-7 mb-4">
              Scalable without{" "}
              <span className="text-red-600 font-normal italic">
                fixed-manufacturing
              </span>{" "}
              constraints.
            </h3>

            <p className="text-zinc-600 text-sm font-normal leading-6">
              Our model allows us to expand supply strategically across regions
              without the burden of factory ownership — supporting flexibility
              and capital-efficient growth.
            </p>
          </div>
        </div>

        {/* Card 03 - Trade-Ready */}
        <div className="bg-white outline outline-1 -outline-offset-1 outline-stone-300 rounded-sm p-10 flex flex-col justify-between min-h-[320px]">
          <div>
            <div className="flex justify-between items-start mb-8">
              <span className="text-red-600 text-xs font-normal font-['JetBrains_Mono'] tracking-widest">
                03 — TRADE-READY
              </span>
              <div className="size-9 rounded-2xl outline outline-1 -outline-offset-1 outline-stone-300 flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-teal-950"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
              </div>
            </div>

            <h3 className="text-2xl font-semibold font-['Fraunces'] leading-7 mb-4">
              Built for retail{" "}
              <span className="text-red-600 font-normal italic">
                and distribution.
              </span>
            </h3>

            <p className="text-zinc-600 text-sm font-normal leading-6">
              Our portfolio is structured for supermarket, wholesale, and
              marketplace execution — with a focus on consistency, shelf
              relevance, and repeat demand.
            </p>
          </div>
        </div>

        {/* Card 04 - Omnichannel */}
        <div className="bg-white outline outline-1 -outline-offset-1 outline-stone-300 rounded-sm p-10 flex flex-col justify-between min-h-[320px]">
          <div>
            <div className="flex justify-between items-start mb-8">
              <span className="text-red-600 text-xs font-normal font-['JetBrains_Mono'] tracking-widest">
                04 — OMNICHANNEL
              </span>
              <div className="size-9 rounded-2xl outline outline-1 -outline-offset-1 outline-stone-300 flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-teal-950"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <rect x="3" y="4" width="18" height="12" rx="2" />
                  <path strokeLinecap="round" d="M9 20h6M12 16v4" />
                </svg>
              </div>
            </div>

            <h3 className="text-2xl font-semibold font-['Fraunces'] leading-7 mb-4">
              Omnichannel{" "}
              <span className="text-red-600 font-normal italic">
                by design.
              </span>
            </h3>

            <p className="text-zinc-600 text-sm font-normal leading-6">
              We do not rely on a single route to market. We are building
              diversified revenue across retail, wholesale, marketplaces, and
              direct channels.
            </p>
          </div>
        </div>

        {/* Card 05 - Data-Informed */}
        <div className="bg-white outline outline-1 -outline-offset-1 outline-stone-300 rounded-sm p-10 flex flex-col justify-between min-h-[320px]">
          <div>
            <div className="flex justify-between items-start mb-8">
              <span className="text-red-600 text-xs font-normal font-['JetBrains_Mono'] tracking-widest">
                05 — DATA-INFORMED
              </span>
              <div className="size-9 rounded-2xl outline outline-1 -outline-offset-1 outline-stone-300 flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-teal-950"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z"
                  />
                </svg>
              </div>
            </div>

            <h3 className="text-2xl font-semibold font-['Fraunces'] leading-7 mb-4">
              Data-enabled{" "}
              <span className="text-red-600 font-normal italic">growth.</span>
            </h3>

            <p className="text-zinc-600 text-sm font-normal leading-6">
              We progressively integrate AI-powered insights into product
              recommendations, bundle logic, and channel performance analysis to
              improve commercial decision-making over time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
