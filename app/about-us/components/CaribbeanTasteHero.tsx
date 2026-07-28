import React from "react";
import Image from "next/image";

export default function CaribbeanTasteHero() {
  return (
    <section className="relative w-full min-h-screen bg-[#FBF6EC] text-[#073634] font-['Fraunces'] overflow-hidden px-6 py-12 md:px-16 lg:px-24">
      {/* Decorative Radial Background */}
      <div className="absolute top-0 right-0 w-[700px] h-[562px] bg-radial from-[#FC5D39]/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Top Meta Row */}
        <div className="flex items-center gap-3 mb-8">
          <span className="w-11 h-[1px] bg-[#D94320]" />
          <span className="font-['JetBrains_Mono'] text-xs font-medium uppercase tracking-[2.42px] text-[#D94320]">
            About Noxx Caribbean Taste
          </span>
        </div>

        {/* Main Header & Image Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          {/* Big Title */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h1 className="text-6xl md:text-8xl font-normal leading-tight tracking-tight">
              The{" "}
              <span className="text-[#D94320] font-light italic">standard</span>{" "}
              for Caribbean flavor.
            </h1>
            {/* Custom Orange Accent Line */}
            <div className="w-48 h-1 mt-6 bg-[#FEA62C]" />
          </div>

          {/* Feature Image */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[427px] aspect-[427/373] bg-[#DFD4BD] rounded-lg overflow-hidden shadow-sm">
              <Image
                src="/caribbean-dish.png"
                alt="Caribbean Flavor Highlight"
                fill
                sizes="(max-width: 768px) 100vw, 427px"
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Bottom Details & Figures Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 border-t border-stone-200">
          {/* Intro Description */}
          <div className="lg:col-span-7 max-w-2xl text-xl md:text-2xl leading-relaxed text-[#14201F]">
            <p>
              Noxx Caribbean{" "}
              <span className="font-bold">formulation-led food</span> Taste is a
              company creating, owning, and scaling premium Caribbean sauces,
              marinades, pepper sauces, and seasonings for global markets.{" "}
              <span className="text-[#D94320]">
                We are not defined by ownership of factories.
              </span>{" "}
              We are defined by what we create, what we own, how rigorously we
              govern quality, and how effectively we scale.
            </p>
          </div>

          {/* Stats / Figures Columns */}
          <div className="lg:col-span-5 lg:border-l lg:border-stone-300 lg:pl-12 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6 sm:gap-8">
            {/* Stat 1 */}
            <div className="flex items-center gap-4">
              <span className="text-5xl font-normal text-[#073634] min-w-[60px]">
                65
              </span>
              <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest text-[#4B5957] leading-tight">
                Proprietary
                <br />
                Formulations
              </span>
            </div>

            {/* Stat 2 */}
            <div className="flex items-center gap-4">
              <span className="text-5xl font-normal text-[#073634] min-w-[60px]">
                5<span className="text-[#FC5D39] font-light">×</span>
              </span>
              <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest text-[#4B5957] leading-tight">
                Country
                <br />
                Production Network
              </span>
            </div>

            {/* Stat 3 */}
            <div className="flex items-center gap-4">
              <span className="text-5xl font-normal font-serif text-[#073634] min-w-[60px]">
                ∞
              </span>
              <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest text-[#4B5957] leading-tight">
                Omnichannel
                <br />
                Reach
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
