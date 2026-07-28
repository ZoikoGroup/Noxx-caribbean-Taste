import React from "react";

export default function WhoWeAre() {
  return (
    <section className="w-full min-h-[687px] bg-[#FBF6EC] px-6 py-14 md:px-14 md:py-20 flex flex-col lg:flex-row justify-between gap-12 font-sans text-[#14201F]">
      {/* Left Column: Hero & Premise */}
      <div className="flex flex-col w-full lg:max-w-[489px] gap-8">
        <div>
          <span className="block font-mono text-xs font-medium uppercase tracking-[2.42px] text-[#D94320] mb-3">
            02 — Who We Are
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl font-normal leading-[1.06] text-[#073634]">
            A formulation-led{" "}
            <span className="font-light text-[#D94320]">food company.</span>
          </h2>
        </div>

        {/* Operating Premise Box */}
        <div className="bg-[#F5EBD6] border border-[#DFD4BD] p-5 max-w-full lg:max-w-[452px]">
          <span className="block font-mono text-[9.5px] font-normal uppercase tracking-widest text-[#D94320] mb-3">
            ★ The Operating Premise
          </span>
          <p className="font-serif text-base font-normal leading-6 text-[#073634]">
            "We are not defined by ownership of factories."
          </p>
        </div>
      </div>

      {/* Right Column: Detailed Business Pillars */}
      <div className="flex-1 max-w-full lg:max-w-[746px] flex flex-col gap-10 lg:gap-12">
        {/* Pillar 01: Core Business */}
        <div>
          <span className="block font-mono text-xs font-normal uppercase tracking-widest text-[#E08A14] mb-4">
            ¶ 01 — The Core Business
          </span>
          <div className="text-base font-normal leading-7 text-[#14201F]">
            <span className="float-left font-serif text-7xl font-normal leading-[0.8] text-[#D94320] mr-2 mt-1">
              N
            </span>
            <p>
              oxx Caribbean Taste is a formulation-led food company focused on
              creating, owning, and scaling premium Caribbean sauces, marinades,
              pepper sauces, and seasonings for global markets. At the center of
              the business is a portfolio of{" "}
              <span className="inline font-semibold text-[#073634] bg-gradient-to-b from-[#E08A14]/0 from-[65%] to-[#E08A14]/30 to-[65%]">
                65 proprietary formulations
              </span>
              , developed to preserve the depth, energy, and distinctiveness of
              Caribbean flavor while meeting the expectations of modern retail,
              wholesale, and consumer environments.
            </p>
          </div>
        </div>

        {/* Pillar 02: Operating Model */}
        <div>
          <span className="block font-mono text-xs font-normal uppercase tracking-widest text-[#E08A14] mb-3">
            ¶ 02 — The Operating Model
          </span>
          <p className="text-base font-normal leading-7 text-[#14201F]">
            We operate through a{" "}
            <span className="font-semibold text-[#073634]">
              governed contract manufacturing model
            </span>
            , working with approved production partners across the United
            States, the UK, Canada, China, and India. This structure enables
            operational flexibility, capital efficiency, multi-market supply
            capability, and faster route-to-market execution — without
            compromising product consistency or commercial discipline.
          </p>
        </div>

        {/* Pillar 03: The Definition */}
        <div>
          <span className="block font-mono text-xs font-normal uppercase tracking-widest text-[#E08A14] mb-3">
            ¶ 03 — The Definition
          </span>
          <p className="text-base font-normal leading-7 text-[#14201F]">
            We are not defined by ownership of factories. We are defined by{" "}
            <span className="font-serif text-[#D94320] italic">
              what we create,
            </span>{" "}
            <span className="font-serif text-[#D94320] italic">
              what we own,
            </span>{" "}
            how rigorously we govern quality, and how effectively we scale
            products across channels and geographies.
          </p>
        </div>
      </div>
    </section>
  );
}
