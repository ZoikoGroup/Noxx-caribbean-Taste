import Image from "next/image";
import React from "react";

interface CategoryItem {
  id: string;
  imageSrc: string;
  skuCount: string;
  title: string;
  description: string;
  isFeatured?: boolean;
  isBestseller?: boolean;
}

const CATEGORIES_DATA: CategoryItem[] = [
  {
    id: "cat-1",
    imageSrc: "/Featured_ Pepper Sauces.png",
    skuCount: "12 SKUs · Heat 3–5",
    title: "Pepper Sauces",
    description:
      "The Caribbean classic. Scotch bonnet, habanero, and signature blends across the heat spectrum.",
    isFeatured: true,
    isBestseller: true,
  },
  {
    id: "cat-2",
    imageSrc: "/Group 6.png",
    skuCount: "14 SKUs",
    title: "Sauces",
    description: "BBQ, jerk glaze, brown stew",
  },
  {
    id: "cat-3",
    imageSrc: "/Group 7.png",
    skuCount: "11 SKUs",
    title: "Marinades",
    description: "Jerk, citrus, garlic herb.",
  },
  {
    id: "cat-4",
    imageSrc: "/Group 8.png",
    skuCount: "18 SKUs",
    title: "Seasonings",
    description: "Dry rubs and blends",
  },
  {
    id: "cat-5",
    imageSrc: "/Group 11.png",
    skuCount: "8 SKUs",
    title: "Bundles",
    description: "Curated gift sets.",
  },
];

export default function CategorySection() {
  return (
    <section className="w-full bg-orange-100 px-4 sm:px-6 py-12 sm:py-16 md:px-14 flex flex-col justify-start items-start gap-10 sm:gap-16 select-none">
      {/* Header Bar Layout */}
      <div className="w-full max-w-[1320px] flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
        <div className="flex flex-col justify-start items-start gap-3">
          <span className="text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-wider">
            03 — Shop by Category
          </span>
          <h2 className="max-w-[641px] text-teal-950 text-4xl sm:text-5xl md:text-6xl font-normal font-['Fraunces'] leading-tight tracking-wider">
            Five categories.{" "}
            <span className="text-red-600 font-light">
              Sixty-three formulations.
            </span>
          </h2>
        </div>

        {/* Action Link Text */}
        <a
          href="#products"
          className="pb-2 flex items-center gap-3 text-teal-950 hover:text-teal-900 border-b-[1.60px] border-teal-950 group transition-colors"
        >
          <span className="text-xs font-bold font-['JetBrains_Mono'] uppercase tracking-widest">
            View all products
          </span>
          <span className="text-xs font-normal font-['Segoe_UI_Symbol'] uppercase tracking-widest transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
            ↗
          </span>
        </a>
      </div>

      {/* Grid Container Items Layout */}
      <div className="w-full max-w-[1320px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-stretch">
        {CATEGORIES_DATA.map((item) => (
          <div
            key={item.id}
            className={`relative h-64 sm:h-80 lg:h-96 overflow-hidden bg-teal-900 flex flex-col justify-end p-4 sm:p-6 group transition-all duration-300 ${
              item.isFeatured ? "lg:col-span-4" : "lg:col-span-2"
            }`}
          >
            {/* Visual Image Background */}
            <Image
              src={item.imageSrc}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 16vw, 12vw"
              className="absolute inset-0 object-cover object-center group-hover:scale-x-110 transition-transform duration-700 ease-out origin-center"
            />
            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-teal-950/50 group-hover:bg-teal-950/40 transition-colors duration-300 z-[1]" />

            {/* Linear Gradient Shadow overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-teal-950 via-teal-950/40 to-transparent z-10" />

            {/* Top Bestseller Badge */}
            {item.isBestseller && (
              <div className="absolute left-6 top-6 bg-red-500 px-3 py-1 z-20">
                <span className="text-white text-[9.50px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider">
                  Bestseller
                </span>
              </div>
            )}

            {/* Card Information Texts Stack */}
            <div className="relative flex flex-col gap-3 max-w-[288px] text-orange-50 z-20">
              <span className="text-orange-400 text-[9.50px] font-normal font-['JetBrains_Mono'] uppercase tracking-widest">
                {item.skuCount}
              </span>
              <h3
                className={`font-semibold font-['Fraunces'] leading-none tracking-wide ${
                  item.isFeatured ? "text-4xl" : "text-3xl"
                }`}
              >
                {item.title}
              </h3>
              <p
                className={`text-orange-50/80 font-normal font-['Plus_Jakarta_Sans'] leading-relaxed ${
                  item.isFeatured
                    ? "text-sm"
                    : "text-xs line-clamp-2 group-hover:line-clamp-none transition-all"
                }`}
              >
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
