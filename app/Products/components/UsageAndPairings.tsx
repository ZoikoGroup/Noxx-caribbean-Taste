import React from "react";
import Image from "next/image";

const recipes = [
  {
    use: "Use 01 · Marinade",
    title: "Jerk-marinated",
    highlight: "chicken",
    description:
      "Marinate overnight, then grill or roast. The thyme and allspice carry deep into the meat.",
    imageSrc: "/div.tile-image.png",
    recipeUrl: "#",
  },
  {
    use: "Use 02 · Glaze",
    title: "Sticky",
    highlight: "jerk wings",
    description:
      "Brush over the last 5 minutes of grilling for a glossy, sticky, smoky finish.",
    imageSrc: "/div.tile-image%20(1).png",
    recipeUrl: "#",
  },
  {
    use: "Use 03 · Dipping",
    title: "Table sauce",
    highlight: "& dip",
    description:
      "Serve straight as a dip for plantain, fried chicken, dumplings, or roti.",
    imageSrc: "/div.tile-image%20(2).png",
    recipeUrl: "#",
  },
  {
    use: "Use 04 · Cooking",
    title: "Stir into",
    highlight: "rice & peas",
    description:
      "Spoon into rice and beans during the final minutes for an instant Caribbean weeknight dinner.",
    imageSrc: "/div.tile-image%20(3).png",
    recipeUrl: "#",
  },
];

export default function UsageAndPairings() {
  return (
    <section className="relative w-full overflow-hidden bg-orange-100 py-16 px-4 sm:px-6 lg:px-12">
      {/* Background Radial Glow */}
      <div className="pointer-events-none absolute -top-10 -right-10 size-[500px] rounded-full bg-radial from-red-500/10 to-red-500/0 to-60%" />

      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Heading & Info */}
          <div className="lg:col-span-5 flex flex-col items-start lg:sticky lg:top-12">
            <span className="text-red-600 text-xl font-normal font-['Fraunces'] leading-5 mb-3">
              How to use it
            </span>

            <h2 className="text-3xl sm:text-4xl font-normal font-['Fraunces'] leading-tight mb-4">
              <span className="text-teal-950">Four ways into </span>
              <span className="text-red-600">
                everyday
                <br className="hidden sm:inline" />{" "}
              </span>
              <span className="text-teal-950">Caribbean cooking.</span>
            </h2>

            <p className="text-gray-600 text-base font-normal font-['Plus_Jakarta_Sans'] leading-6 mb-8 max-w-md">
              One bottle, four jobs. Each pairing tile links to a tested Noxx
              recipe — built around real Caribbean dishes and the exact heat
              profile of this sauce.
            </p>

            <a
              href="#recipes"
              className="inline-flex items-center gap-2 border-b-2 border-red-500 pb-1 text-xs font-semibold text-teal-950 font-['Plus_Jakarta_Sans'] hover:text-red-600 transition-colors"
            >
              Browse all 24 recipes
              <span className="text-xs font-semibold font-['Segoe_UI']">→</span>
            </a>
          </div>

          {/* Right Column: 2x2 Recipe Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {recipes.map((recipe, index) => (
              <div
                key={index}
                className="w-full min-h-[340px] sm:min-h-[384px] bg-white rounded-2xl border border-stone-300 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
              >
                <div>
                  {/* Recipe Image Container */}
                  <div className="relative w-full h-[160px] sm:h-[180px] mb-4 rounded-xl overflow-hidden bg-stone-100">
                    <Image
                      src={recipe.imageSrc}
                      alt={`${recipe.title} ${recipe.highlight}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 288px"
                      className="object-cover"
                    />
                  </div>

                  {/* Use Tag */}
                  <span className="text-red-600 text-[10px] font-bold font-['JetBrains_Mono'] uppercase tracking-widest block mb-1">
                    {recipe.use}
                  </span>

                  {/* Recipe Title */}
                  <h3 className="text-xl font-['Fraunces'] leading-6 mb-2">
                    <span className="text-teal-950 font-semibold">
                      {recipe.title}{" "}
                    </span>
                    <span className="text-red-600 font-normal">
                      {recipe.highlight}
                    </span>
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-xs font-normal font-['Plus_Jakarta_Sans'] leading-5">
                    {recipe.description}
                  </p>
                </div>

                {/* View Recipe Link */}
                <a
                  href={recipe.recipeUrl}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-teal-950 font-['Plus_Jakarta_Sans'] hover:text-red-600 transition-colors mt-2"
                >
                  View recipe
                  <span className="text-xs font-semibold font-['Segoe_UI']">
                    →
                  </span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
