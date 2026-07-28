import React from 'react';

export default function FlavorIntelligence() {
  return (
    <div className="self-stretch px-4 sm:px-6 md:px-14 py-12 sm:py-16 bg-teal-950 flex flex-col justify-start items-start gap-10 sm:gap-16">
      {/* Section Header */}
      <div className="w-full max-w-[1320px] flex flex-col justify-start items-center gap-4 mx-auto">
        <div className="flex flex-col justify-start items-center gap-3">
          <div className="inline-flex justify-start items-center gap-3">
            <div className="w-11 h-px bg-orange-400"></div>
            <div className="text-orange-400 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-wider">
              08 — AI Flavor Intelligence
            </div>
          </div>
          <div className="w-full max-w-[755px] text-center">
            <span className="text-orange-50 text-4xl sm:text-5xl lg:text-7xl font-normal font-['Fraunces'] leading-tight sm:leading-[79.20px] tracking-wider">AI as </span>
            <span className="text-orange-400 text-4xl sm:text-5xl lg:text-7xl font-light font-['Fraunces'] leading-tight sm:leading-[79.20px] tracking-wider">infrastructure<br /></span>
            <span className="text-orange-50 text-4xl sm:text-5xl lg:text-7xl font-normal font-['Fraunces'] leading-tight sm:leading-[79.20px] tracking-wider">not novelty.</span>
          </div>
        </div>
        <div className="w-full max-w-[674px] text-center text-orange-50 text-sm sm:text-base font-normal font-['Plus_Jakarta_Sans'] leading-6 opacity-90">
          Two intelligence tracks — one for consumers, one for trade — built into the commerce layer. Not a chatbot. A flavor-commerce engine that learns and improves what we ship, suggest, and stock.
        </div>
      </div>

      {/* Intelligence Cards Container */}
      <div className="w-full max-w-[1320px] flex flex-col lg:flex-row justify-center items-stretch gap-4 mx-auto">
        {/* Track A: Consumer Intelligence */}
        <div className="w-full lg:w-[652px] p-9 bg-teal-900 outline outline-1 outline-offset-[-1px] outline-orange-400/20 flex flex-col justify-between items-start overflow-hidden">
          <div className="w-full flex flex-col justify-start items-start gap-6">
            <div className="inline-flex justify-start items-center gap-4">
              <div className="w-10 h-6 bg-orange-400 rounded-xl flex items-center justify-center">
                <span className="text-teal-950 text-xs font-bold font-['JetBrains_Mono'] uppercase tracking-widest">A</span>
              </div>
              <div className="text-orange-400 text-xs font-normal font-['JetBrains_Mono'] uppercase tracking-widest">
                Consumer Intelligence
              </div>
            </div>
            
            <div className="self-stretch flex flex-col justify-start items-start gap-4">
              <h3 className="text-3xl font-normal font-['Fraunces'] leading-8">
                <span className="text-orange-50">Find your </span>
                <span className="text-orange-400">flavor profile</span>
              </h3>
              <p className="text-orange-50/75 text-base font-normal font-['Plus_Jakarta_Sans'] leading-6">
                A short flavor quiz turns into a continuously-improving understanding of what fits the way you actually eat — heat preference, cuisine pairings, replenishment cadence.
              </p>
            </div>

            {/* Feature List */}
            <div className="self-stretch flex flex-col justify-start items-start">
              {/* Feature 1 */}
              <div className="w-full py-3 border-b border-orange-400/20 flex items-center justify-between min-h-[56px]">
                <div className="flex justify-start items-center gap-4">
                  <div className="size-8 bg-orange-400/10 rounded-2xl flex items-center justify-center text-orange-400 text-sm font-['Cambria_Math']">◆</div>
                  <span className="text-orange-50/90 text-sm font-normal font-['Plus_Jakarta_Sans']">Taste profile builder · 8 questions</span>
                </div>
                <div className="w-16 h-6 border border-green-400/30 flex items-center justify-center">
                  <span className="text-green-400 text-[9.50px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider">● Live</span>
                </div>
              </div>
              {/* Feature 2 */}
              <div className="w-full py-3 border-b border-orange-400/20 flex items-center justify-between min-h-[56px]">
                <div className="flex justify-start items-center gap-4">
                  <div className="size-8 bg-orange-400/10 rounded-2xl flex items-center justify-center text-orange-400 text-sm font-['Cambria_Math']">◆</div>
                  <span className="text-orange-50/90 text-sm font-normal font-['Plus_Jakarta_Sans']">Personalized product recommendations</span>
                </div>
                <div className="w-16 h-6 border border-green-400/30 flex items-center justify-center">
                  <span className="text-green-400 text-[9.50px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider">● Live</span>
                </div>
              </div>
              {/* Feature 3 */}
              <div className="w-full py-3 border-b border-orange-400/20 flex items-center justify-between min-h-[56px]">
                <div className="flex justify-start items-center gap-4">
                  <div className="size-8 bg-orange-400/10 rounded-2xl flex items-center justify-center text-orange-400 text-sm font-['Cambria_Math']">◆</div>
                  <span className="text-orange-50/90 text-sm font-normal font-['Plus_Jakarta_Sans']">Recipe pairings & bundle suggestions</span>
                </div>
                <div className="w-16 h-6 border border-green-400/30 flex items-center justify-center">
                  <span className="text-green-400 text-[9.50px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider">● Live</span>
                </div>
              </div>
              {/* Feature 4 */}
              <div className="w-full py-3 border-b border-orange-400/20 flex items-center justify-between min-h-[56px]">
                <div className="flex justify-start items-center gap-4">
                  <div className="size-8 bg-orange-400/10 rounded-2xl flex items-center justify-center text-orange-400 text-sm font-['Cambria_Math']">◆</div>
                  <span className="text-orange-50/90 text-sm font-normal font-['Plus_Jakarta_Sans']">Replenishment & subscription nudges</span>
                </div>
                <div className="w-16 h-6 border border-orange-400/40 flex items-center justify-center">
                  <span className="text-orange-400 text-[9.50px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider">Q3 '26</span>
                </div>
              </div>
            </div>
          </div>
          
          <button className="h-11 px-5 py-3 mt-6 bg-orange-400 hover:bg-orange-500 text-teal-950 text-xs font-bold font-['JetBrains_Mono'] uppercase tracking-wider flex items-center gap-4 transition-colors duration-200">
            <span>Find My Flavor</span>
            <div className="w-2 h-1.5 bg-teal-950"></div>
          </button>
        </div>

        {/* Track B: Commercial Intelligence */}
        <div className="w-full lg:w-[652px] p-9 bg-teal-900 outline outline-1 outline-offset-[-1px] outline-orange-400/20 flex flex-col justify-between items-start overflow-hidden">
          <div className="w-full flex flex-col justify-start items-start gap-6">
            <div className="inline-flex justify-start items-center gap-4">
              <div className="w-10 h-6 bg-orange-400 rounded-xl flex items-center justify-center">
                <span className="text-teal-950 text-xs font-bold font-['JetBrains_Mono'] uppercase tracking-widest">B</span>
              </div>
              <div className="text-orange-400 text-xs font-normal font-['JetBrains_Mono'] uppercase tracking-widest">
                Commercial Intelligence
              </div>
            </div>

            <div className="self-stretch flex flex-col justify-start items-start gap-4">
              <h3 className="text-3xl font-normal font-['Fraunces'] leading-8">
                <span className="text-orange-50">Improve</span>
                <span className="text-orange-400"> assortment & channel</span>
                <span className="text-orange-50"> decisions.</span>
              </h3>
              <p className="text-orange-50/75 text-base font-normal font-['Plus_Jakarta_Sans'] leading-6">
                For trade partners and Noxx merchandising teams: assortment insights, regional demand patterns, digital-shelf signals, and reorder forecasting that improve over time.
              </p>
            </div>

            {/* Feature List */}
            <div className="self-stretch flex flex-col justify-start items-start">
              {/* Feature 1 */}
              <div className="w-full py-3 border-b border-orange-400/20 flex items-center justify-between min-h-[56px]">
                <div className="flex justify-start items-center gap-4">
                  <div className="size-8 bg-orange-400/10 rounded-2xl flex items-center justify-center text-orange-400 text-sm font-['Cambria_Math']">◆</div>
                  <span className="text-orange-50/90 text-sm font-normal font-['Plus_Jakarta_Sans']">Category trend & assortment summaries</span>
                </div>
                <div className="w-16 h-6 border border-green-400/30 flex items-center justify-center">
                  <span className="text-green-400 text-[9.50px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider">● Live</span>
                </div>
              </div>
              {/* Feature 2 */}
              <div className="w-full py-3 border-b border-orange-400/20 flex items-center justify-between min-h-[56px]">
                <div className="flex justify-start items-center gap-4">
                  <div className="size-8 bg-orange-400/10 rounded-2xl flex items-center justify-center text-orange-400 text-sm font-['Cambria_Math']">◆</div>
                  <span className="text-orange-50/90 text-sm font-normal font-['Plus_Jakarta_Sans']">Regional demand pattern detection</span>
                </div>
                <div className="w-16 h-6 border border-green-400/30 flex items-center justify-center">
                  <span className="text-green-400 text-[9.50px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider">● Live</span>
                </div>
              </div>
              {/* Feature 3 */}
              <div className="w-full py-3 border-b border-orange-400/20 flex items-center justify-between min-h-[56px]">
                <div className="flex justify-start items-center gap-4">
                  <div className="size-8 bg-orange-400/10 rounded-2xl flex items-center justify-center text-orange-400 text-sm font-['Cambria_Math']">◆</div>
                  <span className="text-orange-50/90 text-sm font-normal font-['Plus_Jakarta_Sans']">Digital-shelf & marketplace learning</span>
                </div>
                <div className="w-16 h-6 border border-orange-400/40 flex items-center justify-center">
                  <span className="text-orange-400 text-[9.50px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider">Q2 '26</span>
                </div>
              </div>
              {/* Feature 4 */}
              <div className="w-full py-3 border-b border-orange-400/20 flex items-center justify-between min-h-[56px]">
                <div className="flex justify-start items-center gap-4">
                  <div className="size-8 bg-orange-400/10 rounded-2xl flex items-center justify-center text-orange-400 text-sm font-['Cambria_Math']">◆</div>
                  <span className="text-orange-50/90 text-sm font-normal font-['Plus_Jakarta_Sans']">Reorder forecasting & margin guidance</span>
                </div>
                <div className="w-16 h-6 border border-orange-400/40 flex items-center justify-center">
                  <span className="text-orange-400 text-[9.50px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider">Q4 '26</span>
                </div>
              </div>
            </div>
          </div>

          <button className="h-11 px-5 py-3 mt-6 bg-orange-400 hover:bg-orange-500 text-teal-950 text-xs font-bold font-['JetBrains_Mono'] uppercase tracking-wider flex items-center gap-4 transition-colors duration-200">
            <span>Explore Commercial Intelligence</span>
            <div className="w-2 h-1.5 bg-teal-950"></div>
          </button>
        </div>
      </div>
    </div>
  );
}