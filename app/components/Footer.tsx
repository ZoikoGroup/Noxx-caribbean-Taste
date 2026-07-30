import React from 'react';
import Link from 'next/link';
import Image from 'next/image';


export default function Footer() {
  const footerSections = [
    {
      title: 'Shop',
      links: [
        'Pepper Sauces',
        'Marinades',
        'BBQ & Glazes',
        'Seasonings',
        'Bundles & Gift Sets',
        'Subscribe & Save',
      ],
    },
    {
      title: 'Learn',
      links: [
        'Recipes',
        'Flavor Guides',
        'Caribbean Food Culture',
        'Heat Levels',
        'Pairing Suggestions',
        'Ingredient Stories',
      ],
    },
    {
      title: 'Business',
      links: [
        'Retail Partnerships',
        'Wholesale & Distribution',
        'Foodservice Supply',
        'Marketplace Stockists',
        'Private Label',
        'Trade Info Pack ↗',
      ],
    },
    {
      title: 'Company',
      links: [
        'Our Story',
        'Standards & Governance',
        'AI Flavor Intelligence',
        'Newsroom',
        'Press & Media',
        'Zoiko Foods Corp',
      ],
    },
    {
      title: 'Support',
      links: [
        'Contact Us',
        'Track Order',
        'Shipping & Returns',
        'FAQs',
        'Find a Stockist',
        'Accessibility',
      ],
    },
  ];

  const socialLinks = [
    { icon: InstagramIcon, href: '#', label: 'Instagram' },
    { icon: FacebookIcon, href: '#', label: 'Facebook' },
    { icon: YouTubeIcon, href: '#', label: 'YouTube' },
    { icon: XIcon, href: '#', label: 'X (Twitter)' },
  ];

  function InstagramIcon({ className }: { className?: string }) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    );
  }

  function FacebookIcon({ className }: { className?: string }) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    );
  }

  function YouTubeIcon({ className }: { className?: string }) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    );
  }

  function XIcon({ className }: { className?: string }) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    );
  }

  return (
    <footer className="relative w-full bg-teal-950 text-orange-50/60 font-sans overflow-hidden border-t border-orange-400/20">
      {/* Decorative Gradient Line Top */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-orange-400 to-transparent opacity-80" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-16 pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Brand & Quote Column */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {/* Logo / Badge */}
              <div className="w-36 h-28 bg-teal-900 border border-amber-400/30 rounded-lg p-4 flex items-center justify-center shadow-lg">
                <Image
                  src="/NCT_Logo_SVG%201%20(1).png"
                  alt="Noxx Caribbean Taste"
                  width={120}
                  height={80}
                  className="object-contain"
                />
              </div>

              {/* Tagline */}
              <p className="text-orange-50/70 text-lg font-serif italic leading-snug max-w-xs">
                &quot;The global standard for <br /> Caribbean flavor.&quot;
              </p>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-2xl border border-orange-50/20 flex items-center justify-center text-orange-50/60 hover:text-orange-400 hover:border-orange-400 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
            {footerSections.map((section) => (
              <div key={section.title} className="space-y-4">
                <h3 className="text-orange-400 text-xs font-bold font-mono uppercase tracking-widest">
                  {section.title}
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {section.links.map((link) => (
                    <li key={link}>
                      <Link
                        href="#"
                        className="hover:text-orange-50 transition-colors leading-relaxed block"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Corporate Address & Copyright Bar */}
        <div className="mt-16 pt-8 border-t border-orange-50/10 flex flex-col items-center gap-4 text-center font-mono text-xs text-orange-50/70">
          <div className="flex flex-wrap justify-center items-center gap-2 leading-relaxed">
            <span>© 2026 Noxx Caribbean Taste™</span>
            <span className="text-orange-400 font-bold">|</span>
            <span className="text-orange-400">A Zoiko Foods Corp™ Brand</span>
            <span className="text-orange-400 font-bold">|</span>
            <span>All Rights Reserved</span>
            <span className="text-orange-400 font-bold">|</span>
            <span className="text-red-500 font-bold">Global HQ:</span>
            <span>1401 21st Street, Suite R, Sacramento, CA 95811, USA</span>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-2">
            <span className="text-red-500 font-bold">European HQ:</span>
            <span>67–69 Great Portland Street, 5th Floor, London W1W 5PF, UK</span>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-2 text-orange-50/70">
            <span className="text-orange-400 font-bold">Operating Presence:</span>
            <span>Bangalore, India</span>
            <span className="text-orange-400 font-bold">|</span>
            <span>Shenzhen, China</span>
            <span className="text-orange-400 font-bold">|</span>
            <span>Florida, USA</span>
          </div>

          {/* Legal Links */}
          <div className="pt-4 border-t border-orange-50/10 w-full max-w-md flex justify-center items-center gap-4 text-orange-50/60">
            <Link href="#" className="hover:text-orange-400 transition-colors">
              Privacy
            </Link>
            <span className="text-orange-50/30">|</span>
            <Link href="#" className="hover:text-orange-400 transition-colors">
              Terms
            </Link>
            <span className="text-orange-50/30">|</span>
            <Link href="#" className="hover:text-orange-400 transition-colors">
              Cookies
            </Link>
            <span className="text-orange-50/30">|</span>
            <Link href="#" className="hover:text-orange-400 transition-colors">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
