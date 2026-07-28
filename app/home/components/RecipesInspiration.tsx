import Image from "next/image";
import React from 'react';

export default function RecipesInspiration() {
  const secondaryRecipes = [
    {
      title: "Slow-braised\nCaribbean ribs",
      tag: "·",
      imageSrc: "/Caribbean BBQ Ribs.png",
    },
    {
      title: "A heat-by-heat\npairing guide",
      tag: "",
      imageSrc: "/Pepper Pairings Guide.png",
    },
    {
      title: "Curry snapper\nwith green seasoning",
      tag: "·",
      imageSrc: "/Curry Snapper.png",
    },
    {
      title: "Mango-habanero\nsummer slaw",
      tag: "·",
      imageSrc: "/Mango Habanero Slaw.png",
    }
  ];

  return (
    <div className="self-stretch px-4 sm:px-6 md:px-14 py-12 sm:py-16 bg-orange-100 flex flex-col justify-start items-center gap-8 sm:gap-12">
      {/* Header Section */}
      <div className="w-full max-w-[1320px] flex flex-col justify-start items-center gap-4 text-center">
        <div className="text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-[2.42px]">
          10 — Recipes & Inspiration
        </div>
        <h2 className="max-w-[869px]">
          <span className="text-teal-950 text-4xl sm:text-5xl lg:text-7xl font-normal font-['Fraunces'] leading-[40px] sm:leading-[72.20px]">Cook the </span>
          <span className="text-red-600 text-4xl sm:text-5xl lg:text-7xl font-light font-['Fraunces'] leading-[40px] sm:leading-[72.20px]">way it's done at home</span>
        </h2>
        <p className="max-w-[795px] text-zinc-600 text-sm sm:text-base font-normal font-['Plus_Jakarta_Sans'] leading-6 sm:leading-7 mt-2">
          Caribbean cooking is a tradition you can learn in an evening. Real recipes from real kitchens — paired with the exact Noxx products that bring them to life.
        </p>
      </div>

      {/* Grid Layout Container */}
      <div className="w-full max-w-[1320px] flex flex-col lg:flex-row items-stretch gap-6">
        
        {/* Featured Card (Large Left Card) */}
        <div className="w-full lg:w-[42%] min-h-[400px] sm:min-h-[580px] relative bg-teal-950/80 rounded-2xl overflow-hidden flex flex-col justify-between p-6 sm:p-10 group">
          {/* Background Image */}
          <Image
            src="/Feature_ Jerk Wings.png"
            alt="Jerk-glazed wings"
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="absolute inset-0 object-cover object-center group-hover:scale-105 transition-transform duration-700"
          />
          {/* Shadow/Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-teal-950 via-teal-950/40 to-transparent z-0"></div>

          {/* Card Action Button */}
          <div className="relative z-10 self-start w-14 h-11 bg-orange-400/20 hover:bg-orange-400/40 transition-colors duration-200 rounded-3xl outline outline-1 outline-orange-400/40 flex items-center justify-center cursor-pointer">
            <span className="text-orange-400 text-base font-normal font-['Segoe_UI'] leading-6">↗</span>
          </div>

          {/* Content Details */}
          <div className="relative z-10 flex flex-col justify-end gap-6 mt-auto">
            <div className="inline-flex gap-2 text-orange-50/40 text-[9.50px] font-['JetBrains_Mono'] uppercase tracking-wider">
              <span>·</span>
              <span>·</span>
            </div>
            <h3 className="text-orange-50 text-2xl sm:text-4xl font-semibold font-['Fraunces'] leading-8 sm:leading-10">
              Jerk-glazed wings,<br />charred & sticky
            </h3>
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-['Plus_Jakarta_Sans']">
              <span className="text-orange-50/90 font-normal">Featuring</span>
              <span className="text-orange-400 font-semibold">Authentic Jerk Marinade</span>
              <span className="text-orange-50/90 font-normal">+ Scotch Bonnet Original</span>
            </div>
          </div>
        </div>

        {/* Secondary Grid (4 Small Right Cards) */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryRecipes.map((recipe, index) => (
            <div 
              key={index} 
              className="min-h-[220px] sm:min-h-[278px] relative bg-teal-900 rounded-2xl overflow-hidden flex flex-col justify-between p-5 sm:p-8 group cursor-pointer shadow-md"
            >
              {/* Background Image */}
              <Image
                src={recipe.imageSrc}
                alt={recipe.title.replace(/\n/g, ' ')}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="absolute inset-0 object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              {/* Gradient Base */}
              <div className="absolute inset-0 bg-gradient-to-t from-teal-950 via-teal-950/30 to-transparent z-0"></div>
              
              {/* Card Action Button (Top Right alignment layout behavior) */}
              <div className="relative z-10 self-end w-14 h-11 bg-orange-400/20 group-hover:bg-orange-400/40 transition-colors duration-200 rounded-3xl outline outline-1 outline-orange-400/40 flex items-center justify-center">
                <span className="text-orange-400 text-base font-normal font-['Segoe_UI'] leading-6">↗</span>
              </div>

              {/* Title & Tags */}
              <div className="relative z-10 mt-auto">
                {recipe.tag && (
                  <div className="text-orange-400 text-[9.50px] font-['JetBrains_Mono'] uppercase tracking-wider mb-1">
                    {recipe.tag}
                  </div>
                )}
                <h4 className="text-orange-50 text-2xl font-semibold font-['Fraunces'] leading-7 whitespace-pre-line">
                  {recipe.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}