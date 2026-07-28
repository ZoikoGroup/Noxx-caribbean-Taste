import Image from "next/image";

export default function StorySection() {
  return (
    <div className="self-stretch min-h-screen relative bg-teal-950 overflow-hidden px-4 sm:px-6 md:px-14 py-12 sm:py-16">
      {/* Decorative Gradients */}
      <div className="absolute right-0 top-[-36px] w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[600px] md:h-[600px] bg-radial from-orange-400/10 to-transparent to-60% pointer-events-none"></div>
      <div className="absolute left-[-100px] top-[233px] w-[350px] h-[350px] sm:w-[500px] sm:h-[500px] md:w-[700px] md:h-[700px] bg-radial from-red-500/10 to-transparent to-60% pointer-events-none"></div>

      {/* Content Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center relative z-10">
        {/* Left: Image and Founder's Note */}
        <div className="relative w-full max-w-[574px] mx-auto">
          {/* Image Container */}
          <div className="relative w-full aspect-[574/718] outline outline-1 outline-offset-[-1px] outline-orange-400/30 overflow-hidden">
            <div className="absolute inset-0 bg-radial-[at_30%_30%] from-orange-400/30 to-transparent to-60% z-10 pointer-events-none"></div>
            <Image
              src="/Visual.png"
              alt="Story Visual"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Founder's Note Badge */}
          <div className="hidden sm:block absolute right-[-20px] md:right-[-40px] bottom-[-10px] md:bottom-[-20px] w-64 md:w-72 -rotate-3 bg-orange-400 shadow-[0px_16px_40px_0px_rgba(0,0,0,0.30)] p-5 z-20">
            <div className="text-teal-950 text-base font-semibold font-['Fraunces'] leading-5">
              <span className="text-red-600 text-3xl font-normal font-['Fraunces'] opacity-40 float-left mr-1">"</span>
              The taste is owned. The standard is shared.
            </div>
            <div className="text-teal-900 text-[10px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider mt-2">
              — Founder's Note
            </div>
          </div>
        </div>

        {/* Right: Copywriting & Content */}
        <div className="flex flex-col gap-6 lg:gap-8">
          <span className="text-orange-400 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-[2.42px]">
            12 — Our Story
          </span>

          <h2 className="text-orange-50 text-4xl sm:text-5xl lg:text-7xl font-normal font-['Fraunces'] leading-tight lg:leading-[72.20px]">
            A flavor portfolio<br />
            built like{" "}
            <span className="text-orange-400 font-light italic">a brand.</span>
          </h2>

          <div className="space-y-4 text-orange-50/80 text-sm sm:text-base font-normal font-['Plus_Jakarta_Sans'] leading-6 sm:leading-7">
            <p className="indent-8 sm:indent-12">
              <span className="text-red-500 text-3xl sm:text-4xl font-normal font-['Caveat'] leading-10 align-middle">N</span>
              oxx Caribbean Taste began with a simple commercial discipline: own what
              makes the product memorable, govern how it's made, and let the
              production network carry it across continents.
            </p>
            <p>
              Sixty-three formulations. Three production countries. One quality
              standard. We're not the largest Caribbean condiments company in the world — we're the one
              built for the way modern food commerce actually works. That means a portfolio
              engineered for retail shelves, wholesale economics, marketplace performance, and
              direct-to-consumer warmth, all at the same time.
            </p>
          </div>

          {/* CTA Button */}
          <button className="self-start bg-orange-400 hover:bg-orange-500 text-teal-950 text-xs font-bold font-['JetBrains_Mono'] uppercase tracking-widest px-8 py-4 transition-colors duration-200 flex items-center gap-3">
            <span>Read the Full Story</span>
            <span className="text-xs font-normal">↗</span>
          </button>
        </div>
      </div>
    </div>
  );
}
