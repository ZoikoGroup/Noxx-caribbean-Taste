import React from "react";

export default function ManifestoSection() {
  return (
    <section className="relative w-full bg-orange-50 px-6 py-20 lg:py-28 overflow-hidden select-none flex flex-col items-center justify-center">
      {/* Radial Glow Background Effect */}
      <div className="absolute right-[-100px] top-[-200px] w-[600px] h-[600px] pointer-events-none bg-radial from-red-500/10 to-transparent blur-2xl" />

      {/* Main Content Container */}
      <div className="relative max-w-[1180px] w-full mx-auto flex flex-col items-center text-center">
        {/* Section Tag Header */}
        <div className="flex items-center gap-3 mb-8">
          <span className="text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-[2.42px]">
            ★ The Manifesto
          </span>
          <div className="w-7 h-px bg-red-600" />
        </div>

        {/* Quote Block Wrapper */}
        <div className="relative w-full max-w-[1091px] flex flex-col items-center justify-center">
          {/* Top Decorative Opening Quote */}
          <span className="absolute -top-12 left-2 lg:-left-8 text-red-500/50 text-7xl lg:text-8xl font-['Fraunces'] pointer-events-none leading-none">
            &ldquo;
          </span>

          {/* Core Manifesto Typography */}
          <blockquote className="text-teal-950 text-4xl md:text-5xl lg:text-6xl font-normal font-['Fraunces'] leading-tight lg:leading-[1.2] tracking-normal z-10 flex flex-col items-center gap-6">
            <div>We do not compete as a niche heritage label.</div>

            <div className="flex flex-col items-center gap-6">
              <span>We are building a modern, scalable,</span>

              {/* Centered Yellow Line 1 */}
              <div className="w-48 h-[2px] bg-orange-400 rounded-full" />

              <span>globally relevant Caribbean flavor platform.</span>

              {/* Centered Yellow Line 2 */}
              <div className="w-48 h-[2px] bg-orange-400 rounded-full" />
            </div>
          </blockquote>

          {/* Bottom Decorative Closing Quote */}
          <span className="absolute -bottom-16 right-2 lg:right-16 text-red-500/50 text-7xl lg:text-8xl font-['Fraunces'] pointer-events-none leading-none">
            &rdquo;
          </span>
        </div>
      </div>
    </section>
  );
}
