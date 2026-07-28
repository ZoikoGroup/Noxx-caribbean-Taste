import Image from "next/image";
import React from "react";

// Product Data Type Definition
interface Product {
  id: string;
  imageSrc: string;
  category: string;
  rating: number;
  reviewsCount: number;
  title: string;
  description: string;
  heatLevel: number;
  isMixedHeat?: boolean;
  sizeInfo: string;
  price: string;
  badgeText?: string;
  badgeType?: "danger" | "warning" | "primary";
  secondaryBadgeText?: string;
}

const PRODUCTS_DATA: Product[] = [
  {
    id: "prod-1",
    imageSrc: "/div.product-image.png",
    category: "Pepper Sauce",
    rating: 5,
    reviewsCount: 142,
    title: "Scotch Bonnet Original",
    description: "The flagship — fiery, fruity, unmistakably Caribbean.",
    heatLevel: 4,
    sizeInfo: "250 ML · Bulk Avail.",
    price: "$12.50",
    badgeText: "Bestseller",
    badgeType: "danger",
  },
  {
    id: "prod-2",
    imageSrc: "/div.product-image (1).png",
    category: "Marinade",
    rating: 5,
    reviewsCount: 98,
    title: "Authentic Jerk Marinade",
    description: "Allspice, thyme, scotch bonnet. The way it's done at home.",
    heatLevel: 3,
    sizeInfo: "300 ML · Available on Amazon",
    price: "$10.95",
    badgeText: "Caribbean Classic",
    badgeType: "warning",
  },
  {
    id: "prod-3",
    imageSrc: "/div.product-image (2).png",
    category: "Sauce",
    rating: 5,
    reviewsCount: 76,
    title: "Caribbean BBQ Glaze",
    description: "Sweet molasses, smoked spice, a quiet hum of heat.",
    heatLevel: 2,
    sizeInfo: "375 ML · Wholesale OK",
    price: "$11.50",
    badgeText: "Available in Bulk",
    badgeType: "primary",
  },
  {
    id: "prod-4",
    imageSrc: "/div.product-image (3).png",
    category: "Bundle · 3 Pack",
    rating: 5,
    reviewsCount: 42,
    title: "The Caribbean Trio",
    description: "Pepper sauce, marinade, glaze. Everything you need.",
    heatLevel: 4,
    isMixedHeat: true,
    sizeInfo: "3 × 250 ML · Gift-Ready",
    price: "$29.95",
    badgeText: "New",
    badgeType: "danger",
    secondaryBadgeText: "Save 15%",
  },
];

const CATEGORIES = ["All", "Sauces", "Marinades", "Seasonings", "bundles"];

export default function ProductsSection() {
  return (
    <section className="w-full bg-orange-50 px-4 sm:px-6 py-12 sm:py-16 md:px-14 flex flex-col justify-start items-start gap-10 sm:gap-16 select-none">
      {/* Header Area */}
      <div className="w-full max-w-[1320px] flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
        {/* Titles */}
        <div className="flex flex-col gap-3">
          <span className="text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-wider">
            05 — Featured Products
          </span>
          <h2 className="max-w-[842px] text-teal-950 text-4xl sm:text-5xl md:text-6xl font-normal font-['Fraunces'] tracking-wider leading-tight">
            Bestsellers,{" "}
            <span className="text-red-600 font-light">plain and simple.</span>
          </h2>
        </div>

        {/* Tab Filter Links */}
        <div className="flex flex-wrap items-center gap-3 pb-3">
          {CATEGORIES.map((cat, index) => {
            const isActive = index === 0;
            return (
              <button
                key={cat}
                type="button"
                className={`px-4 py-3 text-[10px] font-medium font-['JetBrains_Mono'] uppercase leading-4 tracking-wider transition-colors ${
                  isActive
                    ? "bg-teal-950 text-orange-50"
                    : "bg-white text-zinc-600 outline outline-1 outline-offset-[-1px] outline-stone-300 hover:bg-stone-50"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid Container */}
      <div className="w-full max-w-[1320px] grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 items-center justify-between">
        {PRODUCTS_DATA.map((product) => (
          <div
            key={product.id}
            className="w-full h-[480px] sm:h-[520px] lg:h-[574px] relative bg-white outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col overflow-hidden group"
          >
            {/* Visual Header / Image Placeholder Area */}
            <div className="w-full h-44 sm:h-52 md:h-72 lg:h-80 relative bg-stone-100 overflow-hidden flex items-center justify-center">
              <Image
                src={product.imageSrc}
                alt={product.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />

              {/* Badges Stack Left */}
              <div className="absolute left-3.5 top-3.5 flex flex-col gap-2 z-10">
                {product.badgeText && (
                  <div
                    className={`px-2.5 py-1 text-[9px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider text-center ${
                      product.badgeType === "danger"
                        ? "bg-red-500 text-white"
                        : product.badgeType === "warning"
                          ? "bg-orange-400 text-teal-950"
                          : "bg-teal-950 text-orange-400"
                    }`}
                  >
                    {product.badgeText}
                  </div>
                )}
                {product.secondaryBadgeText && (
                  <div className="bg-orange-400 px-2.5 py-1 text-teal-950 text-[9px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider text-center">
                    {product.secondaryBadgeText}
                  </div>
                )}
              </div>

              {/* Quick View / Inspect Action Button */}
              <button
                type="button"
                className="absolute right-3.5 top-3.5 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)] text-teal-950 hover:bg-stone-50 transition-colors z-10"
                aria-label="Inspect product details"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M1.17 3H12.83M5.25 5.25H8.75"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            {/* Content Specifications Body */}
            <div className="p-6 flex-1 flex flex-col justify-between items-start gap-4">
              {/* Category & Stars Header Row */}
              <div className="w-full flex justify-between items-center text-[10px] font-normal font-['JetBrains_Mono'] uppercase tracking-wide text-zinc-600">
                <span>{product.category}</span>
                <div className="flex items-center gap-1">
                  <span className="text-orange-400 font-['Segoe_UI_Symbol'] text-xs tracking-normal">
                    {"★".repeat(product.rating)}
                  </span>
                  <span>{product.reviewsCount}</span>
                </div>
              </div>

              {/* Titles & Product Blurbs */}
              <div className="w-full flex flex-col gap-2">
                <h3 className="text-teal-950 text-xl font-semibold font-['Fraunces'] leading-6 line-clamp-1">
                  {product.title}
                </h3>
                <p className="text-zinc-600 text-xs font-normal font-['Plus_Jakarta_Sans'] leading-relaxed line-clamp-2">
                  {product.description}
                </p>
              </div>

              {/* Heat Indicator Meters */}
              <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-1.5 h-1.5 rounded-[3px] ${
                        i < product.heatLevel ? "bg-red-500" : "bg-stone-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-zinc-600 text-[10px] font-normal font-['JetBrains_Mono'] uppercase tracking-wide">
                  {product.isMixedHeat
                    ? "Mixed Heat"
                    : `Heat ${product.heatLevel}/5`}
                </span>
              </div>

              {/* Purchase / Price Row Footer */}
              <div className="w-full pt-3 border-t border-stone-300 flex justify-between items-center">
                <div className="flex flex-col gap-0.5">
                  <span className="text-zinc-600 text-[10px] font-normal font-['JetBrains_Mono'] uppercase tracking-wide">
                    {product.sizeInfo}
                  </span>
                  <span className="text-teal-950 text-xl font-semibold font-['Fraunces'] leading-8">
                    {product.price}
                  </span>
                </div>

                {/* Shopping Bag Button */}
                <button
                  type="button"
                  className="w-10 h-10 bg-teal-950 text-orange-400 rounded-full flex items-center justify-center hover:bg-teal-900 transition-colors"
                  aria-label={`Add ${product.title} to card`}
                >
                  <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                    <rect
                      x="3.33"
                      y="3.33"
                      width="9.34"
                      height="9.34"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
