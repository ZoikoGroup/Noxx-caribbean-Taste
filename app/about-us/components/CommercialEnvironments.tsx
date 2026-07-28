import React from 'react';

const environments = [
  {
    id: '10A · RETAIL-READY',
    titlePrefix: 'Modern grocery ',
    titleHighlight: '& specialty retail.',
    description: 'Our range is structured for modern grocery and specialty retail, with clear positioning, scalable supply, and formats suited to shelf-based consumer decision-making.',
    tags: ['Shelf-Optimized', 'Premium Pack', 'Category Mgmt'],
    // Inline SVG representing a grocery store / shelf
    icon: (
      <svg className="size-6 text-teal-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    )
  },
  {
    id: '10B · WHOLESALE-READY',
    titlePrefix: 'Bulk supply ',
    titleHighlight: '& distribution.',
    description: 'We support bulk purchasing and distribution partnerships, enabling wholesalers and resellers to access a differentiated Caribbean flavor portfolio with commercial potential.',
    tags: ['Case Pack', 'Foodservice', 'Territory Options'],
    // Inline SVG representing a distribution box / logistics
    icon: (
      <svg className="size-6 text-teal-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    )
  },
  {
    id: '10C · MARKETPLACE',
    titlePrefix: 'Built for the ',
    titleHighlight: 'digital shelf.',
    description: 'Products are intended to perform on digital shelves as well as physical ones, including Amazon and other marketplace environments where clarity, visual strength, and conversion discipline matter.',
    tags: ['Amazon Ready', 'A+ Content', 'Digital Shelf'],
    // Inline SVG representing a marketplace / digital storefront
    icon: (
      <svg className="size-6 text-teal-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    )
  },
  {
    id: '10D · DIRECT-TO-CONSUMER',
    titlePrefix: 'Direct, fast, ',
    titleHighlight: 'insight-led.',
    description: 'Through ecommerce, we engage directly with customers, gather insight faster, and refine product and merchandising decisions with greater precision.',
    tags: ['D2C Ecommerce', 'Subscriptions', 'Customer Insight'],
    // Inline SVG representing direct-to-consumer / shipping
    icon: (
      <svg className="size-6 text-teal-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  }
];

export default function CommercialEnvironments() {
  return (
    <section className="w-full min-h-[1157px] bg-orange-50 text-teal-950 font-['Plus_Jakarta_Sans'] py-24 relative overflow-hidden flex flex-col justify-center">
      
      {/* Top Header Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-14 lg:px-24 w-full text-center mb-20">
        <h2 className="text-3xl sm:text-4xl lg:text-6xl font-normal font-['Fraunces'] leading-[1.1] text-teal-950 max-w-5xl mx-auto">
          Designed to perform across <span className="text-red-600 font-light italic">multiple commercial environments</span> — not depend on a single channel.
        </h2>
      </div>

      {/* Grid Wrapper */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-14 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-stone-300">
          {environments.map((env, index) => (
            <div 
              key={index} 
              className="bg-white border-r border-b border-stone-300 p-6 sm:p-8 md:p-12 min-h-[320px] sm:min-h-[384px] flex flex-col justify-between group transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
            >
              
              {/* Card Top: ID and Icon */}
              <div className="flex justify-between items-start mb-10">
                <span className="text-red-600 text-xs font-normal font-['JetBrains_Mono'] uppercase tracking-widest pt-2">
                  {env.id}
                </span>
                <div className="size-14 bg-orange-100 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  {env.icon}
                </div>
              </div>

              {/* Card Body: Heading and Description */}
              <div className="space-y-4 mb-10">
                <h3 className="text-2xl lg:text-3xl font-semibold font-['Fraunces'] leading-snug">
                  {env.titlePrefix}
                  <span className="text-red-600 font-normal italic">
                    {env.titleHighlight}
                  </span>
                </h3>
                <p className="text-zinc-600 text-base font-normal leading-6 max-w-lg">
                  {env.description}
                </p>
              </div>

              {/* Card Bottom: Segmented Tags */}
              <div className="border-t border-stone-300 pt-6 flex flex-wrap gap-3">
                {env.tags.map((tag, tagIdx) => (
                  <div 
                    key={tagIdx} 
                    className="bg-orange-100 px-4 py-2 rounded-sm"
                  >
                    <span className="text-teal-950 text-[9.5px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider block">
                      {tag}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>
      </div>

    </section>
  );
}