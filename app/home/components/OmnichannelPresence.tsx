import React from 'react';

export default function OmnichannelPresence() {
  const channels = [
    {
      title: 'Official Website',
      subtitle: 'D2C · Free Ship $40+',
      actionText: 'Shop Direct →',
      icon: (
        <div className="size-6 relative outline outline-2 outline-offset-[-0.93px] outline-teal-950">
          <div className="w-6 h-0 absolute top-1/2 left-0 outline outline-2 outline-offset-[-0.93px] outline-teal-950"></div>
          <div className="w-2.5 h-6 absolute top-0 left-1/2 -translate-x-1/2 outline outline-2 outline-offset-[-0.93px] outline-teal-950"></div>
        </div>
      )
    },
    {
      title: 'Amazon Store',
      subtitle: 'US · UK · IN · AE',
      actionText: 'View on Amazon →',
      icon: (
        <div className="w-5 h-5 relative outline outline-2 outline-offset-[-0.93px] outline-teal-950">
          <div className="w-3 h-2.5 absolute bottom-0 left-1/2 -translate-x-1/2 outline outline-2 outline-offset-[-0.93px] outline-teal-950"></div>
        </div>
      )
    },
    {
      title: 'Retail Partners',
      subtitle: 'Specialty & grocery',
      actionText: 'Find a Store →',
      icon: (
        <div className="flex flex-col gap-1 items-center justify-center">
          <div className="w-5 h-1.5 outline outline-2 outline-offset-[-0.93px] outline-teal-950"></div>
          <div className="w-4 h-3.5 outline outline-2 outline-offset-[-0.93px] outline-teal-950"></div>
        </div>
      )
    },
    {
      title: 'Wholesale Network',
      subtitle: 'Distribution channels',
      actionText: 'Become Stockist →',
      icon: (
        <div className="w-5 h-6 outline outline-2 outline-offset-[-0.93px] outline-teal-950"></div>
      )
    }
  ];

  return (
    <div className="self-stretch px-4 sm:px-6 md:px-14 py-12 sm:py-16 bg-orange-50 border-t border-stone-300 flex flex-col justify-start items-center gap-8 sm:gap-12">
      {/* Header Section */}
      <div className="w-full max-w-[1320px] flex flex-col justify-start items-center gap-4 text-center mx-auto">
        <div className="flex flex-col justify-start items-center gap-3">
          <div className="inline-flex justify-start items-center gap-3">
            <span className="text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-[2.42px]">
              11 — Omnichannel Presence
            </span>
            <div className="w-12 h-px bg-red-600 hidden sm:block"></div>
          </div>
          <h2 className="max-w-[650px] mt-1">
            <span className="text-teal-950 text-4xl sm:text-5xl md:text-6xl font-normal font-['Fraunces'] leading-tight">Buy where </span>
            <span className="text-red-600 text-4xl sm:text-5xl md:text-6xl font-light font-['Fraunces'] leading-tight">you already shop.</span>
          </h2>
        </div>
      </div>

      {/* Grid Channels Layer */}
      <div className="w-full max-w-[1320px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
        {channels.map((channel, index) => (
          <div 
            key={index} 
            className="w-full h-56 sm:h-64 bg-white outline outline-1 outline-offset-[-1px] outline-stone-300 rounded-sm p-4 sm:p-6 flex flex-col justify-between items-center transition-shadow duration-200 hover:shadow-md group"
          >
            {/* Custom SVG/Icon Placeholder Wrapper */}
            <div className="size-14 bg-orange-100 rounded-3xl flex items-center justify-center mt-2">
              <div className="size-7 flex items-center justify-center overflow-hidden">
                {channel.icon}
              </div>
            </div>

            {/* Core Card Info */}
            <div className="text-center flex flex-col gap-1">
              <h3 className="text-teal-950 text-xl font-semibold font-['Fraunces'] leading-8">
                {channel.title}
              </h3>
              <p className="text-zinc-600 text-[10px] font-normal font-['JetBrains_Mono'] uppercase tracking-widest leading-4">
                {channel.subtitle}
              </p>
            </div>

            {/* Micro Call-to-action Button */}
            <button className="mb-2 pb-0.5 border-b border-red-500 text-red-600 text-xs font-bold font-['JetBrains_Mono'] uppercase tracking-widest group-hover:text-teal-950 group-hover:border-teal-950 transition-colors duration-200">
              {channel.actionText}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}