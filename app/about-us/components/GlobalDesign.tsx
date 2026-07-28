import React from "react";
import Image from "next/image";

export default function GlobalDesign() {
  return (
    <section className="w-full min-h-[763px] bg-teal-950 text-orange-50 font-['Plus_Jakarta_Sans'] px-6 py-20 md:px-14 lg:px-24 relative overflow-hidden flex items-center">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center w-full">
        {/* Left Side: Brand Vision & Manifesto */}
        <div className="lg:col-span-6 flex flex-col space-y-8">
          <div>
            <span className="block text-orange-400 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-[2.42px] mb-6">
              09 — Global By Design
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-normal font-['Fraunces'] leading-[1.1] text-orange-50">
              Built to operate <br />
              <span className="text-orange-400 font-light italic">
                across borders.
              </span>
            </h2>
          </div>

          <div className="space-y-6 text-orange-50/80 text-base font-normal leading-7 max-w-xl">
            <p>
              With a{" "}
              <span className="text-orange-50 font-semibold">
                multi-region production network
              </span>{" "}
              and an omnichannel route-to-market strategy, Noxx Caribbean Taste
              is built to operate across borders. This allows the business to
              enter new markets with greater agility — while preserving product
              integrity, brand consistency, and commercial coherence.
            </p>
            <p>
              Our ambition is not simply to sell Caribbean-inspired products
              abroad. It is to build a{" "}
              <span className="text-orange-400 font-semibold">
                globally credible brand
              </span>{" "}
              that can own meaningful shelf space, win digitally, and scale with
              operational discipline.
            </p>
          </div>

          {/* Block Quote Card */}
          <div className="bg-orange-400/5 border-l-2 border-orange-400 p-8 max-w-xl">
            <p className="text-orange-50 text-lg font-normal font-['Fraunces'] leading-7 italic">
              &ldquo;A globally credible brand — owning shelf space, winning
              digitally, scaling with discipline.&rdquo;
            </p>
          </div>
        </div>

        {/* Right Side: Interactive Production Map Graphic */}
        <div className="lg:col-span-6 flex justify-center items-center relative min-h-[400px] sm:min-h-[628px] w-full">
          {/* Main Map/Network Graphic (Backdrop Image) */}
          <div className="absolute inset-0 w-full h-full opacity-90 rounded-sm overflow-hidden select-none">
            <Image
              src="/Frame (11).png"
              alt="Global production network map"
              fill
              className="object-cover object-center"
              priority
            />
          </div>

          {/* Concentric Technical Target Overlay - Simplified on mobile */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative w-full max-w-[80vw] sm:max-w-[546px] aspect-square flex items-center justify-center">
              {/* Target alignment boundaries - hide concentric rings on small screens */}
              <div className="hidden sm:block absolute w-full aspect-square opacity-40 outline outline-[1px] -outline-offset-[0.5px] outline-orange-400" />
              <div className="hidden sm:block absolute w-[70%] aspect-square opacity-40 outline outline-[1px] -outline-offset-[0.5px] outline-orange-400" />
              <div className="hidden sm:block absolute w-[53%] aspect-square opacity-40 outline outline-[1px] -outline-offset-[0.5px] outline-orange-400" />
              <div className="hidden sm:block absolute w-[32%] aspect-square opacity-40 outline outline-[1px] -outline-offset-[0.5px] outline-orange-400" />

              {/* Horizontal and Vertical Crosshairs */}
              <div className="hidden sm:block absolute w-[105%] h-px bg-orange-400/20" />
              <div className="hidden sm:block absolute h-[105%] w-px bg-orange-400/20" />

              {/* Central Active System Hub Indicator */}
              <div className="absolute size-4 sm:size-5 bg-orange-400 rounded-full" />
              <div className="absolute size-8 sm:size-10 opacity-50 outline outline-1 outline-offset-[-0.5px] outline-orange-400 rounded-full" />
            </div>
          </div>

          {/* Floating Angled Country Tags - Simplified on mobile */}
          <div className="absolute inset-0 w-full h-full z-20 pointer-events-none">
            {/* Tag 1: Canada */}
            <div className="absolute top-[12%] sm:top-[18%] left-[10%] sm:left-[18%] rotate-2 bg-orange-400 px-2 sm:px-4 py-1.5 sm:py-2.5 shadow-[0_8px_20px_rgba(0,0,0,0.30)] flex items-center gap-1 sm:gap-2">
              <span className="size-1 sm:size-1.5 bg-red-500 rounded-full shadow-[0_0_8px_#fc5d39]" />
              <span className="text-teal-950 text-[8px] sm:text-[10px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider">
                ★ Canada
              </span>
            </div>

            {/* Tag 2: USA */}
            <div className="absolute top-[30%] sm:top-[35%] left-[5%] sm:left-[12%] bg-orange-400 px-2 sm:px-4 py-1.5 sm:py-2.5 shadow-[0_8px_20px_rgba(0,0,0,0.30)] flex items-center gap-1 sm:gap-2">
              <span className="size-1 sm:size-1.5 bg-red-500 rounded-full shadow-[0_0_8px_#fc5d39]" />
              <span className="text-teal-950 text-[8px] sm:text-[10px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider">
                ★ USA
              </span>
            </div>

            {/* Tag 3: UK */}
            <div className="absolute top-[16%] sm:top-[22%] left-[35%] sm:left-[42%] -rotate-2 bg-orange-400 px-2 sm:px-4 py-1.5 sm:py-2.5 shadow-[0_8px_20px_rgba(0,0,0,0.30)] flex items-center gap-1 sm:gap-2">
              <span className="size-1 sm:size-1.5 bg-red-500 rounded-full shadow-[0_0_8px_#fc5d39]" />
              <span className="text-teal-950 text-[8px] sm:text-[10px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider">
                ★ UK
              </span>
            </div>

            {/* Tag 4: China */}
            <div className="absolute top-[30%] sm:top-[36%] right-[8%] sm:right-[12%] -rotate-1 bg-orange-400 px-2 sm:px-4 py-1.5 sm:py-2.5 shadow-[0_8px_20px_rgba(0,0,0,0.30)] flex items-center gap-1 sm:gap-2">
              <span className="size-1 sm:size-1.5 bg-red-500 rounded-full shadow-[0_0_8px_#fc5d39]" />
              <span className="text-teal-950 text-[8px] sm:text-[10px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider">
                ★ China
              </span>
            </div>

            {/* Tag 5: India */}
            <div className="absolute bottom-[28%] sm:bottom-[35%] right-[12%] sm:right-[22%] rotate-1 bg-orange-400 px-2 sm:px-4 py-1.5 sm:py-2.5 shadow-[0_8px_20px_rgba(0,0,0,0.30)] flex items-center gap-1 sm:gap-2">
              <span className="size-1 sm:size-1.5 bg-red-500 rounded-full shadow-[0_0_8px_#fc5d39]" />
              <span className="text-teal-950 text-[8px] sm:text-[10px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider">
                ★ India
              </span>
            </div>
          </div>

          {/* Bottom Metadata Callout */}
          <div className="absolute bottom-[6%] sm:bottom-[10%] left-1/2 -translate-x-1/2 text-center z-10 bg-teal-950/80 backdrop-blur-sm px-3 sm:px-8 py-2 sm:py-4 rounded-sm border border-orange-400/20">
            <span className="block text-orange-400 text-base sm:text-2xl font-normal font-['Fraunces'] uppercase tracking-wider leading-none mb-0.5 sm:mb-1">
              5 Countries
            </span>
            <span className="block text-orange-400/70 text-[8px] sm:text-[10px] font-normal font-['JetBrains_Mono'] uppercase tracking-widest leading-none">
              Production Network
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
