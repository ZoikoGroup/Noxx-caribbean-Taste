"use client";

import React from "react";

export default function FrequentlyBoughtTogether() {
  return (
    <section className="w-full bg-orange-50 font-['Plus_Jakarta_Sans'] overflow-hidden py-16 px-4 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Subtitle / Eyebrow */}
        <div className="text-center mb-2">
          <span className="text-red-600 text-xl font-normal font-['Fraunces'] leading-5">
            Frequently bought together
          </span>
        </div>

        {/* Main Title */}
        <h2 className="text-center text-teal-950 text-2xl sm:text-3xl md:text-4xl font-normal font-['Fraunces'] leading-snug mb-10">
          The <span className="text-red-600">Caribbean trio</span> — buy
          together, save 18%.
        </h2>

        {/* Products Row */}
        {/* Mobile: stacked; lg: horizontal row */}
        <div className="flex flex-col items-center lg:flex-row lg:items-center lg:justify-center gap-3 lg:gap-0">
          {/* Card 1: Jerk Sauce Original */}
          <div className="w-full max-w-[224px] bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-teal-950 p-4 sm:p-6 flex flex-col items-center">
            {/* Placeholder product image area */}
            <div className="w-full aspect-[4/3] sm:aspect-square bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl mb-3 sm:mb-4 flex items-center justify-center">
              <span className="text-teal-950/30 text-3xl sm:text-4xl font-['Fraunces']">
                J
              </span>
            </div>
            <span className="text-teal-950 text-sm font-semibold font-['Fraunces'] leading-4 text-center">
              Jerk Sauce — Original
            </span>
            <span className="text-red-600 text-sm font-semibold font-['Fraunces'] leading-6 mt-1">
              $10.95
            </span>
          </div>

          {/* Plus Symbol 1 */}
          <div className="flex items-center justify-center h-6 w-full lg:size-8 lg:w-auto lg:mx-3 shrink-0">
            <span className="text-red-500 text-lg lg:text-xl font-semibold leading-none">
              +
            </span>
          </div>

          {/* Card 2: Scotch Bonnet Pepper Sauce */}
          <div className="w-full max-w-[224px] bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 p-4 sm:p-6 flex flex-col items-center">
            <div className="w-full aspect-[4/3] sm:aspect-square bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-xl mb-3 sm:mb-4 flex items-center justify-center">
              <span className="text-teal-950/30 text-3xl sm:text-4xl font-['Fraunces']">
                S
              </span>
            </div>
            <span className="text-teal-950 text-sm font-semibold font-['Fraunces'] leading-4 text-center">
              Scotch Bonnet Pepper Sauce
            </span>
            <span className="text-red-600 text-sm font-semibold font-['Fraunces'] leading-6 mt-1">
              $12.50
            </span>
          </div>

          {/* Plus Symbol 2 */}
          <div className="flex items-center justify-center h-6 w-full lg:size-8 lg:w-auto lg:mx-3 shrink-0">
            <span className="text-red-500 text-lg lg:text-xl font-semibold leading-none">
              +
            </span>
          </div>

          {/* Card 3: Caribbean Jerk Dry Rub */}
          <div className="w-full max-w-[224px] bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 p-4 sm:p-6 flex flex-col items-center">
            <div className="w-full aspect-[4/3] sm:aspect-square bg-gradient-to-br from-amber-100 to-amber-200 rounded-xl mb-3 sm:mb-4 flex items-center justify-center">
              <span className="text-teal-950/30 text-3xl sm:text-4xl font-['Fraunces']">
                D
              </span>
            </div>
            <span className="text-teal-950 text-sm font-semibold font-['Fraunces'] leading-4 text-center">
              Caribbean Jerk Dry Rub
            </span>
            <span className="text-red-600 text-sm font-semibold font-['Fraunces'] leading-6 mt-1">
              $8.95
            </span>
          </div>

          {/* Equals Symbol */}
          <div className="flex items-center justify-center h-6 w-full lg:size-8 lg:w-auto lg:mx-3 shrink-0">
            <span className="text-teal-950 text-lg lg:text-xl font-semibold font-['Fraunces'] leading-none">
              =
            </span>
          </div>

          {/* Summary Card */}
          <div className="w-full max-w-[224px] bg-teal-950 rounded-2xl p-4 sm:p-6 flex flex-col items-center">
            <span className="text-orange-400 text-[9.5px] font-bold font-['JetBrains_Mono'] uppercase tracking-widest mb-2">
              Trio Bundle
            </span>
            <span className="text-orange-50 text-3xl font-bold font-['Fraunces'] leading-7 mb-1">
              $26.50
            </span>
            <span className="text-orange-400 text-xs font-medium tracking-wide">
              Save $5.90 (18%)
            </span>
          </div>
        </div>

        {/* Add Trio Button */}
        <div className="flex justify-center mt-8">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 bg-orange-400 hover:bg-orange-500 text-teal-950 text-xs font-bold leading-5 px-8 py-4 rounded-full transition-colors cursor-pointer group"
          >
            <span>Add Trio</span>
            <svg
              className="size-3.5 text-teal-950 transition-transform group-hover:scale-110"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4.5v15m7.5-7.5h-15"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
