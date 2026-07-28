import React from "react";

export default function QualityFramework() {
  return (
    <div className="self-stretch px-4 sm:px-6 md:px-14 py-12 sm:py-16 bg-orange-50 flex flex-col lg:flex-row justify-start items-start gap-9">
      {/* Left Column: Heading & Introduction */}
      <div className="w-full lg:w-[642px] flex flex-col justify-start items-start gap-6">
        <div className="self-stretch flex justify-start items-center">
          <div className="w-full max-w-[636px] flex flex-col justify-start items-start gap-3">
            <div className="self-stretch h-4 text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-wider">
              07 — Quality Framework
            </div>
            <div className="self-stretch">
              <span className="text-teal-950 text-3xl sm:text-4xl lg:text-6xl font-normal font-['Fraunces'] leading-tight sm:leading-[70.40px] tracking-wider">
                Standards that travel{" "}
              </span>
              <span className="text-red-600 text-3xl sm:text-4xl lg:text-6xl font-light font-['Fraunces'] leading-tight sm:leading-[70.40px] tracking-wider">
                with the brand
              </span>
            </div>
          </div>
        </div>            <div className="self-stretch text-zinc-600 text-sm sm:text-base font-normal font-['Plus_Jakarta_Sans'] leading-6 max-w-xl">
              Producing through approved manufacturing partners requires more discipline, not less. Six pillars define how Noxx Caribbean Taste protects what customers actually buy: a consistent, reliable, premium product — regardless of which facility produced the batch.
            </div>
        <button className="w-72 py-1 border-b-[1.60px] border-teal-950 flex justify-start items-center group hover:border-red-600 transition-colors duration-200">
          <div className="flex justify-start items-center gap-3">
            <span className="text-teal-950 text-xs font-bold font-['JetBrains_Mono'] uppercase leading-5 tracking-widest group-hover:text-red-600 transition-colors duration-200">
              View Full Standards Document
            </span>
            <span className="text-teal-950 text-xs font-normal font-['Segoe_UI_Symbol'] uppercase leading-5 tracking-widest group-hover:text-red-600 transition-colors duration-200">
              ↗
            </span>
          </div>
        </button>
      </div>

      {/* Right Column: Interactive Accordion / Quality Pillars List */}
      <div className="w-full lg:w-[642px] flex flex-col justify-start items-start">
        {/* Pillar 01 */}
        <div className="self-stretch py-5 border-t border-b border-stone-300 flex flex-col justify-start items-center gap-3">
          <div className="self-stretch flex justify-between items-center gap-2">
            <div className="flex justify-start items-center gap-3 sm:gap-16 flex-1 min-w-0">
              <div className="w-5 shrink-0 text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-wider">
                01
              </div>
              <div className="text-teal-950 text-base sm:text-lg lg:text-2xl font-semibold font-['Fraunces'] leading-6 sm:leading-7 lg:leading-9">
                Formulation Ownership
              </div>
            </div>
            <div className="size-6 sm:size-8 relative overflow-hidden shrink-0">
              <div className="size-4 sm:size-5 left-[5.33px] top-[5.33px] absolute rounded-full border-[1.33px] border-stone-300"></div>
            </div>
          </div>
          <div className="self-stretch pl-9 sm:pl-20 pr-3 sm:pr-10 flex justify-center items-center gap-2.5">
            <div className="flex-1 text-zinc-600 text-sm sm:text-base font-normal font-['Plus_Jakarta_Sans'] leading-6">
              Every recipe is a brand asset. Formulations are documented,
              version-controlled, and never shared in full with any single
              partner.
            </div>
          </div>
        </div>

        {/* Pillar 02 */}
        <div className="self-stretch py-5 border-b border-stone-300 flex flex-col justify-start items-center gap-3">
          <div className="self-stretch flex justify-between items-center gap-2">
            <div className="flex justify-start items-center gap-3 sm:gap-16 flex-1 min-w-0">
              <div className="w-5 shrink-0 text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-wider">
                02
              </div>
              <div className="text-teal-950 text-base sm:text-lg lg:text-2xl font-semibold font-['Fraunces'] leading-6 sm:leading-7 lg:leading-9">
                Partner Approval Process
              </div>
            </div>
            <div className="size-6 sm:size-8 relative overflow-hidden shrink-0">
              <div className="size-4 sm:size-5 left-[5.33px] top-[5.33px] absolute rounded-full border-[1.33px] border-stone-300"></div>
            </div>
          </div>
          <div className="self-stretch pl-9 sm:pl-20 pr-3 sm:pr-10 flex justify-center items-center gap-2.5">
            <div className="flex-1 text-zinc-600 text-sm sm:text-base font-normal font-['Plus_Jakarta_Sans'] leading-6">
              Manufacturing partners pass facility audits, ingredient sourcing
              reviews, and pilot-batch quality validation before they handle a
              single SKU.
            </div>
          </div>
        </div>

        {/* Pillar 03 */}
        <div className="self-stretch py-5 border-b border-stone-300 flex flex-col justify-start items-center gap-3">
          <div className="self-stretch flex justify-between items-center gap-2">
            <div className="flex justify-start items-center gap-3 sm:gap-16 flex-1 min-w-0">
              <div className="w-5 shrink-0 text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-wider">
                03
              </div>
              <div className="text-teal-950 text-base sm:text-lg lg:text-2xl font-semibold font-['Fraunces'] leading-6 sm:leading-7 lg:leading-9">
                Product Specification Control
              </div>
            </div>
            <div className="size-6 sm:size-8 relative overflow-hidden shrink-0">
              <div className="size-4 sm:size-5 left-[5.33px] top-[5.33px] absolute rounded-full border-[1.33px] border-stone-300"></div>
            </div>
          </div>
          <div className="self-stretch pl-9 sm:pl-20 pr-3 sm:pr-10 flex justify-center items-center gap-2.5">
            <div className="flex-1 text-zinc-600 text-sm sm:text-base font-normal font-['Plus_Jakarta_Sans'] leading-6">
              Tolerance ranges for color, viscosity, pH, and flavor profile are
              documented per SKU and tested against every production run.
            </div>
          </div>
        </div>

        {/* Pillar 04 */}
        <div className="self-stretch py-5 border-b border-stone-300 flex flex-col justify-start items-center gap-3">
          <div className="self-stretch flex justify-between items-center gap-2">
            <div className="flex justify-start items-center gap-3 sm:gap-16 flex-1 min-w-0">
              <div className="w-5 shrink-0 text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-wider">
                04
              </div>
              <div className="text-teal-950 text-base sm:text-lg lg:text-2xl font-semibold font-['Fraunces'] leading-6 sm:leading-7 lg:leading-9">
                Packaging Consistency
              </div>
            </div>
            <div className="size-6 sm:size-8 relative overflow-hidden shrink-0">
              <div className="size-4 sm:size-5 left-[5.33px] top-[5.33px] absolute rounded-full border-[1.33px] border-stone-300"></div>
            </div>
          </div>
          <div className="self-stretch pl-9 sm:pl-20 pr-3 sm:pr-10 flex justify-center items-center gap-2.5">
            <div className="flex-1 text-zinc-600 text-sm sm:text-base font-normal font-['Plus_Jakarta_Sans'] leading-6">
              Pack-shot ready labels, controlled artwork files, and shared print
              specifications keep the shelf appearance identical across origin
              facilities.
            </div>
          </div>
        </div>

        {/* Pillar 05 */}
        <div className="self-stretch py-5 border-b border-stone-300 flex flex-col justify-start items-center gap-3">
          <div className="self-stretch flex justify-between items-center gap-2">
            <div className="flex justify-start items-center gap-3 sm:gap-16 flex-1 min-w-0">
              <div className="w-5 shrink-0 text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-wider">
                05
              </div>
              <div className="text-teal-950 text-base sm:text-lg lg:text-2xl font-semibold font-['Fraunces'] leading-6 sm:leading-7 lg:leading-9">
                Quality Review Framework
              </div>
            </div>
            <div className="size-6 sm:size-8 relative overflow-hidden shrink-0">
              <div className="size-4 sm:size-5 left-[5.33px] top-[5.33px] absolute rounded-full border-[1.33px] border-stone-300"></div>
            </div>
          </div>
          <div className="self-stretch pl-9 sm:pl-20 pr-3 sm:pr-10 flex justify-center items-center gap-2.5">
            <div className="flex-1 text-zinc-600 text-sm sm:text-base font-normal font-['Plus_Jakarta_Sans'] leading-6">
              Every batch is sampled. Quarterly cross-facility comparisons keep
              the bar honest, with corrective action protocols for any drift.
            </div>
          </div>
        </div>

        {/* Pillar 06 */}
        <div className="self-stretch py-5 border-b border-stone-300 flex flex-col justify-start items-center gap-3">
          <div className="self-stretch flex justify-between items-center gap-2">
            <div className="flex justify-start items-center gap-3 sm:gap-16 flex-1 min-w-0">
              <div className="w-5 shrink-0 text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-wider">
                06
              </div>
              <div className="text-teal-950 text-base sm:text-lg lg:text-2xl font-semibold font-['Fraunces'] leading-6 sm:leading-7 lg:leading-9">
                Market-Specific Labeling
              </div>
            </div>
            <div className="size-6 sm:size-8 relative overflow-hidden shrink-0">
              <div className="size-4 sm:size-5 left-[5.33px] top-[5.33px] absolute rounded-full border-[1.33px] border-stone-300"></div>
            </div>
          </div>
          <div className="self-stretch pl-9 sm:pl-20 pr-3 sm:pr-10 flex justify-center items-center gap-2.5">
            <div className="flex-1 text-zinc-600 text-sm sm:text-base font-normal font-['Plus_Jakarta_Sans'] leading-6">
              Regulatory compliance for US, UK, EU, India, and Caribbean markets
              — handled at brand level so partners can produce without local
              guesswork.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
