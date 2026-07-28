import React from "react";
import Image from "next/image";

const formats = [
  {
    id: "FORMAT 01",
    title: "Caribbean Sauces",
    sub: "BBQ · Brown Stew · Glazes",
    img: "/Rectangle 3.png",
  },
  {
    id: "FORMAT 02",
    title: "Marinades",
    sub: "Jerk · Citrus · Garlic Herb",
    img: "/Rectangle 3 (1).png",
  },
  {
    id: "FORMAT 03",
    title: "Pepper Sauces",
    sub: "Scotch Bonnet · Habanero",
    img: "/Rectangle 3 (2).png",
  },
  {
    id: "FORMAT 04",
    title: "Dry Seasonings",
    sub: "Rubs · Blends · Spice Mixes",
    img: "/Rectangle 3 (3).png",
  },
  {
    id: "FORMAT 05",
    title: "Bundled Sets",
    sub: "Curated Flavor Systems",
    img: "/Rectangle 3 (4).png",
  },
];

const promises = [
  {
    id: "PROMISE 01",
    title: "Bold yet balanced flavor",
  },
  {
    id: "PROMISE 02",
    title: "Versatility across cuisines",
  },
  {
    id: "PROMISE 03",
    title: "Reliable batch consistency",
  },
  {
    id: "PROMISE 04",
    title: "Strong repeat-purchase",
  },
];

export default function ProductPortfolio() {
  return (
    <section className="w-full min-h-[988px] bg-orange-100 text-teal-950 font-['Plus_Jakarta_Sans'] py-20 relative overflow-hidden flex flex-col justify-between">
      {/* Header Area */}
      <div className="max-w-7xl mx-auto px-6 md:px-14 lg:px-24 w-full text-center mb-16">
        <div className="inline-flex items-center justify-center gap-4 mb-6">
          <span className="text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-[2.42px]">
            07 — Our Product Portfolio
          </span>
          <div className="w-7 h-px bg-red-600 hidden sm:block" />
        </div>

        <h2 className="text-5xl lg:text-7xl font-normal font-['Fraunces'] leading-[1.1] text-teal-950 mb-8 max-w-4xl mx-auto">
          Five formats.{" "}
          <span className="text-red-600 font-light italic">One credible</span>{" "}
          Caribbean platform.
        </h2>

        <p className="text-zinc-600 text-base font-normal leading-6 max-w-2xl mx-auto">
          Our portfolio spans the core formats required to build a credible and
          expandable Caribbean condiments platform — each designed to deliver
          bold yet balanced flavor, versatility, and reliable repeat purchase
          potential.
        </p>
      </div>

      {/* Product Grid Area */}
      <div className="w-full pb-10 px-6 md:px-14 lg:px-24 mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {formats.map((format) => (
            <div
              key={format.id}
              className="w-full bg-white outline outline-1 -outline-offset-1 outline-stone-300 rounded-sm flex flex-col justify-between p-6 relative transition-shadow hover:shadow-lg group"
            >
              <div className="text-center">
                <span className="block text-red-600 text-[9.5px] font-normal font-['JetBrains_Mono'] leading-4 tracking-widest mb-4">
                  {format.id}
                </span>

                {/* Product Image */}
                <div className="relative w-full max-w-[260px] sm:max-w-[160px] lg:max-w-[200px] aspect-square mx-auto transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src={format.img}
                    alt={format.title}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="text-center">
                <h3 className="text-teal-950 text-xl sm:text-xl font-semibold font-['Fraunces'] leading-5 mb-1 sm:mb-2">
                  {format.title}
                </h3>
                <p className="text-zinc-600 text-[9px] font-normal font-['JetBrains_Mono'] uppercase tracking-widest">
                  {format.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Promises Bottom Row */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-14 lg:px-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-l border-t border-stone-300">
          {promises.map((promise) => (
            <div
              key={promise.id}
              className="bg-orange-50/50 p-8 border-r border-b border-stone-300 min-h-[112px] flex flex-col justify-center"
            >
              <span className="block text-red-600 text-[10px] font-normal font-['JetBrains_Mono'] leading-4 tracking-widest mb-3">
                {promise.id}
              </span>
              <h4 className="text-teal-950 text-base font-semibold font-['Fraunces'] leading-5">
                {promise.title}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
