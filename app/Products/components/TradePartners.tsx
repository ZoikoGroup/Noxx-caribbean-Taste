import React from "react";
import Image from "next/image";

export default function TradePartners() {
  return (
    <section className="relative w-full bg-stone-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-br from-orange-100 to-amber-100 border border-stone-300 p-8 sm:p-12 lg:p-14 shadow-xs">
          {/* Subtle Background Radial Glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-radial from-teal-950/5 to-teal-950/0 to-60%" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content Area */}
            <div className="lg:col-span-6 flex flex-col items-start z-10">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-teal-950 rounded-full px-4 py-1.5 mb-6">
                <span className="text-red-500 text-[9px] font-normal uppercase tracking-widest font-['Cambria_Math']">
                  ◆
                </span>
                <span className="text-orange-400 text-[10px] font-bold font-['JetBrains_Mono'] uppercase tracking-widest">
                  For Trade Partners
                </span>
              </div>

              {/* Title */}
              <h2 className="text-3xl sm:text-4xl font-normal font-['Fraunces'] leading-tight mb-4">
                <span className="text-teal-950">Buying for </span>
                <span className="text-red-600">retail, foodservice, </span>
                <span className="text-teal-950">
                  or <br className="hidden sm:inline" />
                  distribution?
                </span>
              </h2>

              {/* Body Text */}
              <p className="text-gray-600 text-sm font-normal font-['Plus_Jakarta_Sans'] leading-6 mb-8 max-w-xl">
                This SKU is available in{" "}
                <strong className="text-teal-950 font-semibold">
                  case quantities
                </strong>{" "}
                with retail-ready packaging, multi-market labelling, and
                consistent supply through our governed manufacturing partners.
                Talk to our trade team about pricing, MOQs, and territory
                options.
              </p>

              {/* Spec Badges Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-lg mb-8">
                <div className="bg-white rounded-xl border border-stone-300 p-4">
                  <span className="text-red-600 text-[9.5px] font-bold font-['JetBrains_Mono'] uppercase tracking-widest block mb-1">
                    Case Pack
                  </span>
                  <p className="text-lg font-['Fraunces'] leading-snug">
                    <span className="text-teal-950 font-semibold">12</span>
                    <span className="text-red-500 font-normal">×</span>
                    <span className="text-teal-950 font-semibold">250 ml</span>
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-stone-300 p-4">
                  <span className="text-red-600 text-[9.5px] font-bold font-['JetBrains_Mono'] uppercase tracking-widest block mb-1">
                    Lead Time
                  </span>
                  <p className="text-teal-950 text-lg font-semibold font-['Fraunces'] leading-snug">
                    4–6 weeks
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-stone-300 p-4">
                  <span className="text-red-600 text-[9.5px] font-bold font-['JetBrains_Mono'] uppercase tracking-widest block mb-1">
                    MOQ
                  </span>
                  <p className="text-teal-950 text-lg font-semibold font-['Fraunces'] leading-snug">
                    10 cases
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  className="inline-flex items-center gap-3 bg-teal-950 hover:bg-teal-900 text-orange-50 font-bold text-xs font-['Plus_Jakarta_Sans'] tracking-tight py-3 px-6 rounded-full transition-colors cursor-pointer"
                >
                  <span>Request Trade Pack</span>
                  <span className="size-5 bg-orange-400 rounded-xl flex items-center justify-center text-teal-950 text-xs font-normal">
                    ↗
                  </span>
                </button>

                <button
                  type="button"
                  className="inline-flex items-center gap-2 border border-teal-950 hover:bg-teal-950/5 text-teal-950 font-semibold text-xs font-['Plus_Jakarta_Sans'] py-3.5 px-6 rounded-full transition-colors cursor-pointer"
                >
                  <span>View All Pack Formats</span>
                  <span className="text-xs font-semibold">→</span>
                </button>
              </div>
            </div>

            {/* Right Image Container */}
            <div className="lg:col-span-6 relative flex justify-center">
              <div className="relative w-full max-w-lg">
                {/* Main Product Image */}
                <Image
                  src="/Rectangle%205.png"
                  alt="Trade Pack Case Packaging"
                  width={550}
                  height={512}
                  className="w-full h-auto object-cover rounded-xl shadow-sm"
                />

                {/* Floating Angle Badge */}
                <div className="absolute -top-3 -right-3 sm:-right-4 rotate-4 bg-red-500 text-white rounded-xl px-4 py-2 shadow-[0px_12px_24px_-6px_rgba(252,93,57,0.50)]">
                  <span className="text-[10px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider block">
                    Case · 12 × 250 ml
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
