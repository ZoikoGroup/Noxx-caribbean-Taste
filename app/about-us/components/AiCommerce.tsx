import React from "react";

export default function AiCommerce() {
  return (
    <section className="w-full min-h-[967px] bg-teal-950 text-orange-50 font-['Plus_Jakarta_Sans'] px-6 py-20 md:px-14 lg:px-24 relative overflow-hidden flex items-center">
      {/* Background radial soft glow */}
      <div className="absolute inset-0 bg-radial from-orange-400/10 to-orange-400/0 to-[50%] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start w-full relative z-10">
        {/* Left Side: Header & Commercial Intent Manifesto */}
        <div className="lg:col-span-5 flex flex-col space-y-10">
          <div>
            <span className="block text-orange-400 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-[2.42px] mb-6">
              06 — AI-Powered Flavor Commerce
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-normal font-['Fraunces'] leading-[1.1] text-orange-50">
              Beyond a{" "}
              <span className="text-orange-400 font-light italic">
                conventional
              </span>{" "}
              <br />
              condiments brand.
            </h2>
          </div>

          <div className="space-y-6 text-orange-50/80 text-base font-normal leading-7">
            <p>
              Noxx Caribbean Taste is evolving into an{" "}
              <span className="text-orange-50 font-semibold">
                intelligent flavor commerce platform.
              </span>{" "}
              As the business scales, AI plays an increasingly important role in
              how we connect products, consumers, and channels.
            </p>
            <p>
              Our objective is not to layer technology onto the brand for
              appearance. It is to use intelligence{" "}
              <span className="text-orange-400 font-semibold">
                meaningfully
              </span>{" "}
              — to improve conversion, sharpen assortment decisions, and build a
              more responsive, data-informed commercial system.
            </p>
          </div>

          {/* The Standard block quote card */}
          <div className="bg-orange-400/5 border-l-2 border-orange-400 p-6 sm:p-8 space-y-4">
            <span className="block text-orange-400 text-[10px] font-normal font-['JetBrains_Mono'] uppercase tracking-widest">
              ★ The Standard
            </span>
            <p className="text-orange-50 text-base font-normal font-['Fraunces'] leading-6 italic">
              &ldquo;Not chatbots. Not novelty features. Infrastructure that
              learns, recommends, and improves what we ship, suggest, and
              stock.&rdquo;
            </p>
          </div>
        </div>

        {/* Right Side: AI Feature Blocks */}
        <div className="lg:col-span-7 flex flex-col space-y-6 w-full">
          {/* Card A */}
          <div className="bg-teal-900 outline outline-1 -outline-offset-1 outline-orange-400/20 rounded-sm p-8 flex items-start gap-6 transition-all hover:border-orange-400/45 group">
            <span className="text-orange-400 text-4xl font-light font-['Fraunces'] leading-none">
              A
            </span>
            <div className="flex-1 space-y-2">
              <h4 className="text-orange-50 text-lg font-semibold font-['Fraunces'] leading-8">
                Personalized product recommendations
              </h4>
              <p className="text-orange-50/60 text-xs font-normal leading-5">
                Suggestions tuned to taste preference, use case, and household
                consumption patterns.
              </p>
            </div>
            <span className="text-orange-400 text-lg leading-none transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </div>

          {/* Card B */}
          <div className="bg-teal-900 outline outline-1 -outline-offset-1 outline-orange-400/20 rounded-sm p-8 flex items-start gap-6 transition-all hover:border-orange-400/45 group">
            <span className="text-orange-400 text-4xl font-light font-['Fraunces'] leading-none">
              B
            </span>
            <div className="flex-1 space-y-2">
              <h4 className="text-orange-50 text-lg font-semibold font-['Fraunces'] leading-8">
                Smarter bundling & cross-sell
              </h4>
              <p className="text-orange-50/60 text-xs font-normal leading-5">
                Strategies designed to increase basket value and pair products
                by cooking occasion.
              </p>
            </div>
            <span className="text-orange-400 text-lg leading-none transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </div>

          {/* Card C */}
          <div className="bg-teal-900 outline outline-1 -outline-offset-1 outline-orange-400/20 rounded-sm p-8 flex items-start gap-6 transition-all hover:border-orange-400/45 group">
            <span className="text-orange-400 text-4xl font-light font-['Fraunces'] leading-none">
              C
            </span>
            <div className="flex-1 space-y-2">
              <h4 className="text-orange-50 text-lg font-semibold font-['Fraunces'] leading-8">
                Demand & consumption insights
              </h4>
              <p className="text-orange-50/60 text-xs font-normal leading-5">
                Pattern detection that supports product roadmap, channel
                planning, and assortment decisions.
              </p>
            </div>
            <span className="text-orange-400 text-lg leading-none transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </div>

          {/* Card D */}
          <div className="bg-teal-900 outline outline-1 -outline-offset-1 outline-orange-400/20 rounded-sm p-8 flex items-start gap-6 transition-all hover:border-orange-400/45 group">
            <span className="text-orange-400 text-4xl font-light font-['Fraunces'] leading-none">
              D
            </span>
            <div className="flex-1 space-y-2">
              <h4 className="text-orange-50 text-lg font-semibold font-['Fraunces'] leading-8">
                Marketplace & ecommerce optimisation
              </h4>
              <p className="text-orange-50/60 text-xs font-normal leading-5">
                Better merchandising intelligence across digital shelves, with
                continuous improvement.
              </p>
            </div>
            <span className="text-orange-400 text-lg leading-none transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
