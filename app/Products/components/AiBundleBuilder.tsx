"use client";

import React, { useState } from "react";

const pairingSuggestions = [
  { name: "Jerk Dry Rub", description: "— for grilled chicken" },
  { name: "BBQ Glaze", description: "— for ribs & wings" },
  { name: "Garlic Marinade", description: "— for seafood" },
  { name: "Citrus Hot Sauce", description: "— for tacos" },
  { name: "Caribbean Trio", description: "— curated set" },
];

export default function FlavorKitBuilder() {
  const [addedItem, setAddedItem] = useState(true);

  return (
    <section className="relative w-full bg-stone-50 py-16 px-4 sm:px-6 lg:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Title & Badge */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              {/* Sparkle Icon Badge */}
              <div className="relative size-11 rounded-2xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-[0px_8px_20px_-4px_rgba(252,93,57,0.40)]">
                <svg
                  className="size-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"
                  />
                </svg>
              </div>
              <span className="text-red-600 text-xl font-normal font-['Fraunces']">
                AI flavor commerce
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal font-['Fraunces'] text-teal-950 leading-tight">
              Build the right <span className="text-red-600">flavor kit</span>{" "}
              in three taps.
            </h2>
          </div>

          {/* Description & Notice Badge */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <p className="text-gray-600 text-sm font-normal font-['Plus_Jakarta_Sans'] leading-relaxed">
              Our recommendations are tuned to actual{" "}
              <strong className="font-bold">cooking pairings</strong> — not
              random &quot;frequently bought&quot; logic. Each suggestion shows
              why it&apos;s a good match for jerk sauce.
            </p>

            <div className="inline-flex items-center gap-2.5 bg-white p-3.5 rounded-xl border border-red-500/40 text-red-600 text-xs font-['Plus_Jakarta_Sans'] shadow-xs">
              {/* Info Icon */}
              <svg
                className="size-4 shrink-0 text-red-600"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
              <span>
                Recommendations are optional. No quiz, no friction — close any
                time.
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Builder Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Builder Box */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-stone-300 p-6 sm:p-8 flex flex-col justify-between shadow-xs">
            <div>
              {/* Title Header */}
              <div className="flex items-center gap-2 mb-2">
                <span className="size-2 bg-red-500 rounded-xs shadow-[0px_0px_8px_0px_rgba(252,93,57,1.00)]" />
                <h3 className="text-teal-950 text-lg font-bold font-['Fraunces']">
                  Your flavor kit
                </h3>
              </div>
              <p className="text-gray-600 text-xs font-['Plus_Jakarta_Sans'] mb-8">
                Start with this jerk sauce, then add up to 3 complementary
                products.
              </p>

              {/* Product Card Flow */}
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr] gap-3 items-center mb-10">
                {/* Item 1: Base Product */}
                <div className="bg-gradient-to-br from-teal-900 to-teal-950 rounded-2xl p-4 border border-teal-950 text-center flex flex-col items-center justify-between h-56">
                  <span className="text-orange-400 text-[9px] font-bold font-['JetBrains_Mono'] uppercase tracking-widest">
                    ★ This product
                  </span>

                  {/* Bottle Graphic */}
                  <div className="relative w-14 h-24 flex flex-col items-center justify-center my-1">
                    <div className="w-3.5 h-2 bg-teal-950 rounded-t-xs" />
                    <div className="w-2 h-1 bg-red-500" />
                    <div className="w-7 h-16 bg-red-500 rounded-sm flex flex-col items-center justify-center text-[5px] font-bold text-orange-400 font-['Fraunces']">
                      <span>NOXX</span>
                      <span className="text-red-300 text-[4px] font-normal">
                        Jerk
                      </span>
                    </div>
                    <div className="w-4 h-2 bg-teal-950 rounded-b-xs" />
                  </div>

                  <div>
                    <h4 className="text-orange-50 text-xs font-semibold font-['Fraunces'] leading-tight">
                      Jerk Sauce Original
                    </h4>
                    <span className="text-orange-50/70 text-xs font-['Plus_Jakarta_Sans']">
                      $10.95 · 250 ml
                    </span>
                  </div>
                </div>

                {/* Plus Separator */}
                <span className="text-red-500 text-lg font-semibold text-center select-none">
                  +
                </span>

                {/* Item 2: AI Recommended Match */}
                <div
                  className={`bg-yellow-50 rounded-2xl p-4 border transition-all text-center flex flex-col items-center justify-between h-56 ${addedItem ? "border-orange-400" : "border-stone-200 opacity-50"}`}
                >
                  <span className="text-amber-600 text-[9px] font-bold font-['JetBrains_Mono'] uppercase tracking-widest">
                    AI · 92% match
                  </span>

                  {/* Bottle Graphic */}
                  <div className="relative w-14 h-24 flex flex-col items-center justify-center my-1">
                    <div className="w-3.5 h-2 bg-teal-950 rounded-t-xs" />
                    <div className="w-2 h-1 bg-red-700" />
                    <div className="w-7 h-16 bg-orange-900 rounded-sm flex flex-col items-center justify-center text-[5px] font-bold text-orange-50 font-['Fraunces']">
                      <span>NOXX</span>
                      <span className="text-red-400 text-[4px] font-normal">
                        Pepper
                      </span>
                    </div>
                    <div className="w-4 h-2 bg-orange-100 rounded-b-xs" />
                  </div>

                  <div>
                    <h4 className="text-teal-950 text-xs font-semibold font-['Fraunces'] leading-tight">
                      Scotch Bonnet Pepper Sauce
                    </h4>
                    <span className="text-gray-600 text-xs font-['Plus_Jakarta_Sans']">
                      +$12.50
                    </span>
                  </div>
                </div>

                {/* Plus Separator */}
                <span className="text-red-500 text-lg font-semibold text-center select-none">
                  +
                </span>

                {/* Item 3: Add Seasoning Action Slot */}
                <button
                  onClick={() => setAddedItem(!addedItem)}
                  type="button"
                  className="h-56 rounded-2xl border border-dashed border-red-500 hover:bg-red-50/50 transition-colors flex flex-col items-center justify-center p-4 cursor-pointer text-center group"
                >
                  <div className="size-6 rounded-md border border-red-500 flex items-center justify-center text-red-500 mb-3 group-hover:scale-110 transition-transform">
                    <svg
                      className="size-3.5"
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
                  </div>
                  <span className="text-red-600 text-xs font-semibold font-['Fraunces']">
                    Add a seasoning
                  </span>
                </button>
              </div>
            </div>

            {/* AI Recommendation Tags */}
            <div className="pt-6 border-t border-stone-300">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-orange-400 text-sm select-none">✦</span>
                <span className="text-red-600 text-[10px] font-bold font-['JetBrains_Mono'] uppercase tracking-widest">
                  AI suggests · pairs well with
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {pairingSuggestions.map((item) => (
                  <div
                    key={item.name}
                    className="inline-flex items-center gap-1.5 bg-orange-100/70 hover:bg-orange-100 border border-stone-300 px-3.5 py-1.5 rounded-full text-xs font-['Plus_Jakarta_Sans'] transition-colors cursor-pointer"
                  >
                    <span className="font-medium text-teal-950">
                      {item.name}
                    </span>
                    <span className="text-gray-600">{item.description}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Summary Card (Cart State) */}
          <div className="lg:col-span-4 bg-teal-950 text-orange-50 rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-xl">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 size-64 bg-radial from-orange-400/20 to-transparent blur-2xl pointer-events-none" />

            <div className="relative z-10">
              <span className="text-orange-400 text-[10px] font-bold font-['JetBrains_Mono'] uppercase tracking-widest block mb-2">
                ★ Smart kit
              </span>

              <h3 className="text-2xl font-semibold font-['Fraunces'] mb-6">
                Your{" "}
                <span className="text-orange-400 font-normal">
                  jerk &amp; heat
                </span>{" "}
                starter kit
              </h3>

              {/* Price Breakdown */}
              <div className="space-y-3 pb-6 border-b border-orange-400/20 mb-6 text-xs font-['Plus_Jakarta_Sans']">
                <div className="flex justify-between items-center">
                  <span className="text-orange-50/80 font-medium">
                    Jerk Sauce — Original
                  </span>
                  <span className="text-orange-50/80">$10.95</span>
                </div>
                {addedItem && (
                  <div className="flex justify-between items-center">
                    <span className="text-orange-50/80 font-medium">
                      Scotch Bonnet Pepper Sauce
                    </span>
                    <span className="text-orange-50/80">$12.50</span>
                  </div>
                )}
                <div className="flex justify-between items-center text-orange-50/40 italic">
                  <span>Add 1 more for max savings…</span>
                  <span>—</span>
                </div>
              </div>

              {/* Price Summary */}
              <div className="space-y-2 mb-6">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-orange-50/70 font-['Plus_Jakarta_Sans']">
                    Buy separately
                  </span>
                  <span className="text-orange-50/70 font-['Plus_Jakarta_Sans'] line-through">
                    {addedItem ? "$23.45" : "$10.95"}
                  </span>
                </div>

                <div className="flex justify-between items-baseline">
                  <span className="text-orange-50 text-base font-semibold font-['Fraunces']">
                    Bundle price
                  </span>
                  <span className="text-orange-400 text-3xl font-bold font-['Fraunces']">
                    {addedItem ? "$19.95" : "$10.95"}
                  </span>
                </div>
              </div>

              {/* Savings Badge */}
              {addedItem && (
                <div className="inline-block bg-red-500 text-white text-xs font-bold font-['Plus_Jakarta_Sans'] uppercase tracking-wide px-3 py-1.5 rounded-full mb-8">
                  You save $3.50 (15%)
                </div>
              )}
            </div>

            {/* Cart CTA Button */}
            <button
              type="button"
              className="relative z-10 w-full bg-orange-400 hover:bg-orange-500 text-teal-950 font-bold text-xs font-['Plus_Jakarta_Sans'] tracking-tight py-4 px-6 rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer group"
            >
              <span>Add Bundle to Cart</span>
              <svg
                className="size-3.5 text-teal-950 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
