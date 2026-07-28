'use client';

import React, { useState } from 'react';

export default function IngredientsTransparency() {
  // Accordion state to toggle sections
  const [openSection, setOpenSection] = useState<number | null>(1);

  const toggleSection = (id: number) => {
    setOpenSection(openSection === id ? null : id);
  };

  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Heading & Key Spec Cards */}
          <div className="lg:col-span-5 flex flex-col items-start">
            
            {/* Tagline */}
            <span className="text-red-600 text-xl font-normal font-['Fraunces'] leading-5 mb-2">
              Made with intention
            </span>

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl font-normal font-['Fraunces'] leading-tight mb-4">
              <span className="text-teal-950">Honest </span>
              <span className="text-red-600">ingredients,<br className="hidden sm:inline" /> </span>
              <span className="text-teal-950">governed quality.</span>
            </h2>

            {/* Subtext */}
            <p className="text-gray-600 text-sm font-normal font-['Plus_Jakarta_Sans'] leading-6 mb-8 max-w-lg">
              Every batch is produced through Noxx-approved manufacturing partners against a fixed specification — same recipe, same heat, same flavor profile, every time.
            </p>

            {/* Highlighted Spec Cards */}
            <div className="w-full space-y-3">
              
              {/* Spec 1: Usage & Volume */}
              <div className="w-full bg-orange-50 rounded-xl border border-stone-300 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="size-7 bg-orange-100 rounded-2xl flex items-center justify-center shrink-0">
                    <div className="size-3.5 border border-teal-950 rounded-xs" />
                  </div>
                  <div>
                    <h3 className="text-teal-950 text-sm font-semibold font-['Fraunces'] leading-5">
                      Made for
                    </h3>
                    <p className="text-gray-600 text-xs font-normal font-['Plus_Jakarta_Sans'] leading-5">
                      Marinating · glazing · cooking
                    </p>
                  </div>
                </div>
                <span className="text-red-600 text-xs font-bold font-['JetBrains_Mono'] tracking-wide shrink-0">
                  8.5 fl oz
                </span>
              </div>

              {/* Spec 2: Quality Standard */}
              <div className="w-full bg-orange-50 rounded-xl border border-stone-300 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="size-7 bg-orange-100 rounded-2xl flex items-center justify-center shrink-0">
                    <div className="size-3.5 border border-teal-950 rounded-xs" />
                  </div>
                  <div>
                    <h3 className="text-teal-950 text-sm font-semibold font-['Fraunces'] leading-5">
                      Quality standard
                    </h3>
                    <p className="text-gray-600 text-xs font-normal font-['Plus_Jakarta_Sans'] leading-5">
                      FDA, BRC compliant facility
                    </p>
                  </div>
                </div>
                <span className="text-red-600 text-xs font-bold font-['JetBrains_Mono'] tracking-wide shrink-0">
                  Cert.
                </span>
              </div>

              {/* Spec 3: Shelf Life */}
              <div className="w-full bg-orange-50 rounded-xl border border-stone-300 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="size-7 bg-orange-100 rounded-2xl flex items-center justify-center shrink-0">
                    <div className="size-3.5 border border-teal-950 rounded-xs" />
                  </div>
                  <div>
                    <h3 className="text-teal-950 text-sm font-semibold font-['Fraunces'] leading-5">
                      Shelf life
                    </h3>
                    <p className="text-gray-600 text-xs font-normal font-['Plus_Jakarta_Sans'] leading-5">
                      24 months ambient · refrigerate after open
                    </p>
                  </div>
                </div>
                <span className="text-red-600 text-xs font-bold font-['JetBrains_Mono'] tracking-wide shrink-0">
                  24 mo.
                </span>
              </div>

            </div>
          </div>

          {/* Right Column: Accordion Information Panels */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Accordion Item 01 — Full Ingredient List */}
            <div
              className={`w-full rounded-2xl border transition-all duration-200 overflow-hidden ${
                openSection === 1
                  ? 'bg-white border-red-500 shadow-[0px_14px_28px_-10px_rgba(20,32,31,0.08)]'
                  : 'bg-orange-50 border-stone-300'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleSection(1)}
                className="w-full p-6 flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="size-10 bg-red-500 rounded-xl flex items-center justify-center shrink-0">
                    <div className="size-5 border-2 border-white rounded-xs" />
                  </div>
                  <div>
                    <span className="text-red-600 text-[9.5px] font-bold font-['JetBrains_Mono'] uppercase tracking-widest block mb-1">
                      01 — Full ingredient list
                    </span>
                    <h3 className="text-teal-950 text-base font-semibold font-['Fraunces'] leading-5">
                      What's in <span className="text-red-600 font-normal">this bottle</span>
                    </h3>
                  </div>
                </div>

                <div
                  className={`size-8 rounded-2xl flex items-center justify-center transition-transform ${
                    openSection === 1 ? 'bg-teal-950 text-orange-50 rotate-180' : 'border border-stone-300 text-teal-950'
                  }`}
                >
                  <span className="text-xs">▼</span>
                </div>
              </button>

              {openSection === 1 && (
                <div className="px-6 pb-6 pt-0 border-t border-stone-100">
                  <p className="text-sm font-['Plus_Jakarta_Sans'] leading-6 text-zinc-900 mt-4 mb-6">
                    <strong className="text-teal-950 font-semibold">Water, </strong>
                    brown sugar, soy sauce (water, soybeans, salt, wheat), cane vinegar, scotch bonnet pepper, allspice, garlic, fresh thyme, ginger, sea salt, ground black pepper, nutmeg, cinnamon, lime juice concentrate, scallion, xanthan gum (natural thickener).
                  </p>

                  {/* Dietary Badges */}
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-yellow-50 text-amber-600 text-[9.5px] font-bold font-['JetBrains_Mono'] uppercase tracking-wide px-3 py-1.5 rounded-full">
                      No artificial colors
                    </span>
                    <span className="bg-yellow-50 text-amber-600 text-[9.5px] font-bold font-['JetBrains_Mono'] uppercase tracking-wide px-3 py-1.5 rounded-full">
                      No preservatives added
                    </span>
                    <span className="bg-orange-100 text-teal-950 text-[9.5px] font-bold font-['JetBrains_Mono'] uppercase tracking-wide px-3 py-1.5 rounded-full">
                      Vegan
                    </span>
                    <span className="bg-orange-100 text-teal-950 text-[9.5px] font-bold font-['JetBrains_Mono'] uppercase tracking-wide px-3 py-1.5 rounded-full">
                      Halal
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Accordion Item 02 — Allergens & Dietary */}
            <div
              className={`w-full rounded-2xl border transition-all duration-200 overflow-hidden ${
                openSection === 2
                  ? 'bg-white border-red-500 shadow-[0px_14px_28px_-10px_rgba(20,32,31,0.08)]'
                  : 'bg-orange-50 border-stone-300'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleSection(2)}
                className="w-full p-6 flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="size-10 bg-yellow-50 rounded-xl flex items-center justify-center shrink-0">
                    <div className="size-5 border-2 border-amber-600 rounded-xs" />
                  </div>
                  <div>
                    <span className="text-red-600 text-[9.5px] font-bold font-['JetBrains_Mono'] uppercase tracking-widest block mb-1">
                      02 — Allergens & dietary
                    </span>
                    <h3 className="text-teal-950 text-base font-semibold font-['Fraunces'] leading-5">
                      Allergens, <span className="text-red-600 font-normal">at a glance</span>
                    </h3>
                  </div>
                </div>

                <div
                  className={`size-8 rounded-2xl flex items-center justify-center transition-transform ${
                    openSection === 2 ? 'bg-teal-950 text-orange-50 rotate-180' : 'border border-stone-300 text-teal-950'
                  }`}
                >
                  <span className="text-xs">▼</span>
                </div>
              </button>

              {openSection === 2 && (
                <div className="px-6 pb-6 pt-0 border-t border-stone-100">
                  <p className="text-sm font-['Plus_Jakarta_Sans'] leading-6 text-zinc-900 mt-4">
                    Contains <strong className="font-semibold text-teal-950">Soy</strong> and <strong className="font-semibold text-teal-950">Wheat</strong> (from soy sauce). Produced in a facility that processes nuts and dairy under strict isolation protocols.
                  </p>
                </div>
              )}
            </div>

            {/* Accordion Item 03 — Storage & Shelf Life */}
            <div
              className={`w-full rounded-2xl border transition-all duration-200 overflow-hidden ${
                openSection === 3
                  ? 'bg-white border-red-500 shadow-[0px_14px_28px_-10px_rgba(20,32,31,0.08)]'
                  : 'bg-orange-50 border-stone-300'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleSection(3)}
                className="w-full p-6 flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="size-10 bg-rose-50 rounded-xl flex items-center justify-center shrink-0">
                    <div className="size-5 border-2 border-red-600 rounded-xs" />
                  </div>
                  <div>
                    <span className="text-red-600 text-[9.5px] font-bold font-['JetBrains_Mono'] uppercase tracking-widest block mb-1">
                      03 — Storage & shelf life
                    </span>
                    <h3 className="text-teal-950 text-base font-semibold font-['Fraunces'] leading-5">
                      How to <span className="text-red-600 font-normal">keep it fresh</span>
                    </h3>
                  </div>
                </div>

                <div
                  className={`size-8 rounded-2xl flex items-center justify-center transition-transform ${
                    openSection === 3 ? 'bg-teal-950 text-orange-50 rotate-180' : 'border border-stone-300 text-teal-950'
                  }`}
                >
                  <span className="text-xs">▼</span>
                </div>
              </button>

              {openSection === 3 && (
                <div className="px-6 pb-6 pt-0 border-t border-stone-100">
                  <p className="text-sm font-['Plus_Jakarta_Sans'] leading-6 text-zinc-900 mt-4">
                    Store in a cool, dry place away from direct sunlight. Refrigerate after opening and consume within 8 weeks for optimal flavor freshness.
                  </p>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}