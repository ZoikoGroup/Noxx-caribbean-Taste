"use client";

import React from "react";

const badges = [
  "Free Shipping $40+",
  "Ships in 24h",
  "30-Day Returns",
  "Quality-Governed",
];

export default function FinalCtaSection() {
  return (
    <section className="relative w-full bg-teal-950 overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
      {/* Background Radial Gradients */}
      <div className="absolute top-[-41px] left-1/2 -translate-x-1/2 md:translate-x-0 md:left-[380px] size-[700px] bg-radial from-orange-400/20 to-transparent to-60% pointer-events-none" />
      <div className="absolute top-[-30px] left-[-72px] size-[700px] bg-radial from-red-500/10 to-transparent to-60% pointer-events-none" />

      <div className="relative mx-auto max-w-5xl flex flex-col items-center text-center z-10">
        {/* Top Tagline */}
        <span className="text-orange-400 text-xl sm:text-2xl font-normal font-['Fraunces'] mb-4 block">
          ★ One bottle, four jobs
        </span>

        {/* Main Heading */}
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-normal font-['Fraunces'] text-orange-50 leading-[1.05] tracking-tight max-w-4xl mb-6">
          Bring real <span className="text-orange-400">Caribbean heat</span> to
          your kitchen tonight.
        </h2>

        {/* Subtitle / Value Propositions */}
        <p className="text-orange-50/80 text-sm sm:text-base font-normal font-['Plus_Jakarta_Sans'] leading-relaxed max-w-2xl mb-10">
          Free shipping over $40 · Subscribe & save 15% · Quality-governed in
          every batch · 30-day satisfaction guarantee.
        </p>

        {/* Action Buttons Row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 w-full sm:w-auto">
          {/* Primary CTA Button */}
          <button
            type="button"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-orange-400 hover:bg-orange-500 text-teal-950 font-bold text-sm font-['Plus_Jakarta_Sans'] tracking-tight px-8 py-4 rounded-full transition-colors cursor-pointer group"
          >
            <span>Add to Cart — $10.95</span>
            <span className="size-6 bg-teal-950 text-orange-400 rounded-xl flex items-center justify-center text-xs transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </button>

          {/* Secondary CTA Button */}
          <a
            href="#trade"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-orange-50/20 hover:border-orange-50/40 text-orange-50 text-xs font-semibold font-['Plus_Jakarta_Sans'] px-8 py-4 rounded-full transition-colors"
          >
            <span>Buying for business? Talk trade</span>
            <span className="text-xs">→</span>
          </a>
        </div>

        {/* Footer Guarantee Badges */}
        <div className="flex flex-wrap items-center justify-center gap-y-3 gap-x-4 sm:gap-x-6 text-orange-50/50 text-xs font-normal font-['JetBrains_Mono'] uppercase tracking-widest">
          {badges.map((badge, idx) => (
            <React.Fragment key={badge}>
              {idx > 0 && (
                <span className="text-orange-400 text-[8px] font-['Cambria_Math'] select-none">
                  ◆
                </span>
              )}
              <span>{badge}</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
