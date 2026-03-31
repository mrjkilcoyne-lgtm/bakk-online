'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/guides', label: 'Guides' },
  { href: '/community', label: 'Community' },
  { href: '/civic-tools', label: 'Civic Tools' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 h-16 bg-[#1B2A4A]/90 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto max-w-7xl h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-bold text-xl text-[#C8A951]" style={{ fontFamily: 'Georgia, serif' }}>
          BACK
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-wide text-[#F5F2ED]/80 hover:text-[#C8A951] transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            href="/join"
            className="inline-block bg-[#C8A951] text-[#1B2A4A] rounded-lg px-5 py-2 font-semibold text-sm hover:bg-[#C8A951]/90 transition-colors duration-200"
          >
            Join BACK
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden text-[#F5F2ED]/80 hover:text-[#C8A951] transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-[#1B2A4A]/95 backdrop-blur-md border-b border-white/10">
          <div className="px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm uppercase tracking-wide text-[#F5F2ED]/80 hover:text-[#C8A951] transition-colors duration-200"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/join"
              className="inline-block bg-[#C8A951] text-[#1B2A4A] rounded-lg px-5 py-2 font-semibold text-sm text-center hover:bg-[#C8A951]/90 transition-colors duration-200"
              onClick={() => setMobileOpen(false)}
            >
              Join BACK
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
