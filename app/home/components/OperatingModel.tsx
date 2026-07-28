import React from "react";

export default function OperatingModel() {
  return (
    <div className="self-stretch px-4 sm:px-6 md:px-14 py-12 sm:py-16 bg-orange-100 flex flex-col justify-start items-start gap-8 sm:gap-12 overflow-hidden">
      {/* Header Section */}
      <div className="w-full flex flex-col justify-start items-start gap-6">
        <div className="w-full max-w-[1320px] flex justify-start items-center">
          <div className="flex flex-col justify-start items-start gap-3">
            <div className="self-stretch h-4 text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-wider">
              06 — Operating Model
            </div>
            <div className="max-w-[953px]">
              <span className="text-teal-950 text-3xl sm:text-4xl lg:text-6xl font-normal font-['Fraunces'] leading-tight sm:leading-[70.40px] tracking-wider">
                How Noxx scales{" "}
              </span>
              <span className="text-red-600 text-3xl sm:text-4xl lg:text-6xl font-light font-['Fraunces'] leading-tight sm:leading-[70.40px] tracking-wider">
                flavour globally
              </span>
            </div>
          </div>
        </div>
        <div className="max-w-[692px] text-zinc-600 text-sm sm:text-base font-normal font-['Plus_Jakarta_Sans'] leading-6">
          We don't run factories. We run the standard. Here's the four-step
          model that lets a Caribbean flavor portfolio show up reliably on
          supermarket shelves across three continents.
        </div>
      </div>

      {/* Grid Container (No Scrollbars) */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 justify-items-start items-start">
        {/* Step 01 */}
        <div className="w-full max-w-full sm:max-w-80 p-6 sm:p-8 flex flex-col justify-start items-start">
          <div className="self-stretch flex flex-col justify-start items-start gap-9">
            <div className="self-stretch flex flex-col justify-start items-start gap-5">
              <div className="w-20 sm:w-24 h-16 sm:h-20 text-amber-100 text-6xl sm:text-8xl font-light font-['Fraunces'] leading-[64px] sm:leading-[86.40px]">
                01
              </div>
              <div className="w-12 h-1 bg-red-500"></div>
              <div className="w-16 h-14 relative bg-teal-950 rounded-3xl">
                <div className="size-6 left-[24px] top-[16px] absolute overflow-hidden">
                  <div className="size-1.5 left-[3px] top-[11px] absolute outline outline-2 outline-offset-[-0.90px] outline-orange-400"></div>
                  <div className="w-2 h-1.5 left-[13px] top-[13px] absolute outline outline-2 outline-offset-[-0.90px] outline-orange-400"></div>
                  <div className="w-0 h-1 left-[11px] top-[3px] absolute outline outline-2 outline-offset-[-0.90px] outline-orange-400"></div>
                  <div className="w-[3px] h-0.5 left-[13px] top-[4px] absolute outline outline-2 outline-offset-[-0.90px] outline-orange-400"></div>
                  <div className="w-4 h-0 left-[3px] top-[7px] absolute outline outline-2 outline-offset-[-0.90px] outline-orange-400"></div>
                </div>
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-3">
                <div className="self-stretch h-7 text-teal-950 text-2xl font-semibold font-['Fraunces'] leading-7">
                  We Create
                </div>
                <div className="self-stretch text-zinc-600 text-xs font-normal font-['Plus_Jakarta_Sans'] leading-5">
                  63 proprietary Caribbean formulations
                  <br />
                  developed in-house, owned outright, and
                  <br />
                  continuously refined against real consumer
                  <br />
                  feedback.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 02 */}
        <div className="w-full max-w-full sm:max-w-80 p-6 sm:p-8 flex flex-col justify-start items-start">
          <div className="self-stretch flex flex-col justify-start items-start gap-9">
            <div className="self-stretch flex flex-col justify-start items-start gap-5">
              <div className="w-28 sm:w-40 h-16 sm:h-20 text-amber-100 text-6xl sm:text-8xl font-light font-['Fraunces'] leading-[64px] sm:leading-[86.40px]">
                02
              </div>
              <div className="w-12 h-1 bg-red-500"></div>
              <div className="w-16 h-14 relative bg-teal-950 rounded-3xl">
                <div className="size-6 left-[24px] top-[16px] absolute overflow-hidden">
                  <div className="w-4 h-5 left-[4px] top-[2px] absolute outline outline-2 outline-offset-[-0.90px] outline-orange-400"></div>
                  <div className="w-1.5 h-1 left-[9px] top-[10px] absolute outline outline-2 outline-offset-[-0.90px] outline-orange-400"></div>
                </div>
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-3">
                <div className="self-stretch h-7 text-teal-950 text-2xl font-semibold font-['Fraunces'] leading-7">
                  We Govern
                </div>
                <div className="self-stretch text-zinc-600 text-xs font-normal font-['Plus_Jakarta_Sans'] leading-5">
                  Quality framework, ingredient specs,
                  <br />
                  packaging consistency, and market-
                  <br />
                  specific labeling — controlled centrally,
                  <br />
                  applied everywhere.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 03 */}
        <div className="w-full max-w-full sm:max-w-80 p-6 sm:p-8 flex flex-col justify-start items-start">
          <div className="self-stretch flex flex-col justify-start items-start gap-9">
            <div className="self-stretch flex flex-col justify-start items-start gap-5">
              <div className="w-20 sm:w-24 h-16 sm:h-20 text-amber-100 text-6xl sm:text-8xl font-light font-['Fraunces'] leading-[64px] sm:leading-[86.40px]">
                03
              </div>
              <div className="w-12 h-1 bg-red-500"></div>
              <div className="w-16 h-14 relative bg-teal-950 rounded-3xl">
                <div className="size-6 left-[24px] top-[16px] absolute overflow-hidden">
                  <div className="size-5 left-[2px] top-[2px] absolute outline outline-2 outline-offset-[-0.90px] outline-orange-400"></div>
                  <div className="w-2 h-1.5 left-[7.68px] top-[5.03px] absolute outline outline-2 outline-offset-[-0.90px] outline-orange-400"></div>
                  <div className="size-0.5 left-[8px] top-[12px] absolute outline outline-2 outline-offset-[-0.90px] outline-orange-400"></div>
                  <div className="size-0.5 left-[14px] top-[12px] absolute outline outline-2 outline-offset-[-0.90px] outline-orange-400"></div>
                </div>
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-3">
                <div className="self-stretch h-7 text-teal-950 text-2xl font-semibold font-['Fraunces'] leading-7">
                  We Produce
                </div>
                <div className="self-stretch text-zinc-600 text-xs font-normal font-['Plus_Jakarta_Sans'] leading-5">
                  Through trusted manufacturing partners
                  <br />
                  across India, China, and the USA.
                  <br />
                  Diversified production. Resilient supply.
                  <br />
                  Margin-aware sourcing.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 04 */}
        <div className="w-full max-w-full sm:max-w-80 p-6 sm:p-8 flex flex-col justify-start items-start">
          <div className="self-stretch flex flex-col justify-start items-start gap-9">
            <div className="self-stretch flex flex-col justify-start items-start gap-5">
              <div className="w-24 sm:w-32 h-16 sm:h-20 text-amber-100 text-6xl sm:text-8xl font-light font-['Fraunces'] leading-[64px] sm:leading-[86.40px]">
                04
              </div>
              <div className="w-12 h-1 bg-red-500"></div>
              <div className="w-16 h-14 relative bg-teal-950 rounded-3xl">
                <div className="size-6 left-[24px] top-[16px] absolute overflow-hidden">
                  <div className="size-5 left-[2px] top-[2px] absolute outline outline-2 outline-offset-[-0.90px] outline-orange-400"></div>
                  <div className="w-5 h-0 left-[2px] top-[12px] absolute outline outline-2 outline-offset-[-0.90px] outline-orange-400"></div>
                  <div className="w-2 h-5 left-[8px] top-[2px] absolute outline outline-2 outline-offset-[-0.90px] outline-orange-400"></div>
                </div>
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-3">
                <div className="self-stretch h-7 text-teal-950 text-2xl font-semibold font-['Fraunces'] leading-7">
                  We Sell
                </div>
                <div className="self-stretch text-zinc-600 text-xs font-normal font-['Plus_Jakarta_Sans'] leading-5">
                  Across retail, wholesale, marketplaces, and
                  <br />
                  direct channels — engineered to grow in
                  <br />
                  parallel, with shared brand standards
                  <br />
                  across every touchpoint.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
