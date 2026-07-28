import React from "react";

export default function VisionMission() {
  return (
    <section className="w-full bg-orange-100 text-teal-950 font-['Plus_Jakarta_Sans'] py-24 px-6 md:px-14 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Header Indicator & Line */}
        <div className="flex flex-col items-center justify-center mb-10 text-center">
          <div className="flex items-center gap-4">
            <span className="text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-[2.42px]">
              10 — Vision & Mission
            </span>
            <div className="w-7 h-px bg-red-600 hidden sm:block" />
          </div>

          {/* Main Section Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal font-['Fraunces'] leading-tight text-teal-950 max-w-4xl mt-6">
            Two statements that anchor everything else —<br />
            <span className="text-red-600 font-light italic">
              where we&apos;re going,
            </span>{" "}
            and what we&apos;re doing to get there.
          </h2>
        </div>

        {/* Cards Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-16">
          {/* Card 01: Vision (Teal Card) */}
          <div className="relative bg-teal-950 border border-teal-950 p-6 sm:p-8 md:p-12 min-h-[320px] sm:min-h-[384px] overflow-hidden flex flex-col justify-between group">
            {/* Soft Radial Glow effect */}
            <div className="absolute right-0 top-0 size-96 bg-radial from-orange-400/10 to-transparent pointer-events-none transition-opacity duration-500 group-hover:opacity-80" />

            {/* Card Header Info */}
            <div className="relative z-10 flex justify-between items-start mb-12">
              <div className="flex items-center gap-2">
                <span className="text-orange-400 text-[10px] font-normal font-serif">
                  ◆
                </span>
                <span className="text-orange-400 text-xs font-normal font-['JetBrains_Mono'] uppercase tracking-[2.42px]">
                  Vision
                </span>
              </div>
              <span className="text-orange-400/20 text-7xl md:text-8xl font-normal font-['Fraunces'] leading-none select-none">
                01
              </span>
            </div>

            {/* Vision Body Copy */}
            <div className="relative z-10">
              <p className="text-orange-50 text-2xl md:text-3xl font-normal font-['Fraunces'] leading-normal md:leading-relaxed">
                To establish Noxx Caribbean Taste as{" "}
                <span className="text-orange-400 font-light italic">
                  the global reference point
                </span>{" "}
                for Caribbean flavor — defined by formulation ownership,
                commercial discipline, omnichannel reach, and scalable
                distribution.
              </p>
            </div>
          </div>

          {/* Card 02: Mission (Red Card) */}
          <div className="relative bg-red-500 border border-red-500 p-6 sm:p-8 md:p-12 min-h-[320px] sm:min-h-[384px] overflow-hidden flex flex-col justify-between">
            {/* Card Header Info */}
            <div className="relative z-10 flex justify-between items-start mb-12">
              <div className="flex items-center gap-2">
                <span className="text-white/90 text-[10px] font-normal font-serif">
                  ◆
                </span>
                <span className="text-white/90 text-xs font-normal font-['JetBrains_Mono'] uppercase tracking-[2.42px]">
                  Mission
                </span>
              </div>
              <span className="text-white/20 text-7xl md:text-8xl font-normal font-['Fraunces'] leading-none select-none">
                02
              </span>
            </div>

            {/* Mission Body Copy */}
            <div className="relative z-10">
              <p className="text-white text-2xl md:text-3xl font-normal font-['Fraunces'] leading-normal md:leading-relaxed">
                To develop and deliver high-quality Caribbean-inspired products
                that{" "}
                <span className="text-white/90 font-light italic">
                  resonate with global consumers,
                </span>{" "}
                perform in retail and wholesale environments, and scale
                efficiently across multiple markets and channels.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
