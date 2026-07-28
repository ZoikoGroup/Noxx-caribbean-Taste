"use client";

import React, { useState } from "react";

const ratingBreakdown = [
  { stars: 5, count: 362, widthClass: "w-[78%]" },
  { stars: 4, count: 66, widthClass: "w-[14%]" },
  { stars: 3, count: 22, widthClass: "w-[5%]" },
  { stars: 2, count: 8, widthClass: "w-[2%]" },
  { stars: 1, count: 4, widthClass: "w-[1%]" },
];

const filterOptions = [
  "All reviews",
  "5 stars",
  "With photos",
  "Verified buyers",
  "Most helpful",
  "Most recent",
];

const reviewsList = [
  {
    id: 1,
    initial: "A",
    name: "Aaliyah J.",
    badge: "Verified Buyer · Brooklyn, NY",
    rating: 5,
    titleLead: "Hits like ",
    titleHighlight: "real Caribbean",
    titleEnd: " jerk should.",
    body: "The Scotch Bonnet hits the way Caribbean food is supposed to. Bought it once, then bought the trio. Now we don't make a single grill night without it. The depth from the allspice is exactly right.",
    media: [
      { type: "photo", icon: "📷", gradient: "from-red-500 to-red-600" },
      { type: "food", icon: "🍗", gradient: "from-orange-400 to-amber-600" },
    ],
    timeAgo: "2 weeks ago",
    helpfulCount: 38,
  },
  {
    id: 2,
    initial: "M",
    name: "Marcus L.",
    badge: "Verified Buyer · Chef",
    rating: 5,
    titleHighlight: "Tested four jerk marinades.",
    titleEnd: " This won.",
    body: "We tested four jerk marinades for our menu refresh. Noxx's was the only one with the right balance of allspice, thyme, and heat — and they ship in foodservice format. Now standard at our restaurant.",
    media: [],
    timeAgo: "1 month ago",
    helpfulCount: 52,
  },
  {
    id: 3,
    initial: "D",
    name: "Dion K.",
    badge: "Verified Buyer · Repeat customer",
    rating: 5,
    titleLead: "Best ",
    titleHighlight: "marinade for wings.",
    body: "Marinated wings overnight, threw them on the grill — best wings I've ever made at home. The sticky glaze is incredible. Subscription means I never run out. Already ordered the BBQ glaze too.",
    media: [],
    timeAgo: "3 weeks ago",
    helpfulCount: 24,
  },
];

export default function ReviewsSection() {
  const [activeFilter, setActiveFilter] = useState("All reviews");

  return (
    <section className="w-full bg-orange-50 py-16 px-4 sm:px-8 lg:px-20 font-['Plus_Jakarta_Sans'] text-teal-950">
      <div className="max-w-[1320px] mx-auto">
        {/* Top Header & Rating Overview */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-12">
          {/* Section Titles */}
          <div className="flex flex-col gap-2">
            <span className="text-zinc-900 text-base font-normal">
              Verified reviews
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal font-['Fraunces'] leading-tight">
              Real reviews{" "}
              <span className="text-red-600">from real kitchens.</span>
            </h2>
          </div>

          {/* Rating Summary Card */}
          <div className="w-full lg:w-[572px] bg-white rounded-2xl border border-stone-300 p-6 flex flex-col sm:flex-row items-center gap-6 shadow-xs">
            {/* Overall Rating Score */}
            <div className="flex flex-col items-center justify-center sm:border-r border-stone-300 sm:pr-8 pr-0 pb-4 sm:pb-0 border-b sm:border-b-0 w-full sm:w-auto">
              <div className="flex items-baseline font-['Fraunces']">
                <span className="text-teal-950 text-6xl font-semibold leading-none">
                  4
                </span>
                <span className="text-red-600 text-4xl font-normal leading-none">
                  .8
                </span>
              </div>
              <div className="text-orange-400 text-sm tracking-wider my-1.5">
                ★★★★★
              </div>
              <span className="text-gray-600 text-xs">462 reviews</span>
            </div>

            {/* Rating Bars List */}
            <div className="flex-1 w-full space-y-2">
              {ratingBreakdown.map((item) => (
                <div
                  key={item.stars}
                  className="flex items-center gap-2 text-xs"
                >
                  <div className="flex items-center gap-1 w-6 justify-end font-['Fraunces'] font-semibold">
                    <span>{item.stars}</span>
                    <span className="text-orange-400 text-[11px] font-normal">
                      ★
                    </span>
                  </div>

                  {/* Progress Bar Container */}
                  <div className="flex-1 h-2 bg-orange-100 rounded-sm overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r from-orange-400 to-red-500 rounded-sm ${item.widthClass}`}
                    />
                  </div>

                  <span className="w-8 text-right text-gray-600 font-['JetBrains_Mono']">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filter Pills Bar */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-8 scrollbar-none">
          <span className="text-gray-600 text-[10px] font-bold font-['JetBrains_Mono'] uppercase tracking-widest shrink-0 mr-1">
            Filter:
          </span>

          {filterOptions.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-teal-950 text-orange-50 border border-teal-950"
                    : "bg-white text-zinc-900 border border-stone-300 hover:border-stone-400"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {reviewsList.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl border border-stone-300 p-6 flex flex-col justify-between shadow-xs min-h-[384px]"
            >
              <div>
                {/* Author Info */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="size-9 bg-orange-100 rounded-full flex items-center justify-center text-teal-950 font-semibold font-['Fraunces']">
                    {review.initial}
                  </div>
                  <div>
                    <h4 className="text-teal-950 text-sm font-semibold font-['Fraunces'] leading-tight">
                      {review.name}
                    </h4>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-orange-400 text-[7px]">◆</span>
                      <span className="text-amber-600 text-[9px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider">
                        {review.badge}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Stars Rating */}
                <div className="text-orange-400 text-xs tracking-wide mb-3">
                  {"★".repeat(review.rating)}
                </div>

                {/* Review Headline */}
                <h3 className="text-base leading-snug mb-3">
                  {review.titleLead && (
                    <span className="text-teal-950 font-semibold font-['Fraunces']">
                      {review.titleLead}
                    </span>
                  )}
                  {review.titleHighlight && (
                    <span className="text-red-600 font-normal font-['Fraunces']">
                      {review.titleHighlight}
                    </span>
                  )}
                  {review.titleEnd && (
                    <span className="text-teal-950 font-semibold font-['Fraunces']">
                      {review.titleEnd}
                    </span>
                  )}
                </h3>

                {/* Review Text Body */}
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {review.body}
                </p>

                {/* Attached Photo Thumbnails */}
                {review.media.length > 0 && (
                  <div className="flex items-center gap-3 mb-6">
                    {review.media.map((item, idx) => (
                      <div
                        key={idx}
                        className={`size-14 rounded-lg bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white text-lg shadow-xs cursor-pointer hover:opacity-90 transition-opacity`}
                      >
                        {item.icon}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Review Footer Card */}
              <div className="pt-4 border-t border-stone-300 flex items-center justify-between text-xs font-['JetBrains_Mono']">
                <span className="text-neutral-400 tracking-wide">
                  {review.timeAgo}
                </span>
                <button
                  type="button"
                  className="text-red-600 font-bold uppercase tracking-wide hover:underline cursor-pointer"
                >
                  ↑ Helpful ({review.helpfulCount})
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="flex justify-center">
          <button
            type="button"
            className="inline-flex items-center gap-2 bg-white hover:bg-stone-50 border border-teal-950 text-teal-950 px-6 py-3 rounded-full text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>Load 18 more reviews</span>
            <span className="text-xs">↓</span>
          </button>
        </div>
      </div>
    </section>
  );
}
