"use client";

import React, { useState } from "react";

interface FaqItem {
  id: number;
  question: React.ReactNode;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    id: 1,
    question: (
      <>
        How <span className="text-red-600 font-normal">hot</span> is this jerk
        sauce, really?
      </>
    ),
    answer:
      "Medium heat — 3 of 5 on our internal scale, around 18,000 SHU. Distinctive scotch bonnet character without the eye-watering burn of a hot sauce. Designed to be flavor-forward first, heat-forward second. Most customers find it accessible across the table; younger eaters often prefer it diluted into a marinade.",
  },
  {
    id: 2,
    question: (
      <>
        How long does it last{" "}
        <span className="text-red-600 font-normal">after opening?</span>
      </>
    ),
    answer:
      "Refrigerate after opening and consume within 6 months for optimal flavor. Unopened bottles store well in a cool, dark pantry for up to 2 years from production date.",
  },
  {
    id: 3,
    question: (
      <>
        Do you ship{" "}
        <span className="text-red-600 font-normal">internationally?</span>
      </>
    ),
    answer:
      "Yes, we ship across North America, Europe, and select countries globally. Standard and express shipping options with full tracking details are calculated at checkout.",
  },
  {
    id: 4,
    question: (
      <>
        Can I get{" "}
        <span className="text-red-600 font-normal">case quantities</span> for my
        restaurant or store?
      </>
    ),
    answer:
      "We offer wholesale pricing and case packs for food service operators and retailers. Reach out through our direct inquiry link or contact support for our trade sheet.",
  },
  {
    id: 5,
    question: (
      <>
        Where is it <span className="text-red-600 font-normal">made?</span>
      </>
    ),
    answer:
      "All of our sauces and rubs are handcrafted in small batches using authentically sourced Caribbean peppers and fresh ground spices.",
  },
  {
    id: 6,
    question: (
      <>
        What's your{" "}
        <span className="text-red-600 font-normal">return policy?</span>
      </>
    ),
    answer:
      "If your item arrives damaged or you are unsatisfied with your order, contact us within 30 days for a hassle-free replacement or full refund.",
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState<number | null>(1); // Open first item by default

  const toggleFaq = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full bg-stone-50 py-16 px-4 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column Header Info */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="text-red-600 text-xl font-normal font-['Fraunces'] leading-5 block mb-3">
              Common questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-normal font-['Fraunces'] leading-tight mb-4 text-teal-950">
              Heat, shipping,
              <br />
              <span className="text-red-600">storage,</span> and trade.
            </h2>
            <p className="text-gray-600 text-sm font-normal font-['Plus_Jakarta_Sans'] leading-relaxed mb-8 max-w-sm">
              If your question isn't here, our team replies to direct enquiries
              within one business day.
            </p>
          </div>

          <a
            href="#ask-question"
            className="inline-flex items-center gap-2 text-teal-950 text-xs font-semibold font-['Plus_Jakarta_Sans'] border-b border-red-500 pb-1 w-max hover:text-red-600 transition-colors"
          >
            <span>Ask a question</span>
            <span className="text-xs">→</span>
          </a>
        </div>

        {/* Right Column Accordion List */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`bg-white rounded-2xl transition-all overflow-hidden ${
                  isOpen
                    ? "border border-red-500 shadow-[0px_12px_24px_-10px_rgba(20,32,31,0.08)]"
                    : "border border-stone-300 hover:border-stone-400"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between p-5 text-left text-teal-950 font-semibold font-['Fraunces'] text-base cursor-pointer select-none"
                >
                  <span className="pr-4">{faq.question}</span>

                  <div
                    className={`size-7 rounded-2xl bg-orange-100 flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 bg-red-100" : ""
                    }`}
                  >
                    <svg
                      className="size-3 text-teal-950"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-gray-600 text-sm font-normal font-['Plus_Jakarta_Sans'] leading-relaxed border-t border-stone-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
