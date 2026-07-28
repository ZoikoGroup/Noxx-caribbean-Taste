import React from 'react';

const features = [
  {
    number: '01 — Profile',
    title: 'Distinctive',
    highlight: 'jerk profile',
    description:
      'Built around scotch bonnet, allspice, thyme, and cane sugar — the foundation of authentic Caribbean jerk, balanced for modern palates.',
    badgeBg: 'bg-yellow-50',
    iconColor: 'outline-amber-600',
    icon: (
      <div className="relative size-6 overflow-hidden">
        <div className="absolute top-[2.17px] left-[13px] h-1.5 w-0 outline outline-[1.73px] outline-offset-[-0.87px] outline-amber-600" />
        <div className="absolute top-[5.42px] left-[5.42px] size-4 outline outline-[1.73px] outline-offset-[-0.87px] outline-amber-600" />
        <div className="absolute top-[13px] left-[13px] h-2.5 w-1 outline outline-[1.73px] outline-offset-[-0.87px] outline-amber-600" />
        <div className="absolute top-[13px] left-[8.67px] h-2.5 w-1 outline outline-[1.73px] outline-offset-[-0.87px] outline-amber-600" />
      </div>
    ),
  },
  {
    number: '02 — Versatility',
    title: 'Balanced heat,',
    highlight: 'everyday use',
    description:
      'Medium heat that stays versatile across grilled chicken, seafood, vegetables, and slow-cooked dishes — without overpowering.',
    badgeBg: 'bg-rose-50',
    iconColor: 'outline-red-600',
    icon: (
      <div className="relative size-6 overflow-hidden">
        <div className="absolute top-[7.58px] left-[3.25px] h-2.5 w-5 outline outline-[1.73px] outline-offset-[-0.87px] outline-red-600" />
      </div>
    ),
  },
  {
    number: '03 — Format',
    title: 'Marinade or',
    highlight: 'table sauce',
    description:
      'Works as a marinade, glaze, table sauce, and cooking sauce — one bottle covers four jobs in the kitchen.',
    badgeBg: 'bg-teal-600/10',
    iconColor: 'outline-teal-900',
    icon: (
      <div className="relative size-6 overflow-hidden">
        <div className="absolute top-[2.17px] left-[3.25px] size-5 outline outline-[1.73px] outline-offset-[-0.87px] outline-teal-900" />
        <div className="absolute top-[7.58px] left-[3.58px] h-1.5 w-5 outline outline-[1.73px] outline-offset-[-0.87px] outline-teal-900" />
      </div>
    ),
  },
  {
    number: '04 — Supply',
    title: 'Direct &',
    highlight: 'bulk supply',
    description:
      'Available for direct consumer purchase and selected bulk enquiries — case quantities and trade pricing on request.',
    badgeBg: 'bg-orange-100',
    iconColor: 'outline-teal-950',
    icon: (
      <div className="relative size-6 overflow-hidden">
        <div className="absolute top-[2.17px] left-[2.17px] size-5 outline outline-[1.73px] outline-offset-[-0.87px] outline-teal-950" />
        <div className="absolute top-[13px] left-[2.17px] h-0 w-5 outline outline-[1.73px] outline-offset-[-0.87px] outline-teal-950" />
        <div className="absolute top-[2.17px] left-[8.67px] h-5 w-2 outline outline-[1.73px] outline-offset-[-0.87px] outline-teal-950" />
      </div>
    ),
  },
];

export default function WhyItWins() {
  return (
    <section className="w-full bg-stone-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <p className="text-red-600 text-xl md:text-2xl font-normal font-['Fraunces'] leading-tight mb-2">
            Why this product wins
          </p>
          <h2 className="text-3xl md:text-4xl font-normal font-['Fraunces'] leading-snug">
            <span className="text-teal-950">Built around a distinctive </span>
            <span className="text-red-600">Caribbean jerk profile.</span>
          </h2>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
          {features.map((item, index) => (
            <div
              key={index}
              className="w-full max-w-full sm:max-w-[288px] h-[260px] sm:h-[288px] bg-white rounded-2xl border border-stone-300 p-5 sm:p-[26.8px] flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              <div>
                {/* Step Number Tag */}
                <span className="text-red-600 text-xs font-bold font-['JetBrains_Mono'] uppercase tracking-widest block mb-4">
                  {item.number}
                </span>

                {/* Icon Container */}
                <div
                  className={`size-14 ${item.badgeBg} rounded-2xl flex items-center justify-center mb-4`}
                >
                  {item.icon}
                </div>

                {/* Card Title */}
                <h3 className="text-lg font-['Fraunces'] leading-6 mb-2">
                  <span className="text-teal-950 font-semibold">{item.title} </span>
                  <span className="text-red-600 font-normal">{item.highlight}</span>
                </h3>
              </div>

              {/* Card Description */}
              <p className="text-gray-600 text-sm font-normal font-['Plus_Jakarta_Sans'] leading-5">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}