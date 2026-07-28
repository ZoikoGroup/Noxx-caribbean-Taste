"use client";

import React from "react";

interface StatItem {
  value: React.ReactNode;
  label: string;
}

const stats: StatItem[] = [
  {
    value: (
      <>
        <span>63</span>
        <span className="font-light">.</span>
      </>
    ),
    label: "Proprietary Formulations",
  },
  {
    value: "3×",
    label: "Country Production Network",
  },
  {
    value: "∞",
    label: "Retail & Marketplace Ready",
  },
  {
    value: (
      <>
        <span>100</span>
        <span className="font-light">%</span>
      </>
    ),
    label: "Quality-Governed Supply",
  },
];

export default function HeroStatsSection() {
  return (
    <section className="relative w-full min-h-[850px] sm:min-h-[992px] bg-teal-950 overflow-hidden flex flex-col justify-between pt-8 sm:pt-12">
      {/* Visual Showcase Container */}
      <div className="relative w-full max-w-7xl mx-auto h-[520px] sm:h-[680px]">
        {/* Orbital Ring Background Effect */}
        <div className="absolute top-[100px] sm:top-[120px] right-[2%] sm:right-[10%] lg:right-[20%] w-[240px] sm:w-[320px] lg:w-[420px] h-[320px] sm:h-[420px] lg:h-[540px] -rotate-[104deg] rounded-[331px] border border-orange-400/30 pointer-events-none">
          {/* Glowing Dots */}
          <div className="absolute top-[58%] left-[12%] size-2.5 bg-orange-400 rounded-xs shadow-[0px_0px_16px_0px_rgba(254,166,44,1.00)]" />
          <div className="absolute top-[15%] right-[15%] size-2 bg-red-500 rounded-xs shadow-[0px_0px_12px_0px_rgba(252,93,57,1.00)]" />
        </div>

        {/* Hero Product Bottle Image */}
        <div className="absolute right-[2%] sm:right-[15%] lg:right-[22%] top-[35px] sm:top-[45px] rotate-[4.92deg] z-10">
          <img
            src="/Rectangle 1.png"
            alt="Scotch Bonnet Pepper Sauce Bottle"
            className="w-40 sm:w-64 lg:w-80 h-auto drop-shadow-2xl object-contain"
          />
        </div>

        {/* Bestseller Badge Card */}
        <div className="absolute right-[2%] sm:right-[5%] lg:right-[8%] top-[160px] sm:top-[230px] rotate-[2.88deg] w-44 sm:w-52 lg:w-56 bg-orange-50 p-4 sm:p-6 rounded-2xl shadow-[0px_12px_40px_0px_rgba(0,0,0,0.25)] z-20">
          <span className="text-red-600 text-[9.5px] font-normal font-['JetBrains_Mono'] uppercase tracking-widest block mb-1">
            ★ Bestseller
          </span>
          <span className="text-teal-950 text-3xl sm:text-4xl lg:text-5xl font-semibold font-['Fraunces'] leading-none block mb-2 sm:mb-3">
            63
          </span>
          <p className="text-zinc-600 text-[10px] sm:text-xs font-normal font-['Plus_Jakarta_Sans'] leading-relaxed">
            Proprietary Caribbean formulations across the portfolio
          </p>
        </div>

        {/* Heat Profile Badge Card */}
        <div className="absolute right-[8%] sm:right-[25%] lg:right-[32%] bottom-[40px] sm:bottom-[80px] -rotate-[3.52deg] w-32 sm:w-36 lg:w-40 bg-red-500 p-3 sm:p-4 rounded-xl shadow-lg z-20">
          <span className="text-white/80 text-[9.5px] font-normal font-['JetBrains_Mono'] uppercase tracking-widest block mb-1">
            Heat Profile
          </span>
          <div className="text-white text-base sm:text-lg mb-1 select-none">
            🔥🔥🔥
          </div>
          <span className="text-white text-sm sm:text-base font-semibold font-['Fraunces'] leading-snug block">
            Scotch Bonnet
          </span>
        </div>
      </div>

      {/* Metrics & Statistics Bar */}
      <div className="w-full border-t border-teal-900 bg-teal-950 py-6 sm:py-8 px-4 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-7xl grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-start ${
                idx < stats.length - 1
                  ? "lg:border-r lg:border-teal-900 lg:pr-8"
                  : ""
              }`}
            >
              <div className="text-orange-400 text-2xl sm:text-4xl lg:text-5xl font-normal font-['Fraunces'] leading-none tracking-wide mb-2 sm:mb-3">
                {stat.value}
              </div>
              <div className="text-orange-50/60 text-xs font-normal font-['JetBrains_Mono'] uppercase tracking-wider leading-relaxed">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
