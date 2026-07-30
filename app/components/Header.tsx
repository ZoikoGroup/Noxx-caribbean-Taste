import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Heart, ShoppingBag, ArrowRight } from 'lucide-react';

export default function Header() {
  const navItems = [
    { label: 'Shop', href: '#' },
    { label: 'For Retail & Wholesale', href: '#' },
    { label: 'Recipes', href: '#' },
    { label: 'Our Standards', href: '#' },
    { label: 'About', href: '#' },
    { label: 'AI Flavor Intelligence', href: '#' },
  ];

  return (
    <header className="w-full h-24 px-14 bg-amber-50 flex justify-between items-center overflow-hidden border-b border-amber-100/60">
      {/* Brand / Logo Container */}
      <Link href="/" className="relative w-24 h-20 flex-shrink-0 group flex items-center justify-center">
        <Image
          src="/NCT_Logo_SVG%201.png"
          alt="Noxx Caribbean Taste"
          width={96}
          height={80}
          className="object-contain group-hover:scale-105 transition-transform duration-200"
          priority
        />
      </Link>

      {/* Navigation Links */}
      <nav className="w-[741px] p-3 flex justify-between items-center">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="text-zinc-900 text-sm font-medium font-sans hover:text-amber-600 transition-colors leading-5"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Right Side Actions */}
      <div className="flex items-center gap-7">
        {/* Utility Icons */}
        <div className="flex items-center gap-9 text-zinc-900">
          <button aria-label="Search" className="hover:text-amber-600 transition-colors">
            <Search className="w-4 h-4 stroke-[1.75]" />
          </button>
          <button aria-label="Wishlist" className="hover:text-amber-600 transition-colors">
            <Heart className="w-4 h-4 stroke-[1.75]" />
          </button>
          <button aria-label="Cart" className="relative hover:text-amber-600 transition-colors">
            <ShoppingBag className="w-4 h-4 stroke-[1.75]" />
            <span className="absolute -top-1.5 -right-2 bg-red-500 text-white text-[9px] font-bold font-mono w-4 h-4 rounded-full flex items-center justify-center">
              2
            </span>
          </button>
        </div>

        {/* CTA Button */}
        <Link
          href="/partner"
          className="h-11 px-5 py-3 bg-teal-950 hover:bg-teal-900 transition-colors flex justify-center items-center gap-1.5 rounded-sm"
        >
          <span className="text-amber-50 text-xs font-bold font-mono uppercase tracking-wider leading-4">
            Partner With Us
          </span>
          <ArrowRight className="w-3.5 h-3.5 text-amber-50" />
        </Link>
      </div>
    </header>
  );
}
