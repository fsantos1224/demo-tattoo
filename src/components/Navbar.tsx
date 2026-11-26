'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#121213]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/images/logo-header.svg"
            alt="Tattooist X"
            width={194}
            height={42}
            className="h-10 w-auto"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold uppercase tracking-wider text-neutral-300">
          <Link href="/" className="text-white hover:text-[#F8133C] transition">
            Home
          </Link>
          <Link href="#about" className="hover:text-[#F8133C] transition">
            About
          </Link>
          <Link href="#services" className="hover:text-[#F8133C] transition">
            Services
          </Link>
          <Link href="#portfolio" className="hover:text-[#F8133C] transition">
            Portfolio
          </Link>
          <Link href="#shop" className="hover:text-[#F8133C] transition">
            Shop
          </Link>
          <Link href="#contact" className="hover:text-[#F8133C] transition">
            Contact
          </Link>
        </nav>

        {/* Right action area */}
        <div className="hidden lg:flex items-center gap-6">
          {/* Cart button */}
          <button
            type="button"
            className="flex items-center gap-2 text-white hover:text-[#F8133C] transition cursor-pointer"
            aria-label="View Cart"
          >
            <div className="relative">
              <Image
                src="/images/icon-cart.svg"
                alt="Cart"
                width={30}
                height={30}
                className="w-7 h-7"
              />
              <span className="absolute -top-1.5 -right-2 bg-[#F8133C] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </div>
          </button>

          {/* Book Now Button */}
          <Link
            href="#contact"
            className="bg-[#F8133C] hover:bg-[#d90e32] text-white font-extrabold text-sm uppercase tracking-widest px-8 py-3.5 rounded-none transition duration-200 shadow-lg shadow-[#F8133C]/20"
          >
            Book now
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-4 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#18181b] border-b border-white/10 px-6 py-6 flex flex-col gap-4 text-base font-bold uppercase tracking-wider">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="text-white hover:text-[#F8133C] py-2 border-b border-white/5"
          >
            Home
          </Link>
          <Link
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="text-neutral-300 hover:text-[#F8133C] py-2 border-b border-white/5"
          >
            About
          </Link>
          <Link
            href="#services"
            onClick={() => setMobileMenuOpen(false)}
            className="text-neutral-300 hover:text-[#F8133C] py-2 border-b border-white/5"
          >
            Services
          </Link>
          <Link
            href="#portfolio"
            onClick={() => setMobileMenuOpen(false)}
            className="text-neutral-300 hover:text-[#F8133C] py-2 border-b border-white/5"
          >
            Portfolio
          </Link>
          <Link
            href="#shop"
            onClick={() => setMobileMenuOpen(false)}
            className="text-neutral-300 hover:text-[#F8133C] py-2 border-b border-white/5"
          >
            Shop
          </Link>
          <Link
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="text-neutral-300 hover:text-[#F8133C] py-2 border-b border-white/5"
          >
            Contact
          </Link>
          <div className="pt-2 flex items-center justify-between">
            <span className="text-sm text-neutral-400">Cart (0)</span>
            <Link
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="bg-[#F8133C] text-white font-extrabold text-sm uppercase px-6 py-3"
            >
              Book now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
