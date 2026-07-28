import React from 'react';

export default function SocialProof() {
  const reviews = [
    {
      badgeText: '★ Verified Shopper',
      badgeColor: 'text-red-500 bg-red-500',
      initial: 'A',
      name: 'Aaliyah J.',
      meta: 'Brooklyn, NY · Repeat Customer',
      quote: "The Scotch Bonnet hits the way Caribbean food is supposed to. Bought it once, then bought the trio. Now we don't make a single grill night without it."
    },
    {
      badgeText: '◆ Chef & Operator',
      badgeColor: 'text-teal-900 bg-teal-900',
      initial: 'M',
      name: 'Marcus L.',
      meta: 'Head Chef · Spice Rd. Restaurant Group',
      quote: "We tested four jerk marinades for our menu refresh. Noxx's was the only one with the right balance of allspice, thyme, and heat — and they ship in foodservice format."
    },
    {
      badgeText: '▲ Trade Partner',
      badgeColor: 'text-amber-600 bg-amber-600',
      initial: 'P',
      name: 'Priya R.',
      meta: 'Category Buyer · Specialty Grocery Group',
      quote: "A genuinely modern Caribbean condiments brand has been missing from our world-flavors set for years. The category management support and packaging quality are why we listed."
    }
  ];

  return (
    <div className="self-stretch px-4 sm:px-6 md:px-14 py-12 sm:py-16 bg-orange-50 flex flex-col justify-start items-center gap-8 sm:gap-12">
      {/* Header Container */}
      <div className="w-full max-w-[1320px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8">
        {/* Title elements */}
        <div className="flex flex-col gap-4 max-w-[660px]">
          <div className="text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-[2.42px]">
            13 — Social Proof
          </div>
          <h2>
            <span className="text-teal-950 text-4xl sm:text-5xl md:text-6xl font-normal font-['Fraunces'] leading-tight">Loved by shoppers.<br />Specified by </span>
            <span className="text-red-600 text-4xl sm:text-5xl md:text-6xl font-light font-['Fraunces'] leading-tight">chefs & trade.</span>
          </h2>
        </div>

        {/* Stats metrics */}
        <div className="flex gap-6 sm:gap-12 items-center">
          <div className="pl-4 border-l-2 border-red-500 h-16 flex flex-col justify-between">
            <div className="text-teal-950 text-4xl font-normal font-['Fraunces'] leading-none">4.8</div>
            <div className="text-zinc-600 text-[10px] font-normal font-['JetBrains_Mono'] uppercase tracking-widest">Avg. Rating</div>
          </div>
          <div className="pl-4 border-l-2 border-red-500 h-16 flex flex-col justify-between">
            <div className="text-teal-950 text-4xl font-normal font-['Fraunces'] leading-none">2,400+</div>
            <div className="text-zinc-600 text-[10px] font-normal font-['JetBrains_Mono'] uppercase tracking-widest">Verified Reviews</div>
          </div>
        </div>
      </div>

      {/* Grid Reviews Section */}
      <div className="w-full max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review, index) => (
          <div 
            key={index}
            className="w-full bg-white outline outline-1 outline-offset-[-1px] outline-stone-300 rounded-sm p-8 flex flex-col justify-between min-h-[480px] shadow-sm"
          >
            {/* Top Badge & Stars */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className={`w-10 h-px ${review.badgeColor.split(' ')[1]}`}></div>
                <span className={`${review.badgeColor.split(' ')[0]} text-[9.50px] font-normal font-['JetBrains_Mono'] uppercase tracking-widest`}>
                  {review.badgeText}
                </span>
              </div>
              <div className="text-orange-400 text-sm font-normal font-['Segoe_UI_Symbol'] tracking-widest mb-6">
                ★★★★★
              </div>
              <p className="text-teal-950 text-xl font-normal font-['Fraunces'] leading-7">
                <span className="text-red-500 font-semibold">"</span>
                {review.quote}
                <span className="text-red-500 font-semibold">"</span>
              </p>
            </div>

            {/* Author Footer Profile */}
            <div className="pt-6 border-t border-stone-200 flex items-center gap-4 mt-6">
              <div className="size-11 bg-orange-100 rounded-3xl flex items-center justify-center shrink-0">
                <span className="text-teal-950 text-base font-semibold font-['Fraunces'] leading-none">
                  {review.initial}
                </span>
              </div>
              <div className="flex flex-col gap-1 min-w-0">
                <h4 className="text-teal-950 text-base font-semibold font-['Fraunces'] leading-tight truncate">
                  {review.name}
                </h4>
                <p className="text-zinc-600 text-[10px] font-normal font-['JetBrains_Mono'] uppercase tracking-wider leading-snug">
                  {review.meta}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}