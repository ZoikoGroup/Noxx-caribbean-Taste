import React from 'react';
import Image from 'next/image';

export default function CommercialStandards() {
  return (
    <div className="self-stretch px-4 sm:px-6 md:px-14 py-12 sm:py-16 bg-orange-50 flex flex-col justify-start items-center gap-10 sm:gap-16">
      {/* Section Header */}
      <div className="w-full max-w-[1320px] flex flex-col justify-start items-center gap-4 mx-auto">
        <div className="flex flex-col justify-start items-center gap-3">
          <div className="inline-flex justify-start items-center gap-3">
            <span className="text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-[2.42px] text-center">
              09 — Retail · Wholesale · Marketplace
            </span>
            <div className="w-12 h-px bg-red-600 hidden sm:block"></div>
          </div>
          <h2 className="text-center max-w-[1103px]">
            <span className="text-teal-950 text-4xl sm:text-5xl lg:text-7xl font-normal font-['Fraunces'] leading-tight tracking-wider">
              Three offers,{' '}
            </span>
            <span className="text-red-600 text-4xl sm:text-5xl lg:text-7xl font-light font-['Fraunces'] leading-tight tracking-wider">
              one commercial standard.
            </span>
          </h2>
        </div>
      </div>

      {/* Offers Grid */}
      <div className="w-full max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-stone-300">
        
        {/* Card 01 — Retail */}            <div className="bg-white p-5 sm:p-8 border-b border-r border-stone-300 flex flex-col justify-between min-h-[560px] sm:min-h-[770px]">
          <div>
            <div className="relative w-full h-64 mb-6 rounded-2xl overflow-hidden bg-stone-100">
              <Image 
                src="/Rectangle 2.png" 
                alt="The retail-ready range" 
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="text-red-600 text-xs font-normal font-['JetBrains_Mono'] tracking-widest uppercase mb-2">
              01 — RETAIL
            </div>
            <h3 className="text-teal-950 text-3xl font-semibold font-['Fraunces'] leading-8 mb-4">
              The retail-ready range
            </h3>
            <p className="text-zinc-600 text-base font-normal font-['Plus_Jakarta_Sans'] leading-6 mb-8">
              Shelf-optimized SKUs, premium pack design, and category-management support — built to win on the modern grocery shelf.
            </p>

            {/* Specifications */}
            <div className="flex flex-col mb-8">
              <div className="py-3.5 border-b border-stone-200 flex items-center justify-between text-sm font-['Plus_Jakarta_Sans']">
                <span className="text-red-600 font-bold font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider w-24 shrink-0">Pack</span>
                <span className="text-zinc-900 flex-1 text-left pl-4">250 ML / 375 ML glass bottles</span>
              </div>
              <div className="py-3.5 border-b border-stone-200 flex items-center justify-between text-sm font-['Plus_Jakarta_Sans']">
                <span className="text-red-600 font-bold font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider w-24 shrink-0">Shelf life</span>
                <span className="text-zinc-900 flex-1 text-left pl-4">24 months ambient</span>
              </div>
              <div className="py-3.5 border-b border-stone-200 flex items-center justify-between text-sm font-['Plus_Jakarta_Sans']">
                <span className="text-red-600 font-bold font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider w-24 shrink-0">Category</span>
                <span className="text-zinc-900 flex-1 text-left pl-4">Premium condiments / world flavors</span>
              </div>
              <div className="py-3.5 flex items-center justify-between text-sm font-['Plus_Jakarta_Sans']">
                <span className="text-red-600 font-bold font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider w-24 shrink-0">Margin</span>
                <span className="text-zinc-900 flex-1 text-left pl-4">Aligned to specialty premium</span>
              </div>
            </div>
          </div>

          <button className="inline-flex items-center gap-2 self-start py-1 border-b-2 border-red-500 text-teal-950 text-xs font-bold font-['JetBrains_Mono'] uppercase tracking-widest hover:text-red-600 hover:border-teal-950 transition-colors duration-200">
            <span>Request Product Catalogue</span>
            <span className="font-['Consolas'] font-bold">→</span>
          </button>
        </div>

        {/* Card 02 — Wholesale */}            <div className="bg-white p-5 sm:p-8 border-b border-r border-stone-300 flex flex-col justify-between min-h-[560px] sm:min-h-[770px]">
          <div>
            <div className="relative w-full h-64 mb-6 rounded-2xl overflow-hidden bg-stone-100">
              <Image 
                src="/Rectangle 2 (1).png" 
                alt="Bulk supply, repeat demand" 
                fill
                className="object-cover"
              />
            </div>
            <div className="text-red-600 text-xs font-normal font-['JetBrains_Mono'] tracking-widest uppercase mb-2">
              02 — WHOLESALE
            </div>
            <h3 className="text-teal-950 text-3xl font-semibold font-['Fraunces'] leading-8 mb-4">
              Bulk supply, repeat demand
            </h3>
            <p className="text-zinc-600 text-base font-normal font-['Plus_Jakarta_Sans'] leading-6 mb-8">
              Case-pack economics, foodservice formats, and predictable lead times designed for distributors who move volume.
            </p>

            {/* Specifications */}
            <div className="flex flex-col mb-8">
              <div className="py-3.5 border-b border-stone-200 flex items-center justify-between text-sm font-['Plus_Jakarta_Sans']">
                <span className="text-red-600 font-bold font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider w-24 shrink-0">Case pack</span>
                <span className="text-zinc-900 flex-1 text-left pl-4">12 × 250 ML standard</span>
              </div>
              <div className="py-3.5 border-b border-stone-200 flex items-center justify-between text-sm font-['Plus_Jakarta_Sans']">
                <span className="text-red-600 font-bold font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider w-24 shrink-0">Bulk</span>
                <span className="text-zinc-900 flex-1 text-left pl-4">5 L / 10 L foodservice</span>
              </div>
              <div className="py-3.5 border-b border-stone-200 flex items-center justify-between text-sm font-['Plus_Jakarta_Sans']">
                <span className="text-red-600 font-bold font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider w-24 shrink-0">Lead time</span>
                <span className="text-zinc-900 flex-1 text-left pl-4">4–6 weeks ex-works</span>
              </div>
              <div className="py-3.5 flex items-center justify-between text-sm font-['Plus_Jakarta_Sans']">
                <span className="text-red-600 font-bold font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider w-24 shrink-0">Territory</span>
                <span className="text-zinc-900 flex-1 text-left pl-4">Regional exclusivity available</span>
              </div>
            </div>
          </div>

          <button className="inline-flex items-center gap-2 self-start py-1 border-b-2 border-red-500 text-teal-950 text-xs font-bold font-['JetBrains_Mono'] uppercase tracking-widest hover:text-red-600 hover:border-teal-950 transition-colors duration-200">
            <span>Talk to Sales</span>
            <span className="font-['Consolas'] font-bold">→</span>
          </button>
        </div>

        {/* Card 03 — Marketplaces */}
        <div className="bg-white p-5 sm:p-8 border-b border-r border-stone-300 flex flex-col justify-between min-h-[560px] sm:min-h-[770px] md:col-span-2 lg:col-span-1">
          <div>
            <div className="relative w-full h-64 mb-6 rounded-2xl overflow-hidden bg-stone-100">
              <Image 
                src="/Rectangle 2 (2).png" 
                alt="Marketplace expansion" 
                fill
                className="object-cover"
              />
            </div>
            <div className="text-red-600 text-xs font-normal font-['JetBrains_Mono'] tracking-widest uppercase mb-2">
              03 — MARKETPLACES
            </div>
            <h3 className="text-teal-950 text-3xl font-semibold font-['Fraunces'] leading-8 mb-4">
              Marketplace expansion
            </h3>
            <p className="text-zinc-600 text-base font-normal font-['Plus_Jakarta_Sans'] leading-6 mb-8">
              Optimized digital-shelf content, Amazon-ready packaging, and channel-coordinated launches across global marketplaces.
            </p>

            {/* Specifications */}
            <div className="flex flex-col mb-8">
              <div className="py-3.5 border-b border-stone-200 flex items-center justify-between text-sm font-['Plus_Jakarta_Sans']">
                <span className="text-red-600 font-bold font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider w-24 shrink-0">Listings</span>
                <span className="text-zinc-900 flex-1 text-left pl-4">Amazon US, UK, IN, AE</span>
              </div>
              <div className="py-3.5 border-b border-stone-200 flex items-center justify-between text-sm font-['Plus_Jakarta_Sans']">
                <span className="text-red-600 font-bold font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider w-24 shrink-0">Content</span>
                <span className="text-zinc-900 flex-1 text-left pl-4">Pack-shot pack & A+ ready</span>
              </div>
              <div className="py-3.5 border-b border-stone-200 flex items-center justify-between text-sm font-['Plus_Jakarta_Sans']">
                <span className="text-red-600 font-bold font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider w-24 shrink-0">Pricing</span>
                <span className="text-zinc-900 flex-1 text-left pl-4">Channel-coordinated</span>
              </div>
              <div className="py-3.5 flex items-center justify-between text-sm font-['Plus_Jakarta_Sans']">
                <span className="text-red-600 font-bold font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider w-24 shrink-0">Launch</span>
                <span className="text-zinc-900 flex-1 text-left pl-4">Joint go-to-market support</span>
              </div>
            </div>
          </div>

          <button className="inline-flex items-center gap-2 self-start py-1 border-b-2 border-red-500 text-teal-950 text-xs font-bold font-['JetBrains_Mono'] uppercase tracking-widest hover:text-red-600 hover:border-teal-950 transition-colors duration-200">
            <span>Become a Stockist</span>
            <span className="font-['Consolas'] font-bold">→</span>
          </button>
        </div>

      </div>
    </div>
  );
}