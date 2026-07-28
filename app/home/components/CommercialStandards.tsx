import React from "react";

export default function CommercialStandards() {
  return (
    <div className="self-stretch px-6 md:px-14 py-16 bg-orange-50 flex flex-col justify-start items-start gap-16">
      {/* Section Header */}
      <div className="w-full max-w-[1320px] flex flex-col justify-start items-center gap-4 mx-auto">
        <div className="flex flex-col justify-start items-center gap-3">
          <div className="inline-flex justify-start items-center gap-3">
            <div className="text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-wider text-center">
              09 — Retail · Wholesale · Marketplace
            </div>
            <div className="w-11 h-px bg-red-600"></div>
          </div>
          <div className="w-full max-w-[1174px] text-center">
            <span className="text-teal-950 text-4xl sm:text-7xl font-normal font-['Fraunces'] leading-tight sm:leading-[79.20px] tracking-wider">
              Three offers,{" "}
            </span>
            <span className="text-red-600 text-4xl sm:text-7xl font-light font-['Fraunces'] leading-tight sm:leading-[79.20px] tracking-wider">
              one commercial standard.
            </span>
          </div>
        </div>
      </div>

      {/* Offers Grid / Content Container */}
      <div className="w-full max-w-[1320px] min-h-[384px] p-2.5 bg-white mx-auto shadow-sm rounded-sm">
        {/* You can populate your cards or grid items here */}
      </div>
    </div>
  );
}
