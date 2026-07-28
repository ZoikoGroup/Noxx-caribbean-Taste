'use client';

import React, { useState } from 'react';

export default function NewsletterSection() {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="w-full bg-stone-50 py-16 px-4 sm:px-6 lg:px-12 flex justify-center items-center">
      <div className="w-full max-w-[676px] bg-orange-50 border border-stone-300 rounded-2xl p-8 sm:p-12 overflow-hidden shadow-sm">
        
        {/* Top Tag & Label Header */}
        <div className="flex flex-col gap-3 mb-4">
          <div className="inline-flex items-center justify-center bg-red-500 px-3 py-1 w-max">
            <span className="text-white text-[9.5px] font-bold font-['JetBrains_Mono'] uppercase tracking-widest">
              For Home Cooks
            </span>
          </div>
          
          <span className="text-red-600 text-xs font-medium font-['JetBrains_Mono'] uppercase tracking-widest">
            14a — Stay In Touch
          </span>
        </div>

        {/* Main Headline */}
        <h2 className="text-3xl sm:text-5xl font-normal font-['Fraunces'] leading-tight sm:leading-[58px] text-teal-950 mb-4">
          Recipes, drops, <br />
          <span className="text-red-600 font-light">& 10% off</span> your first order.
        </h2>

        {/* Subtitle / Description */}
        <p className="text-zinc-600 text-sm sm:text-base font-normal font-['Plus_Jakarta_Sans'] leading-relaxed mb-8">
          Weekly emails worth opening — Caribbean recipes from real kitchens, new product previews, and a one-time first-order code.
        </p>

        {/* Form Controls */}
        {submitted ? (
          <div className="bg-teal-950 text-orange-50 p-6 rounded-xl text-center font-['Plus_Jakarta_Sans']">
            <p className="text-lg font-semibold mb-1">You’re on the list! 🎉</p>
            <p className="text-xs text-orange-50/80">Check your inbox for your 10% off code.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Input Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full h-12 bg-white border border-stone-300 px-4 text-sm text-zinc-900 placeholder-neutral-500 font-['Plus_Jakarta_Sans'] focus:outline-none focus:border-teal-950 transition-colors"
                required
              />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-12 bg-white border border-stone-300 px-4 text-sm text-zinc-900 placeholder-neutral-500 font-['Plus_Jakarta_Sans'] focus:outline-none focus:border-teal-950 transition-colors"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full h-12 bg-teal-950 hover:bg-teal-900 text-orange-50 font-bold text-xs font-['JetBrains_Mono'] uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer group"
            >
              <span>Subscribe & Get 10% Off</span>
              <span className="text-xs transition-transform group-hover:translate-x-1">→</span>
            </button>
          </form>
        )}

        {/* Footer Disclaimer */}
        <p className="text-zinc-900/70 text-xs font-normal font-['Plus_Jakarta_Sans'] mt-6">
          No spam. Unsubscribe anytime.
        </p>

      </div>
    </section>
  );
}