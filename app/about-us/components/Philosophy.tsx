import React from "react";
import Image from "next/image";

export default function Philosophy() {
  return (
    <section className="w-full min-h-[869px] bg-orange-100 text-teal-950 font-['Plus_Jakarta_Sans'] px-6 py-20 md:px-14 lg:px-24 relative overflow-hidden flex items-center">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center w-full">
        {/* Left Side: Interactive Graphic & Trust Tags Collage */}
        <div className="lg:col-span-6 flex justify-center items-center relative min-h-[500px] sm:min-h-[667px] w-full">
          {/* Main Vector Collage Container (Backdrop Image) */}
          <div className="absolute inset-0 w-full h-full opacity-90 rounded-sm overflow-hidden select-none">
            <Image
              src="/Left_ Visual collage of trust tags.png"
              alt="Visual collage of trust tags"
              fill
              className="object-cover object-center"
              priority
            />
          </div>

          {/* Abstract Target Grid Overlay - Hidden on small mobile, simplified on tablet */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative w-full max-w-[80vw] sm:max-w-[606px] aspect-square flex items-center justify-center">
              {/* Soft radial orange glow */}
              <div className="absolute inset-0 bg-radial-[at_30%_30%] from-orange-400/20 to-orange-400/0 to-[60%]" />

              {/* Concentric alignment lines - hide on small screens */}
              <div className="hidden sm:block absolute w-[80%] aspect-square opacity-20 outline outline-[1.2px] -outline-offset-[0.6px] outline-orange-400" />
              <div className="hidden sm:block absolute w-[64%] aspect-square opacity-15 outline outline-[1.2px] -outline-offset-[0.6px] outline-orange-400" />
              <div className="hidden sm:block absolute w-[48%] aspect-square opacity-10 outline outline-[1.2px] -outline-offset-[0.6px] outline-orange-400" />
              <div className="hidden sm:block absolute w-[28%] aspect-square opacity-5 outline outline-[1.2px] -outline-offset-[0.6px] outline-orange-400" />

              {/* Crosshair Dividers - hide on small screens */}
              <div className="hidden sm:block absolute w-[80%] h-px bg-orange-400/20" />
              <div className="hidden sm:block absolute h-[80%] w-px bg-orange-400/20" />

              {/* Target Dot Annotations */}
              <div className="hidden sm:block absolute size-3 bg-orange-400 rounded-full top-[15%] left-1/2 -translate-x-1/2" />
              <div className="hidden sm:block absolute size-3 bg-red-500 rounded-full right-[10%] top-1/2 -translate-y-1/2" />
              <div className="hidden sm:block absolute size-3 bg-orange-400 rounded-full bottom-[15%] left-1/2 -translate-x-1/2" />
              <div className="hidden sm:block absolute size-3 bg-red-500 rounded-full left-[10%] top-1/2 -translate-y-1/2" />
              <div className="absolute size-4 sm:size-5 bg-orange-400 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Center Callout Text inside the Target Graphic */}
          <div className="relative text-center z-10 max-w-[200px] sm:max-w-xs">
            <span className="block text-orange-400 text-[10px] font-normal font-['JetBrains_Mono'] uppercase tracking-widest mb-2 sm:mb-3">
              ★ Designed With
            </span>
            <h4 className="text-orange-50 text-2xl sm:text-3xl font-normal font-['Fraunces'] leading-8 sm:leading-9 mb-2 sm:mb-4">
              Commercial{" "}
              <span className="text-orange-400 font-light italic">intent.</span>
            </h4>
            <p className="text-orange-50/60 text-[9px] sm:text-[9.5px] font-normal font-['JetBrains_Mono'] uppercase tracking-widest leading-4">
              Built for shelves,
              <br />
              distribution systems, and
              <br />
              digital marketplaces — from
              <br />
              inception.
            </p>
          </div>

          {/* Floating Angled Tags - Simplified on mobile */}
          <div className="absolute inset-0 w-full h-full z-20 pointer-events-none">
            {/* Tag 1: Shelf Performance */}
            {/* Tag 1: Shelf Performance - hidden below sm */}
            <div className="hidden sm:flex absolute top-[8%] left-[2%] -rotate-3 bg-orange-50 px-2 sm:px-5 py-1 sm:py-3 shadow-[0_12px_30px_rgba(0,0,0,0.25)] items-center gap-1 sm:gap-2">
              <span className="text-red-500 text-[8px] sm:text-[10px]">◆</span>
              <span className="text-teal-950 text-[8px] sm:text-xs font-bold font-['JetBrains_Mono'] uppercase tracking-widest">
                Shelf Performance
              </span>
            </div>

            {/* Tag 2: Margin Logic - hidden below sm */}
            <div className="hidden sm:flex absolute top-[22%] right-[2%] rotate-2 bg-orange-400 px-2 sm:px-5 py-1 sm:py-3 shadow-[0_12px_30px_rgba(0,0,0,0.25)] items-center gap-1 sm:gap-2">
              <span className="text-red-600 text-[8px] sm:text-[10px]">◆</span>
              <span className="text-teal-950 text-[8px] sm:text-xs font-bold font-['JetBrains_Mono'] uppercase tracking-widest">
                Margin Logic
              </span>
            </div>

            {/* Tag 3: Repeat Purchase - hidden below sm */}
            <div className="hidden sm:flex absolute bottom-[35%] left-[4%] rotate-2 bg-orange-50 px-2 sm:px-5 py-1 sm:py-3 shadow-[0_12px_30px_rgba(0,0,0,0.25)] items-center gap-1 sm:gap-2">
              <span className="text-red-500 text-[8px] sm:text-[10px]">◆</span>
              <span className="text-teal-950 text-[8px] sm:text-xs font-bold font-['JetBrains_Mono'] uppercase tracking-widest">
                Repeat Purchase
              </span>
            </div>

            {/* Tag 4: Pricing Alignment */}
            <div className="hidden sm:flex absolute top-[50%] left-[30%] -rotate-1 bg-orange-100 px-5 py-3 shadow-[0_12px_30px_rgba(0,0,0,0.25)] flex items-center gap-2">
              <span className="text-red-500 text-[10px]">◆</span>
              <span className="text-teal-950 text-xs font-bold font-['JetBrains_Mono'] uppercase tracking-widest">
                Pricing Alignment
              </span>
            </div>

            {/* Tag 5: Pack Architecture */}
            <div className="hidden sm:flex absolute bottom-[10%] right-[10%] -rotate-2 bg-red-500 px-5 py-3 shadow-[0_12px_30px_rgba(0,0,0,0.25)] flex items-center gap-2">
              <span className="text-white text-[10px]">◆</span>
              <span className="text-white text-xs font-bold font-['JetBrains_Mono'] uppercase tracking-widest">
                Pack Architecture
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Philosophy Content & Standards Grid */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <span className="block text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-[2.42px] mb-6">
            04 — Commercial Philosophy
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal font-['Fraunces'] leading-[1.1] text-teal-950 mb-8">
            Flavor matters.{" "}
            <span className="text-red-600 font-light italic">Flavor alone</span>{" "}
            is not enough.
          </h2>

          <div className="space-y-6 text-zinc-900 text-base font-normal leading-7 max-w-xl mb-12">
            <p>
              We build products with{" "}
              <span className="text-teal-950 font-semibold">
                commercial intent from inception.
              </span>{" "}
              Every formulation is developed with shelf performance, repeat
              purchase potential, pricing alignment, margin logic, pack
              architecture, and operational scalability in mind.
            </p>
            <p>
              This ensures that Noxx Caribbean Taste products are designed not
              only to <span className="text-red-600">taste distinctive,</span>{" "}
              but to perform in the real commercial environments that determine
              whether a food brand grows: supermarket shelves, distribution
              systems, digital marketplaces, and repeat household use.
            </p>
          </div>

          {/* Pillars List */}
          <div className="border-t border-stone-300 divide-y divide-stone-300 max-w-xl">
            <div className="py-5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-12">
              <span className="text-red-600 text-[10px] font-bold font-['JetBrains_Mono'] uppercase tracking-widest w-20">
                Built For
              </span>
              <span className="text-teal-950 text-base font-semibold font-['Fraunces'] leading-7">
                Shelf-based consumer decisions
              </span>
            </div>

            <div className="py-5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-12">
              <span className="text-red-600 text-[10px] font-bold font-['JetBrains_Mono'] uppercase tracking-widest w-20">
                Built On
              </span>
              <span className="text-teal-950 text-base font-semibold font-['Fraunces'] leading-7">
                Repeat-purchase economics
              </span>
            </div>

            <div className="py-5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-12">
              <span className="text-red-600 text-[10px] font-bold font-['JetBrains_Mono'] uppercase tracking-widest w-20">
                Built To
              </span>
              <span className="text-teal-950 text-base font-semibold font-['Fraunces'] leading-7">
                Scale operationally without compromise
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
